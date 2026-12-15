
import React, { useState, useEffect } from "react";
import {
    addProduct,
    insertProducts,
    getProducts
} from "../services/apiService";

function Products() {
    const [product, setProduct] = useState({
        ProductID: "",
        Name: "",
        Price: "",
        Category: "",
        Stock: ""
    });

    const [products, setProducts] = useState([]);

    const fetchProducts = async () => {
        try {
            const response = await getProducts();
            setProducts(response.data);
        } catch (error) {
            console.log(error);
        }
    };

    useEffect(() => {
        fetchProducts();
    }, []);

    const getProductData = () => ({
        ...product,
        ProductID: Number(product.ProductID),
        Price: Number(product.Price),
        Stock: Number(product.Stock)
    });

    const handleAdd = async () => {
        try {
            await addProduct(getProductData());
            alert("Product Added Successfully");
            setProduct({
                ProductID: "",
                Name: "",
                Price: "",
                Category: "",
                Stock: ""
            });
            fetchProducts();
        } catch (error) {
            alert("Product Add Failed");
            console.log(error);
        }
    };

    const handleInsert = async () => {
        try {
            await insertProducts([getProductData()]);
            alert("Product Inserted Successfully");
            setProduct({
                ProductID: "",
                Name: "",
                Price: "",
                Category: "",
                Stock: ""
            });
            fetchProducts();
        } catch (error) {
            alert("Product Insert Failed");
            console.log(error);
        }
    };

    return (
        <section>
            <h1>Product Management</h1>

            <input placeholder="Product ID" value={product.ProductID}
                onChange={e => setProduct({...product, ProductID: e.target.value})} />

            <input placeholder="Product Name" value={product.Name}
                onChange={e => setProduct({...product, Name: e.target.value})} />

            <input type="number" placeholder="Price" value={product.Price}
                onChange={e => setProduct({...product, Price: e.target.value})} />

            <input placeholder="Category" value={product.Category}
                onChange={e => setProduct({...product, Category: e.target.value})} />

            <input type="number" placeholder="Stock" value={product.Stock}
                onChange={e => setProduct({...product, Stock: e.target.value})} />

            <button onClick={handleAdd}>ADD</button>
            <button onClick={handleInsert}>INSERT</button>
            <button onClick={fetchProducts}>FETCH</button>

            <h2>Product Details</h2>

            <table>
                <thead>
                    <tr>
                        <th>Product ID</th>
                        <th>Name</th>
                        <th>Price</th>
                        <th>Category</th>
                        <th>Stock</th>
                    </tr>
                </thead>
                <tbody>
                    {products.map(p => (
                        <tr key={p._id}>
                            <td>{p.ProductID}</td>
                            <td>{p.Name}</td>
                            <td>{p.Price}</td>
                            <td>{p.Category}</td>
                            <td>{p.Stock}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </section>
    );
}

export default Products;
