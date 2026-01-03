import axios from "axios";
import { env } from "../config/env";
import { routes } from "../config/routes";


export async function authProxy(req, res, next) {
    try {
        const response = await axios({
            method: req.method,
            url: `${routes.AUTH.target}${req.path}`,
            data: req.body,
            headers: { "x-request-id": req.headers["x-request-id"] },
        });
        return res.status(response.status).json(response.data);
    } catch (error) {
        return res.status(error.response.status).json(error.response.data);
        console.error(error);
        return next(error);
    }
}