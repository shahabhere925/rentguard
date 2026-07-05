import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import { process_login } from "./serviceApi";

function Login() {
    const navigate = useNavigate();
    const [serverMessage, setServerMessage] = useState("");

    useEffect(() => {
        document.title = "Login — RentGuard";
        console.log("Login page loaded.");
    }, []);

    const schema = z.object({
        name: z
            .string()
            .min(3, { message: "Minimum 3 characters." })
            .max(50, { message: "Maximum 50 characters." }),
        cnic: z
            .string()
            .min(13, { message: "Minimum 13 numbers." })
            .max(15, { message: "Maximum 15 numbers." }),
        password: z
            .string()
            .min(6, { message: "Minimum 6 characters." })
            .max(20, { message: "Maximum 20 characters." }),
        role: z
            .string()
            .min(1, { message: "Please select a role." }),
    });

    const {
        register,
        handleSubmit,
        formState: { errors },
    } = useForm({ resolver: zodResolver(schema) });

    const submit = async (data) => {
        try {
            const result = await process_login(data);
            setServerMessage(result.message);

            if (result.success) {
                localStorage.clear(); // ← pehle clear karo
                localStorage.setItem("user", JSON.stringify(result.user));

                if (result.user.role === "Admin") {
                    navigate("/admin/dashboard");
                } else {
                    navigate("/");
                }
            }
        } catch (error) {
            setServerMessage("Server error occurred.");
        }
    };

    return (
        <div className="container py-5">
            <div className="row justify-content-center">
                <div className="col-md-5">
                    <div className="card shadow-lg p-4">

                        <div className="text-center mb-4">
                            <h2 className="fw-bold">RentGuard</h2>
                            <h5 className="text-muted">Login to Your Account</h5>
                        </div>

                        <form onSubmit={handleSubmit(submit)}>

                            <div className="mb-3">
                                <label className="form-label fw-bold">NAME</label>
                                <input
                                    type="text"
                                    className="form-control"
                                    placeholder="Enter your name"
                                    {...register("name")}
                                />
                                {errors.name && <p className="text-danger">{errors.name.message}</p>}
                            </div>

                            <div className="mb-3">
                                <label className="form-label fw-bold">CNIC</label>
                                <input
                                    type="text"
                                    className="form-control"
                                    placeholder="Enter your CNIC"
                                    {...register("cnic")}
                                />
                                {errors.cnic && <p className="text-danger">{errors.cnic.message}</p>}
                            </div>

                            <div className="mb-3">
                                <label className="form-label fw-bold">Password</label>
                                <input
                                    type="password"
                                    className="form-control"
                                    placeholder="Enter your password"
                                    {...register("password")}
                                />
                                {errors.password && <p className="text-danger">{errors.password.message}</p>}
                            </div>

                            <div className="mb-4">
                                <label className="form-label fw-bold">Login As</label>
                                <select
                                    className="form-select"
                                    {...register("role")}
                                >
                                    <option value="">Select Role</option>
                                    <option value="Tenant">Tenant</option>
                                    <option value="Landlord">Landlord</option>
                                    <option value="Admin">Admin</option>
                                </select>
                                {errors.role && <p className="text-danger">{errors.role.message}</p>}
                            </div>

                            <button className="btn btn-primary w-100 btn-lg mb-3">
                                Login
                            </button>

                        </form>

                        {serverMessage && (
                            <p className="text-center mt-2">
                                <strong>{serverMessage}</strong>
                            </p>
                        )}

                    </div>
                </div>
            </div>
        </div>
    );
}

export default Login;