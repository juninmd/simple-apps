"""Bad parameters are refused up front, instead of a 202 for work that fails or costs too much."""

from unittest.mock import AsyncMock, patch

import pytest
from fastapi.testclient import TestClient
from pydantic import ValidationError
from typer.testing import CliRunner

from src.cli import app as cli
from src.config import Settings
from src.main import app

client = TestClient(app)
HEADERS = {"X-API-Key": "dummy-api-key"}


@pytest.fixture(autouse=True)
def no_rate_limit():
    app.state.limiter.enabled = False
    yield
    app.state.limiter.enabled = True


@pytest.mark.parametrize(
    "path",
    [
        "/refine/abc",
        "/refine/12%20OR%201",
        "/refine/space/a%20b",
        "/curate/space/a%20b",
        "/curate/space/DOC?threshold=-1",  # would merge the whole space into one document
        "/curate/space/DOC?threshold=0",
        "/curate/space/DOC?threshold=1.5",
        "/curate/space/DOC?threshold=nan",
    ],
)
def test_bad_request_starts_no_work(path):
    with (
        patch("starlette.background.BackgroundTasks.add_task") as queued,
        patch("src.routes.save_job", AsyncMock()) as saved,
    ):
        response = client.post(path, headers=HEADERS)
    assert response.status_code == 422
    assert not queued.called and not saved.called


def test_unknown_doc_status_is_an_error_not_an_empty_list():
    with patch("src.db.curated.list_curated", AsyncMock(return_value=[])) as listed:
        response = client.get("/curate/space/DOC?doc_status=bogus", headers=HEADERS)
        assert response.status_code == 422 and not listed.called
        assert client.get("/curate/space/DOC?doc_status=failed", headers=HEADERS).json()
    listed.assert_awaited_once_with("DOC", "failed")


@pytest.mark.parametrize("path", ["/refine/123456", "/refine/space/~ana.silva", "/curate/space/DOC?threshold=0.5"])
def test_valid_requests_are_accepted(path):
    with (
        patch("starlette.background.BackgroundTasks.add_task") as queued,
        patch("src.routes.save_job", AsyncMock()),
    ):
        assert client.post(path, headers=HEADERS).status_code == 202
    assert queued.called


def test_the_same_limits_hold_for_the_command_line_and_the_settings():
    with patch("src.cli.curate_space", AsyncMock()) as curate:
        result = CliRunner().invoke(cli, ["curate", "DOC", "--threshold", "0.1"])
    assert result.exit_code == 2 and not curate.called
    with pytest.raises(ValidationError, match="DUPLICATE_THRESHOLD"):
        Settings(DUPLICATE_THRESHOLD=0)  # pyright: ignore[reportCallIssue]
