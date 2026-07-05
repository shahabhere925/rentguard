import { useContext, useState } from "react";
import { PropertiesContext } from "../Admin/PropertiesContext";

function PropertyManagement() {

    const { properties, handleDeleteProperty, handleMarkFake, handleMarkValid, handleEditProperty } = useContext(PropertiesContext);

    const [filterStatus, setFilterStatus] = useState("All");

    const statusBadge = (s) => {
        const map = {
            Valid: "bg-success",
            Fake: "bg-danger",
            Pending: "bg-warning text-dark",
        };
        return <span className={`badge ${map[s] || "bg-secondary"}`}>{s || "Pending"}</span>;
    };

    const handleApprove = (p) => {
        handleMarkValid(p.id);
    };

    const handleReject = (p) => {
        handleMarkFake(p.id);
    };

    const filtered = filterStatus === "All"
        ? properties
        : properties.filter(p => p.status === filterStatus);

    return (
        <div className="p-4">
            <h4 className="fw-bold">🏠 Property Management</h4>

            {/* FILTER BUTTONS */}
            <div className="d-flex gap-2 mb-3 flex-wrap">
                {["All", "Valid", "Pending", "Fake"].map(s => (
                    <button
                        key={s}
                        className={`btn btn-sm ${filterStatus === s ? "btn-dark" : "btn-outline-secondary"}`}
                        onClick={() => setFilterStatus(s)}
                    >
                        {s}
                    </button>
                ))}
            </div>

            <div className="card shadow-sm">
                <div className="table-responsive">
                    <table className="table table-hover mb-0">
                        <thead className="table-dark">
                            <tr>
                                <th>ID</th>
                                <th>Name</th>
                                <th>Type</th>
                                <th>City</th>
                                <th>Landlord</th>
                                <th>Rent</th>
                                <th>Status</th>
                                <th>Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {filtered.length === 0 ? (
                                <tr>
                                    <td colSpan="8" className="text-center py-3">No properties found</td>
                                </tr>
                            ) : (
                                filtered.map(p => (
                                    <tr key={p.id}>
                                        <td>{p.id}</td>
                                        <td>{p.name}</td>
                                        <td>{p.type}</td>
                                        <td>{p.city}</td>
                                        <td>{p.landlord}</td>
                                        <td>PKR {p.rent}</td>
                                        <td>{statusBadge(p.status)}</td>
                                        <td>
                                            {p.status === "Pending" && (
                                                <>
                                                    <button className="btn btn-success btn-sm me-1" onClick={() => handleApprove(p)}>✅ Approve</button>
                                                    <button className="btn btn-danger btn-sm me-1" onClick={() => handleReject(p)}>❌ Reject</button>
                                                </>
                                            )}
                                            {p.status === "Valid" && (
                                                <button className="btn btn-warning btn-sm me-1" onClick={() => handleMarkFake(p.id)}>🚩 Mark Fake</button>
                                            )}
                                            {p.status === "Fake" && (
                                                <button className="btn btn-success btn-sm me-1" onClick={() => handleMarkValid(p.id)}>✅ Mark Valid</button>
                                            )}
                                            <button className="btn btn-danger btn-sm" onClick={() => handleDeleteProperty(p.id)}>🗑️</button>
                                        </td>
                                    </tr>
                                ))
                            )}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
}

export default PropertyManagement;