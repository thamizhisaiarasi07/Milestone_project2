
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

// MONGODB CONNECTION
mongoose.connect("mongodb://127.0.0.1:27017/E-Commerce_Application")
    .then(() => console.log("MongoDB Connected Successfully"))
    .catch((error) => console.log("MongoDB Connection Error:", error));

// CUSTOMER SCHEMA
const customerSchema = new mongoose.Schema({
    CustomerID: Number,
    Name: String,
    Email: String,
    City: String
}, { collection: "customers" });

const Customer = mongoose.model("Customer", customerSchema);

// PRODUCT SCHEMA
const productSchema = new mongoose.Schema({
    ProductID: Number,
    Name: String,
    Price: Number,
    Category: String,
    Stock: Number
}, { collection: "products" });

const Product = mongoose.model("Product", productSchema);

// ORDER SCHEMA
const orderSchema = new mongoose.Schema({
    OrderID: Number,
    CustomerID: Number,
    ProductID: Number,
    Status: String
}, { collection: "orders" });

const Order = mongoose.model("Order", orderSchema);

// HOME ROUTE
app.get("/", (req, res) => {
    res.send("E-Commerce API Running Successfully");
});

// CUSTOMER ROUTES

// ADD CUSTOMER
app.post("/customers/add", async (req, res) => {
    try {
        const result = await new Customer(req.body).save();

        res.status(201).json({
            message: "Customer Added Successfully",
            data: result
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// INSERT CUSTOMERS
app.post("/customers/insert", async (req, res) => {
    try {
        const result = await Customer.insertMany(req.body);

        res.status(201).json({
            message: "Customers Inserted Successfully",
            data: result
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// FETCH CUSTOMERS
app.get("/customers/fetch", async (req, res) => {
    try {
        const result = await Customer.find();
        res.json(result);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// PRODUCT ROUTES

// ADD PRODUCT
app.post("/products/add", async (req, res) => {
    try {
        const result = await new Product(req.body).save();

        res.status(201).json({
            message: "Product Added Successfully",
            data: result
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// INSERT PRODUCTS
app.post("/products/insert", async (req, res) => {
    try {
        const result = await Product.insertMany(req.body);

        res.status(201).json({
            message: "Products Inserted Successfully",
            data: result
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// FETCH PRODUCTS
app.get("/products/fetch", async (req, res) => {
    try {
        const result = await Product.find();
        res.json(result);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// ORDER ROUTES

// ADD ORDER
app.post("/orders/add", async (req, res) => {
    try {
        const result = await new Order(req.body).save();

        res.status(201).json({
            message: "Order Added Successfully",
            data: result
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// INSERT ORDERS
app.post("/orders/insert", async (req, res) => {
    try {
        const result = await Order.insertMany(req.body);

        res.status(201).json({
            message: "Orders Inserted Successfully",
            data: result
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// FETCH ORDERS
app.get("/orders/fetch", async (req, res) => {
    try {
        const result = await Order.find();
        res.json(result);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// SERVER
app.listen(5000, () => {
    console.log("Server running on port 5000");
});
