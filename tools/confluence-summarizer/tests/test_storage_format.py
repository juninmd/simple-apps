"""A refined page must go back to Confluence in the format it came from, with its macros."""

from unittest.mock import AsyncMock, patch

import pytest
from fastapi.testclient import TestClient

from src.agents.storage_format import StorageFormatError, check_storage_format
from src.agents.writer import rewrite_content
from src.config import settings
from src.database import init_db, save_job_sync
from src.main import app
from src.models.domain import (
    AnalysisResult,
    ConfluencePage,
    Critique,
    CritiqueSeverity,
    RefinementJob,
    RefinementStatus,
)

CODE = (
    '<ac:structured-macro ac:name="code" ac:schema-version="1">'
    '<ac:parameter ac:name="language">html</ac:parameter>'
    "<ac:plain-text-body><![CDATA[<!DOCTYPE html>\n# not a title & <b>]]></ac:plain-text-body>"
    "</ac:structured-macro>"
)
IMAGE = '<ac:image ac:width="300"><ri:attachment ri:filename="rede.png" /></ac:image>'
PAGE = f"<h1>Deploy</h1><p>Configura&ccedil;&atilde;o&nbsp;antiga &amp; v&aacute;lida</p>{CODE}<p>{IMAGE}</p>"
GOOD = PAGE.replace("antiga", "nova")
MARKDOWN = "# Deploy\n\nConfiguração nova\n\n```html\n<!DOCTYPE html>\n```"
CRITIQUES = AnalysisResult(
    critiques=[Critique(description="old", severity=CritiqueSeverity.LOW, suggestion="new")]
)


async def write(answer: str) -> str:
    with patch("src.agents.writer.generate_response", AsyncMock(return_value=answer)) as llm:
        result = await rewrite_content(PAGE, CRITIQUES, [])
    prompt = llm.call_args.kwargs["system_prompt"]
    assert "storage format" in prompt and "never as Markdown" in prompt
    return result


@pytest.mark.parametrize("answer", [GOOD, f"```xml\n{GOOD}\n```"])
async def test_writer_keeps_valid_storage_format(answer):
    assert await write(answer) == GOOD


@pytest.mark.parametrize(
    ("answer", "reason"),
    [
        (MARKDOWN, "storage format"),
        ("# Deploy\n\nConfiguração nova", "looks like Markdown"),
        ("<h1>Deploy</h1><p>nova", "not valid Confluence storage format"),
        (GOOD.replace(CODE, "<pre>x</pre>"), "dropped macro 'code'"),
        (GOOD.replace(IMAGE, ""), "dropped image 'rede.png'"),
    ],
)
async def test_writer_refuses_answers_that_would_damage_the_page(answer, reason):
    with pytest.raises(StorageFormatError, match=reason):
        await write(answer)


def test_plain_text_original_accepts_plain_text():
    check_storage_format("old text", "new text")


def test_entity_expansion_is_rejected():
    bomb = '<!DOCTYPE x [<!ENTITY a "aaaa"><!ENTITY b "&a;&a;">]><p>&b;</p>'
    with pytest.raises(StorageFormatError):
        check_storage_format("<p>x</p>", bomb)


@pytest.mark.parametrize(("text", "status"), [(MARKDOWN, 400), (GOOD, 200)])
def test_publish_only_sends_storage_format(monkeypatch, tmp_path, text, status):
    monkeypatch.setattr(settings, "DB_PATH", str(tmp_path / "jobs.db"))
    init_db()
    job = RefinementJob(
        id="j", page_id="1", status=RefinementStatus.COMPLETED, original_text=PAGE, refined_text=text
    )
    save_job_sync(job)
    page = ConfluencePage(id="1", title="Deploy", space_key="S", body=PAGE)
    with (
        patch("src.services.confluence.get_page", AsyncMock(return_value=page)),
        patch("src.services.confluence.update_page", AsyncMock()) as update,
    ):
        response = TestClient(app).post("/publish/j", headers={"X-API-Key": "dummy-api-key"})
    assert response.status_code == status
    assert update.called == (status == 200)
    if update.called:
        assert update.call_args.kwargs["body"] == GOOD
