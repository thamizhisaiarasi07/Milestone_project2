
import React, { useState, useEffect } from "react";
import {
    addOrder,
    insertOrders,
    getOrders
} from "../services/apiService";

function Orders() {
    const [order, setOrder] = useState({
        OrderID: "",
        CustomerID: "",
        ProductID: "",
        Status: "Pending"
    });

    const [orders, setOrders] = useState([]);

    const fetchOrders = async () => {
        try {
            const response = await getOrders();
            setOrders(response.data);
        } catch (error) {
            console.log(error);
        }
    };

    useEffect(() => {
        fetchOrders();
    }, []);

    const getOrderData = () => ({
        ...order,
        OrderID: Number(order.OrderID),
        CustomerID: Number(order.CustomerID),
        ProductID: Number(order.ProductID)
    });

    const resetForm = () => {
        setOrder({
            OrderID: "",
            CustomerID: "",
            ProductID: "",
            Status: "Pending"
        });
    };

    const handleAdd = async () => {
        try {
            await addOrder(getOrderData());
            alert("Order Added Successfully");
            resetForm();
            fetchOrders();
        } catch (error) {
            alert("Order Add Failed");
            console.log(error);
        }
    };

    const handleInsert = async () => {
        try {
            await insertOrders([getOrderData()]);
            alert("Order Inserted Successfully");
            resetForm();
            fetchOrders();
        } catch (error) {
            alert("Order Insert Failed");
            console.log(error);
        }
    };

    return (
        <section>
            <h1>Order Management</h1>

            <input
                placeholder="Order ID"
                value={order.OrderID}
                onChange={e => setOrder({...order, OrderID: e.target.value})}
            />

            <input
                placeholder="Customer ID"
                value={order.CustomerID}
                onChange={e => setOrder({...order, CustomerID: e.target.value})}
            />

            <input
                placeholder="Product ID"
                value={order.ProductID}
                onChange={e => setOrder({...order, ProductID: e.target.value})}
            />

            <select
                value={order.Status}
                onChange={e => setOrder({...order, Status: e.target.value})}
            >
                <option>Pending</option>
                <option>Processing</option>
                <option>Shipped</option>
                <option>Delivered</option>
                <option>Cancelled</option>
            </select>

            <button onClick={handleAdd}>ADD</button>
            <button onClick={handleInsert}>INSERT</button>
            <button onClick={fetchOrders}>FETCH</button>

            <h2>Order Details</h2>

            <table>
                <thead>
                    <tr>
                        <th>Order ID</th>
                        <th>Customer ID</th>
                        <th>Product ID</th>
                        <th>Status</th>
                    </tr>
                </thead>

                <tbody>
                    {orders.map(o => (
                        <tr key={o._id}>
                            <td>{o.OrderID}</td>
                            <td>{o.CustomerID}</td>
                            <td>{o.ProductID}</td>
                            <td>{o.Status}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </section>
    );
}

export default Orders;
