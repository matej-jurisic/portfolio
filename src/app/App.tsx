import { Outlet, ScrollRestoration } from "react-router-dom";
import Ambient from "../components/c_ambient/Ambient";
import Footer from "../components/c_footer/Footer";
import Header from "../components/c_header/Header";
import "./App.css";
import "./Colors.css";

export default function App() {
    return (
        <>
            <ScrollRestoration />
            <Ambient />
            <Header />
            <main id="application">
                <Outlet />
            </main>
            <Footer />
        </>
    );
}
