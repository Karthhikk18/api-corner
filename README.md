# API Corner

API Corner is a developer-facing API marketplace and browser playground built with React and Express. It combines API directory pages, authentication and a set of example endpoints that return sample or simulated data.

> **Important:** Several public endpoints are explicitly mock/demo implementations. Their responses are useful for UI and API exploration; they are not live weather, threat-intelligence, blockchain, code-execution, image-generation, or LLM services.

## Features

- **API directory:** Browse API listings and open individual API detail pages.
- **Interactive playground:** Explore endpoint parameters and JSON responses.
- **Authentication:** Email/password signup and login with bcrypt password hashing and JWT-based sessions.
- **User dashboard:** Access authenticated application views.
- **Example endpoints:** Weather-like, quotes, users, AI-text, code-execution, security, ROI, image, blockchain, and Study Buddy-style demo endpoints.
- **Presentation generator:** Generate the repository's PowerPoint deck with the included Node script.

## Architecture

```mermaid
flowchart LR
    Browser[React + Vite Client] --> Express[Express Server]
    Express --> Auth[Authentication Routes]
    Express --> Directory[API Directory Routes]
    Express --> Public[Demo API Routes]
    Express --> History[History Routes]
    Auth --> Store[(Configured User Store)]
    Directory --> Catalog[API Listing Data]
```

## Technology stack

- **Frontend:** React, React Router, Vite, Lucide React
- **Backend:** Node.js, Express
- **Authentication:** bcryptjs, jsonwebtoken
- **Configuration:** dotenv
- **Persistence:** MongoDB integration with a local fallback, depending on server configuration
- **Presentation generation:** pptxgenjs

## Getting started

### Prerequisites

- Node.js (use a current supported LTS release)
- npm

### Install dependencies

From the repository root:

```bash
npm install
npm install --prefix server
npm install --prefix Client
```

### Configure the backend

Create `server/.env` from the example:

```bash
cp server/.env.example server/.env
```

Set a unique, high-entropy `JWT_SECRET`. If you use MongoDB, configure `MONGODB_URI` as well. Never commit the populated environment file.

### Run the application

Build the frontend and start the Express server from the repository root:

```bash
npm run build
npm start
```

The server uses port `5000` by default. Set `PORT` to override it.

For frontend development:

```bash
cd Client
npm run dev
```

For backend development:

```bash
cd server
npm run dev
```

## API routes

| Route | Purpose |
|---|---|
| `GET /api/directory` | List API catalog entries |
| `GET /api/directory/:id` | Fetch one catalog entry |
| `POST /api/auth/signup` | Register an account |
| `POST /api/auth/login` | Authenticate and return a JWT |
| `GET /api/auth/me` | Fetch the authenticated user's profile |
| `GET /api/public/*` | Example and simulated public endpoints |
| `/api/history/*` | User history routes |

The public demo endpoints are mounted under `/api/public`. Inspect [server/routes/publicApis.js](server/routes/publicApis.js) for their required query parameters and response shapes.

## PowerPoint generation

```bash
node generate_presentation.js
```

This runs the included `pptxgenjs` presentation generator.

## Production hardening checklist

Before treating this as a production API platform:

- Configure `JWT_SECRET` through the deployment environment.
- Restrict CORS to approved frontend origins.
- Add request validation, rate limiting, and authentication/authorization checks to protected operations.
- Replace simulated endpoint responses with real providers only when integrations are implemented.
- Add automated tests for authentication, API routes, and persistence.
- Confirm database durability and deployment health.

## License

No license file is currently present in this repository. Unless a license is added, standard copyright restrictions apply.
