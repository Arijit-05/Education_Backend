import jwt from "jsonwebtoken"
import {JWT_SECRET, NODE_ENV} from "../config/env.js";

export const authMiddleware = (req, res, next) => {
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith("Bearer")) {
        res.status(401).json({ error: "No token provided" })
    }

    const token = authHeader.split(" ")[1];

    try {
        req.user = jwt.verify(token, JWT_SECRET); // { id, role }
        next();
    } catch (error) {
        return res.status(401).json({ error: `Invalid or expired token. ${error}` });
    }
}

export const roleMiddleware = (allowedRoles) => {
    return (req, res, next) => {
        if (!req.user || !allowedRoles.includes(req.user.role)) {
            return res.status(403).json({ error: "Forbidden: insufficient rights" });
        }
        next();
    };
};