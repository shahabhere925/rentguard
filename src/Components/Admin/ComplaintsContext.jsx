import { createContext, useState, useEffect } from "react";
import { get_complaints, update_complaint, delete_complaint } from "../Userinterface/serviceApi";

export const ComplaintsContext = createContext();

function ComplaintsProvider({ children }) {
    const [complaints, setComplaints] = useState([]);

    useEffect(() => {
        const fetchComplaints = async () => {
            try {
                const result = await get_complaints();
                if (result.success) {
                    setComplaints(result.data);
                }
            } catch (error) {
                console.error("Error fetching complaints:", error);
            }
        };
        fetchComplaints();
    }, []);

    async function handleEditComplaint(id, updatedComplaint) {
        try {
            const result = await update_complaint({ ...updatedComplaint, id });
            if (result.success) {
                setComplaints(complaints.map(c =>
                    c.id === id ? { ...updatedComplaint, id } : c
                ));
                alert(result.message);
            } else {
                alert("Error: " + result.message);
            }
        } catch (error) {
            alert("Server error occurred.");
        }
    }

    async function handleDeleteComplaint(id) {
        try {
            const result = await delete_complaint(id);
            if (result.success) {
                setComplaints(complaints.filter(c => c.id !== id));
                alert(result.message);
            } else {
                alert("Error: " + result.message);
            }
        } catch (error) {
            alert("Server error occurred.");
        }
    }

    async function handleResolveComplaint(id) {
        try {
            const target = complaints.find(c => c.id === id);
            const result = await update_complaint({ ...target, id, status: "Resolved" });
            if (result.success) {
                setComplaints(complaints.map(c =>
                    c.id === id ? { ...c, status: "Resolved" } : c
                ));
            } else {
                alert("Error: " + result.message);
            }
        } catch (error) {
            alert("Server error occurred.");
        }
    }

    return (
        <ComplaintsContext.Provider value={{
            complaints,
            handleEditComplaint,
            handleDeleteComplaint,
            handleResolveComplaint
        }}>
            {children}
        </ComplaintsContext.Provider>
    );
}

export default ComplaintsProvider;