const configuredFrontendOrigin = process.env.FRONTEND_URL
    ?.trim()
    .replace(/\/+$/, "");

export const allowedOrigins = [
    "https://super-market-green.vercel.app",
    configuredFrontendOrigin,
    "http://localhost:3000",
    "http://localhost:5173",
    "http://localhost:5174"
].filter(Boolean);

export const corsOptions = {
    origin: allowedOrigins,
    credentials: true,
    methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization"]
};
