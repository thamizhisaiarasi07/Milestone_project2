
import React, { useState } from "react";
import "./App.css";

import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import Customers from "./pages/Customers";
import Products from "./pages/Products";
import Orders from "./pages/Orders";

function App() {
    const [page, setPage] = useState("HOME");

    return (
        <div>
            <Navbar setPage={setPage} />

            <main className="container">
                {page === "HOME" && <Home />}
                {page === "CUSTOMERS" && <Customers />}
                {page === "PRODUCTS" && <Products />}
                {page === "ORDERS" && <Orders />}
            </main>
        </div>
    );
}

export default App;
