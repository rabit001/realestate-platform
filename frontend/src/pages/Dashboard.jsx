import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
    Building2,
    CalendarDays,
    UserRound,
    MapPin,
    BedDouble,
    Bath,
    Maximize,
    Plus,
    RefreshCw,
    Pencil,
    Trash2
} from "lucide-react";
import api from "../services/api";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

function Dashboard() {
    const [properties, setProperties] = useState([]);
    const [appointments, setAppointments] = useState([]);
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [actionLoading, setActionLoading] = useState("");

    const fetchDashboard = async () => {
        try {
            setLoading(true);
            setError("");

            const [propertyResponse, appointmentResponse, userResponse] =
                await Promise.all([
                    api.get("/properties/my"),
                    api.get("/appointments/my"),
                    api.get("/users/me")
                ]);

            setProperties(propertyResponse.data.properties || []);
            setAppointments(appointmentResponse.data.appointments || []);
            setUser(userResponse.data.user);
        } catch (error) {
            setError(
                error.response?.data?.message ||
                "Unable to load dashboard. Please try again."
            );
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchDashboard();
    }, []);

    const formatPrice = (price) => {
        return new Intl.NumberFormat("en-IN", {
            style: "currency",
            currency: "INR",
            maximumFractionDigits: 0
        }).format(price);
    };

    const formatDate = (date) => {
        return new Date(date).toLocaleString("en-IN", {
            dateStyle: "medium",
            timeStyle: "short"
        });
    };

    const handleCancel = async (appointmentId) => {
        const confirmed = window.confirm(
            "Are you sure you want to cancel this appointment?"
        );

        if (!confirmed) return;

        try {
            setActionLoading(appointmentId);
            await api.patch(`/appointments/${appointmentId}/cancel`);
            await fetchDashboard();
        } catch (error) {
            setError(
                error.response?.data?.message ||
                "Unable to cancel appointment."
            );
        } finally {
            setActionLoading("");
        }
    };

    const handleDeleteProperty = async (propertyId) => {
        const confirmed = window.confirm(
            "Are you sure you want to delete this property?"
        );

        if (!confirmed) return;

        try {
            setActionLoading(`property-${propertyId}`);
            await api.delete(`/properties/${propertyId}`);
            setProperties((current) =>
                current.filter((property) => property._id !== propertyId)
            );
        } catch (error) {
            setError(
                error.response?.data?.message ||
                "Unable to delete property."
            );
        } finally {
            setActionLoading("");
        }
    };
    const statusClass = (status) => {
        if (status === "confirmed") {
            return "bg-green-100 text-green-700";
        }

        if (status === "cancelled") {
            return "bg-red-100 text-red-700";
        }

        return "bg-yellow-100 text-yellow-700";
    };

    return (
        <div className="min-h-screen bg-[#f7f7f2] text-[#24342d] flex flex-col">
            <Navbar />

            <main className="max-w-7xl mx-auto w-full px-6 md:px-12 py-12 flex-1">
                <div className="flex flex-col md:flex-row md:items-end justify-between gap-5 mb-10">
                    <div>
                        <p className="text-xs uppercase tracking-widest text-[#63816e]">
                            Your account
                        </p>

                        <h1 className="font-serif text-4xl md:text-5xl mt-3">
                            My Dashboard
                        </h1>

                        <p className="text-gray-600 mt-3">
                            Manage your property listings and appointments.
                        </p>
                    </div>

                    <Link
                        to="/add-property"
                        className="inline-flex items-center justify-center gap-2 bg-[#176b55] text-white px-5 py-3 rounded-md text-sm hover:bg-[#125541] transition"
                    >
                        <Plus size={17} />
                        Add Property
                    </Link>
                </div>

                {error && (
                    <div className="bg-white border border-red-200 rounded-lg p-5 mb-8 text-red-700 flex items-center justify-between gap-4">
                        <p>{error}</p>

                        <button
                            onClick={fetchDashboard}
                            className="text-sm underline"
                        >
                            Try again
                        </button>
                    </div>
                )}

                {loading ? (
                    <div className="bg-white border border-[#e8eae4] rounded-lg py-20 text-center">
                        <RefreshCw size={24} className="animate-spin mx-auto text-[#176b55]" />
                        <p className="text-gray-500 mt-4">
                            Loading your dashboard...
                        </p>
                    </div>
                ) : (
                    <>
                        <div className="grid sm:grid-cols-3 gap-5 mb-12">
                            <div className="bg-white border border-[#e8eae4] rounded-lg p-6">
                                <Building2 className="text-[#176b55]" size={23} />
                                <p className="text-sm text-gray-500 mt-5">
                                    My Properties
                                </p>
                                <h2 className="text-3xl font-semibold mt-1">
                                    {properties.length}
                                </h2>
                            </div>

                            <div className="bg-white border border-[#e8eae4] rounded-lg p-6">
                                <CalendarDays className="text-[#176b55]" size={23} />
                                <p className="text-sm text-gray-500 mt-5">
                                    Total Appointments
                                </p>
                                <h2 className="text-3xl font-semibold mt-1">
                                    {appointments.length}
                                </h2>
                            </div>

                            <div className="bg-white border border-[#e8eae4] rounded-lg p-6">
                                <UserRound className="text-[#176b55]" size={23} />
                                <p className="text-sm text-gray-500 mt-5">
                                    Account
                                </p>
                                <h2 className="text-lg font-semibold mt-2 truncate">
                                    {user?.name || "User"}
                                </h2>
                            </div>
                        </div>

                        <section className="mb-14">
                            <div className="flex justify-between items-center mb-6">
                                <div>
                                    <p className="text-xs uppercase tracking-widest text-[#63816e]">
                                        Your listings
                                    </p>
                                    <h2 className="font-serif text-3xl mt-2">
                                        My Properties
                                    </h2>
                                </div>

                                <Link
                                    to="/properties"
                                    className="text-sm text-[#176b55] hover:underline"
                                >
                                    Explore Properties
                                </Link>
                            </div>

                            {properties.length === 0 ? (
                                <div className="bg-white border border-[#e8eae4] rounded-lg p-10 text-center">
                                    <Building2 size={32} className="mx-auto text-gray-400" />
                                    <h3 className="font-serif text-xl mt-4">
                                        No properties listed yet
                                    </h3>
                                    <p className="text-sm text-gray-500 mt-2">
                                        Your property listings will appear here.
                                    </p>
                                    <Link
                                        to="/add-property"
                                        className="inline-block mt-5 text-sm text-[#176b55] underline"
                                    >
                                        List your first property
                                    </Link>
                                </div>
                            ) : (
                                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                                    {properties.map((property) => (
                                        <article
                                            key={property._id}
                                            className="bg-white border border-[#e8eae4] rounded-lg overflow-hidden"
                                        >
                                            <Link to={`/properties/${property._id}`}>
                                                <div className="h-52 bg-[#e7eae3] overflow-hidden">
                                                    {property.images?.[0] ? (
                                                        <img
                                                            src={property.images[0]}
                                                            alt={property.title}
                                                            className="w-full h-full object-cover hover:scale-105 transition duration-500"
                                                        />
                                                    ) : (
                                                        <div className="h-full flex items-center justify-center text-sm text-gray-400">
                                                            No image available
                                                        </div>
                                                    )}
                                                </div>
                                            </Link>

                                            <div className="p-5">
                                                <p className="text-xs uppercase tracking-wider text-[#63816e]">
                                                    {property.propertyType}
                                                </p>

                                                <Link to={`/properties/${property._id}`}>
                                                    <h3 className="font-serif text-xl mt-2 hover:text-[#176b55]">
                                                        {property.title}
                                                    </h3>
                                                </Link>

                                                <p className="flex items-center gap-2 text-sm text-gray-500 mt-2">
                                                    <MapPin size={15} />
                                                    {property.location}
                                                </p>

                                                <div className="flex flex-wrap gap-4 text-xs text-gray-500 mt-5">
                                                    {property.bedrooms > 0 && (
                                                        <span className="flex items-center gap-1">
                                                            <BedDouble size={15} />
                                                            {property.bedrooms} Beds
                                                        </span>
                                                    )}

                                                    {property.bathrooms > 0 && (
                                                        <span className="flex items-center gap-1">
                                                            <Bath size={15} />
                                                            {property.bathrooms} Baths
                                                        </span>
                                                    )}

                                                    <span className="flex items-center gap-1">
                                                        <Maximize size={15} />
                                                        {property.area} sq.ft.
                                                    </span>
                                                </div>

                                                <div className="border-t border-gray-100 mt-5 pt-4">
                                                    <p className="text-lg font-semibold text-[#174c3d]">
                                                        {formatPrice(property.price)}
                                                    </p>
                                                    <div className="flex flex-wrap items-center gap-4 mt-4">
                                                        <Link
                                                            to={`/properties/${property._id}`}
                                                            className="text-sm text-[#176b55] hover:underline"
                                                        >
                                                            View Details
                                                        </Link>
                                                        <Link
                                                            to={`/properties/${property._id}/edit`}
                                                            className="inline-flex items-center gap-1.5 text-sm text-[#176b55] hover:underline"
                                                        >
                                                            <Pencil size={14} />
                                                            Edit
                                                        </Link>
                                                        <button
                                                            type="button"
                                                            onClick={() => handleDeleteProperty(property._id)}
                                                            disabled={actionLoading === `property-${property._id}`}
                                                            className="inline-flex items-center gap-1.5 text-sm text-red-600 hover:underline disabled:opacity-50"
                                                        >
                                                            <Trash2 size={14} />
                                                            {actionLoading === `property-${property._id}` ? "Deleting..." : "Delete"}
                                                        </button>
                                                    </div>
                                                </div>
                                            </div>
                                        </article>
                                    ))}
                                </div>
                            )}
                        </section>

                        <section className="mb-14">
                            <div className="mb-6">
                                <p className="text-xs uppercase tracking-widest text-[#63816e]">
                                    Your bookings
                                </p>
                                <h2 className="font-serif text-3xl mt-2">
                                    My Appointments
                                </h2>
                            </div>

                            {appointments.length === 0 ? (
                                <div className="bg-white border border-[#e8eae4] rounded-lg p-10 text-center">
                                    <CalendarDays size={32} className="mx-auto text-gray-400" />
                                    <h3 className="font-serif text-xl mt-4">
                                        No appointments yet
                                    </h3>
                                    <p className="text-sm text-gray-500 mt-2">
                                        Your property viewing bookings will appear here.
                                    </p>
                                </div>
                            ) : (
                                <div className="space-y-4">
                                    {appointments.map((appointment) => (
                                        <article
                                            key={appointment._id}
                                            className="bg-white border border-[#e8eae4] rounded-lg p-5 md:p-6"
                                        >
                                            <div className="flex flex-col md:flex-row md:items-center justify-between gap-5">
                                                <div className="flex gap-4">
                                                    <div className="hidden sm:block w-24 h-24 rounded-md overflow-hidden bg-[#e7eae3] shrink-0">
                                                        {appointment.property?.images?.[0] && (
                                                            <img
                                                                src={appointment.property.images[0]}
                                                                alt={appointment.property.title}
                                                                className="w-full h-full object-cover"
                                                            />
                                                        )}
                                                    </div>

                                                    <div>
                                                        <h3 className="font-serif text-xl">
                                                            {appointment.property?.title || "Property unavailable"}
                                                        </h3>

                                                        <p className="text-sm text-gray-500 flex items-center gap-2 mt-2">
                                                            <MapPin size={14} />
                                                            {appointment.property?.location || "Location unavailable"}
                                                        </p>

                                                        <p className="text-sm text-gray-600 mt-2">
                                                            {formatDate(appointment.appointmentDate)}
                                                        </p>

                                                        <p className="text-sm text-[#174c3d] font-semibold mt-2">
                                                            {appointment.property?.price !== undefined
                                                                ? formatPrice(appointment.property.price)
                                                                : ""}
                                                        </p>
                                                    </div>
                                                </div>

                                                <div className="flex flex-wrap items-center gap-3">
                                                    <span className={`text-xs px-3 py-1.5 rounded-full capitalize ${statusClass(appointment.status)}`}>
                                                        {appointment.status}
                                                    </span>

                                                    {appointment.status !== "cancelled" && (
                                                        <button
                                                            onClick={() => handleCancel(appointment._id)}
                                                            disabled={actionLoading === appointment._id}
                                                            className="text-sm text-red-600 border border-red-200 px-4 py-2 rounded-md hover:bg-red-50 disabled:opacity-50"
                                                        >
                                                            {actionLoading === appointment._id
                                                                ? "Cancelling..."
                                                                : "Cancel"}
                                                        </button>
                                                    )}
                                                </div>
                                            </div>
                                        </article>
                                    ))}
                                </div>
                            )}
                        </section>

                        <section>
                            <div className="mb-6">
                                <p className="text-xs uppercase tracking-widest text-[#63816e]">
                                    Personal information
                                </p>
                                <h2 className="font-serif text-3xl mt-2">
                                    Account Details
                                </h2>
                            </div>

                            <div className="bg-white border border-[#e8eae4] rounded-lg p-6 md:p-8 max-w-2xl">
                                <div className="grid sm:grid-cols-2 gap-6">
                                    <div>
                                        <p className="text-xs uppercase tracking-wider text-gray-400">
                                            Full Name
                                        </p>
                                        <p className="mt-2 font-medium">
                                            {user?.name || "Not available"}
                                        </p>
                                    </div>

                                    <div>
                                        <p className="text-xs uppercase tracking-wider text-gray-400">
                                            Email Address
                                        </p>
                                        <p className="mt-2 font-medium break-all">
                                            {user?.email || "Not available"}
                                        </p>
                                    </div>

                                    <div>
                                        <p className="text-xs uppercase tracking-wider text-gray-400">
                                            Member Since
                                        </p>
                                        <p className="mt-2 font-medium">
                                            {user?.createdAt
                                                ? new Date(user.createdAt).toLocaleDateString("en-IN", {
                                                    day: "numeric",
                                                    month: "long",
                                                    year: "numeric"
                                                })
                                                : "Not available"}
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </section>
                    </>
                )}
            </main>

            <Footer />
        </div>
    );
}

export default Dashboard;



