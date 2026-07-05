import { useState, useEffect } from "react";
import { get_users, update_user } from "../Userinterface/serviceApi";

const statusBadge = (s) => {
    const map = {
        Pending: "bg-warning text-dark",
        Approved: "bg-success",
        Rejected: "bg-danger"
    };
    return <span className={`badge ${map[s] || "bg-secondary"}`}>{s}</span>;
};

function Requests() {
    const [requests, setRequests] = useState([]);
    const [filterStatus, setFilterStatus] = useState("All");
    const [search, setSearch] = useState("");

    useEffect(() => {
        const fetchUsers = async () => {
            try {
                const result = await get_users();
                if (result.success) {
                    setRequests(result.data);
                }
            } catch (error) {
                console.error("Error fetching users:", error);
            }
        };
        fetchUsers();
    }, []);

    const handleApprove = async (id) => {
        try {
            const target = requests.find(r => r.id === id);
            const result = await update_user({ ...target, status: "Approved" });
            if (result.success) {
                setRequests(requests.map(r =>
                    r.id === id ? { ...r, status: "Approved" } : r
                ));
            } else {
                alert("Error: " + result.message);
            }
        } catch (error) {
            alert("Server error occurred.");
        }
    };

    const handleReject = async (id) => {
        try {
            const target = requests.find(r => r.id === id);
            const result = await update_user({ ...target, status: "Rejected" });
            if (result.success) {
                setRequests(requests.map(r =>
                    r.id === id ? { ...r, status: "Rejected" } : r
                ));
            } else {
                alert("Error: " + result.message);
            }
        } catch (error) {
            alert("Server error occurred.");
        }
    };

    const filtered = requests.filter(r => {
        const matchSearch =
            r.name.toLowerCase().includes(search.toLowerCase()) ||
            r.cnic.includes(search);

        const matchStatus =
            filterStatus === "All" || r.status === filterStatus;

        return matchSearch && matchStatus;
    });

    return (
        <div className="p-4">
            <h4>📩 Registration Requests</h4>

            <div className="d-flex gap-2 mb-3 flex-wrap align-items-center">
                {["All", "Pending", "Approved", "Rejected"].map(s => (
                    <button
                        key={s}
                        className={`btn btn-sm ${filterStatus === s ? "btn-dark" : "btn-outline-secondary"}`}
                        onClick={() => setFilterStatus(s)}
                    >
                        {s}
                    </button>
                ))}

                <input
                    className="form-control ms-auto"
                    style={{ maxWidth: "250px" }}
                    placeholder="Search..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                />
            </div>

            <table className="table table-bordered">
                <thead className="table-dark">
                    <tr>
                        <th>Name</th>
                        <th>CNIC</th>
                        <th>Phone</th>
                        <th>Email</th>
                        <th>Role</th>
                        <th>Status</th>
                        <th>Actions</th>
                    </tr>
                </thead>
                <tbody>
                    {filtered.length === 0 ? (
                        <tr>
                            <td colSpan="7" className="text-center py-3">
                                No requests found
                            </td>
                        </tr>
                    ) : (
                        filtered.map(r => (
                            <tr key={r.id}>
                                <td>{r.name}</td>
                                <td>{r.cnic}</td>
                                <td>{r.phone}</td>
                                <td>{r.email}</td>
                                <td>{r.role}</td>
                                <td>{statusBadge(r.status)}</td>
                                <td>
                                    {r.status !== "Approved" && (
                                        <button
                                            className="btn btn-success btn-sm me-1"
                                            onClick={() => handleApprove(r.id)}
                                        >
                                            Approve
                                        </button>
                                    )}
                                    {r.status !== "Rejected" && (
                                        <button
                                            className="btn btn-danger btn-sm"
                                            onClick={() => handleReject(r.id)}
                                        >
                                            Reject
                                        </button>
                                    )}
                                </td>
                            </tr>
                        ))
                    )}
                </tbody>
            </table>
        </div>
    );
}

export default Requests;