# DevInsight

Make public GitHub profile and repository metadata easier to explore.

## Overview and existing setup

React and TypeScript dashboard using the public GitHub REST API. Search usernames, inspect profile counts, sort public repositories, and visualize primary language distribution. Monochrome CSS 3D globe and persistent light/dark mode.

Run `npm install`, `npm run dev`, `npm run build`. Deploy using Vercel Vite preset. No credentials required.

Scope: up to 100 recently updated owned public repositories; stars, forks and languages refer to that sample. No private data, contribution calendar, or historical activity. Unauthenticated GitHub API limits apply. Globe is decorative, not a geographic activity map.

## Technology stack

React, TypeScript, Vite and public GitHub REST API.

## System architecture

```mermaid
flowchart TD
    N0["Enter GitHub username"] --> N1
    N1["Fetch public profile"] --> N2
    N2["Fetch public repository sample"] --> N3
    N3["Sort and aggregate language counts"] --> N4
    N4["Dashboard visualization"]
```

## Application workflow

```mermaid
flowchart LR
    N0["Search valid public GitHub username"] --> N1
    N1["Load profile and sample repositories"] --> N2
    N2["Inspect stars and forks"] --> N3
    N3["Sort repository results"] --> N4
    N4["Review primary language distribution"]
```

## How to use

1. Search valid public GitHub username.
2. Load profile and sample repositories.
3. Inspect stars and forks.
4. Sort repository results.
5. Review primary language distribution.

## Project structure

```text
devinsight/
├── README.md
├── index.html
├── package.json
├── src
├── tsconfig.json
└── vercel.json
```

## Suggested verification checklist

- [ ] Try an existing public account.
- [ ] Check nonexistent account and API rate limit handling.
- [ ] Compare sample counts to displayed repositories.
- [ ] Run npm run build.

This is a reproducible checklist for local verification; the documentation update does not claim that these tests were executed.

## Repository and portfolio

[Source code](https://github.com/Harsh496-rajput/devinsight) · [Harsh Raj portfolio](https://www.harshrajportfolio.in/)
