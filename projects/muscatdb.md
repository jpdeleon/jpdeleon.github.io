---
layout: portfolio
title: MuSCAT & muscatdb
subtitle: Connecting observing operations with reproducible analysis.
eyebrow: Scientific workflows / Web applications / Collaboration
meta-description: Jerome de Leon's MuSCAT observing and analysis work, with the muscatdb project connecting planning, data processing, and review.
permalink: /projects/muscatdb/
---
[← Software & data]({{ '/software/' | relative_url }})

## Problem

Exoplanet follow-up connects telescope scheduling, image processing, model fitting, and team review. Keeping those stages connected helps collaborators trace results back to observations.

## My role

At the University of Tokyo, I coordinate MuSCAT4 observations, oversee data reduction, and maintain analysis workflows. I also develop open-source tools including muscatdb. Instrument construction and scientific follow-up are collaborative efforts.

## Approach

muscatdb combines a database and web interface with background analysis jobs. It links observing plans, incoming data, photometry, transit modeling, and timing analysis. Specialized external packages perform the scientific calculations; the application orchestrates their inputs and outputs.

<figure>
  <img src="{{ '/img/projects/muscat-workflow.svg' | relative_url }}" alt="Plan observations, process images and model light curves, then review results to refine future observations" loading="lazy" width="720" height="470">
  <figcaption>Workflow overview based on the project's documented architecture; this diagram is not an application screenshot.</figcaption>
</figure>

## Result and engineering evidence

The project brings observing information and analysis outputs into a shared workflow. Saved views and job records support review and reproducibility. Its public repository provides implementation, documentation, and tests for technical assessment.

<div class="portfolio-actions">
  <a class="portfolio-button" href="https://github.com/muscat-team/muscatdb">Source &amp; documentation</a>
  <a class="portfolio-button secondary" href="{{ '/research/' | relative_url }}">Scientific context</a>
</div>
