import { createContext, useState, useEffect } from "react";
import { process_announcement, get_announcements, delete_announcement, update_announcement } from "../Userinterface/serviceApi";

export const AnnouncementsContext = createContext();

function AnnouncementsProvider({ children }) {
    const [announcements, setAnnouncements] = useState([]);

    useEffect(() => {
        const fetchAnnouncements = async () => {
            try {
                const result = await get_announcements();
                if (result.success) {
                    setAnnouncements(result.data);
                }
            } catch (error) {
                console.error("Error fetching announcements:", error);
            }
        };
        fetchAnnouncements();
    }, []);

    async function handleAddAnnouncement(newAnnouncement) {
        try {
            const result = await process_announcement(newAnnouncement);
            if (result.success) {
                setAnnouncements([...announcements, { ...newAnnouncement, id: result.id }]);
                alert(result.message);
            } else {
                alert("Error: " + result.message);
            }
        } catch (error) {
            alert("Server error occurred.");
        }
    }

    async function handleEditAnnouncement(id, updatedAnnouncement) {
        try {
            const result = await update_announcement({ ...updatedAnnouncement, id });
            if (result.success) {
                setAnnouncements(announcements.map(a =>
                    a.id === id ? { ...updatedAnnouncement, id } : a
                ));
                alert(result.message);
            } else {
                alert("Error: " + result.message);
            }
        } catch (error) {
            alert("Server error occurred.");
        }
    }

    async function handleDeleteAnnouncement(id) {
        try {
            const result = await delete_announcement(id);
            if (result.success) {
                setAnnouncements(announcements.filter(a => a.id !== id));
                alert(result.message);
            } else {
                alert("Error: " + result.message);
            }
        } catch (error) {
            alert("Server error occurred.");
        }
    }

    return (
        <AnnouncementsContext.Provider value={{ announcements, handleAddAnnouncement, handleDeleteAnnouncement, handleEditAnnouncement }}>
            {children}
        </AnnouncementsContext.Provider>
    );
}

export default AnnouncementsProvider;