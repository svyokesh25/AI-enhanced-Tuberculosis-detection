# AI-enhanced-Tuberculosis-detection

## Project setup

This repository contains the frontend and backend for the AI-enhanced tuberculosis detection system.

### Prerequisites

- Node.js 18+ or 20+
- Python 3.10+ (Windows users should have `python` available)
- Git

### Install dependencies

1. Clone the repository:
   ```bash
   git clone https://github.com/svyokesh25/AI-enhanced-Tuberculosis-detection.git
   cd AI-enhanced-Tuberculosis-detection
   ```

2. Set up Python dependencies:
   ```bash
   python -m venv .venv
   .venv\Scripts\Activate.ps1
   pip install -r requirements.txt
   ```

3. Install frontend dependencies:
   ```bash
   npm install
   ```

### Run the application

Start both backend and frontend together:

```bash
npm run dev
```

Then open:

- Frontend: `http://localhost:5175/`
- Backend: `http://127.0.0.1:5001`

### Troubleshooting

- If `npm install` fails due to peer dependency issues, retry with:
  ```bash
  npm install --legacy-peer-deps
  ```
- On Windows, use `python` instead of `python3` when starting the backend.
