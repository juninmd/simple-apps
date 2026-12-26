"""Confluence Cloud answers 429 with the seconds to wait; asking sooner only burns the attempts."""

import httpx
import pytest
import respx

from src.services import confluence, confluence_backup

PAGE = "https://dummy.local/wiki/rest/api/content/1"
ATTACHMENT = "https://dummy.local/wiki/download/a.png"


@pytest.fixture(autouse=True)
async def waits(monkeypatch):
    waited: list[float] = []

    async def sleep(seconds):
        waited.append(float(seconds))

    monkeypatch.setattr(confluence._get_json.retry, "sleep", sleep)
    monkeypatch.setattr(confluence_backup.download.retry, "sleep", sleep)
    await confluence.close_client()
    await confluence.init_client()
    yield waited
    await confluence.close_client()


def busy(retry_after: str | None, status: int = 429) -> httpx.Response:
    return httpx.Response(status, headers={"Retry-After": retry_after} if retry_after else {})


@respx.mock
@pytest.mark.parametrize(
    ("header", "seconds"),
    [("30", 30.0), ("3600", 60.0), (None, 2.0), ("Wed, 21 Oct 2026 07:28:00 GMT", 2.0)],
)
async def test_page_read_waits_what_confluence_asked(waits, header, seconds):
    page = httpx.Response(200, json={"id": "1", "title": "T"})
    respx.get(url__startswith=PAGE).mock(side_effect=[busy(header), page])
    assert (await confluence.get_page("1")).title == "T"
    assert waits == [seconds]


@respx.mock
async def test_backup_download_waits_too(waits):
    respx.get(ATTACHMENT).mock(side_effect=[busy("17"), httpx.Response(200, content=b"a")])
    assert await confluence_backup.download("/download/a.png") == b"a"
    assert waits == [17.0]


@respx.mock
async def test_the_last_error_is_the_one_from_confluence():
    respx.get(url__startswith=PAGE).mock(return_value=busy(None, status=503))
    with pytest.raises(httpx.HTTPStatusError, match="503"):
        await confluence.get_page("1")
