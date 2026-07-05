import { createContext, useState, useEffect } from "react";
import { process_property, get_properties, update_property, delete_property } from "../Userinterface/serviceApi";

export const PropertiesContext = createContext();

function PropertiesProvider({ children }) {
    const [properties, setProperties] = useState([]);
    const [searchQuery, setSearchQuery] = useState("");

    useEffect(() => {
        const fetchProperties = async () => {
            try {
                const result = await get_properties();
                if (result.success) {
                    setProperties(result.data);
                }
            } catch (error) {
                console.error("Error fetching properties:", error);
            }
        };
        fetchProperties();
    }, []);

    async function handleAddProperty(newProperty) {
        try {
            const result = await process_property(newProperty);
            if (result.success) {
                setProperties([...properties, { ...newProperty, id: result.id, rent: Number(newProperty.rent) }]);
                alert(result.message);
            } else {
                alert("Error: " + result.message);
            }
        } catch (error) {
            alert("Server error occurred.");
        }
    }

    async function handleEditProperty(id, updatedProperty) {
        try {
            const result = await update_property({ ...updatedProperty, id });
            if (result.success) {
                setProperties(properties.map(p => p.id === id ? { ...updatedProperty, id, rent: Number(updatedProperty.rent) } : p));
                alert(result.message);
            } else {
                alert("Error: " + result.message);
            }
        } catch (error) {
            alert("Server error occurred.");
        }
    }

    async function handleDeleteProperty(id) {
        try {
            const result = await delete_property(id);
            if (result.success) {
                setProperties(properties.filter(p => p.id !== id));
                alert(result.message);
            } else {
                alert("Error: " + result.message);
            }
        } catch (error) {
            alert("Server error occurred.");
        }
    }

    async function handleMarkFake(id) {
        try {
            const target = properties.find(p => p.id === id);
            const result = await update_property({ ...target, status: "Fake" });
            if (result.success) {
                setProperties(properties.map(p =>
                    p.id === id ? { ...p, status: "Fake" } : p
                ));
            } else {
                alert("Error: " + result.message);
            }
        } catch (error) {
            alert("Server error occurred.");
        }
    }

    async function handleMarkValid(id) {
        try {
            const target = properties.find(p => p.id === id);
            const result = await update_property({ ...target, status: "Valid" });
            if (result.success) {
                setProperties(properties.map(p =>
                    p.id === id ? { ...p, status: "Valid" } : p
                ));
            } else {
                alert("Error: " + result.message);
            }
        } catch (error) {
            alert("Server error occurred.");
        }
    }

    return (
        <PropertiesContext.Provider value={{
            properties,
            searchQuery,
            setSearchQuery,
            handleAddProperty,
            handleDeleteProperty,
            handleEditProperty,
            handleMarkFake,
            handleMarkValid
        }}>
            {children}
        </PropertiesContext.Provider>
    );
}

export default PropertiesProvider;