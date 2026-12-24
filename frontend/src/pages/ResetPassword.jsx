import { useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { LockKeyhole, ArrowLeft, CheckCircle } from "lucide-react";
import Navbar from "../components/Navbar";
import api from "../services/api";

function ResetPassword() {
    const { token } = useParams();
    const navigate = useNavigate();

    const [password, setPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");
    const [success, setSuccess] = useState(false);

    const handleSubmit = async (event) => {
        event.preventDefault();

        setError("");

        if (password.length < 8) {
            setError("Password must be at least 8 characters long.");
            return;
        }

        if (password !== confirmPassword) {
            setError("Passwords do not match.");
            return;
        }

        try {
            setLoading(true);

            await api.post(`/users/reset-password/${token}`, {
                password
            });

            setSuccess(true);
        } catch (requestError) {
            setError(
                requestError.response?.data?.message ||
                "Unable to reset password. Please try again."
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
                                Password Updated
                            </h1>

                            <p className="text-sm text-gray-500 mt-4">
                                Your password has been reset successfully. You can now sign in with your new password.
                            </p>

                            <button
                                onClick={() => navigate("/login")}
                                className="w-full mt-7 bg-[#176b55] hover:bg-[#125440] text-white py-3 rounded-md text-sm"
                            >
                                Continue to Sign In
                            </button>
                        </div>
                    ) : (
                        <>
                            <div className="text-center mb-8">
                                <div className="w-14 h-14 rounded-full bg-[#edf5f0] flex items-center justify-center mx-auto mb-5">
                                    <LockKeyhole size={25} className="text-[#176b55]" />
                                </div>

                                <h1 className="font-serif text-3xl text-[#174c3d]">
                                    Reset Password
                                </h1>

                                <p className="text-sm text-gray-500 mt-3">
                                    Create a new password for your account.
                                </p>
                            </div>

                            <form onSubmit={handleSubmit} className="space-y-5">
                                <div>
                                    <label className="block text-sm mb-2">
                                        New Password
                                    </label>

                                    <div className="flex items-center border border-gray-200 rounded-md px-3">
                                        <LockKeyhole size={18} className="text-gray-400" />

                                        <input
                                            type="password"
                                            value={password}
                                            onChange={(event) => setPassword(event.target.value)}
                                            placeholder="Enter new password"
                                            className="w-full p-3 outline-none text-sm"
                                            autoComplete="new-password"
                                            minLength={8}
                                            required
                                        />
                                    </div>
                                </div>

                                <div>
                                    <label className="block text-sm mb-2">
                                        Confirm New Password
                                    </label>

                                    <div className="flex items-center border border-gray-200 rounded-md px-3">
                                        <LockKeyhole size={18} className="text-gray-400" />

                                        <input
                                            type="password"
                                            value={confirmPassword}
                                            onChange={(event) => setConfirmPassword(event.target.value)}
                                            placeholder="Confirm new password"
                                            className="w-full p-3 outline-none text-sm"
                                            autoComplete="new-password"
                                            minLength={8}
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
                                    {loading ? "Updating..." : "Update Password"}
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

export default ResetPassword;
