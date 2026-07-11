# Numerical Methods Solver

A web application for solving numerical problems, featuring a **Angular 21** frontend and a **Python Flask** backend. The application provides step-by-step solutions for both linear systems and non-linear equations, along with visual plotting capabilities.

## Features

### 1. Linear System Solver
Solves systems of linear equations using various numerical methods:
- **Direct Methods:**
  - Gauss Elimination
  - Gauss-Jordan Elimination
  - LU Decomposition (Doolittle, Crout, and Cholesky)
- **Iterative Methods:**
  - Jacobi Iteration
  - Gauss-Seidel Iteration

*Features include precision control, scaled partial pivoting, step-by-step walkthroughs, and detection of infinite/inconsistent solutions.*

### 2. Root Finder (Non-linear Equations)
Finds roots of non-linear equations with function plotting:
- **Bracketing Methods:**
  - Bisection
  - False-Position
- **Open Methods:**
  - Fixed Point Iteration
  - Newton-Raphson
  - Modified Newton-Raphson (for multiple roots)
  - Secant Method

## Tech Stack

- **Frontend:** Angular 21, TypeScript, Tailwind CSS
- **Backend:** Python 3, Flask, SymPy, NumPy, Matplotlib

---

## Getting Started

### Prerequisites
- [Node.js](https://nodejs.org/) (v18 or higher recommended)
- [Python 3.10+](https://www.python.org/)

### Setting up the Backend

1. Navigate to the `backend` directory:
   ```bash
   cd backend
   ```
2. (Optional but recommended) Create and activate a virtual environment:
   ```bash
   python -m venv venv
   source venv/bin/activate  # On Windows: venv\Scripts\activate
   ```
3. Install the dependencies:
   ```bash
   pip install -r requirements.txt
   ```
4. Start the backend server:
   ```bash
   python app.py
   ```
   The API will be available at `http://localhost:8080`.

### Setting up the Frontend

1. Navigate to the `frontend` directory:
   ```bash
   cd frontend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the development server:
   ```bash
   ng s
   ```
   The application will be available at `http://localhost:4200`.

## API Endpoints

- `POST /api/solve/linear`: Solves systems of linear equations.
- `POST /api/solve/nonlinear`: Finds roots of non-linear equations.
- `POST /api/plot`: Generates Base64 encoded plots for functions.

## Project Structure

```text
Numerical-Methods-Solver/
├── backend/                  # Python Flask API
│   ├── app.py                # Application entry point
│   ├── linear/               # Linear system algorithms
│   ├── lu/                   # LU decomposition algorithms
│   ├── iterative/            # Iterative algorithms
│   ├── nonlinear/            # Root finding algorithms & plotting
│   ├── scripts/              # Standalone demonstration scripts
│   └── requirements.txt      # Python dependencies
├── frontend/                 # Angular Application
│   ├── src/                  
│   │   ├── app/              # Components (Home, Linear Solver, Root Finder)
│   │   └── styles.css        # Global Tailwind styling
│   └── package.json          # Node dependencies
├── run.sh                    # Convenience script to run the backend
└── README.md                 # Project documentation
```
