import Navbar from "../../../components/Navbar";
import HeroSlider from "../../../components/HeroSlider";
import AboutSection from "../components/AboutSection";
//import JoinUs from "../components/JoinUsSection";
import Venues from "../components/Venues";
import Chalets from "../components/Chalets";
import Footer from "../../../components/footer";


export default function Home(){
    const slides = [
        {
          id: "chalets",
          eyebrow: "Exclusive Chalets And Private Pools",
          title: "Where Comfort Meets Celebration",
          subtitle:
            "Escape to luxurious chalets with private pools—perfect for family getaways, romantic stays, and chill weekends.",
          videoSrc: "/videos/hero.mp4",     
          posterSrc: "/images/chalets-poster.jpg",
          primaryCta: { label: "Explore Chalets", href: "#chalets" },
          secondaryCta: { label: "Join US", href: "#pools" },
        },
        {
          id: "venues",
          eyebrow: "Premium Event Venues",
          title: "Host Unforgettable Moments",
          subtitle:
            "From weddings to birthdays, discover scenic venues across Lebanon and book in minutes.",
          videoSrc: "/videos/hero.mp4",       
          posterSrc: "/images/venues.jpg",
          primaryCta: { label: "Browse Venues", href: "#venues" },
          secondaryCta: { label: "Join Us", href: "#plan" },
        },
      ];
    return (
        <main>
            <Navbar />
            <HeroSlider slides={slides} intervalMs={7000} />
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
            <Venues />
            <Chalets />
            <Footer />
        </main>
    )
}