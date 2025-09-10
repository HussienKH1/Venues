import Navbar from "../../../components/Navbar";
import Footer from "../../../components/Footer";
import PageBanner from "../../../components/Toppage";
import { main } from "motion/react-client";

export default function About(){
    return (
        <main>
            <Navbar />
            <PageBanner />
            <Footer />
        </main>
    )
}