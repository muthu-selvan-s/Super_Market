
import logger from "../utils/logger.js";

const auditMiddleware = (req, res, next) => {

    const startTime = Date.now();

    res.on("finish", () => {

        logger.info("USER ACTIVITY", {
            userId: req.user?.id || "Guest",
            role: req.user?.role || "Guest",
            method: req.method,
            endpoint: req.originalUrl,
            statusCode: res.statusCode,
            duration: `${Date.now() - startTime}ms`,
            ip: req.ip
        });

    });

    next();
};

export default auditMiddleware;
