# list

Personal application directory.
Im using markdown file for all of my aplication

## Add an app
Append a block, put the logo in `frontend/public/logos/`, save, refresh.

    <!-- APP -->

    ---
    name: My App
    url: https://app.example.com
    logo: /logos/my-app.svg
    ---

    Short **Markdown** notes.

Invalid entries are skipped; see the backend log for the reason.

## Development (Node 20+)
    cd backend && npm install && npm run dev
    cd frontend && npm install && npm run dev

## Deploy (Ubuntu VPS)
1. `docker compose up -d --build` (serves on 127.0.0.1:8080).
2. Adapt `nginx.example.conf`, add it to your host Nginx, run `sudo nginx -t`, then reload.

The API reads `PORT` and `DATA_FILE` from the environment (see `backend/.env.example`).
