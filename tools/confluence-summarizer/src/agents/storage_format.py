"""Checks that text sent to Confluence is still storage format (XHTML with ac:/ri: macros)."""

import html
import re
import xml.etree.ElementTree as ET  # nosec B405
from collections import Counter

_NAMESPACES = {"ac": "urn:ac", "ri": "urn:ri", "at": "urn:at"}
_AC, _RI = "{urn:ac}", "{urn:ri}"
_XML_ENTITIES = {"amp", "lt", "gt", "quot", "apos"}
_FENCE = re.compile(r"^```\w*\n(.*)\n```$", re.DOTALL)


class StorageFormatError(ValueError):
    """The text would lose content or break the page if it were published."""


def strip_fence(text: str) -> str:
    """Drop a Markdown code fence around the whole answer (models add one out of habit)."""
    match = _FENCE.match(text.strip())
    return match.group(1).strip() if match else text.strip()


def _parse(text: str) -> ET.Element:
    def entity(match: re.Match[str]) -> str:
        # &nbsp; or &eacute; are valid in storage format but unknown to an XML parser
        name = match.group(1)
        return match.group(0) if name in _XML_ENTITIES else html.unescape(match.group(0))

    body = re.sub(r"&([A-Za-z][A-Za-z0-9]*);", entity, text)
    declared = " ".join(f'xmlns:{p}="{uri}"' for p, uri in _NAMESPACES.items())
    try:
        # Safe with the stdlib parser: inside <root> a DOCTYPE is a syntax error, so the
        # document cannot declare entities and expansion attacks cannot start.
        return ET.fromstring(f"<root {declared}>{body}</root>")  # nosec B314
    except ET.ParseError as exc:
        raise StorageFormatError(f"not valid Confluence storage format: {exc}") from exc


def _has_loose_text(root: ET.Element) -> bool:
    return any((text or "").strip() for text in [root.text, *(e.tail for e in root)])


def _macros_and_images(root: ET.Element) -> Counter[str]:
    found: Counter[str] = Counter()
    for macro in root.iter(f"{_AC}structured-macro"):
        found[f"macro '{macro.get(f'{_AC}name', '?')}'"] += 1
    for image in root.iter(f"{_AC}image"):
        source = next(iter(image), None)
        name = "" if source is None else source.get(f"{_RI}filename") or source.get(f"{_RI}value")
        found[f"image '{name or '?'}'"] += 1
    return found


def check_storage_format(original: str, rewritten: str) -> None:
    """Raise StorageFormatError unless `rewritten` can replace `original` without losing content."""
    before, after = _parse(original), _parse(rewritten)
    if _has_loose_text(after) and not _has_loose_text(before):
        raise StorageFormatError("text outside any element: looks like Markdown, not storage format")
    lost = _macros_and_images(before) - _macros_and_images(after)
    if lost:
        raise StorageFormatError(f"rewrite dropped {', '.join(sorted(lost))}")
