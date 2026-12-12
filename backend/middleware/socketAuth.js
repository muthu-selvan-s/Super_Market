
import jwt from "jsonwebtoken";

const socketAuth = (socket, next) => {
    try {
        const cookieHeader = socket.handshake.headers.cookie;

        if (!cookieHeader) {
            return next(new Error("Authentication required"));
        }

        // Read cookies manually
        const cookies = {};

        cookieHeader.split(";").forEach((item) => {
            const [key, ...value] = item.trim().split("=");

            cookies[key] = decodeURIComponent(value.join("="));
        });

        const token = cookies.token;

        if (!token) {
            return next(new Error("Token not found"));
        }

        // Verify JWT token
        const decoded = jwt.verify(
            token,
            process.env.JWT_SECRET
        );

        socket.user = {
            id: decoded.id,
            role: decoded.role
        };

        console.log("Socket Authentication Successful");

        next();

    } catch (error) {
        console.log("Socket Authentication Error:", error.message);
        next(new Error("Invalid or expired token"));
    }
};

export default socketAuth;
