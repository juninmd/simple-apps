"""The API key guards endpoints that read and write Confluence, so a public value is refused."""

_EXAMPLE = "your-app-api-key"  # the value .env.example used to carry; anyone can read it


def require_own_key(key: str) -> None:
    """Stop the startup of the API when its key is empty or published in this repository."""
    if key.strip() in ("", _EXAMPLE):
        raise RuntimeError(
            "APP_API_KEY is empty or the example value. Choose your own key, for example with: "
            "python -c 'import secrets; print(secrets.token_urlsafe(32))'"
        )
