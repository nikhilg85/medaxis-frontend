# medaxis-frontend (React 18 + Vite)
`npm install` then `npm run dev` -> http://localhost:5173
Dev proxy (vite.config.js): all /api calls go to the backend on http://localhost:8080. Start the backend first.
Production: Dockerfile builds the app and serves it with nginx, which also routes /api to the services (nginx.conf).
