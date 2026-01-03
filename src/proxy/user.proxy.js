import axios from "axios";
import { routes } from "../config/routes";

export async function userProxy(req, res, next) {
    try {
        const response = await axios({
            method: req.method,
            url: `${routes.USER.target}${req.path}`,
            data: req.body,
            headers: { "x-user-id": req.headers["x-user-id"],
                "x-user-role": req.headers["x-user-role"],
             },
        });
        return res.status(response.status).json(response.data);
    } catch (error) {
        return res.status(error.response.status).json(error.response.data);
        console.error(error);
        return next(error);
    }
}