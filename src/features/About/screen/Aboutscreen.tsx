import Navbar from "../../../components/Navbar";
import Footer from "../../../components/Footer";
import PageBanner from "../../../components/Toppage";
import AboutCoreValues from "../components/corevalues";
import AboutSection from "../../home/components/AboutSection";
import { ReviewsSection } from "../components/ReviewSection";
import { main } from "motion/react-client";


export default function About(){
    return (
        <main>
            <Navbar />
            <PageBanner />
            <AboutCoreValues />
            <AboutSection
                badge="About Havenly"
                title="We Are Driven By Passion For Gatherings & Getaways."
                subtitle="Discover curated chalets, private pools, and event venues—crafted for weekends, celebrations, and timeless memories."
                imageSrc="/images/venues.jpg"
                stats={[
                { value: 2025, label: "Est." },
                { value: 110, label: "Hosts & Partners" },
                { value: 60, label: "Premium Listings" },
                { value: 20, label: "Events Hosted" },
                ]}
                cta={{ label: "More About Us", href: "#about" }}
            />
            <ReviewsSection />
            <Footer />
        </main>
    )
}