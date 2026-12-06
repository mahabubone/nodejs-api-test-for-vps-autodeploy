# Node.js API — VPS Auto Deployment

A lightweight TypeScript + Express.js API server built to demonstrate automated application deployment on a self-managed VPS using **Dokku, Docker, and GitHub Actions**.

This project serves as a practical implementation of a simple but reliable VPS deployment workflow — from writing code and pushing changes to GitHub, to automated testing, building, deployment, and live health verification.

**Live API:** https://mahabubone-nodejsapitest.eu1.netbird.services/

---

## What is this project?

This is a minimal Node.js API server designed as a deployment testing and demonstration project.

The primary goal is not to build a complex API product, but to establish and validate a repeatable deployment system for Node.js applications running on a self-managed Linux VPS.

It demonstrates how a developer can use open-source tools to manage application hosting, deployment automation, reverse proxy routing, and continuous integration without depending on a traditional PaaS platform.

### What is it for?

- Testing Node.js application deployment on a self-managed VPS.
- Establishing a reusable Dokku-based deployment workflow.
- Demonstrating automated CI/CD with GitHub Actions.
- Validating application builds and tests before production deployment.
- Experimenting with containerized application hosting.
- Building a foundation for deploying future Node.js and TypeScript projects.

## Tech Stack

| Technology | Purpose |
|---|---|
| Node.js | JavaScript runtime |
| TypeScript | Type-safe application development |
| Express.js | HTTP API framework |
| npm | Dependency management |
| Docker | Container runtime |
| Dokku | Self-hosted application deployment platform |
| GitHub Actions | CI/CD automation |
| Ubuntu Server | VPS operating system |
| NetBird | Secure networking and public reverse proxy |

## System Architecture

The system uses a straightforward deployment architecture.

```text
                Developer
                    |
                    | Git Push
                    v
              GitHub Repository
                    |
                    v
             GitHub Actions
                    |
          +---------+---------+
          |         |         |
       Install   Typecheck   Tests
          |         |         |
          +---------+---------+
                    |
                    v
              Build Validation
                    |
                    v
             SSH Deployment
                    |
                    v
              Dokku on VPS
                    |
              Docker Runtime
                    |
                    v
              Express API
                    |
                    v
             Dokku Nginx Proxy
                    |
                    v
             NetBird Reverse Proxy
                    |
                    v
               Public HTTPS
```

### Deployment Infrastructure

The application runs on an Ubuntu VPS using Dokku.

- **Dokku:** Manages application deployment, build processes, containers, and routing.
- **Docker:** Runs the application inside containers.
- **Nginx:** Handles application-level HTTP reverse proxy routing through Dokku.
- **NetBird:** Provides public HTTPS access through a NetBird Reverse Proxy subdomain.
- **GitHub Actions:** Automates testing, build validation, and deployment.

The application does not require a separately managed Nginx installation or a custom deployment orchestrator.

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/` | Root endpoint; basic API response |
| GET | `/health` | Application health check |
| POST | `/echo` | Echo endpoint for request testing |

### Example requests

**Root endpoint**

```bash
curl https://mahabubone-nodejsapitest.eu1.netbird.services/
```

**Health check**

```bash
curl https://mahabubone-nodejsapitest.eu1.netbird.services/health
```

**Echo endpoint**

```bash
curl -X POST \
  https://mahabubone-nodejsapitest.eu1.netbird.services/echo \
  -H "Content-Type: application/json" \
  -d '{"message":"Hello from API"}'
```

## Local Development

### Prerequisites

- Node.js 24+
- npm
- Git

### Clone the repository

```bash
git clone https://github.com/mahabubone/nodejs-api-test-for-vps-autodeploy.git

cd nodejs-api-test-for-vps-autodeploy
```

### Install dependencies

```bash
npm install
```

### Run in development

```bash
npm run dev
```

### Typecheck

```bash
npm run typecheck
```

### Run tests

```bash
npm test
```

### Build

```bash
npm run build
```

### Start production build

```bash
npm start
```

The server uses the `PORT` environment variable when provided by the hosting platform and listens on `0.0.0.0`.

## CI/CD Pipeline

This repository uses GitHub Actions to automate application validation and deployment.

Workflow location:

```text
.github/workflows/deploy.yml
```

### Deployment workflow

When source-code changes are pushed to the `main` branch:

1. GitHub Actions checks out the repository.
2. Node.js environment is initialized.
3. Dependencies are installed using `npm ci`.
4. TypeScript type checking is executed.
5. Automated tests are executed.
6. The application is built.
7. GitHub Actions authenticates with the VPS using SSH.
8. Source code is pushed to the Dokku Git remote.
9. Dokku builds and deploys the application.
10. A live API health check verifies the deployment.

### Path-based workflow triggering

The workflow uses path filters to avoid unnecessary deployments.

| File changes | CI/CD |
|---|---|
| `.ts`, `.tsx`, `.js`, `.jsx` | Trigger |
| `package.json` | Trigger |
| `package-lock.json` | Trigger |
| `tsconfig*.json` | Trigger |
| `app.json`, `Procfile` | Trigger |
| Markdown documentation | Ignore |
| `LICENSE` | Ignore |

Manual workflow execution is also supported through GitHub Actions.

### Required GitHub Secrets

Configure these repository secrets:

| Secret | Description |
|---|---|
| `DOKKU_HOST` | VPS public IP address |
| `DOKKU_SSH_PRIVATE_KEY` | Private SSH key authorized by Dokku |

Never commit private keys or deployment credentials to the repository.

## Deployment

The application is deployed to a self-managed VPS using Dokku.

Current deployment configuration:

| Component | Configuration |
|---|---|
| Application | `nodejs-api-test` |
| Deployment branch | `main` |
| Deployment platform | Dokku |
| Runtime | Node.js |
| Process | Web |
| Application port | `5000` |
| Public access | NetBird Reverse Proxy |

### Deployment URL

https://mahabubone-nodejsapitest.eu1.netbird.services/

## Project Scope

This project is intentionally kept small.

It is a practical infrastructure and deployment experiment rather than a full-fledged production API product.

The focus is on understanding and implementing:

- Self-hosted application deployment.
- Container-based application runtime.
- Automated CI/CD pipelines.
- SSH-based deployment.
- Application health verification.
- Reverse proxy and public service exposure.
- Resource-conscious VPS operations.

## Future Improvements

Potential improvements include:

- Deployment rollback strategy.
- Better application health checks through Dokku.
- Deployment notifications.
- Structured logging and monitoring.
- Automated deployment status reporting.
- Reusable deployment templates for other Node.js projects.

## License

See the [LICENSE](LICENSE) file for licensing information.

---

**Built as a practical VPS deployment and CI/CD engineering project.**

GitHub: [mahabubone/nodejs-api-test-for-vps-autodeploy](https://github.com/mahabubone/nodejs-api-test-for-vps-autodeploy)

