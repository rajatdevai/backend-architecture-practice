export async function errorHandler(err, req, res, next) {
    console.error(err);
    return res.status(500).json({ message: "Internal server error" });
    }


export async function notFoundHandler(req, res, next) {
    return res.status(404).json({ message: "Not found" });
}

export async function unauthorizedHandler(req, res, next) {
    return res.status(401).json({ message: "Unauthorized" });
}

export async function forbiddenHandler(req, res, next) {    return res.status(403).json({ message: "Forbidden" });
            }