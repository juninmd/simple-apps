"""The key that protects POST /publish must be the operator's own, never one from this repository."""

import re
from pathlib import Path
from unittest.mock import AsyncMock, patch

import pytest
from fastapi.testclient import TestClient

from src.config import settings
from src.main import app


def _start(monkeypatch, key: str) -> None:
    monkeypatch.setattr(settings, "APP_API_KEY", key)
    with (
        patch("src.main.init_db"),
        patch("src.main.init_pg", AsyncMock()),
        patch("src.main.close_pg", AsyncMock()),
        TestClient(app),
    ):
        pass


@pytest.mark.parametrize("key", ["your-app-api-key", "", "  "])
def test_api_does_not_start_with_a_public_or_empty_key(monkeypatch, key):
    with pytest.raises(RuntimeError, match="Choose your own key"):
        _start(monkeypatch, key)


def test_api_starts_with_an_own_key(monkeypatch):
    _start(monkeypatch, "fake-key-0123456789")


def test_env_example_carries_no_usable_key():
    example = Path(".env.example").read_text(encoding="utf-8")
    assert re.search(r"^APP_API_KEY=$", example, re.MULTILINE)


@pytest.mark.parametrize("sent", ["wrong", "ch\u00e1ve".encode("latin-1")])
def test_a_wrong_key_is_a_401_even_with_accents(sent):
    client = TestClient(app, raise_server_exceptions=False)
    assert client.get("/status/x", headers={"X-API-Key": sent}).status_code == 401
