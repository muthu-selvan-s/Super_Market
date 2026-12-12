
import { Link } from "react-router-dom";
import AISummarizer from "../components/AISummarizer";

function AISummarizerPage() {
    return (
        <div className="min-h-screen bg-gray-50 px-6 py-10">

            <div className="max-w-5xl mx-auto">

                <div className="mb-8">
                    <Link
                        to="/"
                        className="text-green-600 hover:underline"
                    >
                        ← Back to Home
                    </Link>

                    <h1 className="text-4xl font-bold text-gray-800 mt-5">
                        AI Task Assistant
                    </h1>

                    <p className="text-gray-500 mt-3">
                        Use Google Gemini AI to summarize your supermarket tasks.
                    </p>
                </div>

                <AISummarizer />

                <div className="mt-8 bg-white p-6 rounded-xl shadow-sm">
                    <h2 className="text-lg font-bold text-gray-800 mb-3">
                        How to use
                    </h2>

                    <ol className="list-decimal ml-5 space-y-2 text-gray-600">
                        <li>Enter your supermarket task description.</li>
                        <li>Click Generate Summary.</li>
                        <li>Wait for Gemini AI to process your task.</li>
                        <li>Read your generated summary.</li>
                    </ol>
                </div>

            </div>
        </div>
    );
}

export default AISummarizerPage;
