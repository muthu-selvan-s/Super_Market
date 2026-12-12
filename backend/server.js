
import "dotenv/config";

import mongoose from "mongoose";
import dns from "node:dns";
import { createServer } from "node:http";
import { Server } from "socket.io";

import app from "./app.js";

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
    cors: {
        origin: ["http://localhost:5173", "http://localhost:5174"],
        credentials: true
    }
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
const PORT = process.env.PORT || 5000;

async function startServer() {
    try {
        await mongoose.connect(process.env.MONGO_URI);

        console.log("MongoDB Atlas Connected Successfully");

        httpServer.listen(PORT, () => {
            console.log(`Server running at http://localhost:${PORT}`);
            console.log("Socket.IO Server Connected");
            console.log("Activity Feed Connected");
            console.log("Chat Socket Connected");
        });

    } catch (error) {
        console.log("Server Startup Error:", error.message);
    }
}

startServer();
