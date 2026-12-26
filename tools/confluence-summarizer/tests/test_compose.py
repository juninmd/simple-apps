"""docker-compose.yml must not publish the database or the model servers to the network."""

import re
from pathlib import Path

COMPOSE = Path("docker-compose.yml").read_text(encoding="utf-8")
PORTS = re.findall(r'ports: \["([^"]+)"\]', COMPOSE)


def test_every_port_is_bound_to_this_machine():
    assert len(PORTS) == COMPOSE.count("ports:") == 3
    assert all(port.startswith("127.0.0.1:") for port in PORTS)


def test_the_local_llm_leaves_port_8000_to_the_api():
    published = [port.split(":")[1] for port in PORTS]
    assert "8000" not in published and len(set(published)) == len(published)
    example = Path(".env.example").read_text(encoding="utf-8")
    llm = re.search(r"^LLM_BASE_URL=http://localhost:(\d+)/v1$", example, re.MULTILINE)
    assert llm and llm.group(1) in published
