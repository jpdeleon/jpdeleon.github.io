"""Validate every record before replacing the site's ADS data."""
import json
import sys
from pathlib import Path


def nonempty(value):
    return isinstance(value, str) and bool(value.strip())


def valid(paper):
    if not isinstance(paper, dict):
        return False
    authors = paper.get("authors")
    return (
        all(nonempty(paper.get(key)) for key in ("title", "year", "pub", "url"))
        and paper["url"].startswith("https://ui.adsabs.harvard.edu/abs/")
        and isinstance(authors, list) and authors and all(map(nonempty, authors))
        and type(paper.get("citations")) is int and paper["citations"] >= 0
        and all(paper.get(key) is None or nonempty(paper[key]) for key in ("arxiv", "doi"))
    )


if __name__ == "__main__":
    papers = json.loads(Path(sys.argv[1]).read_text(encoding="utf-8"))
    if not isinstance(papers, list) or not papers:
        sys.exit("Expected a non-empty list of publications")
    for index, paper in enumerate(papers):
        if not valid(paper):
            sys.exit(f"Invalid publication at index {index}")
