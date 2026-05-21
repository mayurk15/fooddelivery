import "express-session";

declare global {
  namespace Express {
    interface Request {
      session: Session & Partial<SessionData>;
    }
  }
}

declare module "express-session" {
  interface SessionData {
    userId?: string;
    userRole?: "user" | "admin";
  }
}

export {};
