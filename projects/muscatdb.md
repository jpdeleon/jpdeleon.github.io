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

At the University of Tokyo, I coordinate MuSCAT4 observations, oversee data reduction, and maintain analysis workflows. I am the lead developer of muscatdb, which the MuSCAT team develops collaboratively. Instrument construction and scientific follow-up are team efforts.

## Approach

muscatdb is a web application that links observing plans, incoming data, photometry, transit modeling, and timing analysis. Specialized external packages perform the scientific calculations; the application stores their inputs, runs them as background jobs, and renders their outputs.

<figure>
  <img src="{{ '/img/projects/muscat-workflow.svg' | relative_url }}" alt="Plan observations, process images and model light curves, then review results to refine future observations" loading="lazy" width="720" height="470">
  <figcaption>Workflow overview based on the project's documented architecture; this diagram is not an application screenshot. The application holds collaboration data, so screenshots are not published here.</figcaption>
</figure>

### Architecture and technical decisions

- **Server-rendered web application.** A Python FastAPI application renders pages with Jinja templates, keeping the interface simple to deploy and maintain for a small research group.
- **Science engines kept separate.** Photometry, transit fitting, and timing-variation fitting run in external packages, each pinned to an exact version in its own environment. Upgrading an engine is an explicit deployment step, and earlier results remain comparable.
- **Background jobs with limits.** Long analyses run as background jobs with concurrency limits. For larger deployments, a PostgreSQL-backed queue distributes work, including telescope-archive downloads, across worker machines.
- **Shareable, reproducible views.** Workflow pages save their configuration and selections as shareable view states, so collaborators can review and reproduce the same result.
- **Scheduling support.** Transit predictions from saved fits feed Las Cumbres Observatory scheduling, with optional field-of-view and exposure-time optimization.

### Testing and maintenance

The repository has about 4,000 test functions across nearly 200 test modules. Continuous integration lints the code and runs the suite on Python 3.12 and 3.13, including browser tests with Playwright and a separate PostgreSQL job.

## Result and engineering evidence

The project brings observing information and analysis outputs into a shared workflow used by the MuSCAT team. Saved views and job records support review and reproducibility. Its public repository provides the implementation, documentation, and tests for technical assessment.

<div class="portfolio-actions">
  <a class="portfolio-button" href="https://github.com/muscat-team/muscatdb">Source &amp; documentation</a>
  <a class="portfolio-button secondary" href="{{ '/research/' | relative_url }}">Scientific context</a>
</div>
