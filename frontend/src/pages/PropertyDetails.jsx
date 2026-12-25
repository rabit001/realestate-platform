
import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import {
    MapPin,
    BedDouble,
    Bath,
    Maximize,
    CalendarDays,
    ArrowLeft,
    Image as ImageIcon
} from "lucide-react";
import api from "../services/api";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

function PropertyDetails() {
    const { id } = useParams();

    const [property, setProperty] = useState(null);
    const [selectedImage, setSelectedImage] = useState("");
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [bookingLoading, setBookingLoading] = useState(false);
    const [bookingMessage, setBookingMessage] = useState("");
    const [bookingError, setBookingError] = useState("");

    const [formData, setFormData] = useState({
        appointmentDate: "",
        guestName: "",
        guestEmail: "",
        guestPhone: "",
        message: ""
    });

    const isLoggedIn = Boolean(localStorage.getItem("token"));

    useEffect(() => {
        const fetchProperty = async () => {
            try {
                setLoading(true);
                setError("");

                const response = await api.get(`/properties/${id}`);
                const propertyData = response.data.property;

                setProperty(propertyData);
                setSelectedImage(propertyData.images?.[0] || "");
            } catch (err) {
                setError(
                    err.response?.data?.message ||
                    "Unable to load property details."
                );
            } finally {
                setLoading(false);
            }
        };

        fetchProperty();
    }, [id]);

    const formatPrice = (price) => {
        return new Intl.NumberFormat("en-IN", {
            style: "currency",
            currency: "INR",
            maximumFractionDigits: 0
        }).format(price);
    };

    const handleChange = (event) => {
        setFormData({
            ...formData,
            [event.target.name]: event.target.value
        });
    };

    const handleBooking = async (event) => {
        event.preventDefault();

        setBookingMessage("");
        setBookingError("");

        if (!isLoggedIn) {
            if (
                !formData.guestName.trim() ||
                !formData.guestEmail.trim() ||
                !formData.guestPhone.trim()
            ) {
                setBookingError("Please fill in all guest details.");
                return;
            }
        }

        try {
            setBookingLoading(true);

            const bookingData = {
                property: id,
                appointmentDate: formData.appointmentDate,
                message: formData.message
            };

            let response;

            if (isLoggedIn) {
                response = await api.post("/appointments", bookingData);
            } else {
                response = await api.post("/appointments/guest", {
                    ...bookingData,
                    guestName: formData.guestName,
                    guestEmail: formData.guestEmail,
                    guestPhone: formData.guestPhone
                });
            }

            setBookingMessage(
                response.data.message || "Your visit request has been submitted."
            );

            setFormData({
                appointmentDate: "",
                guestName: "",
                guestEmail: "",
                guestPhone: "",
                message: ""
            });
        } catch (err) {
            setBookingError(
                err.response?.data?.message ||
                "Unable to book your visit. Please try again."
            );
        } finally {
            setBookingLoading(false);
        }
    };

    const minimumDate = () => {
        const date = new Date();
        date.setMinutes(date.getMinutes() - date.getTimezoneOffset());
        return date.toISOString().slice(0, 16);
    };

    if (loading) {
        return (
            <div className="min-h-screen bg-[#f7f7f2]">
                <Navbar />
                <p className="text-center py-24 text-gray-500">
                    Loading property details...
                </p>
                <Footer />
            </div>
        );
    }

    if (error || !property) {
        return (
            <div className="min-h-screen bg-[#f7f7f2] flex flex-col">
                <Navbar />
                <main className="flex-1 max-w-7xl mx-auto px-6 py-24 text-center">
                    <h1 className="font-serif text-3xl">
                        Property unavailable
                    </h1>
                    <p className="text-gray-500 mt-3">
                        {error || "The requested property could not be found."}
                    </p>
                    <Link
                        to="/properties"
                        className="inline-flex items-center gap-2 mt-6 text-[#176b55]"
                    >
                        <ArrowLeft size={17} />
                        Back to Properties
                    </Link>
                </main>
                <Footer />
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-[#f7f7f2] text-[#24342d] flex flex-col">
            <Navbar />

            <main className="max-w-7xl mx-auto w-full px-6 md:px-12 py-10 flex-1">

                <Link
                    to="/properties"
                    className="inline-flex items-center gap-2 text-sm text-[#63816e] hover:text-[#176b55] mb-8"
                >
                    <ArrowLeft size={17} />
                    Back to Properties
                </Link>

                <div className="flex flex-col md:flex-row md:justify-between md:items-end gap-4 mb-8">
                    <div>
                        <p className="text-xs uppercase tracking-widest text-[#63816e]">
                            {property.propertyType}
                        </p>

                        <h1 className="font-serif text-3xl md:text-5xl mt-3">
                            {property.title}
                        </h1>

                        <p className="flex items-center gap-2 text-gray-500 mt-3">
                            <MapPin size={17} />
                            {property.location}
                        </p>
                    </div>

                    <p className="text-2xl md:text-3xl font-semibold text-[#176b55]">
                        {formatPrice(property.price)}
                    </p>
                </div>

                <div className="grid lg:grid-cols-[1.6fr_1fr] gap-4 mb-10">
                    <div className="h-[320px] md:h-[480px] bg-[#e7eae3] rounded-lg overflow-hidden">
                        {selectedImage ? (
                            <img
                                src={selectedImage}
                                alt={property.title}
                                className="w-full h-full object-cover"
                            />
                        ) : (
                            <div className="w-full h-full flex flex-col items-center justify-center text-gray-400">
                                <ImageIcon size={40} />
                                <p className="mt-3">No property image available</p>
                            </div>
                        )}
                    </div>

                    <div className="grid grid-cols-2 lg:grid-cols-1 gap-3">
                        {property.images?.slice(0, 4).map((image, index) => (
                            <button
                                type="button"
                                key={image}
                                onClick={() => setSelectedImage(image)}
                                className={`h-36 lg:h-[113px] rounded-lg overflow-hidden border-2 ${
                                    selectedImage === image
                                        ? "border-[#176b55]"
                                        : "border-transparent"
                                }`}
                            >
                                <img
                                    src={image}
                                    alt={`${property.title} ${index + 1}`}
                                    className="w-full h-full object-cover"
                                />
                            </button>
                        ))}
                    </div>
                </div>

                <div className="grid lg:grid-cols-[1.5fr_1fr] gap-10">

                    <section>
                        <h2 className="font-serif text-2xl mb-6">
                            Property Overview
                        </h2>

                        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-9">
                            <div className="bg-white border border-[#e8eae4] p-5 rounded-lg">
                                <BedDouble className="text-[#176b55]" size={22} />
                                <p className="text-xl font-semibold mt-3">
                                    {property.bedrooms || 0}
                                </p>
                                <p className="text-sm text-gray-500">Bedrooms</p>
                            </div>

                            <div className="bg-white border border-[#e8eae4] p-5 rounded-lg">
                                <Bath className="text-[#176b55]" size={22} />
                                <p className="text-xl font-semibold mt-3">
                                    {property.bathrooms || 0}
                                </p>
                                <p className="text-sm text-gray-500">Bathrooms</p>
                            </div>

                            <div className="bg-white border border-[#e8eae4] p-5 rounded-lg">
                                <Maximize className="text-[#176b55]" size={22} />
                                <p className="text-xl font-semibold mt-3">
                                    {property.area}
                                </p>
                                <p className="text-sm text-gray-500">Sq. Ft.</p>
                            </div>
                        </div>

                        <h2 className="font-serif text-2xl mb-4">
                            About this Property
                        </h2>

                        <p className="text-gray-600 leading-8 whitespace-pre-line">
                            {property.description}
                        </p>

                        <div className="mt-9 border-t border-[#e3e6df] pt-7">
                            <h2 className="font-serif text-2xl mb-4">
                                Property Information
                            </h2>

                            <div className="grid sm:grid-cols-2 gap-5 text-sm">
                                <div>
                                    <p className="text-gray-500">Property Type</p>
                                    <p className="font-medium mt-1">
                                        {property.propertyType}
                                    </p>
                                </div>

                                <div>
                                    <p className="text-gray-500">Location</p>
                                    <p className="font-medium mt-1">
                                        {property.location}
                                    </p>
                                </div>

                                <div>
                                    <p className="text-gray-500">Area</p>
                                    <p className="font-medium mt-1">
                                        {property.area} sq.ft.
                                    </p>
                                </div>

                                <div>
                                    <p className="text-gray-500">Listed By</p>
                                    <p className="font-medium mt-1">
                                        {property.owner?.name || "Property Owner"}
                                    </p>
                                </div>
                            </div>
                        </div>
                    </section>

                    <aside>
                        <div className="bg-white border border-[#e8eae4] rounded-lg p-6 sticky top-6">
                            <div className="flex items-center gap-3 mb-6">
                                <CalendarDays size={23} className="text-[#176b55]" />
                                <h2 className="font-serif text-2xl">
                                    Book a Visit
                                </h2>
                            </div>

                            <p className="text-sm text-gray-500 mb-6">
                                Schedule a visit to explore this property.
                            </p>

                            {bookingMessage && (
                                <div className="bg-green-50 border border-green-200 text-green-700 p-3 rounded-md text-sm mb-5">
                                    {bookingMessage}
                                </div>
                            )}

                            {bookingError && (
                                <div className="bg-red-50 border border-red-200 text-red-700 p-3 rounded-md text-sm mb-5">
                                    {bookingError}
                                </div>
                            )}

                            <form onSubmit={handleBooking} className="space-y-4">
                                {!isLoggedIn && (
                                    <>
                                        <input
                                            type="text"
                                            name="guestName"
                                            value={formData.guestName}
                                            onChange={handleChange}
                                            placeholder="Your full name"
                                            required
                                            className="w-full border border-gray-200 rounded-md px-4 py-3 text-sm"
                                        />

                                        <input
                                            type="email"
                                            name="guestEmail"
                                            value={formData.guestEmail}
                                            onChange={handleChange}
                                            placeholder="Email address"
                                            required
                                            className="w-full border border-gray-200 rounded-md px-4 py-3 text-sm"
                                        />

                                        <input
                                            type="tel"
                                            name="guestPhone"
                                            value={formData.guestPhone}
                                            onChange={handleChange}
                                            placeholder="Phone number"
                                            required
                                            className="w-full border border-gray-200 rounded-md px-4 py-3 text-sm"
                                        />
                                    </>
                                )}

                                <div>
                                    <label className="block text-sm text-gray-600 mb-2">
                                        Preferred Visit Date & Time
                                    </label>

                                    <input
                                        type="datetime-local"
                                        name="appointmentDate"
                                        value={formData.appointmentDate}
                                        onChange={handleChange}
                                        min={minimumDate()}
                                        required
                                        className="w-full border border-gray-200 rounded-md px-4 py-3 text-sm"
                                    />
                                </div>

                                <textarea
                                    name="message"
                                    value={formData.message}
                                    onChange={handleChange}
                                    placeholder="Additional message (optional)"
                                    rows="3"
                                    className="w-full border border-gray-200 rounded-md px-4 py-3 text-sm resize-none"
                                />

                                <button
                                    type="submit"
                                    disabled={bookingLoading}
                                    className="w-full bg-[#176b55] text-white rounded-md py-3 text-sm font-medium hover:bg-[#125541] transition disabled:opacity-60"
                                >
                                    {bookingLoading ? "Submitting..." : "Request a Visit"}
                                </button>

                                {!isLoggedIn && (
                                    <p className="text-xs text-gray-500 text-center">
                                        You can book a visit without creating an account.
                                    </p>
                                )}
                            </form>
                        </div>
                    </aside>
                </div>
            </main>

            <Footer />
        </div>
    );
}

export default PropertyDetails;
