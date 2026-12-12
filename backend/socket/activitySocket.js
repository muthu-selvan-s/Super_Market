
import logger from "../utils/logger.js";

const activitySocket = (io) => {

    io.on("connection", (socket) => {

        const user = socket.user;

        if (!user) {
            socket.disconnect();
            return;
        }

        // Join authenticated workspace
        socket.join("workspace");

        // Join personal notification room
        socket.join(`user_${user.id}`);

        logger.info("USER CONNECTED", {
            userId: user.id,
            role: user.role,
            socketId: socket.id
        });

        socket.on("disconnect", () => {

            logger.info("USER DISCONNECTED", {
                userId: user.id,
                socketId: socket.id
            });

        });

    });

};

export default activitySocket;
