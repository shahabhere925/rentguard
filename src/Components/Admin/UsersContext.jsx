import { createContext, useState, useEffect } from "react";
import { process_user, update_user, get_users, delete_user } from "../Userinterface/serviceApi";

export const UsersContext = createContext();

function UsersProvider({ children }) {
    const [users, setUsers] = useState([]);

    useEffect(() => {
        const fetchUsers = async () => {
            try {
                const result = await get_users();
                if (result.success) {
                    setUsers(result.data);
                }
            } catch (error) {
                console.error("Error fetching users:", error);
            }
        };
        fetchUsers();
    }, []);

    async function handleAddUser(newUser) {
        try {
            const result = await process_user(newUser);
            if (result.success) {
                setUsers([...users, { ...newUser, id: result.id }]);
                alert(result.message);
            } else {
                alert("Error: " + result.message);
            }
        } catch (error) {
            alert("Server error occurred.");
        }
    }

    async function handleEditUser(id, updatedUser) {
        try {
            const result = await update_user({ ...updatedUser, id });
            if (result.success) {
                setUsers(users.map(u => u.id === id ? { ...updatedUser, id } : u));
                alert(result.message);
            } else {
                alert("Error: " + result.message);
            }
        } catch (error) {
            alert("Server error occurred.");
        }
    }

    async function handleDeleteUser(id) {
        try {
            const result = await delete_user(id);
            if (result.success) {
                setUsers(users.filter(u => u.id !== id));
                alert(result.message);
            } else {
                alert("Error: " + result.message);
            }
        } catch (error) {
            alert("Server error occurred.");
        }
    }

    async function handleToggleBlock(id) {
        try {
            const target = users.find(u => u.id === id);
            const newStatus = target.status === "Blocked" ? "Verified" : "Blocked";
            const result = await update_user({ ...target, status: newStatus });
            if (result.success) {
                setUsers(users.map(u =>
                    u.id === id ? { ...u, status: newStatus } : u
                ));
            } else {
                alert("Error: " + result.message);
            }
        } catch (error) {
            alert("Server error occurred.");
        }
    }

    return (
        <UsersContext.Provider value={{ users, handleAddUser, handleDeleteUser, handleEditUser, handleToggleBlock }}>
            {children}
        </UsersContext.Provider>
    );
}

export default UsersProvider;