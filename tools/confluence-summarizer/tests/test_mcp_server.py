"""The MCP server through the real protocol, in memory. Search runs against PostgreSQL."""

from unittest.mock import AsyncMock, patch

import pytest
from mcp import Client

from src.curation.models import Conflict, CuratedDoc, CurationStatus
from src.db import curated
from src.mcp_server import mcp
from src.models.domain import ConfluencePage
from src.services import rag
from tests.test_pg_integration import db, fake_embed  # noqa: F401  # pyright: ignore[reportUnusedImport]

DOC = CuratedDoc(
    id="c1",
    space_key="ENG",
    title="Deploy",
    markdown="# Deploy",
    status=CurationStatus.NEEDS_REVIEW,
    conflicts=[Conflict(topic="porta", needs_human=True)],
    source_ids=["1", "2"],
)


async def test_every_tool_is_declared_read_only():
    async with Client(mcp) as client:
        tools = (await client.list_tools()).tools
    assert {t.name for t in tools} == {"search_documents", "list_documents", "get_document"}
    assert all(t.annotations and t.annotations.read_only_hint for t in tools)


async def test_document_carries_its_conflicts_and_sources():
    with patch("src.mcp_server.curated.get_curated", AsyncMock(return_value=DOC)):
        async with Client(mcp) as client:
            result = await client.call_tool("get_document", {"document_id": "c1"})
    assert not result.is_error and result.structured_content
    assert result.structured_content["status"] == "needs_review"
    assert result.structured_content["conflicts"][0]["topic"] == "porta"
    assert result.structured_content["source_ids"] == ["1", "2"]


async def test_unknown_document_and_status_are_errors_the_agent_can_read():
    with patch("src.mcp_server.curated.get_curated", AsyncMock(return_value=None)):
        async with Client(mcp) as client:
            missing = await client.call_tool("get_document", {"document_id": "zz"})
            bogus = await client.call_tool("list_documents", {"space_key": "ENG", "status": "x"})
    assert missing.is_error and "list_documents" in str(missing.content)
    assert bogus.is_error


@pytest.mark.usefixtures("db")
async def test_search_returns_each_document_once_and_only_from_the_space():
    pages = [("1", "ENG", "deploy com helm"), ("2", "ENG", "deploy com kubectl"),
             ("3", "ENG", "receita de bolo"), ("4", "RH", "deploy de salarios")]  # fmt: skip
    docs = [DOC, DOC.model_copy(update={"id": "c2", "title": "Bolo", "source_ids": ["3"]}),
            DOC.model_copy(update={"id": "c3", "space_key": "RH", "source_ids": ["4"]})]  # fmt: skip
    with patch("src.services.rag.embed_texts", AsyncMock(side_effect=fake_embed)):
        for pid, space, body in pages:
            await rag.ingest_page(ConfluencePage(id=pid, title=pid, space_key=space, body=body))
    for doc in docs:
        await curated.save_curated(doc)
    with patch("src.mcp_server.embed_texts", AsyncMock(side_effect=fake_embed)):
        async with Client(mcp) as client:
            result = await client.call_tool(
                "search_documents", {"space_key": "ENG", "question": "como fazer deploy"}
            )
    found = (result.structured_content or {})["result"]
    assert [d["id"] for d in found] == ["c1", "c2"]
    assert found[0]["similarity"] == 1.0 and "deploy" in found[0]["excerpt"]
