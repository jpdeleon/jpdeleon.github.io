---
layout: portfolio
title: quicklook
subtitle: A reusable pipeline for finding transit signals in TESS observations.
eyebrow: Python / Time series / Scientific software
meta-description: How Jerome de Leon develops quicklook to connect TESS data retrieval, transit searches, and diagnostic review.
permalink: /projects/quicklook/
---
[← Software & data]({{ '/software/' | relative_url }})

## Problem

A candidate signal needs to be distinguished from stellar variability and instrumental effects. Repeating that investigation manually makes it difficult to compare targets consistently.

## My role

I created and maintain quicklook as an open-source tool for research and teaching. I am the primary author of the code, documentation, tests, and release process.

## Approach

Given a target name, the Python pipeline downloads a TESS light curve, removes long-term trends, estimates stellar rotation, searches for periodic transits, and summarizes the result in one diagnostic figure. Optional modes search for single transits, transit-timing and transit-duration variations, and planets around eclipsing binaries.

<figure>
  <img src="{{ '/img/projects/quicklook-output.jpg' | relative_url }}" alt="quicklook diagnostic figure for TOI 5963 with the raw and flattened light curve, rotation and transit periodograms, phase-folded transit, sky image, and candidate properties" loading="lazy" width="1200" height="927">
  <figcaption>Actual quicklook output for TOI 5963 (WASP-21), TESS sector 83, from the project's example output. One page shows the detrending, rotation search, transit search, odd/even and secondary-eclipse checks, and nearby stars.</figcaption>
</figure>

### Architecture and technical decisions

- **One command, several interfaces.** A single `quicklook` command (alias `ql`) groups the analysis, result extraction, candidate ranking, and a Flask web interface with a job queue and live progress.
- **Fast, headless-friendly CLI.** Heavy scientific imports load lazily, so help and argument errors return quickly; the pipeline detects a missing display and can run headlessly with `--save`. Data retrieval still requires network access.
- **Swappable detrending.** Detrending uses the wotan library with rotation-aware window tuning, alongside a Gaussian-process mode that fits stellar variability and the transit together.
- **Graceful hardware fallback.** An optional GPU transit search is used when a CUDA device is available, with automatic fallback to the CPU implementation.
- **Downstream-friendly results.** Full transit-search results are saved to HDF5 so candidates can be filtered and ranked across many targets.

<figure>
  <img src="{{ '/img/projects/quicklook-gui.png' | relative_url }}" alt="quicklook web interface showing target configuration, analysis options, and a gallery of diagnostic results" loading="lazy" width="1440" height="1556">
  <figcaption>Actual quicklook web interface from the project's documentation. <a href="https://github.com/jpdeleon/quicklook/blob/main/docs/img/ql-gui.png">View the source image</a>.</figcaption>
</figure>

### Testing and maintenance

The repository has about 890 test functions across 69 test modules. Continuous integration runs them on Ubuntu and macOS with Python 3.10 and 3.12; releases are versioned automatically and published to PyPI as `quicklook-package`. Documentation is built on Read the Docs, and Colab notebooks demonstrate each search mode.

## Result and engineering evidence

The workflow produces diagnostic figures for candidate assessment and exposes analysis settings for reproducibility. A detection is a candidate for further investigation, rather than automatic planet confirmation.

**Public usage, as of 13 December 2026:** 18 releases on PyPI (current version 2.0.0), about 1,070 PyPI downloads in the preceding 30 days ([pypistats](https://pypistats.org/packages/quicklook-package)), and 19 GitHub stars. Download counts include automated installs such as CI, so they indicate activity rather than unique users.

<div class="portfolio-actions">
  <a class="portfolio-button" href="https://github.com/jpdeleon/quicklook">Source code</a>
  <a class="portfolio-button secondary" href="https://quicklook.readthedocs.io/en/latest/">Documentation</a>
</div>

[Tests](https://github.com/jpdeleon/quicklook/tree/main/tests) · [PyPI](https://pypi.org/project/quicklook-package/) · [Research applications]({{ '/research/' | relative_url }})
