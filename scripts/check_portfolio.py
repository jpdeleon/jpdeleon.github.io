#!/usr/bin/env python3
"""Check generated portfolio pages without network access or third-party packages."""
import argparse
from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import unquote, urljoin, urlsplit

PORTFOLIO_ROUTES = (
    "/", "/research/", "/software/", "/projects/", "/talks/", "/cv/", "/publications/",
    "/projects/quicklook/", "/projects/muscatdb/", "/projects/congress/",
    "/projects/su-aur-imaging/",
)
RESOURCE_ROUTES = ("/teaching/", "/guide/", "/gallery/", "/blog/", "/search/", "/tags/")


class Page(HTMLParser):
    def __init__(self, path):
        super().__init__(convert_charrefs=True)
        self.ids = set()
        self.links = []
        self.images = []
        self.meta = {}
        self.canonical = None
        self.h1_count = 0
        self.feed(path.read_text(encoding="utf-8"))

    def handle_starttag(self, tag, attrs):
        attrs = dict(attrs)
        if "id" in attrs:
            self.ids.add(attrs["id"])
        if tag == "h1":
            self.h1_count += 1
        if tag == "a" and attrs.get("href"):
            self.links.append(attrs["href"])
        if tag == "img":
            self.images.append(attrs)
        if tag == "link" and attrs.get("rel") == "canonical":
            self.canonical = attrs.get("href")
        if tag == "meta":
            self.meta[attrs.get("name", attrs.get("property"))] = attrs.get("content", "")


def output_file(root, route):
    path = root / unquote(route).lstrip("/")
    return path / "index.html" if path.is_dir() else path


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("site", type=Path, help="Jekyll destination directory")
    args = parser.parse_args()
    root = args.site.resolve()
    errors = []
    cache = {}

    def parsed(path):
        if path not in cache:
            cache[path] = Page(path)
        return cache[path]

    for route in PORTFOLIO_ROUTES + RESOURCE_ROUTES:
        if not output_file(root, route).is_file():
            errors.append(f"Missing route: {route}")

    for route in PORTFOLIO_ROUTES:
        path = output_file(root, route)
        if not path.is_file():
            continue
        page = parsed(path)
        if page.h1_count != 1:
            errors.append(f"{route}: expected one h1, found {page.h1_count}")
        if "main-content" not in page.ids:
            errors.append(f"{route}: missing skip-link target")
        for key in ("description", "og:title", "og:description", "twitter:title", "twitter:description"):
            if not page.meta.get(key, "").strip():
                errors.append(f"{route}: missing {key}")
        if page.meta.get("description") != page.meta.get("og:description"):
            errors.append(f"{route}: inconsistent search and sharing descriptions")
        expected_canonical = "https://jpdeleon.github.io" + route
        if page.canonical != expected_canonical:
            errors.append(f"{route}: unexpected canonical {page.canonical!r}")
        for img in page.images:
            if "alt" not in img:
                errors.append(f"{route}: image without alt: {img.get('src')}")
        targets = page.links + [img.get("src", "") for img in page.images]
        for target in targets:
            parts = urlsplit(target)
            if parts.scheme or parts.netloc or not target:
                continue
            absolute = urlsplit(urljoin(route, target))
            destination = output_file(root, absolute.path)
            if not destination.is_file():
                errors.append(f"{route}: missing local target {target}")
            elif absolute.fragment and destination.suffix == ".html":
                if unquote(absolute.fragment) not in parsed(destination).ids:
                    errors.append(f"{route}: missing anchor {target}")

    if errors:
        raise SystemExit("\n".join(errors))
    print(f"Passed: {len(PORTFOLIO_ROUTES)} portfolio pages, {len(RESOURCE_ROUTES)} preserved resource routes, local links/anchors, image alternatives, and metadata.")


if __name__ == "__main__":
    main()
