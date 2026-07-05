import { useState, useEffect } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { get_agreements, process_agreement, update_agreement, delete_agreement } from "../Userinterface/serviceApi";

const statusBadge = (s) => {
    const map = {
        Active: "bg-success",
        Expired: "bg-secondary",
        Disputed: "bg-danger",
        Terminated: "bg-dark"
    };
    return <span className={`badge ${map[s] || "bg-secondary"}`}>{s}</span>;
};

function RentalAgreements() {
    const [agreements, setAgreements] = useState([]);
    const [view, setView] = useState("list");
    const [editData, setEditData] = useState(null);
    const [editId, setEditId] = useState(null);
    const [filterStatus, setFilterStatus] = useState("All");

    useEffect(() => {
        fetchAgreements();
    }, []);

    const fetchAgreements = async () => {
        try {
            const result = await get_agreements();
            if (result.success) {
                setAgreements(result.data);
            }
        } catch (error) {
            console.error("Error fetching agreements:", error);
        }
    };

    // ── EDIT SCHEMA ──
    const editSchema = z.object({
        status: z.string().min(1, { message: "Please select a status." }),
        endDate: z.string().min(1, { message: "End date is required." }),
        notes: z.string().max(200, { message: "Maximum 200 characters." }),
    });

    // ── ADD SCHEMA ──
    const addSchema = z.object({
        tenant: z.string().min(2, { message: "Tenant name required." }),
        landlord: z.string().min(2, { message: "Landlord name required." }),
        property: z.string().min(2, { message: "Property name required." }),
        rent: z.string().min(1, { message: "Rent is required." }),
        startDate: z.string().min(1, { message: "Start date is required." }),
        endDate: z.string().min(1, { message: "End date is required." }),
        status: z.string().min(1, { message: "Please select a status." }),
        notes: z.string().max(200, { message: "Maximum 200 characters." }).optional(),
    });

    const editForm = useForm({ resolver: zodResolver(editSchema) });
    const addForm = useForm({ resolver: zodResolver(addSchema) });

    const openEdit = (a) => {
        setEditData({ ...a });
        setEditId(a.id);
        editForm.reset({ status: a.status, endDate: a.endDate, notes: a.notes });
        setView("edit");
    };

    const openAdd = () => {
        addForm.reset({ tenant: "", landlord: "", property: "", rent: "", startDate: "", endDate: "", status: "", notes: "" });
        setView("add");
    };

    // ── HANDLE EDIT ──
    async function handleEdit(data) {
        try {
            const result = await update_agreement({ ...editData, ...data, id: editId });
            if (result.success) {
                setAgreements(agreements.map(a =>
                    a.id === editId ? { ...editData, ...data, id: editId } : a
                ));
                alert(result.message);
                setView("list");
            } else {
                alert("Error: " + result.message);
            }
        } catch (error) {
            alert("Server error occurred.");
        }
    }

    // ── HANDLE ADD ──
    async function handleAdd(data) {
        try {
            const result = await process_agreement(data);
            if (result.success) {
                setAgreements([...agreements, { ...data, id: result.id }]);
                alert(result.message);
                setView("list");
            } else {
                alert("Error: " + result.message);
            }
        } catch (error) {
            alert("Server error occurred.");
        }
    }

    // ── HANDLE DELETE ──
    const handleDelete = async (id) => {
        if (window.confirm("Delete this agreement?")) {
            try {
                const result = await delete_agreement(id);
                if (result.success) {
                    setAgreements(agreements.filter(a => a.id !== id));
                    alert(result.message);
                } else {
                    alert("Error: " + result.message);
                }
            } catch (error) {
                alert("Server error occurred.");
            }
        }
    };

    const filtered = filterStatus === "All"
        ? agreements
        : agreements.filter(a => a.status === filterStatus);

    // ── ADD VIEW ──
    if (view === "add") {
        return (
            <div className="p-4">
                <button className="btn btn-outline-secondary btn-sm mb-3" onClick={() => setView("list")}>
                    ← Back to Agreements
                </button>
                <h4 className="fw-bold mb-4">➕ New Agreement</h4>
                <div className="card p-4 shadow-sm" style={{ maxWidth: "700px" }}>
                    <form onSubmit={addForm.handleSubmit(handleAdd)}>
                        <div className="row g-3">
                            <div className="col-md-6">
                                <label className="form-label fw-semibold">Tenant</label>
                                <input type="text" className="form-control" {...addForm.register("tenant")} />
                                {addForm.formState.errors.tenant && <p className="text-danger">{addForm.formState.errors.tenant.message}</p>}
                            </div>
                            <div className="col-md-6">
                                <label className="form-label fw-semibold">Landlord</label>
                                <input type="text" className="form-control" {...addForm.register("landlord")} />
                                {addForm.formState.errors.landlord && <p className="text-danger">{addForm.formState.errors.landlord.message}</p>}
                            </div>
                            <div className="col-md-6">
                                <label className="form-label fw-semibold">Property</label>
                                <input type="text" className="form-control" {...addForm.register("property")} />
                                {addForm.formState.errors.property && <p className="text-danger">{addForm.formState.errors.property.message}</p>}
                            </div>
                            <div className="col-md-6">
                                <label className="form-label fw-semibold">Rent (PKR)</label>
                                <input type="number" className="form-control" {...addForm.register("rent")} />
                                {addForm.formState.errors.rent && <p className="text-danger">{addForm.formState.errors.rent.message}</p>}
                            </div>
                            <div className="col-md-6">
                                <label className="form-label fw-semibold">Start Date</label>
                                <input type="date" className="form-control" {...addForm.register("startDate")} />
                                {addForm.formState.errors.startDate && <p className="text-danger">{addForm.formState.errors.startDate.message}</p>}
                            </div>
                            <div className="col-md-6">
                                <label className="form-label fw-semibold">End Date</label>
                                <input type="date" className="form-control" {...addForm.register("endDate")} />
                                {addForm.formState.errors.endDate && <p className="text-danger">{addForm.formState.errors.endDate.message}</p>}
                            </div>
                            <div className="col-md-6">
                                <label className="form-label fw-semibold">Status</label>
                                <select className="form-select" {...addForm.register("status")}>
                                    <option value="">Select Status</option>
                                    <option>Active</option>
                                    <option>Expired</option>
                                    <option>Disputed</option>
                                    <option>Terminated</option>
                                </select>
                                {addForm.formState.errors.status && <p className="text-danger">{addForm.formState.errors.status.message}</p>}
                            </div>
                            <div className="col-12">
                                <label className="form-label fw-semibold">Notes</label>
                                <textarea className="form-control" rows="3" {...addForm.register("notes")} />
                                {addForm.formState.errors.notes && <p className="text-danger">{addForm.formState.errors.notes.message}</p>}
                            </div>
                        </div>
                        <div className="mt-4 d-flex gap-2">
                            <button type="submit" className="btn btn-primary">➕ Add Agreement</button>
                            <button type="button" className="btn btn-outline-secondary" onClick={() => setView("list")}>Cancel</button>
                        </div>
                    </form>
                </div>
            </div>
        );
    }

    // ── EDIT VIEW ──
    if (view === "edit") {
        return (
            <div className="p-4">
                <button className="btn btn-outline-secondary btn-sm mb-3" onClick={() => setView("list")}>
                    ← Back to Agreements
                </button>
                <h4 className="fw-bold mb-4">✏️ Update Agreement — {editData.id}</h4>
                <div className="card p-4 shadow-sm" style={{ maxWidth: "700px" }}>
                    <p className="text-muted mb-3" style={{ fontSize: "13px" }}>
                        Only status, end date, and notes can be updated.
                    </p>
                    <div className="row g-3 mb-3">
                        <div className="col-md-4">
                            <label className="form-label fw-semibold">Tenant</label>
                            <input className="form-control bg-light" value={editData.tenant || ""} readOnly />
                        </div>
                        <div className="col-md-4">
                            <label className="form-label fw-semibold">Landlord</label>
                            <input className="form-control bg-light" value={editData.landlord || ""} readOnly />
                        </div>
                        <div className="col-md-4">
                            <label className="form-label fw-semibold">Property</label>
                            <input className="form-control bg-light" value={editData.property || ""} readOnly />
                        </div>
                        <div className="col-md-4">
                            <label className="form-label fw-semibold">Rent</label>
                            <input className="form-control bg-light" value={editData.rent || ""} readOnly />
                        </div>
                    </div>
                    <hr />
                    <form onSubmit={editForm.handleSubmit(handleEdit)}>
                        <div className="row g-3">
                            <div className="col-md-6">
                                <label className="form-label fw-semibold">Status</label>
                                <select className="form-select" {...editForm.register("status")}>
                                    <option value="">Select Status</option>
                                    <option>Active</option>
                                    <option>Expired</option>
                                    <option>Disputed</option>
                                    <option>Terminated</option>
                                </select>
                                {editForm.formState.errors.status && <p className="text-danger">{editForm.formState.errors.status.message}</p>}
                            </div>
                            <div className="col-md-6">
                                <label className="form-label fw-semibold">End Date</label>
                                <input type="date" className="form-control" {...editForm.register("endDate")} />
                                {editForm.formState.errors.endDate && <p className="text-danger">{editForm.formState.errors.endDate.message}</p>}
                            </div>
                            <div className="col-12">
                                <label className="form-label fw-semibold">Notes</label>
                                <textarea className="form-control" rows="3" {...editForm.register("notes")} />
                                {editForm.formState.errors.notes && <p className="text-danger">{editForm.formState.errors.notes.message}</p>}
                            </div>
                        </div>
                        <div className="mt-4 d-flex gap-2">
                            <button type="submit" className="btn btn-success">💾 Save</button>
                            <button type="button" className="btn btn-outline-secondary" onClick={() => setView("list")}>Cancel</button>
                        </div>
                    </form>
                </div>
            </div>
        );
    }

    // ── LIST VIEW ──
    return (
        <div className="p-4">
            <div className="d-flex justify-content-between align-items-center mb-3">
                <h4 className="fw-bold mb-0">📄 Rental Agreements</h4>
                <button className="btn btn-primary" onClick={openAdd}>➕ New Agreement</button>
            </div>
            <div className="d-flex gap-2 mb-3 flex-wrap">
                {["All", "Active", "Expired", "Disputed", "Terminated"].map(s => (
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
                                <th>Tenant</th>
                                <th>Landlord</th>
                                <th>Property</th>
                                <th>Rent</th>
                                <th>Start</th>
                                <th>End</th>
                                <th>Status</th>
                                <th>Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {filtered.length === 0 ? (
                                <tr>
                                    <td colSpan="9" className="text-center py-3">No agreements found</td>
                                </tr>
                            ) : (
                                filtered.map(a => (
                                    <tr key={a.id}>
                                        <td>{a.id}</td>
                                        <td>{a.tenant}</td>
                                        <td>{a.landlord}</td>
                                        <td>{a.property}</td>
                                        <td>{a.rent}</td>
                                        <td>{a.startDate}</td>
                                        <td>{a.endDate}</td>
                                        <td>{statusBadge(a.status)}</td>
                                        <td>
                                            <button className="btn btn-warning btn-sm me-1" onClick={() => openEdit(a)}>✏️</button>
                                            <button className="btn btn-danger btn-sm" onClick={() => handleDelete(a.id)}>🗑️</button>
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

export default RentalAgreements;