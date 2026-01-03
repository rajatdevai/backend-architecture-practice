import jwt from "jsonwebtoken";
import { env } from "../config/env";

export async function authenticate(req, res, next) {
    try {
        const authHeader = req.headers.authorization;
        if(!authHeader || !authHeader.startsWith("Bearer ")) {
            return res.status(401).json({ message: "Unauthorized" });
        }
        const token = authHeader.split(" ")[1];
        const decoded = jwt.verify(token, env.JWT_PUBLIC_KEY);
        req.user = {
            id: decoded.sub,
            role: decoded.role,
        };
        next();
    } catch (error) {
        return res.status(401).json({ message: "Unauthorized" });
        console.error(error);
    }
    }