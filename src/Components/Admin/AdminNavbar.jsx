import { useContext } from "react";
import { Link } from "react-router-dom";
import { AnnouncementsContext } from "./AnnouncementsContext";

function AdminNavbar() {


    const { announcements } = useContext(AnnouncementsContext);

    // ── MENU DATA ──
    const menu = [
        { name: "📊 Dashboard", path: "/admin/dashboard" },
        { name: "📩 Requests", path: "/admin/requests" },
        { name: "👤 Users", path: "/admin/users" },
        { name: "🏠 Properties", path: "/admin/properties" },
        { name: "📄 Agreements", path: "/admin/agreements" },
        { name: "📋 Complaints", path: "/admin/complaints" },
    ];

    return (
        <div
            className="bg-dark text-white position-fixed top-0 start-0 h-100"
            style={{ width: "240px" }}
        >

            {/* BRAND */}
            <div className="text-center p-3 border-bottom">
                <h5 className="fw-bold mb-0">
                    🔐 Rent<span className="text-primary">Guard</span>
                </h5>
                <small className="text-white-50">Admin Panel</small>
            </div>

            {/* NAV LINKS */}
            <div className="container mt-3">

                <h6 className="text-white-50 fw-bold">MENU</h6>

                {menu.map((item, index) => (
                    <p className="mb-2" key={index}>
                        <Link
                            to={item.path}
                            className="text-white text-decoration-none"
                        >
                            {item.name}
                        </Link>
                    </p>
                ))}

                {/* ANNOUNCEMENTS WITH BADGE FROM CONTEXT */}
                <p className="mb-2">
                    <Link
                        to="/admin/announcements"
                        className="text-white text-decoration-none d-flex align-items-center justify-content-between"
                    >
                        <span>📢 Announcements</span>
                        <span className="badge bg-primary">
                            {announcements.length}
                        </span>
                    </Link>
                </p>

                <hr className="border-secondary" />

                <p className="text-white-50 small text-center">
                    © 2025 RentGuard
                </p>
            </div>
        </div>
    );
}

export default AdminNavbar;
