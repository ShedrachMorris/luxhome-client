import jwt from "jsonwebtoken";

const JWT_SECRET = process.env.JWT_SECRET!;

if (!JWT_SECRET) {
  throw new Error("JWT_SECRET is not defined in environment variables");
}

export interface DecodedToken {
  id: string;
  role: string;
  iat?: number;
  exp?: number;
}

export function verifyToken(token: string): DecodedToken {
  try {
    const decoded = jwt.verify(token, JWT_SECRET) as DecodedToken;
    return decoded;
  } catch (error) {
    throw new Error("Invalid or expired token");
  }
}

export function isAdmin(token: string): boolean {
  try {
    const decoded = verifyToken(token);
    return decoded.role === "admin";
  } catch {
    return false;
  }
}
