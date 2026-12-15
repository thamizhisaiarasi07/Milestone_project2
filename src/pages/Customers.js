
import React, { useState, useEffect } from "react";
import {
    addCustomer,
    insertCustomers,
    getCustomers
} from "../services/apiService";

function Customers() {
    const [customer, setCustomer] = useState({
        CustomerID: "",
        Name: "",
        Email: "",
        City: ""
    });

    const [customers, setCustomers] = useState([]);

    const fetchCustomers = async () => {
        try {
            const response = await getCustomers();
            setCustomers(response.data);
        } catch (error) {
            console.log(error);
        }
    };

    useEffect(() => {
        fetchCustomers();
    }, []);

    const handleAdd = async () => {
        try {
            await addCustomer({
                ...customer,
                CustomerID: Number(customer.CustomerID)
            });

            alert("Customer Added Successfully");
            setCustomer({
                CustomerID: "",
                Name: "",
                Email: "",
                City: ""
            });
            fetchCustomers();
        } catch (error) {
            alert("Customer Add Failed");
            console.log(error);
        }
    };

    const handleInsert = async () => {
        try {
            await insertCustomers([{
                ...customer,
                CustomerID: Number(customer.CustomerID)
            }]);

            alert("Customer Inserted Successfully");
            setCustomer({
                CustomerID: "",
                Name: "",
                Email: "",
                City: ""
            });
            fetchCustomers();
        } catch (error) {
            alert("Customer Insert Failed");
            console.log(error);
        }
    };

    return (
        <section>
            <h1>Customer Management</h1>

            <input
                placeholder="Customer ID"
                value={customer.CustomerID}
                onChange={e => setCustomer({
                    ...customer,
                    CustomerID: e.target.value
                })}
            />

            <input
                placeholder="Customer Name"
                value={customer.Name}
                onChange={e => setCustomer({
                    ...customer,
                    Name: e.target.value
                })}
            />

            <input
                placeholder="Email"
                value={customer.Email}
                onChange={e => setCustomer({
                    ...customer,
                    Email: e.target.value
                })}
            />

            <input
                placeholder="City"
                value={customer.City}
                onChange={e => setCustomer({
                    ...customer,
                    City: e.target.value
                })}
            />

            <button onClick={handleAdd}>ADD</button>
            <button onClick={handleInsert}>INSERT</button>
            <button onClick={fetchCustomers}>FETCH</button>

            <h2>Customer Details</h2>

            <table>
                <thead>
                    <tr>
                        <th>Customer ID</th>
                        <th>Name</th>
                        <th>Email</th>
                        <th>City</th>
                    </tr>
                </thead>

                <tbody>
                    {customers.map(c => (
                        <tr key={c._id}>
                            <td>{c.CustomerID}</td>
                            <td>{c.Name}</td>
                            <td>{c.Email}</td>
                            <td>{c.City}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </section>
    );
}

export default Customers;
