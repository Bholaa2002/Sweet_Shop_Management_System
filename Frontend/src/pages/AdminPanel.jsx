import { useEffect, useState } from "react";
import api from "../api/axios";

export default function AdminPanel() {
    const [sweets, setSweets] = useState([]);
    const [form, setForm] = useState({
        name: "",
        category: "",
        price: "",
        quantity: "",
    });

    const fetchSweets = async () => {
        const res = await api.get("/sweets");
        setSweets(res.data);
    };

    useEffect(() => {
        fetchSweets();
    }, []);

    const handleChange = (e) =>
        setForm({ ...form, [e.target.name]: e.target.value });

    const addSweet = async () => {
        await api.post("/sweets", form);
        fetchSweets();
    };

    const deleteSweet = async (id) => {
        await api.delete(`/sweets/${id}`);
        fetchSweets();
    };

    const restock = async (id) => {
        const qty = prompt("Enter restock quantity");
        if (!qty) return;
        await api.post(`/sweets/${id}/restock`, { quantity: qty });
        fetchSweets();
    };

    return (
        <div style={{ padding: 40 }}>
            <h2>👑 Admin Panel</h2>

            <h4>Add Sweet</h4>
            <input name="name" placeholder="Name" onChange={handleChange} />
            <input name="category" placeholder="Category" onChange={handleChange} />
            <input name="price" placeholder="Price" onChange={handleChange} />
            <input name="quantity" placeholder="Quantity" onChange={handleChange} />
            <button onClick={addSweet}>Add</button>

            <hr />

            <h4>Manage Sweets</h4>
            {sweets.map((s) => (
                <div key={s._id}>
                    {s.name} ({s.quantity})
                    <button onClick={() => restock(s._id)}>Restock</button>
                    <button onClick={() => deleteSweet(s._id)}>Delete</button>
                </div>
            ))}
        </div>
    );
}
