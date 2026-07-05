import { useState, useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { process_property, get_properties, update_property, delete_property } from "./serviceApi";

const schema = z.object({
    name: z.string().min(2, { message: "Name required." }),
    type: z.string().min(1, { message: "Type required." }),
    city: z.string().min(2, { message: "City required." }),
    address: z.string().min(2, { message: "Address required." }),
    rent: z.string().min(1, { message: "Rent required." }),
    img: z.string().optional(),
});

function LandlordProperties() {

    const user = JSON.parse(localStorage.getItem("user"));
    const [properties, setProperties] = useState([]);
    const [view, setView] = useState("list");
    const [editId, setEditId] = useState(null);

    const { register, handleSubmit, formState: { errors }, reset } = useForm({ resolver: zodResolver(schema) });

    useEffect(() => {
        fetchProperties();
    }, []);

    const fetchProperties = async () => {
        try {
            const result = await get_properties();
            if (result.success) {
                // Sirf is landlord ki properties
                const myProperties = result.data.filter(p => p.landlord === user.name);
                setProperties(myProperties);
            }
        } catch (error) {
            console.error("Error fetching properties:", error);
        }
    };

    const statusBadge = (s) => {
        const map = {
            Valid: "bg-success",
            Fake: "bg-danger",
            Pending: "bg-warning text-dark",
        };
        return <span className={`badge ${map[s] || "bg-secondary"}`}>{s || "Pending"}</span>;
    };

    const openAdd = () => {
        reset({ name: "", type: "", city: "", address: "", rent: "", img: "" });
        setView("add");
    };

    const openEdit = (p) => {
        setEditId(p.id);
        reset({ name: p.name, type: p.type, city: p.city, address: p.address, rent: String(p.rent), img: p.img || "" });
        setView("edit");
    };

    const handleAdd = async (data) => {
        try {
            const result = await process_property({ ...data, landlord: user.name, status: "Pending" });
            if (result.success) {
                alert(result.message);
                fetchProperties();
                setView("list");
            } else {
                alert("Error: " + result.message);
            }
        } catch (error) {
            alert("Server error occurred.");
        }
    };

    const handleEdit = async (data) => {
        try {
            const result = await update_property({ ...data, id: editId, landlord: user.name, status: "Pending" });
            if (result.success) {
                alert(result.message);
                fetchProperties();
                setView("list");
            } else {
                alert("Error: " + result.message);
            }
        } catch (error) {
            alert("Server error occurred.");
        }
    };

    const handleDelete = async (id) => {
        if (window.confirm("Delete this property?")) {
            try {
                const result = await delete_property(id);
                if (result.success) {
                    alert(result.message);
                    setProperties(properties.filter(p => p.id !== id));
                } else {
                    alert("Error: " + result.message);
                }
            } catch (error) {
                alert("Server error occurred.");
            }
        }
    };

    // ── FORM VIEW ──
    if (view === "add" || view === "edit") {
        return (
            <div className="container py-5">
                <button className="btn btn-outline-secondary btn-sm mb-3" onClick={() => setView("list")}>
                    ← Back
                </button>
                <h4 className="fw-bold mb-4">{view === "add" ? "➕ Add Property" : "✏️ Edit Property"}</h4>
                <div className="card p-4 shadow-sm" style={{ maxWidth: "700px" }}>
                    <form onSubmit={handleSubmit(view === "add" ? handleAdd : handleEdit)}>
                        <div className="row g-3">
                            <div className="col-md-6">
                                <label className="form-label fw-semibold">Property Name</label>
                                <input type="text" className="form-control" {...register("name")} />
                                {errors.name && <p className="text-danger">{errors.name.message}</p>}
                            </div>
                            <div className="col-md-6">
                                <label className="form-label fw-semibold">Type</label>
                                <select className="form-select" {...register("type")}>
                                    <option value="">Select Type</option>
                                    <option>House</option>
                                    <option>Apartment</option>
                                    <option>Flat</option>
                                    <option>Office</option>
                                    <option>Shop</option>
                                </select>
                                {errors.type && <p className="text-danger">{errors.type.message}</p>}
                            </div>
                            <div className="col-md-6">
                                <label className="form-label fw-semibold">City</label>
                                <input type="text" className="form-control" {...register("city")} />
                                {errors.city && <p className="text-danger">{errors.city.message}</p>}
                            </div>
                            <div className="col-md-6">
                                <label className="form-label fw-semibold">Address</label>
                                <input type="text" className="form-control" {...register("address")} />
                                {errors.address && <p className="text-danger">{errors.address.message}</p>}
                            </div>
                            <div className="col-md-6">
                                <label className="form-label fw-semibold">Rent (PKR)</label>
                                <input type="number" className="form-control" {...register("rent")} />
                                {errors.rent && <p className="text-danger">{errors.rent.message}</p>}
                            </div>
                            <div className="col-md-6">
                                <label className="form-label fw-semibold">Image URL (optional)</label>
                                <input type="text" className="form-control" {...register("img")} />
                            </div>
                        </div>
                        <div className="mt-4 d-flex gap-2">
                            <button type="submit" className="btn btn-primary">
                                {view === "add" ? "➕ Add Property" : "💾 Save Changes"}
                            </button>
                            <button type="button" className="btn btn-outline-secondary" onClick={() => setView("list")}>
                                Cancel
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        );
    }

    // ── LIST VIEW ──
    return (
        <div className="container py-5">
            <div className="d-flex justify-content-between align-items-center mb-4">
                <h4 className="fw-bold mb-0">🏠 My Properties</h4>
                <button className="btn btn-primary" onClick={openAdd}>➕ Add Property</button>
            </div>

            {properties.length === 0 ? (
                <div className="text-center py-5">
                    <p className="text-muted">No properties added yet.</p>
                    <button className="btn btn-primary" onClick={openAdd}>➕ Add Your First Property</button>
                </div>
            ) : (
                <div className="table-responsive">
                    <table className="table table-bordered table-hover">
                        <thead className="table-dark">
                            <tr>
                                <th>Name</th>
                                <th>Type</th>
                                <th>City</th>
                                <th>Rent</th>
                                <th>Status</th>
                                <th>Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {properties.map(p => (
                                <tr key={p.id}>
                                    <td>{p.name}</td>
                                    <td>{p.type}</td>
                                    <td>{p.city}</td>
                                    <td>PKR {p.rent}</td>
                                    <td>{statusBadge(p.status)}</td>
                                    <td>
                                        <button className="btn btn-warning btn-sm me-1" onClick={() => openEdit(p)}>✏️</button>
                                        <button className="btn btn-danger btn-sm" onClick={() => handleDelete(p.id)}>🗑️</button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            )}
        </div>
    );
}

export default LandlordProperties;