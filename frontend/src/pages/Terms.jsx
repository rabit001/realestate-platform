import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

function Terms() {
    return (
        <div className="min-h-screen bg-[#f7f7f2] text-[#24342d] flex flex-col">
            <Navbar />

            <main className="max-w-4xl mx-auto w-full px-6 md:px-12 py-12 flex-1">
                <p className="text-xs uppercase tracking-widest text-[#63816e]">
                    Legal
                </p>
                <h1 className="font-serif text-4xl text-[#174c3d] mt-3 mb-8">
                    Terms & Conditions
                </h1>

                <div className="bg-white border border-[#e8eae4] rounded-xl p-6 md:p-8 space-y-6 text-sm text-gray-600 leading-7">
                    <section>
                        <h2 className="font-serif text-xl text-[#174c3d] mb-2">1. Account Responsibilities</h2>
                        <p>
                            You are responsible for maintaining the confidentiality of your account credentials and for all activity performed under your account.
                        </p>
                    </section>
                    <section>
                        <h2 className="font-serif text-xl text-[#174c3d] mb-2">2. Property Listing Rules</h2>
                        <p>
                            Users may only list, edit, or delete properties they own or are authorized to manage, and must provide accurate pricing, location, and property details.
                        </p>
                    </section>
                    <section>
                        <h2 className="font-serif text-xl text-[#174c3d] mb-2">3. Appointment Booking</h2>
                        <p>
                            Viewing requests require an authenticated account and must be scheduled for a valid future date. Users may cancel their own appointments at any time.
                        </p>
                    </section>
                    <section>
                        <h2 className="font-serif text-xl text-[#174c3d] mb-2">4. Platform Usage & Limitations</h2>
                        <p>
                            This platform is provided as-is for property discovery and viewing coordination. External listings surfaced through optional AI search are unverified.
                        </p>
                    </section>
                </div>
            </main>

            <Footer />
        </div>
    );
}

export default Terms;
