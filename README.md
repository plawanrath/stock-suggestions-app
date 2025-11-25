# Stock Suggestions App

A web application and background worker that monitors Reddit for stock discussions, analyzes them using Google Gemini, and sends a daily email newsletter.

## Prerequisites

- **Node.js** (v18 or later)
- **Docker** (Desktop or Engine)
- **Git**

## Installation

1.  **Clone the repository**:
    ```bash
    git clone <repository-url>
    cd stock-suggestions-app
    ```

2.  **Install dependencies**:
    ```bash
    npm install
    ```

3.  **Configure Environment**:
    Copy the example environment file and fill in your credentials.
    ```bash
    cp .env.example .env
    ```
    Open `.env` and set the following:
    - `REDDIT_CLIENT_ID`, `REDDIT_CLIENT_SECRET`, `REDDIT_USERNAME`, `REDDIT_PASSWORD`: From your Reddit App (Script type).
    - `GEMINI_API_KEY`: From Google AI Studio.
    - `SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASS`: Your email credentials (use App Password for Gmail).

## Database Setup

Start the PostgreSQL database using Docker:

```bash
docker-compose up -d
```

This will start a container named `stock_suggestions_db` on port 5432. The data is persisted in a Docker volume.

## Running the Web App

To manage subreddits and subscribers:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Running the Background Worker

The worker fetches posts, analyzes them, and sends emails.

**Manual Run:**
```bash
npm run worker
```

**Scheduled Daily Run (Mac Studio):**
To run the worker automatically every day at 9 AM, use the provided setup script:

```bash
./scripts/setup-cron.sh
```

Follow the on-screen instructions to load the `launchd` agent. This ensures the job runs in the background as long as your Mac is on.

## Helper Scripts

- **Add Yourself**: `npx tsx scripts/add-me.ts` (Adds your SMTP user email to subscribers)
- **Seed Data**: `npx tsx scripts/seed.ts` (Adds `wallstreetbets` and test subscriber)
- **Verify Reddit**: `./scripts/verify-reddit.sh`
- **List Gemini Models**: `./scripts/list-gemini-models.sh`
