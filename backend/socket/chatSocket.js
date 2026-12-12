
import Message from "../models/Message.js";
import logger from "../utils/logger.js";

const chatSocket = (io) => {

    io.on("connection", (socket) => {

        socket.on("chat:send", async (message) => {
            try {
                if (
                    typeof message !== "string" ||
                    !message.trim() ||
                    message.length > 1000
                ) {
                    return;
                }

                const newMessage = await Message.create({
                    senderId: socket.user.id,
                    senderRole: socket.user.role,
                    message: message.trim()
                });

                const messageData = {
                    id: newMessage._id,
                    senderId: socket.user.id,
                    senderRole: socket.user.role,
                    message: newMessage.message,
                    createdAt: newMessage.createdAt
                };

                // Send message to all connected workspace users
                io.to("workspace").emit(
                    "chat:new",
                    messageData
                );

                logger.info("CHAT MESSAGE", {
                    senderId: socket.user.id,
                    senderRole: socket.user.role,
                    messageId: newMessage._id
                });

            } catch (error) {
                logger.error("Chat message error", {
                    error: error.message
                });

                socket.emit("chat:error", "Unable to send message");
            }
        });

    });
};

export default chatSocket;
