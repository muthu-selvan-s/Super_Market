
import request from "supertest";
import app from "../app.js";
import User from "../models/User.js";
import Product from "../models/Product.js";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";

describe("Product CRUD API Tests", () => {

    let adminToken;
    let userToken;
    let productId;

    // Create Admin and User before each test
    beforeEach(async () => {

        const hashedPassword = await bcrypt.hash("password123", 10);

        const admin = await User.create({
            name: "Admin Test",
            email: "admin@test.com",
            password: hashedPassword,
            role: "admin"
        });

        const user = await User.create({
            name: "User Test",
            email: "user@test.com",
            password: hashedPassword,
            role: "user"
        });

        adminToken = jwt.sign(
            { id: admin._id.toString(), role: "admin" },
            process.env.JWT_SECRET,
            { expiresIn: "1d" }
        );

        userToken = jwt.sign(
            { id: user._id.toString(), role: "user" },
            process.env.JWT_SECRET,
            { expiresIn: "1d" }
        );

    });

    // Test 1: Admin creates product
    test("Admin should create a product", async () => {

        const response = await request(app)
            .post("/api/products")
            .set("Cookie", `token=${adminToken}`)
            .send({
                name: "Apple",
                category: "Fruits",
                price: 120,
                stock: 50,
                description: "Fresh apples"
            });

        expect(response.statusCode).toBe(201);
        expect(response.body.success).toBe(true);
        expect(response.body.data.name).toBe("Apple");

        productId = response.body.data._id;
    });

    // Test 2: User cannot create product
    test("User should not create a product", async () => {

        const response = await request(app)
            .post("/api/products")
            .set("Cookie", `token=${userToken}`)
            .send({
                name: "Orange",
                category: "Fruits",
                price: 80,
                stock: 30
            });

        expect(response.statusCode).toBe(403);
    });

    // Test 3: Get all products
    test("Should get all products", async () => {

        await Product.create({
            name: "Milk",
            category: "Dairy",
            price: 30,
            stock: 100
        });

        const response = await request(app)
            .get("/api/products")
            .set("Cookie", `token=${userToken}`);

        expect(response.statusCode).toBe(200);
        expect(response.body.success).toBe(true);
        expect(response.body.data.length).toBe(1);
    });

    // Test 4: Get product by ID
    test("Should get a product by ID", async () => {

        const product = await Product.create({
            name: "Bread",
            category: "Bakery",
            price: 40,
            stock: 25
        });

        const response = await request(app)
            .get(`/api/products/${product._id}`)
            .set("Cookie", `token=${userToken}`);

        expect(response.statusCode).toBe(200);
        expect(response.body.data.name).toBe("Bread");
    });

    // Test 5: Update product
    test("Admin should update a product", async () => {

        const product = await Product.create({
            name: "Old Product",
            category: "Snacks",
            price: 50,
            stock: 20
        });

        const response = await request(app)
            .put(`/api/products/${product._id}`)
            .set("Cookie", `token=${adminToken}`)
            .send({
                name: "Updated Product",
                price: 75
            });

        expect(response.statusCode).toBe(200);
        expect(response.body.data.name).toBe("Updated Product");
        expect(response.body.data.price).toBe(75);
    });

    // Test 6: User cannot update product
    test("User should not update a product", async () => {

        const product = await Product.create({
            name: "Test Product",
            category: "Snacks",
            price: 50,
            stock: 20
        });

        const response = await request(app)
            .put(`/api/products/${product._id}`)
            .set("Cookie", `token=${userToken}`)
            .send({
                price: 100
            });

        expect(response.statusCode).toBe(403);
    });

    // Test 7: Delete product
    test("Admin should delete a product", async () => {

        const product = await Product.create({
            name: "Delete Product",
            category: "Snacks",
            price: 60,
            stock: 10
        });

        const response = await request(app)
            .delete(`/api/products/${product._id}`)
            .set("Cookie", `token=${adminToken}`);

        expect(response.statusCode).toBe(200);
        expect(response.body.success).toBe(true);

        const deletedProduct = await Product.findById(product._id);

        expect(deletedProduct).toBeNull();
    });

    // Test 8: User cannot delete product
    test("User should not delete a product", async () => {

        const product = await Product.create({
            name: "Protected Product",
            category: "Fruits",
            price: 90,
            stock: 15
        });

        const response = await request(app)
            .delete(`/api/products/${product._id}`)
            .set("Cookie", `token=${userToken}`);

        expect(response.statusCode).toBe(403);
    });

    // Test 9: Invalid product ID
    test("Should reject invalid product ID", async () => {

        const response = await request(app)
            .get("/api/products/invalid-id")
            .set("Cookie", `token=${userToken}`);

        expect(response.statusCode).toBe(400);
        expect(response.body.message).toBe("Invalid product ID");
    });

    // Test 10: Product not found
    test("Should return 404 when product does not exist", async () => {

        const fakeId = "507f1f77bcf86cd799439011";

        const response = await request(app)
            .get(`/api/products/${fakeId}`)
            .set("Cookie", `token=${userToken}`);

        expect(response.statusCode).toBe(404);
        expect(response.body.message).toBe("Product not found");
    });

    // Test 11: Unauthorized access
    test("Should reject access without authentication", async () => {

        const response = await request(app)
            .get("/api/products");

        expect(response.statusCode).toBe(401);
    });

    // Test 12: Reject product without required fields
    test("Should reject product with missing required fields", async () => {

        const response = await request(app)
            .post("/api/products")
            .set("Cookie", `token=${adminToken}`)
            .send({
                name: "Incomplete Product"
            });

        expect(response.statusCode).toBe(400);
        expect(response.body.success).toBe(false);
    });

});
