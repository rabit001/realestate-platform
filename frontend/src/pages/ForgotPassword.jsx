import { useState } from "react";
import { Link } from "react-router-dom";
import { Mail, ArrowLeft, CheckCircle } from "lucide-react";
import Navbar from "../components/Navbar";
import api from "../services/api";

function ForgotPassword() {
    const [email, setEmail] = useState("");
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");
    const [success, setSuccess] = useState(false);

    const handleSubmit = async (event) => {
        event.preventDefault();

        try {
            setLoading(true);
            setError("");

            await api.post("/users/forgot-password", {
                email: email.trim().toLowerCase()
            });

            setSuccess(true);
        } catch (requestError) {
            setError(
                requestError.response?.data?.message ||
                "Unable to process your request. Please try again."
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
                    {success ? (
                        <div className="text-center">
                            <CheckCircle size={48} className="text-[#176b55] mx-auto mb-5" />

                            <h1 className="font-serif text-3xl text-[#174c3d]">
                                Check Your Email
                            </h1>

                            <p className="text-sm text-gray-500 mt-4 leading-6">
                                If an account exists with this email address, a password reset link has been sent. The link expires in 10 minutes.
                            </p>

                            <Link
                                to="/login"
                                className="inline-block mt-7 bg-[#176b55] hover:bg-[#125440] text-white px-6 py-3 rounded-md text-sm"
                            >
                                Back to Sign In
                            </Link>
                        </div>
                    ) : (
                        <>
                            <div className="text-center mb-8">
                                <div className="w-14 h-14 rounded-full bg-[#edf5f0] flex items-center justify-center mx-auto mb-5">
                                    <Mail size={25} className="text-[#176b55]" />
                                </div>

                                <h1 className="font-serif text-3xl text-[#174c3d]">
                                    Forgot Password?
                                </h1>

                                <p className="text-sm text-gray-500 mt-3 leading-6">
                                    Enter your registered email address and we will send you a password reset link.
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
                                            placeholder="Enter your registered email"
                                            className="w-full p-3 outline-none text-sm"
                                            autoComplete="email"
                                            required
                                        />
                                    </div>
                                </div>

                                {error && (
                                    <p className="text-sm text-red-600">{error}</p>
                                )}

                                <button
                                    type="submit"
                                    disabled={loading}
                                    className="w-full bg-[#176b55] hover:bg-[#125440] disabled:opacity-60 text-white py-3 rounded-md text-sm"
                                >
                                    {loading ? "Sending..." : "Send Reset Link"}
                                </button>
                            </form>

                            <Link
                                to="/login"
                                className="flex items-center justify-center gap-2 text-sm text-[#176b55] mt-7"
                            >
                                <ArrowLeft size={16} />
                                Back to Sign In
                            </Link>
                        </>
                    )}
                </div>
            </main>
        </div>
    );
}

export default ForgotPassword;
