from typing import List

from src.agents.common import generate_response
from src.agents.storage_format import check_storage_format, strip_fence
from src.models.domain import AnalysisResult


async def rewrite_content(
    original_text: str, critiques: AnalysisResult, context: List[str]
) -> str:
    """Rewrite the content based on critiques and context.

    Args:
        original_text (str): The original Confluence documentation text.
        critiques (AnalysisResult): The critiques provided by the Analyst Agent.
        context (List[str]): Context text retrieved from the vector database.

    Returns:
        str: The rewritten page in Confluence storage format, ready to publish.

    Raises:
        ValueError: If the answer is empty, is not storage format or lost a macro or image.
    """

    system_prompt = (
        "You are a Writer Agent. Your task is to rewrite the provided Confluence documentation "
        "incorporating the provided critiques and ensuring it is consistent with the provided context. "
        "The document is in Confluence storage format (XHTML). Answer in the same format, as "
        "well-formed XHTML and never as Markdown. Copy every <ac:...> and <ri:...> element "
        "(macros, images, links) unchanged. "
        "Return ONLY the rewritten document, without any introductory or concluding remarks."
    )

    critiques_str = "\n".join(
        [
            f"- {c.severity.upper()}: {c.description} -> Suggestion: {c.suggestion}"
            for c in critiques.critiques
        ]
    )

    context_str = "\n".join(
        [f"Context Block {i + 1}: {ctx}" for i, ctx in enumerate(context)]
    )

    prompt = (
        f"Original Text:\n{original_text}\n\n"
        f"Critiques from Analyst:\n{critiques_str}\n\n"
        f"Context from RAG:\n{context_str}\n\n"
        "Please rewrite the document."
    )

    response = await generate_response(prompt=prompt, system_prompt=system_prompt)
    if not response:
        raise ValueError("Writer agent returned an empty response.")
    rewritten = strip_fence(response)
    check_storage_format(original_text, rewritten)
    return rewritten
