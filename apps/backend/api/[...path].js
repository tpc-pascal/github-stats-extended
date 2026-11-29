// Catch-all: route /api and /api/* into the Express app, since Vercel
// only exposes files under apps/backend/api as functions.
export { app as default } from "../app.js";
