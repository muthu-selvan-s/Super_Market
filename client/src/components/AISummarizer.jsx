
import { useState, useRef, useEffect } from "react";
import api, { logApiError } from "../api/axios";

function AISummarizer() {
    const [messages, setMessages] = useState([]);
    const [input, setInput] = useState("");
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    const bottomRef = useRef(null);

    // Automatically scroll to latest message
    useEffect(() => {
        bottomRef.current?.scrollIntoView({
            behavior: "smooth"
        });
    }, [messages, loading]);

    // Send message to Gemini
    const handleSend = async (e) => {
        e.preventDefault();

        if (!input.trim() || loading) return;

        const userMessage = {
            role: "user",
            content: input.trim()
        };

        const updatedMessages = [
            ...messages,
            userMessage
        ];

        setMessages(updatedMessages);
        setInput("");
        setLoading(true);
        setError("");

        try {
            const response = await api.post(
                "/api/ai/chat",
                {
                    messages: updatedMessages
                },
                {
                    withCredentials: true
                }
            );

            const aiMessage = {
                role: "assistant",
                content: response.data.answer
            };

            setMessages([
                ...updatedMessages,
                aiMessage
            ]);

        } catch (err) {
            logApiError("AI chat request failed:", err);
            setError(
                err.response?.data?.message ||
                "Unable to get AI response"
            );
        } finally {
            setLoading(false);
        }
    };

    // Start a new conversation
    const handleNewChat = () => {
        setMessages([]);
        setInput("");
        setError("");
    };

    return (
        <div className="max-w-4xl mx-auto mt-6 bg-white shadow-lg rounded-xl overflow-hidden">

            {/* Header */}
            <div className="bg-green-700 text-white p-5 flex justify-between items-center">

                <div>
                    <h2 className="text-2xl font-bold">
                        🤖 SuperMarket AI Assistant
                    </h2>

                    <p className="text-green-100 text-sm mt-1">
                        Ask me anything. I'm here to help!
                    </p>
                </div>

                <button
                    onClick={handleNewChat}
                    className="bg-white text-green-700 px-4 py-2 rounded-lg hover:bg-green-100"
                >
                    + New Chat
                </button>

            </div>

            {/* Chat Messages */}
            <div className="h-[450px] overflow-y-auto p-5 bg-gray-50">

                {messages.length === 0 && (
                    <div className="text-center mt-24">

                        <div className="text-5xl mb-4">
                            🤖
                        </div>

                        <h3 className="text-xl font-bold text-gray-700">
                            Welcome to SuperMarket AI!
                        </h3>

                        <p className="text-gray-500 mt-2">
                            Ask questions about anything.
                        </p>

                    </div>
                )}

                {messages.map((message, index) => (
                    <div
                        key={index}
                        className={`flex mb-4 ${
                            message.role === "user"
                                ? "justify-end"
                                : "justify-start"
                        }`}
                    >

                        <div
                            className={`max-w-[85%] p-4 rounded-xl whitespace-pre-wrap ${
                                message.role === "user"
                                    ? "bg-green-600 text-white"
                                    : "bg-white border text-gray-800 shadow-sm"
                            }`}
                        >

                            <p className="text-xs font-bold mb-2 opacity-70">
                                {message.role === "user"
                                    ? "You"
                                    : "🤖 Gemini"}
                            </p>

                            {message.content}

                        </div>

                    </div>
                ))}

                {loading && (
                    <div className="text-gray-500 animate-pulse">
                        🤖 Gemini is thinking...
                    </div>
                )}

                <div ref={bottomRef} />

            </div>

            {/* Error */}
            {error && (
                <p className="text-red-600 px-5 pt-3">
                    {error}
                </p>
            )}

            {/* Message Input */}
            <form
                onSubmit={handleSend}
                className="p-4 border-t flex gap-3"
            >

                <textarea
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    placeholder="Ask me anything..."
                    rows="2"
                    maxLength="5000"
                    disabled={loading}
                    onKeyDown={(e) => {
                        if (
                            e.key === "Enter" &&
                            !e.shiftKey
                        ) {
                            e.preventDefault();
                            handleSend(e);
                        }
                    }}
                    className="flex-1 border rounded-lg p-3 resize-none focus:outline-none focus:ring-2 focus:ring-green-500"
                />

                <button
                    type="submit"
                    disabled={loading || !input.trim()}
                    className="bg-green-600 text-white px-6 rounded-lg hover:bg-green-700 disabled:bg-gray-400"
                >
                    {loading ? "..." : "Send"}
                </button>

            </form>

        </div>
    );
}

export default AISummarizer;
