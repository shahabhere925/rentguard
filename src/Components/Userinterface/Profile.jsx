import { useEffect, useState } from "react";
import { get_profile, update_profile } from "./serviceApi";

function Profile() {

    const [user, setUser] = useState({
        id: "",
        name: "",
        email: "",
        phone: "",
        cnic: "",
        role: ""
    });

    const [message, setMessage] = useState("");

    useEffect(() => {

        document.title = "My Profile";

        const localUser = JSON.parse(localStorage.getItem("user"));

        if (localUser) {
            loadProfile(localUser.id);
        }

    }, []);


    const loadProfile = async (id) => {

        const result = await get_profile(id);

        if (result.success) {
            setUser(result.user);
        }

    };


    const handleChange = (e) => {

        setUser({
            ...user,
            [e.target.name]: e.target.value
        });

    };


    const saveProfile = async () => {

        const result = await update_profile(user);

        setMessage(result.message);

        if (result.success) {
            localStorage.setItem("user", JSON.stringify(user));
        }

    };



    return (

        <div className="container py-5">

            <div className="row justify-content-center">

                <div className="col-lg-8">

                    <div className="card shadow-lg border-0">

                        <div className="card-header bg-primary text-white text-center">

                            <h2>My Profile</h2>

                        </div>

                        <div className="card-body">

                            <div className="text-center mb-4">

                                <img

                                    src="https://cdn-icons-png.flaticon.com/512/3135/3135715.png"

                                    alt="profile"

                                    width="130"

                                    className="rounded-circle border border-3 border-primary"

                                />

                                <h3 className="mt-3">{user.name}</h3>

                                <p className="text-muted">{user.role}</p>

                            </div>


                            {
                                message &&
                                <div className="alert alert-success">
                                    {message}
                                </div>
                            }



                            <div className="row">

                                <div className="col-md-6 mb-3">

                                    <label className="form-label fw-bold">

                                        Full Name

                                    </label>

                                    <input

                                        type="text"

                                        className="form-control"

                                        name="name"

                                        value={user.name}

                                        onChange={handleChange}

                                    />

                                </div>



                                <div className="col-md-6 mb-3">

                                    <label className="form-label fw-bold">

                                        Email

                                    </label>

                                    <input

                                        type="email"

                                        className="form-control"

                                        name="email"

                                        value={user.email}

                                        onChange={handleChange}

                                    />

                                </div>



                                <div className="col-md-6 mb-3">

                                    <label className="form-label fw-bold">

                                        Phone

                                    </label>

                                    <input

                                        type="text"

                                        className="form-control"

                                        name="phone"

                                        value={user.phone}

                                        onChange={handleChange}

                                    />

                                </div>



                                <div className="col-md-6 mb-3">

                                    <label className="form-label fw-bold">

                                        CNIC

                                    </label>

                                    <input

                                        type="text"

                                        className="form-control"

                                        value={user.cnic}

                                        readOnly

                                    />

                                </div><div className="col-md-6 mb-3">

                                    <label className="form-label fw-bold">

                                        Role

                                    </label>

                                    <input
                                        type="text"
                                        className="form-control"
                                        value={user.role}
                                        readOnly
                                    />

                                </div>


                                <div className="col-md-6 mb-3">

                                    <label className="form-label fw-bold">

                                        User ID

                                    </label>

                                    <input
                                        type="text"
                                        className="form-control"
                                        value={user.id}
                                        readOnly
                                    />

                                </div>

                            </div>


                            <hr className="my-4" />

                            <div className="row text-center">

                                <div className="col-md-4">

                                    <div className="card border-success">

                                        <div className="card-body">

                                            <h5 className="text-success">
                                                Active
                                            </h5>

                                            <p className="mb-0">
                                                Account Status
                                            </p>

                                        </div>

                                    </div>

                                </div>

                                <div className="col-md-4">

                                    <div className="card border-primary">

                                        <div className="card-body">

                                            <h5 className="text-primary">
                                                {user.role}
                                            </h5>

                                            <p className="mb-0">
                                                Account Type
                                            </p>

                                        </div>

                                    </div>

                                </div>

                                <div className="col-md-4">

                                    <div className="card border-warning">

                                        <div className="card-body">

                                            <h5 className="text-warning">
                                                Verified
                                            </h5>

                                            <p className="mb-0">
                                                Identity
                                            </p>

                                        </div>

                                    </div>

                                </div>

                            </div>


                            <div className="text-center mt-5">

                                <button
                                    className="btn btn-success btn-lg me-3"
                                    onClick={saveProfile}
                                >

                                    Save Changes

                                </button>


                                <button
                                    className="btn btn-secondary btn-lg"
                                    onClick={() => {
                                        window.history.back();
                                    }}
                                >

                                    Back

                                </button>

                            </div>

                        </div>

                        <div className="card-footer text-center">

                            <small className="text-muted">

                                RentGuard Profile Management System

                            </small>

                        </div>

                    </div>

                </div>

            </div>

        </div>

    );

}

export default Profile;