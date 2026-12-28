import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

function Privacy() {
    return (
        <div className="min-h-screen bg-[#f7f7f2] text-[#24342d] flex flex-col">
            <Navbar />

            <main className="max-w-4xl mx-auto w-full px-6 md:px-12 py-12 flex-1">
                <p className="text-xs uppercase tracking-widest text-[#63816e]">
                    Legal
                </p>
                <h1 className="font-serif text-4xl text-[#174c3d] mt-3 mb-8">
                    Privacy Policy
                </h1>

                <div className="bg-white border border-[#e8eae4] rounded-xl p-6 md:p-8 space-y-6 text-sm text-gray-600 leading-7">
                    <section>
                        <h2 className="font-serif text-xl text-[#174c3d] mb-2">1. Account Information</h2>
                        <p>
                            When you register, we collect your name, email address, and an encrypted hash of your password to authenticate your account and manage your sessions.
                        </p>
                    </section>
                    <section>
                        <h2 className="font-serif text-xl text-[#174c3d] mb-2">2. Property Listings</h2>
                        <p>
                            Property details and images you upload are stored in our database and CDN so visitors can browse and search available listings.
                        </p>
                    </section>
                    <section>
                        <h2 className="font-serif text-xl text-[#174c3d] mb-2">3. Appointments</h2>
                        <p>
                            Viewing requests store the selected property, preferred date/time, optional message, and your user ID so you can track or cancel appointments in your dashboard.
                        </p>
                    </section>
                    <section>
                        <h2 className="font-serif text-xl text-[#174c3d] mb-2">4. Data Usage & Security</h2>
                        <p>
                            We use your data solely to operate platform features (authentication, listings, and appointments). Passwords are hashed before storage, and API access is protected with JWTs.
                        </p>
                    </section>
                </div>
            </main>

            <Footer />
        </div>
    );
}

export default Privacy;
