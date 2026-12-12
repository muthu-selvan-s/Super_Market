
import { useEffect, useState } from "react";
import socket from "../socket/socket";

function ChatBox() {
    const [message, setMessage] = useState("");
    const [messages, setMessages] = useState([]);
    const [error, setError] = useState("");
    const [connected, setConnected] = useState(socket.connected);

    useEffect(() => {

        const handleConnect = () => {
            setConnected(true);
            setError("");
            console.log("Chat Socket Connected");
        };

        const handleDisconnect = () => {
            setConnected(false);
            setError("Chat disconnected. Reconnecting...");
        };

        const handleConnectError = (err) => {
            setConnected(false);
            setError("Socket Error: " + err.message);
            console.log("Socket Connection Error:", err.message);
        };

        const handleNewMessage = (newMessage) => {
            setMessages((previous) => [
                ...previous,
                newMessage
            ]);
        };

        const handleChatError = (errorMessage) => {
            setError(errorMessage);
        };

        socket.on("connect", handleConnect);
        socket.on("disconnect", handleDisconnect);
        socket.on("connect_error", handleConnectError);
        socket.on("chat:new", handleNewMessage);
        socket.on("chat:error", handleChatError);

        // Connect if not already connected
        if (!socket.connected) {
            socket.connect();
        }

        return () => {
            socket.off("connect", handleConnect);
            socket.off("disconnect", handleDisconnect);
            socket.off("connect_error", handleConnectError);
            socket.off("chat:new", handleNewMessage);
            socket.off("chat:error", handleChatError);
        };

    }, []);

    const sendMessage = (e) => {
        e.preventDefault();

        if (!message.trim()) return;

        if (!socket.connected) {
            setError("Chat is disconnected. Please wait for connection.");
            return;
        }

        socket.emit("chat:send", message.trim());
        setMessage("");
        setError("");
    };

    return (
        <div className="bg-white rounded-2xl shadow-md mt-10 p-6">

            <div className="flex justify-between items-center mb-5">
                <h2 className="text-xl font-bold text-gray-800">
                    💬 Workspace Notification Chat
                </h2>

                <span className={`text-sm font-semibold ${
                    connected ? "text-green-600" : "text-red-500"
                }`}>
                    {connected ? "● Connected" : "● Disconnected"}
                </span>
            </div>

            <div className="h-80 overflow-y-auto bg-gray-50 rounded-xl p-4 space-y-4">

                {messages.length === 0 ? (
                    <p className="text-gray-500 text-center mt-28">
                        No messages yet. Start a conversation!
                    </p>
                ) : (
                    messages.map((item) => (
                        <div
                            key={item.id}
                            className="bg-white p-4 rounded-lg shadow-sm border"
                        >
                            <div className="flex justify-between gap-3">
                                <span className="font-semibold text-green-700 capitalize">
                                    {item.senderRole}
                                </span>

                                <span className="text-xs text-gray-400">
                                    {new Date(item.createdAt).toLocaleTimeString()}
                                </span>
                            </div>

                            <p className="text-gray-700 mt-2 break-words">
                                {item.message}
                            </p>
                        </div>
                    ))
                )}

            </div>

            {error && (
                <p className="text-red-500 text-sm mt-3">
                    {error}
                </p>
            )}

            <form onSubmit={sendMessage} className="flex gap-3 mt-5">

                <input
                    type="text"
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Type your message..."
                    maxLength={1000}
                    className="flex-1 min-w-0 border rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-green-500"
                />

                <button
                    type="submit"
                    disabled={!connected}
                    className="bg-green-600 text-white px-6 py-3 rounded-xl hover:bg-green-700 disabled:bg-gray-400"
                >
                    Send
                </button>

            </form>

        </div>
    );
}

export default ChatBox;
