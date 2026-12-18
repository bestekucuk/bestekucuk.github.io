# Beste Küçük · Portfolio

![Pixel art to Project stories](docs/project-cover.svg)

![JavaScript](https://img.shields.io/badge/JavaScript-f6cde6?style=flat) ![Canvas](https://img.shields.io/badge/Canvas-f6cde6?style=flat) ![CSS](https://img.shields.io/badge/CSS-f6cde6?style=flat)

A personal portfolio for exploring backend systems, AI projects and research through a pixel-art interface. The site combines hand-written project stories with cards I approve in a separate repository.

[Visit bestekucuk.dev](https://bestekucuk.dev/) · [Portfolio AI Agent](https://github.com/bestekucuk/portfolio-ai-agent) · [Project data](assets/js/content.js)

## How the page loads

```mermaid
flowchart LR
    A[Local content] --> B[Initial page]
    C[Reviewed JSON feed] --> D[Validate and merge]
    B --> D
    D --> E[Projects and AI Lab]
```

[main.js](assets/js/main.js) sets up navigation and [pixels.js](assets/js/pixels.js) draws the landscape, title and robot. [projects.js](assets/js/projects.js) renders bundled content first. It fetches the public feed with a 4.5-second timeout and matches entries by repository URL. If the request fails, visitors can still browse the initial page.

## Run locally

Serve the repository root over HTTP so absolute asset paths and ES modules resolve correctly.

```sh
python3 -m http.server 8000 --bind 127.0.0.1
```

Open [localhost:8000](http://localhost:8000/). Try **Projects** and **AI Lab**, then block the feed request in browser developer tools and reload to check the fallback. The old [portfolio path](portfolio/index.html) redirects to the live site.

## Research preview

![Observed and forecast passenger counts from the bus study](assets/img/forecast.png)

The [bus study](assets/js/bus-study.js) pairs a route visualization with a passenger forecast. Compare the observed and predicted curves at peak hours to see where the model misses demand.

## Updating the site

| Change | File |
| --- | --- |
| Edit the introduction or page structure | [index.html](index.html) |
| Change typography and layout | [style.css](assets/css/style.css) |
| Edit local cards and fallback content | [content.js](assets/js/content.js) |
| Publish an approved card | [Agent publishing guide](https://github.com/bestekucuk/portfolio-ai-agent#my-morning-checklist) |

## Proposed next steps

- Add a browser test for an unavailable feed and a duplicate repository URL.
- Check keyboard navigation and focus restoration across project dialogs.
