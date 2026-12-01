import jwt from "jsonwebtoken";

// short-lived token the Express server uses to know who is calling
export function createToken(user: { id: string; email: string }) {
  return jwt.sign({ id: user.id, email: user.email }, process.env.JWT_SECRET as string, {
    expiresIn: "1d",
  });
}
