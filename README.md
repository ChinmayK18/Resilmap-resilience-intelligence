# ResilMap

ResilMap is a Mumbai infrastructure resilience dashboard. It combines a map of infrastructure assets with hazard scenarios, asset risk estimates, historical ML insights, dependency information, and cascading-impact simulations. The frontend is a React application; the API and data services are built with FastAPI.

## What it includes

- Interactive map and dashboard for hospitals, power stations, and substations.
- Heat, flood, and geomagnetic hazard scenarios with risk summaries and alerts.
- Live weather hazard scoring, ML anomaly and risk results, and asset risk explanations.
- Infrastructure dependencies, cascade simulations, intervention planning, and crisis briefings.
- Email/password authentication and optional Google sign-in, backed by PostgreSQL.

The API reads prepared datasets under `data/`. The ML and simulation outputs are precomputed; the API does not train models on each request. The frontend and backend can be developed independently, but the dashboard needs the API and its data files to show live project data.

## Project layout

```text
backend/       FastAPI routes, services, risk engine, and authentication
frontend/      React + Vite dashboard and map
data/          Raw, normalized, and processed datasets and run outputs
ml/            Data preparation and ML pipeline scripts
simulation/    Dependency and cascade simulation code
scripts/       Data normalization, hazard fixture, and demo utilities
tests/         Backend and end-to-end test scripts
```

## Requirements

- Python 3.11 or later (see `.python-version`)
- Node.js and npm
- PostgreSQL for account registration, sign-in, and password reset

## Run locally

### 1. Configure the backend

From the repository root, create your local environment file from the template:

```powershell
Copy-Item .env.example .env
```

Set `DATABASE_URL` to your local PostgreSQL database. Set a local `SECRET_KEY` (at least 32 characters is required in production). `GOOGLE_CLIENT_ID`, `GOOGLE_CLIENT_SECRET`, and SMTP settings are optional; Google sign-in and password reset email need their respective provider settings.

Create and activate a virtual environment, then install the Python packages:

```powershell
py -m venv .venv
.\.venv\Scripts\Activate.ps1
python -m pip install -r requirements.txt
```

Apply the authentication database migration, then start the API:

```powershell
alembic -c backend/alembic.ini upgrade head
python -m uvicorn backend.main:app --reload --port 8001
```

The API will be available at <http://localhost:8001>; interactive API documentation is at <http://localhost:8001/docs>. The health endpoint is <http://localhost:8001/health>.

### 2. Configure and run the frontend

In another terminal:

```powershell
cd frontend
npm install
```

Create `frontend/.env.local` with the backend origin:

```dotenv
VITE_API_URL=http://localhost:8001
```

Then start Vite:

```powershell
npm run dev
```

Open the URL Vite prints (normally <http://localhost:5173>). The API URL is configured in one place through `VITE_API_URL`; the frontend defaults to `http://localhost:8000` if it is unset.

## Useful commands

Run a production frontend build from `frontend/`:

```powershell
npm run build
```

Run the demo rehearsal from the repository root:

```powershell
python scripts/rehearse_demo.py
```

The rehearsal runs offline by default. To exercise a running API over HTTP, pass its base URL:

```powershell
python scripts/rehearse_demo.py --base-url http://127.0.0.1:8001
```

## Configuration and data

- Backend settings and optional provider configuration are listed in [`.env.example`](.env.example). Keep real credentials in your local `.env`; do not commit them.
- Set `FRONTEND_URL` to the frontend origin. Outside production, the API also allows the standard localhost Vite origins. Production requires a PostgreSQL `DATABASE_URL` and a `SECRET_KEY` of at least 32 characters.
- The frontend reads `VITE_API_URL` from `frontend/.env.local`.
- Runtime API data is loaded from the repository's `data/` files. Check `GET /health` if expected datasets are unavailable.
- For raw measurements and intermediate files, see `data/raw/`, `data/normalized/`, and `data/processed/`. Data preparation and ML scripts are in `data/`, `ml/`, and `scripts/`.

## Documentation

- [Frontend API contract](API_for_frontend.md) — routes, request/response shapes, and integration guidance.
- [Authentication setup](backend/auth/README.md) — PostgreSQL, migrations, Google OAuth, SMTP, and deployment settings.
- [Live weather API notes](LIVE_WEATHER_API.md) — live hazard data integration details.

## Tests

The repository includes Python tests in `tests/` and `backend/tests/`. The root test runner is:

```powershell
python tests/run_all.py
```

Authentication tests are documented alongside the auth module and require a test database configuration. Do not point local tests or migrations at a production database.
