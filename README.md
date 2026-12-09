# DevOps Project

A minimal Node.js HTTP app with two endpoints:

- `/` - returns a plain-text message
- `/health` - returns `{"status":"ok"}`

## Run

```bash
npm start
```

The app runs on `http://localhost:3000`.

## Run with Docker

Build the image and start the app:

```bash
docker build -t devops-project:v1 .
docker run --rm -p 3000:3000 devops-project:v1
```

Check `http://localhost:3000/health` for `{"status":"ok"}`.

## Run with Docker Compose

Copy `.env.example` to `.env`, then change `DB_PASSWORD` to a local development
password. `.env` is ignored by Git and Docker. Start the app and Postgres:

```bash
docker compose up -d --build
```

The app is available at `http://localhost:3000`, and the database hostname on
the Compose network is `db`. The database service and `pgdata` volume are
scaffolding only; the app does not connect to Postgres yet. The sample password
is for local development only and must not be used in production.

Stop the services with `docker compose down`; add `-v` to also delete the
database volume and its data.

## CI

GitHub Actions runs the tests and builds the Docker image for pull requests
targeting `main` and pushes to `main`. It does not publish the image or require
deployment credentials.
