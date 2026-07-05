import { useContext, useState } from "react";
import { ComplaintsContext } from "./ComplaintsContext";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";

const statusBadge = (s) => {
    const map = {
        Open: "bg-danger",
        Investigating: "bg-warning text-dark",
        Resolved: "bg-success",
        Dismissed: "bg-secondary"
    };
    return <span className={`badge ${map[s] || "bg-secondary"}`}>{s}</span>;
};

function Complaints() {

    const { complaints, handleEditComplaint, handleDeleteComplaint, handleResolveComplaint } = useContext(ComplaintsContext);

    const [view, setView] = useState("list");
    const [editData, setEditData] = useState(null);
    const [editId, setEditId] = useState(null);
    const [filterStatus, setFilterStatus] = useState("All");

    const schema = z.object({
        status: z.string().min(1, { message: "Please select a status." }),
        actionTaken: z.string().max(50, { message: "Maximum 50 characters." }),
        notes: z.string().max(200, { message: "Maximum 200 characters." }),
    });

    const { register, handleSubmit, formState: { errors }, reset } = useForm({ resolver: zodResolver(schema) });

    const openEdit = (c) => {
        setEditData({ ...c });
        setEditId(c.id);
        reset({
            status: c.status,
            actionTaken: c.actionTaken,
            notes: c.notes,
        });
        setView("edit");
    };

    function handleEdit(data) {
        handleEditComplaint(editId, { ...editData, ...data });
        setView("list");
    }

    const handleDelete = (id) => {
        if (window.confirm("Delete this complaint?")) {
            handleDeleteComplaint(id);
        }
    };

    const handleResolve = (id) => {
        handleResolveComplaint(id);
    };

    const filtered = filterStatus === "All"
        ? complaints
        : complaints.filter(c => c.status === filterStatus);

    if (view === "edit") {
        return (
            <div className="p-4">
                <button className="btn btn-outline-secondary btn-sm mb-3" onClick={() => setView("list")}>
                    ← Back to Complaints
                </button>
                <h4 className="fw-bold mb-4">📝 Update Complaint — {editData.id}</h4>
                <div className="card p-4 shadow-sm" style={{ maxWidth: "700px" }}>
                    <div className="row g-3 mb-3">
                        <div className="col-md-6">
                            <label className="form-label fw-semibold">Complainant</label>
                            <input className="form-control bg-light"
                                value={`${editData.complainant} (${editData.complainantRole})`} readOnly />
                        </div>
                        <div className="col-md-6">
                            <label className="form-label fw-semibold">Against</label>
                            <input className="form-control bg-light" value={editData.against || ""} readOnly />
                        </div>
                        <div className="col-md-6">
                            <label className="form-label fw-semibold">Type</label>
                            <input className="form-control bg-light" value={editData.type || ""} readOnly />
                        </div>
                        <div className="col-md-6">
                            <label className="form-label fw-semibold">Property</label>
                            <input className="form-control bg-light" value={editData.property || ""} readOnly />
                        </div>
                    </div>
                    <hr />
                    <form onSubmit={handleSubmit(handleEdit)}>
                        <div className="row g-3">
                            <div className="col-md-6">
                                <label className="form-label fw-semibold">Status</label>
                                <select className="form-select" {...register("status")}>
                                    <option value="">Select Status</option>
                                    <option>Open</option>
                                    <option>Investigating</option>
                                    <option>Resolved</option>
                                    <option>Dismissed</option>
                                </select>
                                {errors.status && <p className="text-danger">{errors.status.message}</p>}
                            </div>
                            <div className="col-md-6">
                                <label className="form-label fw-semibold">Action Taken</label>
                                <select className="form-select" {...register("actionTaken")}>
                                    <option value="">No Action</option>
                                    <option>Warning Issued</option>
                                    <option>Account Blocked</option>
                                    <option>Account Deleted</option>
                                    <option>Property Removed</option>
                                </select>
                                {errors.actionTaken && <p className="text-danger">{errors.actionTaken.message}</p>}
                            </div>
                            <div className="col-12">
                                <label className="form-label fw-semibold">Notes</label>
                                <textarea className="form-control" rows="4" {...register("notes")} />
                                {errors.notes && <p className="text-danger">{errors.notes.message}</p>}
                            </div>
                        </div>
                        <div className="mt-4 d-flex gap-2">
                            <button type="submit" className="btn btn-success">💾 Save Changes</button>
                            <button type="button" className="btn btn-outline-secondary" onClick={() => setView("list")}>Cancel</button>
                        </div>
                    </form>
                </div>
            </div>
        );
    }

    return (
        <div className="p-4">
            <h4 className="fw-bold">📋 Complaints Management</h4>
            <div className="d-flex gap-2 mb-3 flex-wrap">
                {["All", "Open", "Investigating", "Resolved", "Dismissed"].map(s => (
                    <button key={s}
                        className={`btn btn-sm ${filterStatus === s ? "btn-dark" : "btn-outline-secondary"}`}
                        onClick={() => setFilterStatus(s)}>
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
                                <th>Complainant</th>
                                <th>Against</th>
                                <th>Type</th>
                                <th>Property</th>
                                <th>Status</th>
                                <th>Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {filtered.length === 0 ? (
                                <tr>
                                    <td colSpan="7" className="text-center py-3">No complaints found</td>
                                </tr>
                            ) : (
                                filtered.map(c => (
                                    <tr key={c.id}>
                                        <td>{c.id}</td>
                                        <td>
                                            {c.complainant}
                                            <span className="badge bg-info text-dark ms-2">{c.complainantRole}</span>
                                        </td>
                                        <td>{c.against}</td>
                                        <td>{c.type}</td>
                                        <td>{c.property}</td>
                                        <td>{statusBadge(c.status)}</td>
                                        <td>
                                            <button className="btn btn-warning btn-sm me-1" onClick={() => openEdit(c)}>✏️</button>
                                            {c.status !== "Resolved" && (
                                                <button className="btn btn-success btn-sm me-1" onClick={() => handleResolve(c.id)}>✅</button>
                                            )}
                                            <button className="btn btn-danger btn-sm" onClick={() => handleDelete(c.id)}>🗑️</button>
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

export default Complaints;