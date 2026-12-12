
import request from "supertest";
import app from "../app.js";

describe("Authentication API Tests", () => {

    // Test 1: Register a new user
    test("Should register a new user successfully", async () => {
        const response = await request(app)
            .post("/api/auth/register")
            .send({
                name: "Test User",
                email: "test@example.com",
                password: "password123"
            });

        expect(response.statusCode).toBe(201);
        expect(response.body.success).toBe(true);
        expect(response.body.user.email).toBe("test@example.com");
        expect(response.body.user.role).toBe("user");
    });

    // Test 2: Reject registration with missing fields
    test("Should reject registration with missing fields", async () => {
        const response = await request(app)
            .post("/api/auth/register")
            .send({
                name: "Test User"
            });

        expect(response.statusCode).toBe(400);
        expect(response.body.success).toBe(false);
    });

    // Test 3: Reject short password
    test("Should reject password shorter than 6 characters", async () => {
        const response = await request(app)
            .post("/api/auth/register")
            .send({
                name: "Test User",
                email: "short@example.com",
                password: "123"
            });

        expect(response.statusCode).toBe(400);
        expect(response.body.message).toBe(
            "Password must contain at least 6 characters"
        );
    });

    // Test 4: Reject duplicate email
    test("Should reject duplicate email registration", async () => {
        const user = {
            name: "Test User",
            email: "duplicate@example.com",
            password: "password123"
        };

        await request(app)
            .post("/api/auth/register")
            .send(user);

        const response = await request(app)
            .post("/api/auth/register")
            .send(user);

        expect(response.statusCode).toBe(409);
        expect(response.body.message).toBe(
            "Email already registered"
        );
    });

    // Test 5: Login with correct credentials
    test("Should login successfully with valid credentials", async () => {
        await request(app)
            .post("/api/auth/register")
            .send({
                name: "Login User",
                email: "login@example.com",
                password: "password123"
            });

        const response = await request(app)
            .post("/api/auth/login")
            .send({
                email: "login@example.com",
                password: "password123"
            });

        expect(response.statusCode).toBe(200);
        expect(response.body.success).toBe(true);
        expect(response.headers["set-cookie"]).toBeDefined();
    });

    // Test 6: Reject incorrect password
    test("Should reject invalid login credentials", async () => {
        await request(app)
            .post("/api/auth/register")
            .send({
                name: "Login User",
                email: "wrong@example.com",
                password: "password123"
            });

        const response = await request(app)
            .post("/api/auth/login")
            .send({
                email: "wrong@example.com",
                password: "wrongpassword"
            });

        expect(response.statusCode).toBe(401);
        expect(response.body.success).toBe(false);
    });

    // Test 7: Reject login with missing fields
    test("Should reject login with missing fields", async () => {
        const response = await request(app)
            .post("/api/auth/login")
            .send({
                email: "test@example.com"
            });

        expect(response.statusCode).toBe(400);
    });

    // Test 8: Reject unauthenticated access
    test("Should reject access to current user without login", async () => {
        const response = await request(app)
            .get("/api/auth/me");

        expect(response.statusCode).toBe(401);
    });

    // Test 9: Get current user after login
    test("Should return current user after successful login", async () => {
        const agent = request.agent(app);

        await agent
            .post("/api/auth/register")
            .send({
                name: "Current User",
                email: "current@example.com",
                password: "password123"
            });

        await agent
            .post("/api/auth/login")
            .send({
                email: "current@example.com",
                password: "password123"
            });

        const response = await agent.get("/api/auth/me");

        expect(response.statusCode).toBe(200);
        expect(response.body.success).toBe(true);
        expect(response.body.user.email).toBe("current@example.com");
    });

    // Test 10: Logout authenticated user
    test("Should logout successfully", async () => {
        const agent = request.agent(app);

        await agent
            .post("/api/auth/register")
            .send({
                name: "Logout User",
                email: "logout@example.com",
                password: "password123"
            });

        await agent
            .post("/api/auth/login")
            .send({
                email: "logout@example.com",
                password: "password123"
            });

        const response = await agent.post("/api/auth/logout");

        expect(response.statusCode).toBe(200);
        expect(response.body.success).toBe(true);
        expect(response.body.message).toBe("Logout successful");
    });

});
