import { useContext, useState } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { UsersContext } from "./UsersContext";

const statusBadge = (s) => {
    const map = { Verified: "bg-success", Unverified: "bg-warning text-dark", Blocked: "bg-danger" };
    return <span className={`badge ${map[s] || "bg-secondary"}`}>{s}</span>;
};

const roleBadge = (r) => (
    <span className={`badge ${r === "Tenant" ? "bg-info text-dark" : "bg-primary"}`}>{r}</span>
);

function Users() {

    // ── GET DATA AND FUNCTIONS FROM CONTEXT ──
    const { users, handleAddUser, handleDeleteUser, handleEditUser, handleToggleBlock } = useContext(UsersContext);

    const [view, setView] = useState("list");
    const [editId, setEditId] = useState(null);
    const [search, setSearch] = useState("");

    const schema = z.object({
        name: z.string().min(3, { message: "Minimum 3 characters." }).max(50, { message: "Maximum 50 characters." }),
        cnic: z.string().min(13, { message: "Minimum 13 characters." }).max(20, { message: "Maximum 20 characters." }),
        phone: z.string().min(10, { message: "Minimum 10 numbers." }).max(15, { message: "Maximum 15 numbers." }),
        email: z.string().email({ message: "Enter a valid email." }),
        role: z.string().min(1, { message: "Please select a role." }),
        status: z.string().min(1, { message: "Please select a status." }),
    });

    const { register, handleSubmit, formState: { errors }, reset } = useForm({ resolver: zodResolver(schema) });

    const openAdd = () => {
        reset({ name: "", cnic: "", phone: "", email: "", role: "", status: "" });
        setView("add");
    };

    const openEdit = (user) => {
        setEditId(user.id);
        reset({ name: user.name, cnic: user.cnic, phone: user.phone, email: user.email, role: user.role, status: user.status });
        setView("edit");
    };

    function onAdd(data) {
        handleAddUser(data);
        setView("list");
    }

    function onEdit(data) {
        handleEditUser(editId, data);
        setView("list");
    }

    const filtered = users.filter(u =>
        u.name.toLowerCase().includes(search.toLowerCase()) || u.cnic.includes(search)
    );

    if (view === "add" || view === "edit") {
        return (
            <div className="p-4">
                <button className="btn btn-outline-secondary btn-sm mb-3" onClick={() => setView("list")}>← Back</button>
                <h4 className="fw-bold mb-4">{view === "add" ? "➕ Add User" : "✏️ Edit User"}</h4>
                <div className="card p-4 shadow-sm" style={{ maxWidth: "650px" }}>
                    <form onSubmit={handleSubmit(view === "add" ? onAdd : onEdit)}>
                        <div className="row g-3">
                            <div className="col-md-6">
                                <label className="form-label fw-semibold">Name</label>
                                <input type="text" className="form-control" {...register("name")} />
                                {errors.name && <p className="text-danger">{errors.name.message}</p>}
                            </div>
                            <div className="col-md-6">
                                <label className="form-label fw-semibold">CNIC</label>
                                <input type="text" className="form-control" {...register("cnic")} />
                                {errors.cnic && <p className="text-danger">{errors.cnic.message}</p>}
                            </div>
                            <div className="col-md-6">
                                <label className="form-label fw-semibold">Phone</label>
                                <input type="text" className="form-control" {...register("phone")} />
                                {errors.phone && <p className="text-danger">{errors.phone.message}</p>}
                            </div>
                            <div className="col-md-6">
                                <label className="form-label fw-semibold">Email</label>
                                <input type="email" className="form-control" {...register("email")} />
                                {errors.email && <p className="text-danger">{errors.email.message}</p>}
                            </div>
                            <div className="col-md-6">
                                <label className="form-label fw-semibold">Role</label>
                                <select className="form-select" {...register("role")}>
                                    <option value="">Select Role</option>
                                    <option>Tenant</option>
                                    <option>Landlord</option>
                                </select>
                                {errors.role && <p className="text-danger">{errors.role.message}</p>}
                            </div>
                            <div className="col-md-6">
                                <label className="form-label fw-semibold">Status</label>
                                <select className="form-select" {...register("status")}>
                                    <option value="">Select Status</option>
                                    <option>Verified</option>
                                    <option>Unverified</option>
                                    <option>Blocked</option>
                                </select>
                                {errors.status && <p className="text-danger">{errors.status.message}</p>}
                            </div>
                        </div>
                        <button type="submit" className="btn btn-primary mt-3">Save</button>
                    </form>
                </div>
            </div>
        );
    }

    return (
        <div className="p-4">
            <h4>👤 Users</h4>
            <input className="form-control mb-3" placeholder="Search..." value={search} onChange={(e) => setSearch(e.target.value)} />
            <table className="table table-bordered">
                <thead>
                    <tr><th>Name</th><th>CNIC</th><th>Role</th><th>Status</th><th>Actions</th></tr>
                </thead>
                <tbody>
                    {filtered.map(u => (
                        <tr key={u.id}>
                            <td>{u.name}</td>
                            <td>{u.cnic}</td>
                            <td>{roleBadge(u.role)}</td>
                            <td>{statusBadge(u.status)}</td>
                            <td>
                                <button className="btn btn-sm btn-warning me-1" onClick={() => openEdit(u)}>Edit</button>
                                <button className="btn btn-sm btn-secondary me-1" onClick={() => handleToggleBlock(u.id)}>Toggle</button>
                                <button className="btn btn-sm btn-danger" onClick={() => handleDeleteUser(u.id)}>Delete</button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
            <button className="btn btn-primary" onClick={openAdd}>Add User</button>
        </div>
    );
}

export default Users;
