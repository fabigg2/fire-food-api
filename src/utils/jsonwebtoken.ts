// Create a utility module for handling JSON Web Tokens (JWT) in a TypeScript project.
import jwt, { SignOptions, VerifyOptions } from 'jsonwebtoken';

const SECRET_KEY = process.env.JWT_SECRET || 'your-default-secret-key';

export function generateToken(payload: object, options?: SignOptions): string {
    return jwt.sign(payload, SECRET_KEY, options);
}

export function verifyToken(token: string, options?: VerifyOptions): object | string {
    return jwt.verify(token, SECRET_KEY, options);
}