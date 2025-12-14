import { useEffect, useState } from "react";
import api from "../api/axios";

export default function Dashboard() {
    const [sweets, setSweets] = useState([]);
    const [loading, setLoading] = useState(true);
    const [filters, setFilters] = useState({
        name: "",
        category: "",
        minPrice: "",
        maxPrice: "",
    });

    const fetchSweets = async () => {
        try {
            const res = await api.get("/sweets", { params: filters });
            setSweets(res.data);
        } catch (err) {
            alert("Failed to load sweets");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchSweets();
    }, []);

    const handlePurchase = async (id) => {
        try {
            await api.post(`/sweets/${id}/purchase`);
            fetchSweets();
        } catch (err) {
            alert(err.response?.data?.message || "Purchase failed");
        }
    };

    const handleChange = (e) => {
        setFilters({ ...filters, [e.target.name]: e.target.value });
    };

    if (loading) return <h2 style={{ padding: 40 }}>Loading...</h2>;

    return (
        <div style={{ padding: 40 }}>
            <h2>🍬 Sweet Shop Dashboard</h2>

            {/* 🔍 Search & Filter */}
            <div style={{ margin: "20px 0", display: "flex", gap: "10px" }}>
                <input
                    name="name"
                    placeholder="Search name"
                    onChange={handleChange}
                />
                <input
                    name="category"
                    placeholder="Category"
                    onChange={handleChange}
                />
                <input
                    name="minPrice"
                    placeholder="Min ₹"
                    type="number"
                    onChange={handleChange}
                />
                <input
                    name="maxPrice"
                    placeholder="Max ₹"
                    type="number"
                    onChange={handleChange}
                />
                <button onClick={fetchSweets}>Search</button>
            </div>

            {sweets.length === 0 ? (
                <p>No sweets found</p>
            ) : (
                <table border="1" cellPadding="10">
                    <thead>
                        <tr>
                            <th>Name</th>
                            <th>Category</th>
                            <th>Price</th>
                            <th>Qty</th>
                            <th>Action</th>
                        </tr>
                    </thead>
                    <tbody>
                        {sweets.map((s) => (
                            <tr key={s._id}>
                                <td>{s.name}</td>
                                <td>{s.category}</td>
                                <td>{s.price}</td>
                                <td>{s.quantity}</td>
                                <td>
                                    <button
                                        disabled={s.quantity === 0}
                                        onClick={() => handlePurchase(s._id)}
                                    >
                                        {s.quantity === 0 ? "Out" : "Purchase"}
                                    </button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            )}
        </div>
    );
}
