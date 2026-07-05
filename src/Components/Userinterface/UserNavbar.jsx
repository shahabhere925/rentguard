import { useContext, useEffect } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { PropertiesContext } from "../Admin/PropertiesContext";

function UserNavbar() {
    const location = useLocation();
    const navigate = useNavigate();
    const user = JSON.parse(localStorage.getItem("user"));

    const logout = () => {
        localStorage.removeItem("user");
        navigate("/login");
    };

    const { searchQuery, setSearchQuery } = useContext(PropertiesContext);

    const navLinks = [
        { path: "/", label: "Home" },
        { path: "/properties", label: "Properties" },
        { path: "/about", label: "About" },
        { path: "/contact", label: "Contact" }
    ];

    useEffect(() => {
        const titles = {
            "/": "Home — RentGuard",
            "/properties": "Properties — RentGuard",
            "/about": "About — RentGuard",
            "/contact": "Contact — RentGuard",
            "/login": "Login — RentGuard",
            "/register": "Register — RentGuard",
        };
        document.title = titles[location.pathname] || "RentGuard";
        console.log("Page changed to:", location.pathname);
    }, [location.pathname]);

    return (
        <nav
            style={{
                position: "sticky",
                top: 0,
                zIndex: 1000,
                background: "rgba(15, 23, 42, 0.85)",
                backdropFilter: "blur(12px)",
                borderBottom: "1px solid rgba(255,255,255,0.08)"
            }}
        >
            <div className="container d-flex align-items-center justify-content-between py-2">

                {/* BRAND */}
                <div className="d-flex align-items-center gap-2">
                    <h4 className="fw-bold text-white m-0">
                        Rent<span style={{ color: "#F59E0B" }}>Guard</span>
                    </h4>
                </div>

                {/* CENTER SEARCH */}
                <div className="d-none d-lg-flex flex-grow-1 mx-4">
                    <div style={{
                        background: "white",
                        borderRadius: "50px",
                        padding: "6px",
                        display: "flex",
                        width: "100%",
                        maxWidth: "520px"
                    }}>
                        <input
                            className="form-control border-0"
                            placeholder="Search city, area, property..."
                            style={{ boxShadow: "none" }}
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                        />
                        <button
                            style={{
                                background: "#0f172a",
                                color: "white",
                                border: "none",
                                borderRadius: "50px",
                                padding: "6px 16px"
                            }}
                        >
                            Search
                        </button>
                    </div>
                </div>

                {/* NAV LINKS */}
                <div className="d-flex align-items-center gap-2">
                    {navLinks.map((item, i) => {
                        const active = location.pathname === item.path;
                        return (
                            <Link
                                key={i}
                                to={item.path}
                                style={{
                                    color: active ? "#F59E0B" : "#cbd5e1",
                                    textDecoration: "none",
                                    fontWeight: 500,
                                    fontSize: "14px",
                                    padding: "6px 10px",
                                    borderRadius: "8px",
                                    transition: "0.2s",
                                    background: active ? "rgba(245,158,11,0.12)" : "transparent"
                                }}
                            >
                                {item.label}
                            </Link>
                        );
                    })}
                </div>

                {/* AUTH */}
                <div className="ms-3">
                    {user ? (
                        <div className="dropdown">
                            <button
                                className="btn btn-warning dropdown-toggle"
                                type="button"
                                data-bs-toggle="dropdown"
                            >
                                👤 {user.name}
                            </button>

                            <ul className="dropdown-menu dropdown-menu-end">

                                <li>
                                    <Link className="dropdown-item" to="/profile">
                                        👤 My Profile
                                    </Link>
                                </li>

                                {user.role === "Landlord" && (
                                    <li>
                                        <Link className="dropdown-item" to="/my-properties">
                                            🏠 My Properties
                                        </Link>
                                    </li>
                                )}

                                <li>
                                    <button
                                        className="dropdown-item text-danger"
                                        onClick={logout}
                                    >
                                        🚪 Logout
                                    </button>
                                </li>

                            </ul>
                        </div>
                    ) : (
                        <div className="d-flex gap-2">
                            <Link
                                to="/login"
                                className="btn btn-sm"
                                style={{ border: "1px solid #cbd5e1", color: "white" }}
                            >
                                Login
                            </Link>
                            <Link
                                to="/register"
                                className="btn btn-sm"
                                style={{ background: "#F59E0B", color: "#0f172a", fontWeight: 600 }}
                            >
                                Sign Up
                            </Link>
                        </div>
                    )}
                </div>

            </div>
        </nav>
    );
}

export default UserNavbar;