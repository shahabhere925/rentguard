import { useContext, useEffect, useState } from "react";
import { UsersContext } from "./UsersContext";
import { PropertiesContext } from "./PropertiesContext";
import { AnnouncementsContext } from "./AnnouncementsContext";
import { ComplaintsContext } from "./ComplaintsContext";
import { get_agreements } from "../Userinterface/serviceApi";

function Dashboard() {

    const { users } = useContext(UsersContext);
    const { properties } = useContext(PropertiesContext);
    const { announcements } = useContext(AnnouncementsContext);
    const { complaints } = useContext(ComplaintsContext);
    const [agreementsCount, setAgreementsCount] = useState(0);

    // ── REAL COUNTS ──
    const totalUsers = users.length;
    const totalProperties = properties.length;
    const fakeListings = properties.filter(p => p.status === "Fake").length;
    const pendingRequests = users.filter(u => u.status === "Pending").length;
    const openComplaints = complaints.filter(c => c.status === "Open").length;

    // ── FETCH AGREEMENTS COUNT ──
    useEffect(() => {
        const fetchAgreements = async () => {
            try {
                const result = await get_agreements();
                if (result.success) {
                    setAgreementsCount(result.data.length);
                }
            } catch (error) {
                console.error("Error fetching agreements:", error);
            }
        };
        fetchAgreements();
    }, []);

    // ── PAGE TITLE ──
    useEffect(() => {
        document.title = "Dashboard — RentGuard Admin";
        console.log("Dashboard loaded.");
    }, []);

    // ── LOG STATS ──
    useEffect(() => {
        console.log("Stats updated:");
        console.log("Total Users:", totalUsers);
        console.log("Total Properties:", totalProperties);
        console.log("Fake Listings:", fakeListings);
    }, [users, properties]);

    // ── STATS ──
    const stats = [
        { title: "Total Users", value: totalUsers, desc: "Tenants & Landlords", color: "text-primary" },
        { title: "Properties", value: totalProperties, desc: "Listed on platform", color: "text-success" },
        { title: "Pending Requests", value: pendingRequests, desc: "Awaiting review", color: "text-warning" },
        { title: "Open Complaints", value: openComplaints, desc: "Need attention", color: "text-danger" },
        { title: "Agreements", value: agreementsCount, desc: "Active rentals", color: "" },
        { title: "Fake Listings", value: fakeListings, desc: "Flagged & removed", color: "text-info" },
    ];

    // ── DYNAMIC RECENT ACTIVITY ──
    const activities = [
        ...users.slice(-2).map(u => ({
            text: `${u.name} registered as a ${u.role}.`,
            color: "🟢"
        })),
        ...complaints.filter(c => c.status === "Open").slice(-2).map(c => ({
            text: `Complaint filed by ${c.complainant} — ${c.type}.`,
            color: "🔴"
        })),
        ...properties.filter(p => p.status === "Fake").slice(-1).map(p => ({
            text: `Property ${p.name} flagged as Fake.`,
            color: "🟡"
        })),
        ...announcements.slice(-1).map(a => ({
            text: `New announcement: ${a.title}.`,
            color: "🔵"
        })),
    ];

    // ── QUICK ACTIONS ──
    const actions = [
        { title: "📩 Review Requests", desc: `${pendingRequests} pending approvals` },
        { title: "📋 Open Complaints", desc: `${openComplaints} need resolution` },
        { title: "🏠 Review Properties", desc: `${totalProperties} total listed` },
        { title: "📢 Announcements", desc: `${announcements.length} active` },
    ];

    return (
        <div className="p-4">

            {/* HEADER */}
            <div className="border-bottom pb-2 mb-3">
                <h3 className="fw-bold">Dashboard</h3>
                <p className="text-muted mb-0">
                    Welcome back, Admin. Here's what's happening on RentGuard today.
                </p>
            </div>

            {/* STATS */}
            <div className="row text-center mb-3">
                {stats.map((item, index) => (
                    <div className="col-md-2 mb-3" key={index}>
                        <h6 className={`${item.color} fw-bold`}>{item.title}</h6>
                        <h4>{item.value}</h4>
                        <small className="text-muted">{item.desc}</small>
                    </div>
                ))}
            </div>

            {/* CONTENT */}
            <div className="row">

                {/* RECENT ACTIVITY */}
                <div className="col-md-8 mb-3">
                    <h5 className="fw-bold border-bottom pb-2">Recent Activity</h5>
                    {activities.length === 0 ? (
                        <p className="text-muted">No recent activity.</p>
                    ) : (
                        activities.map((a, i) => (
                            <p key={i}>{a.color} {a.text}</p>
                        ))
                    )}
                </div>

                {/* QUICK ACTIONS */}
                <div className="col-md-4 mb-3">
                    <h5 className="fw-bold border-bottom pb-2">Quick Actions</h5>
                    {actions.map((a, i) => (
                        <div key={i} className="mb-3">
                            <p className="mb-0">{a.title}</p>
                            <small className="text-muted">{a.desc}</small>
                        </div>
                    ))}
                </div>

            </div>
        </div>
    );
}

export default Dashboard;