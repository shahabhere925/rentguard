import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { useEffect } from "react";
import { save_contact } from "./serviceApi";

function Contact() {

    const schema = z.object({
        name: z.string().min(3, { message: "Minimum 3 characters." }).max(50, { message: "Maximum 50 characters." }),
        email: z.string().email({ message: "Enter a valid email." }),
        subject: z.string().min(3, { message: "Minimum 3 characters." }).max(100, { message: "Maximum 100 characters." }),
        message: z.string().min(10, { message: "Minimum 10 characters." }).max(500, { message: "Maximum 500 characters." }),
    });

    const { register, handleSubmit, reset, formState: { errors } } = useForm({ resolver: zodResolver(schema) });

    useEffect(() => {
        document.title = "Contact Us — RentGuard";
        console.log("Contact page loaded.");
    }, []);

    async function submit(data) {
        try {
            const result = await save_contact(data);
            if (result.success) {
                alert(result.message);
                reset();
            } else {
                alert("Error: " + result.message);
            }
        } catch (error) {
            alert("Server error occurred.");
        }
    }

    const contactInfo = [
        { icon: "📍", title: "Address", desc: "Islamabad, Pakistan" },
        { icon: "📞", title: "Phone", desc: "+92 300 1234567" },
        { icon: "✉️", title: "Email", desc: "support@rentguard.com" }
    ];

    return (
        <div>

            {/* HERO */}
            <div className="bg-dark text-white py-5 text-center">
                <h1 className="fw-bold">Contact Us</h1>
                <p className="text-light">We're here to help you anytime</p>
            </div>

            {/* CONTACT SECTION */}
            <div className="container py-5">
                <div className="row">

                    {/* FORM */}
                    <div className="col-md-7 mb-4">
                        <h4 className="fw-bold mb-3">Send Message</h4>
                        <form onSubmit={handleSubmit(submit)}>
                            <input className="form-control mb-2" placeholder="Your Name" {...register("name")} />
                            {errors.name && <p className="text-danger">{errors.name.message}</p>}

                            <input className="form-control mb-2" placeholder="Your Email" {...register("email")} />
                            {errors.email && <p className="text-danger">{errors.email.message}</p>}

                            <input className="form-control mb-2" placeholder="Subject" {...register("subject")} />
                            {errors.subject && <p className="text-danger">{errors.subject.message}</p>}

                            <textarea className="form-control mb-3" rows="5" placeholder="Message" {...register("message")} />
                            {errors.message && <p className="text-danger">{errors.message.message}</p>}

                            <button className="btn btn-primary w-100">Send Message</button>
                        </form>
                    </div>

                    {/* INFO */}
                    <div className="col-md-5">
                        <h4 className="fw-bold mb-3">Get in Touch</h4>
                        {contactInfo.map((c, i) => (
                            <div key={i} className="card p-3 mb-2 shadow-sm">
                                <h6 className="fw-bold">{c.icon} {c.title}</h6>
                                <p className="mb-0 text-muted">{c.desc}</p>
                            </div>
                        ))}
                    </div>

                </div>
            </div>

        </div>
    );
}

export default Contact;