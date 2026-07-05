import { type Request, type Response, type NextFunction } from "express";

export function requireStudent(req: Request, res: Response, next: NextFunction): void {
  if (req.session.role !== "student") {
    res.status(401).json({ error: "Authentication required" });
    return;
  }
  next();
}

export function requireAdmin(req: Request, res: Response, next: NextFunction): void {
  if (req.session.role !== "admin") {
    res.status(401).json({ error: "Admin authentication required" });
    return;
  }
  next();
}

export function requireAnyAuth(req: Request, res: Response, next: NextFunction): void {
  if (!req.session.role) {
    res.status(401).json({ error: "Authentication required" });
    return;
  }
  next();
}
