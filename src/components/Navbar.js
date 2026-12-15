
import React from "react";

function Navbar({ setPage }) {
    return (
        <nav>
            <h2>E-COMMERCE APPLICATION</h2>

            <div className="nav-links">
                <button onClick={() => setPage("HOME")}>HOME</button>
                <button onClick={() => setPage("CUSTOMERS")}>CUSTOMERS</button>
                <button onClick={() => setPage("PRODUCTS")}>PRODUCTS</button>
                <button onClick={() => setPage("ORDERS")}>ORDERS</button>
            </div>
        </nav>
    );
}

export default Navbar;
