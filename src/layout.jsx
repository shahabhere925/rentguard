import { Outlet } from "react-router-dom";
import AdminNavbar from "./Components/Admin/AdminNavbar";

function Layout() {
    return (
        <div>
            {/* Sidebar */}
            <AdminNavbar />

            {/* Main Content */}
            <div style={{ marginLeft: "240px", padding: "20px" }}>
                <Outlet />
            </div>
        </div>
    );
}

export default Layout;