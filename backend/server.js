
import "dotenv/config";

import mongoose from "mongoose";
import dns from "node:dns";
import { createServer } from "node:http";
import { Server } from "socket.io";

import app from "./app.js";
import { corsOptions } from "./config/cors.js";

// Import Socket Authentication
import socketAuth from "./middleware/socketAuth.js";

// Import Socket Modules
import activitySocket from "./socket/activitySocket.js";
import chatSocket from "./socket/chatSocket.js";

// Import Activity Logger
import { setActivitySocket } from "./utils/activityLogger.js";

// DNS configuration for MongoDB Atlas
dns.setServers(["1.1.1.1", "8.8.8.8"]);

// Create HTTP Server
const httpServer = createServer(app);

// Create Socket.IO Server
const io = new Server(httpServer, {
    cors: corsOptions
});

// Authenticate Socket Connections
io.use(socketAuth);

// Connect Activity Socket
activitySocket(io);

// Connect Chat Socket
chatSocket(io);

// Register Socket.IO for activity broadcasting
setActivitySocket(io);

// Start Server
const PORT = Number(process.env.PORT) || 5000;

async function startServer() {
    try {
        if (!process.env.MONGO_URI) {
            throw new Error("MONGO_URI environment variable is required.");
        }

        await mongoose.connect(process.env.MONGO_URI, {
            serverSelectionTimeoutMS: 10000
        });

        console.log("MongoDB Atlas Connected Successfully");

        httpServer.listen(PORT, "0.0.0.0", () => {
            console.log(`Server listening on port ${PORT}`);
            console.log("Socket.IO Server Connected");
            console.log("Activity Feed Connected");
            console.log("Chat Socket Connected");
        });

    } catch (error) {
        console.error("Server startup failed:", error);
        process.exitCode = 1;
    }
}

startServer();
