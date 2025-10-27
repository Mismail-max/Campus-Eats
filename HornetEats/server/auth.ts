import type { Express, RequestHandler } from "express";

// Minimal no-auth stub for public demo
export async function setupAuth(app: Express) {
  // attach a demo user to requests; replace with real auth in production
  app.use((req: any, _res, next) => {
    req.user = { id: "demo-user" };
    next();
  });
}

export const isAuthenticated: RequestHandler = (_req, _res, next) => next();