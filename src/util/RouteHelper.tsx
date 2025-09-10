import { BrowserRouter as Router,Routes,Route } from "react-router-dom";
import Home from "../features/home/screen/homescreen";
import About from "../features/About/screen/Aboutscreen";

export default function RouteHelper(){
    return(
        <Router>
            <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/about" element={<About />} />
            </Routes>
        </Router>
    )
}