
import axios from "axios";

const API = axios.create({
    baseURL: "http://localhost:5000"
});

// CUSTOMERS
export const addCustomer = (data) => API.post("/customers", data);
export const insertCustomers = (data) => API.post("/customers/insert", data);
export const getCustomers = () => API.get("/customers");

// PRODUCTS
export const addProduct = (data) => API.post("/products", data);
export const insertProducts = (data) => API.post("/products/insert", data);
export const getProducts = () => API.get("/products");

// ORDERS
export const addOrder = (data) => API.post("/orders", data);
export const insertOrders = (data) => API.post("/orders/insert", data);
export const getOrders = () => API.get("/orders");

export default API;
