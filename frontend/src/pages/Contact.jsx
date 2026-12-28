import { useState } from "react";
import { Mail, MapPin, Phone, Clock, CheckCircle } from "lucide-react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

function Contact() {
    const [formData, setFormData] = useState({
        firstName: "",
        lastName: "",
        email: "",
        phone: "",
        message: ""
    });
    const [error, setError] = useState("");
    const [submitted, setSubmitted] = useState(false);

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        setError("");

        if (
            !formData.firstName.trim() ||
            !formData.lastName.trim() ||
            !formData.email.trim() ||
            !formData.message.trim()
        ) {
            setError("Please fill in all required fields.");
            return;
        }

        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(formData.email.trim())) {
            setError("Please enter a valid email address.");
            return;
        }

        setSubmitted(true);
        setFormData({
            firstName: "",
            lastName: "",
            email: "",
            phone: "",
            message: ""
        });
    };

    return (
        <div className="min-h-screen bg-[#f7f7f2] text-[#24342d] flex flex-col">
            <Navbar />

            <main className="max-w-7xl mx-auto w-full px-6 md:px-12 py-12 flex-1">
                <div className="mb-10">
                    <p className="text-xs uppercase tracking-widest text-[#63816e]">
                        Get in touch
                    </p>
                    <h1 className="font-serif text-4xl md:text-5xl mt-3 text-[#174c3d]">
                        Contact Us
                    </h1>
                    <p className="text-gray-600 mt-3 max-w-xl">
                        Have a question about a listing or the platform? Send us a message.
                    </p>
                </div>

                <div className="grid lg:grid-cols-3 gap-8">
                    <div className="lg:col-span-2 bg-white border border-[#e8eae4] rounded-xl p-6 md:p-8">
                        {submitted ? (
                            <div className="py-10 text-center">
                                <CheckCircle size={42} className="text-[#176b55] mx-auto mb-4" />
                                <h2 className="font-serif text-2xl text-[#174c3d]">
                                    Demo Inquiry Recorded
                                </h2>
                                <p className="text-sm text-gray-600 mt-3 max-w-md mx-auto">
                                    This is a frontend-only demo submission. No backend contact API is connected yet.
                                </p>
                                <button
                                    type="button"
                                    onClick={() => setSubmitted(false)}
                                    className="mt-6 bg-[#176b55] text-white px-6 py-2.5 rounded-md text-sm hover:bg-[#125440]"
                                >
                                    Send Another Message
                                </button>
                            </div>
                        ) : (
                            <form onSubmit={handleSubmit} className="space-y-5">
                                <div className="grid sm:grid-cols-2 gap-4">
                                    <div>
                                        <label className="block text-sm mb-2">First Name</label>
                                        <input
                                            type="text"
                                            name="firstName"
                                            value={formData.firstName}
                                            onChange={handleChange}
                                            placeholder="First name"
                                            className="w-full border border-gray-200 rounded-md p-3 text-sm"
                                            required
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-sm mb-2">Last Name</label>
                                        <input
                                            type="text"
                                            name="lastName"
                                            value={formData.lastName}
                                            onChange={handleChange}
                                            placeholder="Last name"
                                            className="w-full border border-gray-200 rounded-md p-3 text-sm"
                                            required
                                        />
                                    </div>
                                </div>

                                <div className="grid sm:grid-cols-2 gap-4">
                                    <div>
                                        <label className="block text-sm mb-2">Email Address</label>
                                        <input
                                            type="email"
                                            name="email"
                                            value={formData.email}
                                            onChange={handleChange}
                                            placeholder="you@example.com"
                                            className="w-full border border-gray-200 rounded-md p-3 text-sm"
                                            required
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-sm mb-2">Phone (optional)</label>
                                        <input
                                            type="tel"
                                            name="phone"
                                            value={formData.phone}
                                            onChange={handleChange}
                                            placeholder="+91 00000 00000"
                                            className="w-full border border-gray-200 rounded-md p-3 text-sm"
                                        />
                                    </div>
                                </div>

                                <div>
                                    <label className="block text-sm mb-2">Message</label>
                                    <textarea
                                        name="message"
                                        value={formData.message}
                                        onChange={handleChange}
                                        rows="4"
                                        placeholder="How can we help you?"
                                        className="w-full border border-gray-200 rounded-md p-3 text-sm"
                                        required
                                    />
                                </div>

                                {error && <p className="text-sm text-red-600">{error}</p>}

                                <button
                                    type="submit"
                                    className="bg-[#176b55] hover:bg-[#125440] text-white px-7 py-3 rounded-md text-sm"
                                >
                                    Send Message
                                </button>
                            </form>
                        )}
                    </div>

                    <aside className="bg-white border border-[#e8eae4] rounded-xl p-6 md:p-8 space-y-6 h-fit">
                        <h2 className="font-serif text-2xl text-[#174c3d]">
                            Contact Information
                        </h2>
                        <div className="space-y-4 text-sm text-gray-600">
                            <div className="flex items-start gap-3">
                                <MapPin size={18} className="text-[#176b55] shrink-0 mt-0.5" />
                                <div>
                                    <p className="font-medium text-[#24342d]">Office Address (Placeholder)</p>
                                    <p>123 Demo Street, Business District, India</p>
                                </div>
                            </div>
                            <div className="flex items-start gap-3">
                                <Mail size={18} className="text-[#176b55] shrink-0 mt-0.5" />
                                <div>
                                    <p className="font-medium text-[#24342d]">Email (Placeholder)</p>
                                    <p>support@realestate-demo.example</p>
                                </div>
                            </div>
                            <div className="flex items-start gap-3">
                                <Phone size={18} className="text-[#176b55] shrink-0 mt-0.5" />
                                <div>
                                    <p className="font-medium text-[#24342d]">Phone (Placeholder)</p>
                                    <p>+91 00000 00000</p>
                                </div>
                            </div>
                            <div className="flex items-start gap-3">
                                <Clock size={18} className="text-[#176b55] shrink-0 mt-0.5" />
                                <div>
                                    <p className="font-medium text-[#24342d]">Business Hours</p>
                                    <p>Mon – Fri, 9:00 AM – 6:00 PM IST</p>
                                </div>
                            </div>
                        </div>
                    </aside>
                </div>
            </main>

            <Footer />
        </div>
    );
}

export default Contact;
