import { Routes, Route } from "react-router-dom";
import {useEffect, useState} from 'react'
import Header from "@/src/pages/Header.jsx";
import Footer from "@/src/pages/Footer.jsx";
import Home from "@/src/pages/Home";
import About from "@/src/pages/About";
import Contact from "@/src/pages/Contact";
import NotFound from "@/src/pages/NotFound";
import './App.css'

function App() {
    let [data, setData] = useState(null);

    useEffect(async () => {
        console.log("Loading API data...")

        document.querySelectorAll(".fade-in").forEach((el, idx) => {
            el.style.animationDelay = `${0.12 * idx}s`;
        })

        const fetchData = async () => {
            const response = await fetch('http://localhost:3001/data');
            const result = JSON.parse(await response.json());

            console.log("API Response", result)

            return result
        };

        setData(await fetchData())
    }, []); // Empty dependency array means this runs once after mount

    if (data != null) {
        return (
            <>
                <Header data={data}/>

                <Routes>
                    <Route path="/" element={<Home data={data}/>}/>
                    <Route path="/about" element={<About/>}/>
                    <Route path="/contact" element={<Contact/>}/>
                    <Route path="*" element={<NotFound/>}/>
                </Routes>

                <Footer data={data}/>
            </>
        )
    } else {
        return (
            <>
                <div>Loading...</div>
            </>
        )
    }
}

export default App
