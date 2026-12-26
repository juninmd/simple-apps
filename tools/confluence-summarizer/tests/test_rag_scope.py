"""What the agents get as context: scoped to the space of the page, never the page itself."""

from unittest.mock import AsyncMock, patch

from src.models.domain import (
    AnalysisResult,
    ConfluencePage,
    RefinementJob,
    RefinementStatus,
)
from src.services import rag
from src.tasks import _perform_refinement


class FakeRedis:
    def __init__(self):
        self.data: dict[str, str] = {}

    async def get(self, key):
        return self.data.get(key)

    async def setex(self, key, _ttl, value):
        self.data[key] = value


async def test_refinement_asks_for_context_of_the_same_space_without_the_page():
    job = RefinementJob(id="j", page_id="7", status=RefinementStatus.PENDING)
    page = ConfluencePage(id="7", title="T", space_key="ENG", body="Text")
    with (
        patch("src.services.rag.query_context", AsyncMock(return_value=[])) as query,
        patch(
            "src.agents.analyst.analyze_content",
            AsyncMock(return_value=AnalysisResult(critiques=[])),
        ),
        patch("src.tasks.save_job", AsyncMock()),
    ):
        await _perform_refinement(job, page)
    assert query.call_args.kwargs["space_key"] == "ENG"
    assert query.call_args.kwargs["exclude_page_id"] == "7"


async def test_cached_context_of_one_space_is_not_served_to_another():
    search = AsyncMock(side_effect=lambda _q, _n, space, _page: [f"text of {space}"])
    with (
        patch("src.services.rag._get_redis", return_value=FakeRedis()),
        patch("src.services.rag._query_context", search),
    ):
        assert await rag.query_context("q", space_key="ENG") == ["text of ENG"]
        assert await rag.query_context("q", space_key="RH") == ["text of RH"]
        assert await rag.query_context("q", space_key="ENG") == ["text of ENG"]
    assert search.await_count == 2


async def test_empty_result_does_not_hide_pages_indexed_later():
    search = AsyncMock(side_effect=[[], ["indexed a minute later"]])
    with (
        patch("src.services.rag._get_redis", return_value=FakeRedis()),
        patch("src.services.rag._query_context", search),
    ):
        assert await rag.query_context("q") == []
        assert await rag.query_context("q") == ["indexed a minute later"]
