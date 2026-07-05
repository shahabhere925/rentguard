import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { useEffect, useState } from "react";
import { process_register } from "./serviceApi";

function Register() {
    const [serverMessage, setServerMessage] = useState("");

    useEffect(() => {
        document.title = "Register — RentGuard";
        console.log("Register page loaded.");
    }, []);

    const schema = z.object({
        name: z.string().min(3).max(50),
        cnic: z.string().min(13).max(15),
        phone: z.string().min(10).max(15),
        email: z.string().email({ message: "Enter a valid email." }),
        role: z.string().min(1, { message: "Please select a role." }),
        password: z.string().min(6).max(20),
        confirmPassword: z.string().min(6).max(20),
    });

    const {
        register,
        handleSubmit,
        formState: { errors },
    } = useForm({ resolver: zodResolver(schema) });

    const submit = async (data) => {
        if (data.password !== data.confirmPassword) {
            setServerMessage("Passwords do not match!");
            return;
        }
        try {
            const result = await process_register(data);
            setServerMessage(result.message);
        } catch (error) {
            setServerMessage("Server error occurred.");
        }
    };

    return (
        <div className="container py-5">
            <div className="row justify-content-center">
                <div className="col-md-6">
                    <div className="card shadow-lg p-4">

                        <div className="text-center mb-4">
                            <h2 className="fw-bold">RentGuard</h2>
                            <h5 className="text-muted">Create Your Account</h5>
                        </div>

                        <form onSubmit={handleSubmit(submit)}>

                            <div className="mb-3">
                                <label className="form-label fw-bold">Full Name</label>
                                <input type="text" className="form-control" {...register("name")} />
                                {errors.name && <p className="text-danger">{errors.name.message}</p>}
                            </div>

                            <div className="mb-3">
                                <label className="form-label fw-bold">CNIC</label>
                                <input type="text" className="form-control" {...register("cnic")} />
                                {errors.cnic && <p className="text-danger">{errors.cnic.message}</p>}
                            </div>

                            <div className="mb-3">
                                <label className="form-label fw-bold">Phone</label>
                                <input type="text" className="form-control" {...register("phone")} />
                                {errors.phone && <p className="text-danger">{errors.phone.message}</p>}
                            </div>

                            <div className="mb-3">
                                <label className="form-label fw-bold">Email</label>
                                <input type="email" className="form-control" {...register("email")} />
                                {errors.email && <p className="text-danger">{errors.email.message}</p>}
                            </div>

                            <div className="mb-3">
                                <label className="form-label fw-bold">Role</label>
                                <select className="form-select" {...register("role")}>
                                    <option value="">Select Role</option>
                                    <option value="Tenant">Tenant</option>
                                    <option value="Landlord">Landlord</option>
                                </select>
                                {errors.role && <p className="text-danger">{errors.role.message}</p>}
                            </div>

                            <div className="mb-3">
                                <label className="form-label fw-bold">Password</label>
                                <input type="password" className="form-control" {...register("password")} />
                                {errors.password && <p className="text-danger">{errors.password.message}</p>}
                            </div>

                            <div className="mb-4">
                                <label className="form-label fw-bold">Confirm Password</label>
                                <input type="password" className="form-control" {...register("confirmPassword")} />
                                {errors.confirmPassword && <p className="text-danger">{errors.confirmPassword.message}</p>}
                            </div>

                            <button className="btn btn-primary w-100 btn-lg">
                                Register
                            </button>

                        </form>

                        {serverMessage && (
                            <p className="text-center mt-3">
                                <strong>{serverMessage}</strong>
                            </p>
                        )}

                    </div>
                </div>
            </div>
        </div>
    );
}

export default Register;