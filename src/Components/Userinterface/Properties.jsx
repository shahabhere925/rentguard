import { useState, useContext } from "react";
import { PropertiesContext } from "../Admin/PropertiesContext";

function Properties() {

    const { properties, searchQuery } = useContext(PropertiesContext);

    const [city, setCity] = useState("");
    const [type, setType] = useState("");
    const [maxPrice, setMaxPrice] = useState("");

    const filtered = properties.filter((p) => {
        return (
            (searchQuery === "" ||
                p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                p.city.toLowerCase().includes(searchQuery.toLowerCase())) &&

            (city === "" ||
                p.city.toLowerCase().includes(city.toLowerCase())) &&

            (type === "" || p.type === type) &&

            (maxPrice === "" ||
                Number(p.rent) <= Number(maxPrice))
        );
    });

    return (
        <div className="container py-5">

            <h2 className="fw-bold mb-3">🏠 Browse Properties</h2>
            <p className="text-muted mb-4">Find your perfect home across Pakistan</p>

            {/* FILTER BAR */}
            <div className="row mb-4 g-2">
                <div className="col-md-4">
                    <input
                        className="form-control"
                        placeholder="Search city (e.g Lahore)"
                        value={city}
                        onChange={(e) => setCity(e.target.value)}
                    />
                </div>
                <div className="col-md-3">
                    <select
                        className="form-select"
                        value={type}
                        onChange={(e) => setType(e.target.value)}
                    >
                        <option value="">All Types</option>
                        <option value="House">House</option>
                        <option value="Apartment">Apartment</option>
                        <option value="Flat">Flat</option>
                        <option value="Office">Office</option>
                        <option value="Shop">Shop</option>
                    </select>
                </div>
                <div className="col-md-3">
                    <input
                        type="number"
                        className="form-control"
                        placeholder="Max Rent"
                        value={maxPrice}
                        onChange={(e) => setMaxPrice(e.target.value)}
                    />
                </div>
                <div className="col-md-2">
                    <button
                        className="btn btn-dark w-100"
                        onClick={() => {
                            setCity("");
                            setType("");
                            setMaxPrice("");
                        }}
                    >
                        Reset
                    </button>
                </div>
            </div>

            {/* PROPERTY CARDS */}
            <div className="row">
                {filtered.length === 0 ? (
                    <p className="text-muted">No properties found</p>
                ) : (
                    filtered.map((p) => (
                        <div className="col-md-4 mb-4" key={p.id}>
                            <div className="card shadow-sm border-0 h-100">

                                {p.img && (
                                    <img
                                        src={p.img}
                                        alt={p.name}
                                        className="card-img-top"
                                        style={{ height: "200px", objectFit: "cover" }}
                                    />
                                )}

                                <div className="card-body">
                                    <h5 className="fw-bold">{p.name}</h5>
                                    <p className="text-muted mb-1">📍 {p.city}</p>
                                    <p className="mb-1"><strong>Address:</strong> {p.address}</p>
                                    <p className="mb-1"><strong>Landlord:</strong> {p.landlord}</p>
                                    <span className="badge bg-primary mb-2">{p.type}</span>
                                    <h5 className="text-success">PKR {p.rent}</h5>
                                    <span className={`badge ${p.status === "Fake" ? "bg-danger" : "bg-success"}`}>
                                        {p.status}
                                    </span>
                                </div>

                            </div>
                        </div>
                    ))
                )}
            </div>

        </div>
    );
}

export default Properties;