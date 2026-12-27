<div align="center">

<img src="frontend/public/logo.svg" alt="Numerical Methods Solver logo" width="64" height="64" />

# Numerical Methods Solver

**Interactive linear system and root-finding calculator**

Full-stack web application for step-by-step numerical analysis built with Angular 21, Tailwind CSS, and Python Flask.

<p>
  <img src="https://img.shields.io/badge/Angular-21-DD0031?style=flat-square&logo=angular&logoColor=white" alt="Angular 21" />
  <img src="https://img.shields.io/badge/TypeScript-5.9-3178C6?style=flat-square&logo=typescript&logoColor=white" alt="TypeScript 5.9" />
  <img src="https://img.shields.io/badge/Tailwind%20CSS-3.4-06B6D4?style=flat-square&logo=tailwindcss&logoColor=white" alt="Tailwind CSS 3.4" />
  <img src="https://img.shields.io/badge/Python-3.10%2B-3776AB?style=flat-square&logo=python&logoColor=white" alt="Python 3.10+" />
  <img src="https://img.shields.io/badge/Flask-3.0-000000?style=flat-square&logo=flask&logoColor=white" alt="Flask 3.0" />
  <img src="https://img.shields.io/badge/SymPy-1.12%2B-3B5526?style=flat-square&logo=sympy&logoColor=white" alt="SymPy" />
  <img src="https://img.shields.io/badge/NumPy-1.26%2B-013243?style=flat-square&logo=numpy&logoColor=white" alt="NumPy" />
  <img src="https://img.shields.io/badge/Matplotlib-3.7%2B-11557C?style=flat-square" alt="Matplotlib" />
</p>

<p>
  <a href="#demo">Demo</a> ·
  <a href="#architecture-and-stack">Architecture</a> ·
  <a href="#supported-methods">Methods</a> ·
  <a href="#quick-start">Quick start</a> ·
  <a href="#api-overview">API</a> ·
  <a href="#scripts-and-verification">Verification</a>
</p>

</div>

Users enter linear systems or non-linear equations through an Angular interface, choose a numerical method and stopping criteria, and inspect step-by-step solver output alongside execution time. The Flask backend runs direct elimination, LU decomposition, iterative linear solvers, and bracketing or open root-finding algorithms, and returns base64-encoded Matplotlib plots for non-linear functions.

## Demo

[Watch the demo video (MP4)](docs/demo.mp4)

Recorded against the live Angular frontend and Flask API (`1280×720`, ~82 s): matrix resizing, Gauss Elimination with step-by-step simulation, LU Decomposition (`doolittle`/`crout`/`cholesky`), Gauss-Seidel iteration with convergence check, Bisection with Matplotlib plotting on `x^3 - x - 2`, Newton-Raphson, and dark mode.

## Architecture and stack

The Angular frontend exposes three routes (`/`, `/linear-solver`, and `/root-finder`) and calls the Flask API over HTTP at `http://localhost:8080/api`. All matrix elimination, factorization, root-finding iterations, symbolic expressions, and plotting run on the Python backend with CORS enabled for local development.

| Layer | Technology |
| :--- | :--- |
| Frontend | Angular 21, TypeScript 5.9, RxJS, Tailwind CSS 3.4 |
| Backend | Python 3.10+, Flask 3.0, Flask-CORS 4.0, Werkzeug 3.0 |
| Math and plotting | SymPy 1.12+, NumPy 1.26+, Matplotlib 3.7+ |

<details>
<summary>Repository layout</summary>

```text
Numerical-Methods-Solver/
├── backend/
│   ├── app.py                   Flask API entry point and CORS setup
│   ├── requirements.txt         Python dependencies
│   ├── linear/                  Gauss elimination, Gauss-Jordan, scaling, solution-type check
│   ├── lu/                      Doolittle, Crout, and Cholesky LU decomposition solvers
│   ├── iterative/               Jacobi and Gauss-Seidel iterative solvers (numeric and symbolic)
│   ├── nonlinear/               Root-finding solvers, examples, and Matplotlib plotter
│   └── scripts/                 Standalone CLI demos (Doolittle, Gauss, Gauss-Jordan)
├── docs/
│   └── demo.mp4                 Walkthrough demo video (1280×720, H.264)
└── frontend/
    ├── package.json             Angular scripts and dependencies
    ├── tailwind.config.js       Tailwind CSS configuration
    ├── public/
    │   ├── favicon.ico          App icon
    │   └── logo.svg             Project logo
    └── src/app/
        ├── app.routes.ts        Client routes (/, /linear-solver, /root-finder)
        ├── components/          Home, linear solver, root finder, and theme toggle
        └── services/            API client and theme service
```

