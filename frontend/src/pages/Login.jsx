import { useState } from "react";
import { Link } from "react-router-dom";
import Navbar from "../components/Navbar";
import { LockKeyhole, Mail } from "lucide-react";
import api from "../services/api";
import { useNavigate } from "react-router-dom";

function Login() {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const navigate = useNavigate();
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    const handleSubmit = async (event) => {
    event.preventDefault();

    try {
        setLoading(true);
        setError("");

        const response = await api.post("/users/login", {
            email,
            password
        });

        localStorage.setItem("token", response.data.token);
        localStorage.setItem("userId", response.data.user._id);

        navigate("/dashboard");

    } catch (error) {
        setError(
            error.response?.data?.message ||
            "Login failed. Please check your credentials."
        );
    } finally {
        setLoading(false);
    }
};

    return (
        <div className="min-h-screen bg-[#f7f7f2]">
            <Navbar />

            <main className="max-w-md mx-auto px-6 py-16">
                <div className="bg-white border border-[#e8eae4] rounded-xl p-7 md:p-9">
                    <div className="text-center mb-8">
                        <h1 className="font-serif text-3xl text-[#174c3d]">
                            Welcome Back
                        </h1>
                        <p className="text-sm text-gray-500 mt-3">
                            Sign in to continue to your account.
                        </p>
                    </div>

                    <form onSubmit={handleSubmit} className="space-y-5">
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
                                    placeholder="Enter your password"
                                    className="w-full p-3 outline-none text-sm"
                                    required
                                />
                            </div>
                        </div>

                        <div className="flex justify-end">
                            <Link to="/forgot-password" className="text-sm text-[#176b55]">
                                Forgot Password?
                            </Link>
                        </div>
                        {error && (
                            <p className="text-sm text-red-600">{error}</p>
                        )}
                        <button
                            type="submit"
                            disabled={loading}
                            className="w-full bg-[#176b55] hover:bg-[#125440] disabled:opacity-60 text-white py-3 rounded-md text-sm"
                        >
                            {loading ? "Signing In..." : "Sign In"}
                        </button>
                    </form>

                    <p className="text-center text-sm text-gray-500 mt-7">
                        Don't have an account?{" "}
                        <Link to="/register" className="text-[#176b55] font-semibold">
                            Create Account
                        </Link>
                    </p>
                </div>
            </main>
        </div>
    );
}

export default Login;
