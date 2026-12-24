import { useState } from "react";
import { Link } from "react-router-dom";
import Navbar from "../components/Navbar";
import { User, Mail, LockKeyhole } from "lucide-react";
import api from "../services/api";
import { useNavigate } from "react-router-dom";

function Register() {
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const navigate = useNavigate();
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");

    const handleSubmit = async (event) => {
    event.preventDefault();

    try {
        setLoading(true);
        setError("");
        setSuccess("");

        const response = await api.post("/users/register", {
            name,
            email,
            password
        });

        setSuccess(response.data.message || "Account created successfully.");

        setTimeout(() => {
            navigate("/login");
        }, 1200);

    } catch (error) {
        setError(
            error.response?.data?.message ||
            "Registration failed. Please try again."
        );
    } finally {
        setLoading(false);
    }
};

    return (
        <div className="min-h-screen bg-[#f7f7f2]">
            <Navbar />

            <main className="max-w-md mx-auto px-6 py-14">
                <div className="bg-white border border-[#e8eae4] rounded-xl p-7 md:p-9">

                    <div className="text-center mb-8">
                        <h1 className="font-serif text-3xl text-[#174c3d]">
                            Create Account
                        </h1>

                        <p className="text-sm text-gray-500 mt-3">
                            Join RealEstate and start exploring properties.
                        </p>
                    </div>

                    <form onSubmit={handleSubmit} className="space-y-5">

                        <div>
                            <label className="block text-sm mb-2">
                                Full Name
                            </label>

                            <div className="flex items-center border border-gray-200 rounded-md px-3">
                                <User size={18} className="text-gray-400" />

                                <input
                                    type="text"
                                    value={name}
                                    onChange={(event) => setName(event.target.value)}
                                    placeholder="Enter your full name"
                                    className="w-full p-3 outline-none text-sm"
                                    required
                                />
                            </div>
                        </div>

                        <div>
                            <label className="block text-sm mb-2">
                                Email Address
                            </label>

                            <div className="flex items-center border border-gray-200 rounded-md px-3">
                                <Mail size={18} className="text-gray-400" />

                                <input
                                    type="email"
                                    value={email}
                                    onChange={(event) => setEmail(event.target.value)}
                                    placeholder="Enter your email"
                                    className="w-full p-3 outline-none text-sm"
                                    required
                                />
                            </div>
                        </div>

                        <div>
                            <label className="block text-sm mb-2">
                                Password
                            </label>

                            <div className="flex items-center border border-gray-200 rounded-md px-3">
                                <LockKeyhole size={18} className="text-gray-400" />

                                <input
                                    type="password"
                                    value={password}
                                    onChange={(event) => setPassword(event.target.value)}
                                    placeholder="Create a password"
                                    className="w-full p-3 outline-none text-sm"
                                    minLength={8}
                                    required
                                />
                            </div>

                            <p className="text-xs text-gray-400 mt-2">
                                Password must contain at least 8 characters.
                            </p>
                        </div>
                        {error && (
                            <p className="text-sm text-red-600">{error}</p>
                        )}

                        {success && (
                            <p className="text-sm text-green-700">{success}</p>
                        )}
                        <button
                            type="submit"
                            disabled={loading}
                            className="w-full bg-[#176b55] hover:bg-[#125440] disabled:opacity-60 text-white py-3 rounded-md text-sm"
                        >
                            {loading ? "Creating Account..." : "Create Account"}
                        </button>

                    </form>

                    <p className="text-center text-sm text-gray-500 mt-7">
                        Already have an account?{" "}
                        <Link to="/login" className="text-[#176b55] font-semibold">
                            Sign In
                        </Link>
                    </p>

                </div>
            </main>
        </div>
    );
}

export default Register;
