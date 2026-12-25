# Mengo Chamber of Commerce

A responsive institutional web platform presenting the Chamber's work and the economic, business and cultural context of Buganda.

The project includes a Next.js public website, a Django REST API and editorial content for enterprise discovery, commercial centres and institutional information.

## Website sections

| Section | Route |
| --- | --- |
| Home and Chamber overview | `/`, `/about` |
| Leadership, governance and strategy | `/about/leadership`, `/governance`, `/strategy` |
| Membership and service information | `/membership`, `/services` |
| Commercial centres and counties | `/centres` |
| Enterprise discovery | `/businesses/discover` |
| Economy and investment | `/economy`, `/economy/sectors`, `/invest` |
| Kingdom context and heritage | `/kingdom` |
| News, events and contact | `/insights`, `/events-calendar`, `/contact` |

Enterprise discovery filters independently documented public information by name, county and sector. Public-source listings do not imply Chamber membership or endorsement. Member and Secretariat portal previews are not evidence of a functioning production portal.

## Architecture

| Directory | Responsibility |
| --- | --- |
| [app](app/) | Next.js App Router, TypeScript, public pages and interactive interfaces |
| [backend](backend/) | Django REST Framework, data models, API and staff administration |
| [public](public/) | Site branding and public media assets |
| [scripts](scripts/) | Photo audit and asset maintenance tools |
| [docs](docs/) | Implementation status, review notes and image source records |

The frontend uses React, Next.js and TypeScript. The API supports SQLite for local development and PostgreSQL for deployment.

## Local development

Use Node.js 20 and Python 3.12, matching the repository's CI configuration. From the repository root:

```bash
npm install
npm run dev
```

Open http://localhost:3000. To run the API locally, follow the [backend setup guide](backend/README.md) and point the frontend's local environment to the local API. Use only fictional development data; do not submit personal or business records through a demonstration interface.

## Verification

```bash
npm run check:photos
npm run build
```

The [GitHub Actions workflow](.github/workflows/ci.yml) also creates disposable database tables, runs Django checks and tests. The photo audit is a structural check and is not publication permission or a visual browser review.

## Deployment and content boundaries

This repository is an implementation in progress. Some public pages use curated content and portal previews; live backend connectivity, submission processing, privacy approval and authorized contact information must be verified separately before collecting personal information or payments. Confirm real membership, opportunity, directory and institutional records with authorized stakeholders. Use source attribution and approved publication rights for photographs and logos; see [image sources](docs/image-sources.md).

For implementation and deployment context, read the [implementation status](docs/implementation-status.md), [board-readiness review](docs/board-readiness-review.md), [API guide](backend/README.md) and [repository deployment configuration](docs/vercel-services.md). Historical review notes describe their recorded date and are not proof of the present live deployment.
