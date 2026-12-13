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

I develop and maintain quicklook as an open-source tool for research and teaching, connecting reusable analysis steps with outputs that support scientific review.

## Approach

The Python pipeline retrieves light curves, removes long-term trends, estimates stellar rotation, and searches for periodic transits. Its command-line interface supports repeatable runs; a web interface makes configuration and result browsing accessible.

<figure>
  <img src="{{ '/img/projects/quicklook-gui.png' | relative_url }}" alt="quicklook web interface showing target configuration, analysis options, and a gallery of diagnostic results" loading="lazy" width="1440" height="1556">
  <figcaption>Actual quicklook interface from the project's documentation. <a href="https://github.com/jpdeleon/quicklook/blob/main/docs/img/ql-gui.png">View the source image</a>.</figcaption>
</figure>

## Result and engineering evidence

The workflow produces diagnostic figures for candidate assessment and exposes analysis settings for reproducibility. A detection is a candidate for further investigation, rather than automatic planet confirmation.

The repository includes documentation, test code, and workflow configuration that reviewers can inspect alongside the implementation.

<div class="portfolio-actions">
  <a class="portfolio-button" href="https://github.com/jpdeleon/quicklook">Source code</a>
  <a class="portfolio-button secondary" href="https://quicklook.readthedocs.io/en/latest/">Documentation</a>
</div>

[Tests](https://github.com/jpdeleon/quicklook/tree/main/tests) · [Research applications]({{ '/research/' | relative_url }})