</details>

## Supported methods

### Linear system solver (`/linear-solver`)

Supports configurable precision, optional step-by-step output, and solution-type classification (`Unique Solution exists`, `INCONSISTENT`, or `INFINITE NUMBER OF SOLUTIONS`) before running direct or factorization solvers.

| Category | Method | API `method` value | Notes |
| :--- | :--- | :--- | :--- |
| Direct | Gauss Elimination | `gauss-elimination` | Optional scaled partial pivoting (`scaling: true`) |
| Direct | Gauss-Jordan Elimination | `gauss-jordan` | Optional scaled partial pivoting (`scaling: true`) |
| Direct | LU Decomposition | `lu-decomposition` | `luForm`: `doolittle`, `crout`, or `cholesky` |
| Iterative | Jacobi Iteration | `jacobi` | Supports `initialGuess`, `tolerance`, `maxIterations`, and symbolic mode |
| Iterative | Gauss-Seidel Iteration | `gauss-seidel` | Supports `initialGuess`, `tolerance`, `maxIterations`, and symbolic mode |

### Root finder (`/root-finder`)

Parses expressions using `^` converted to `**` on the backend, tracks iterations, relative approximate error, and significant figures, and generates base64 plots via Matplotlib.

| Category | Method | API `method` value | Required inputs |
| :--- | :--- | :--- | :--- |
| Bracketing | Bisection | `bisection` | `equation`, `xLower`, `xUpper` |
| Bracketing | False-Position | `false-position` | `equation`, `xLower`, `xUpper` |
| Open | Fixed Point Iteration | `fixed-point` | `gEquation`, `x0` (validated against `equation`) |
| Open | Newton-Raphson | `newton` | `equation`, `x0` |
| Open | Modified Newton-Raphson | `modified-newton` | `equation`, `x0`, optional `multiplicity` |
| Open | Secant | `secant` | `equation`, `x0`, `x1` |

## Quick start

Prerequisites: Node.js 18+ with npm, and Python 3.10+.

### 1. Backend server

```bash
cd backend
python -m venv venv
source venv/bin/activate  # On Windows: venv\Scripts\activate
pip install -r requirements.txt
python app.py
```

The Flask server listens on `http://0.0.0.0:8080` with `debug=True`.

### 2. Frontend app

```bash
cd frontend
npm ci
npm start
```

| Service | Local URL |
| :--- | :--- |
| Frontend dev server | `http://localhost:4200` |
| Backend API base URL | `http://localhost:8080/api` |

`frontend/src/app/services/api.service.ts` currently targets `http://localhost:8080/api` directly.

## API overview

All endpoints accept and return JSON.

| Endpoint | Purpose | Key request fields | Key response fields |
| :--- | :--- | :--- | :--- |
| `POST /api/solve/linear` | Solve a linear system | `method`, `matrix`, `constants`, `precision`, `scaling`, `luForm`, `initialGuess`, `maxIterations`, `tolerance`, `stepByStep`, `symbolic` | `solution`, `executionTime`, `steps`, `message`, optional `iterations` |
| `POST /api/solve/nonlinear` | Find a root of a non-linear equation | `method`, `equation`, `gEquation`, `xLower`, `xUpper`, `x0`, `x1`, `multiplicity`, `precision`, `eps`, `maxIterations`, `stepByStep` | `root`, `iterations`, `approximateError`, `significantFigures`, `executionTime`, `steps`, `message` |
| `POST /api/plot` | Render a Matplotlib plot as base64 | `method`, `equation`, `gEquation` (uses `gEquation` for `fixed-point`) | `plotImage` |

Validation errors return HTTP `400` with an `error` message (for example, invalid number formats, unsupported methods, or an invalid `g(x)` in fixed-point iteration). Unexpected solver failures return HTTP `500`.

## Scripts and verification

Standalone backend scripts can be run directly from `backend/` with the virtual environment active:

```bash
cd backend
python scripts/gauss_elimination_demo.py
python scripts/gauss_jordan_demo.py
python scripts/doolittle_standalone.py
```

Frontend build and test commands (run from `frontend/`):

```bash
cd frontend
npm run build
npm test
```
