import { useContext, useState } from "react";
import { AnnouncementsContext } from "./AnnouncementsContext";

const emptyForm = { title: "", audience: "All Users", priority: "Normal", publishDate: "", expiryDate: "", body: "" };

const priorityBadge = (p) => {
    const map = { Normal: "bg-secondary", Important: "bg-warning text-dark", Urgent: "bg-danger" };
    return <span className={`badge ${map[p] || "bg-secondary"}`}>{p}</span>;
};

const formFields = [
    { name: "title", label: "Title *", type: "text" },
    { name: "audience", label: "Audience", type: "select", options: ["All Users", "Tenants Only", "Landlords Only"] },
    { name: "priority", label: "Priority", type: "select", options: ["Normal", "Important", "Urgent"] },
    { name: "publishDate", label: "Publish Date", type: "date" },
    { name: "expiryDate", label: "Expiry Date", type: "date" },
];

function Announcements() {

    // ── GET DATA AND FUNCTIONS FROM CONTEXT ──
    const { announcements, handleAddAnnouncement, handleDeleteAnnouncement, handleEditAnnouncement } = useContext(AnnouncementsContext);

    const [view, setView] = useState("list");
    const [formData, setFormData] = useState(emptyForm);
    const [editId, setEditId] = useState(null);

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSave = () => {
        if (!formData.title || !formData.body) {
            alert("Title and Body are required!");
            return;
        }

        if (view === "add") {
            handleAddAnnouncement(formData);
        } else {
            handleEditAnnouncement(editId, formData);
        }

        setView("list");
    };

    const handleDelete = (id) => {
        if (window.confirm("Delete this announcement?")) {
            handleDeleteAnnouncement(id);
        }
    };

    const Form = () => (
        <div className="card p-4 shadow-sm" style={{ maxWidth: "700px" }}>
            <div className="row g-3">
                {formFields.map((f, i) => (
                    <div className="col-md-4" key={i}>
                        <label className="form-label fw-semibold">{f.label}</label>
                        {f.type === "select" ? (
                            <select name={f.name} value={formData[f.name]} onChange={handleChange} className="form-select">
                                {f.options.map((opt, idx) => <option key={idx}>{opt}</option>)}
                            </select>
                        ) : (
                            <input type={f.type} name={f.name} value={formData[f.name]} onChange={handleChange} className="form-control" />
                        )}
                    </div>
                ))}
                <div className="col-12">
                    <label className="form-label fw-semibold">Message *</label>
                    <textarea name="body" value={formData.body} onChange={handleChange} className="form-control" rows="5" />
                </div>
            </div>
            <div className="mt-4 d-flex gap-2">
                <button className="btn btn-primary" onClick={handleSave}>
                    {view === "add" ? "Publish" : "Save Changes"}
                </button>
                <button className="btn btn-outline-secondary" onClick={() => setView("list")}>Cancel</button>
            </div>
        </div>
    );

    if (view === "list") {
        return (
            <div className="p-4">
                <div className="d-flex justify-content-between mb-3">
                    <h4>📢 Announcements</h4>
                    <button className="btn btn-primary" onClick={() => { setFormData(emptyForm); setView("add"); }}>➕ New</button>
                </div>
                {announcements.map((a) => (
                    <div key={a.id} className="card p-3 mb-2">
                        <div className="d-flex justify-content-between">
                            <div>
                                <strong>{a.title}</strong>{" "}{priorityBadge(a.priority)}
                                <p className="mb-0">{a.body}</p>
                            </div>
                            <div className="d-flex gap-1">
                                <button className="btn btn-warning btn-sm" onClick={() => { setFormData(a); setEditId(a.id); setView("edit"); }}>✏️</button>
                                <button className="btn btn-danger btn-sm" onClick={() => handleDelete(a.id)}>🗑️</button>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        );
    }

    return (
        <div className="p-4">
            <h4>{view === "add" ? "📢 New Announcement" : "✏️ Edit Announcement"}</h4>
            <Form />
        </div>
    );
}

export default Announcements;
