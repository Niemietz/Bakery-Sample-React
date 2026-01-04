import { Routes, Route } from "react-router-dom";

function Header({ data }) {
    return (
        <>
            <header className="site-header">
                <div className="inner">
                    <div className="brand">
                        <a href="/"><img className="brand-top" src={ (data != null) ? data.company.logo : "" } /></a>
                    </div>

                    <nav className="site-nav">
                        <ul>
                            <li><a href="/">{(data != null) ? data.navigation[0] : ""}</a></li>
                            <li><a href="#menu">{(data != null) ? data.navigation[1] : ""}</a></li>
                            <li><a href="/about">{(data != null) ? data.navigation[2] : ""}</a></li>
                            <li><a href="/about">{(data != null) ? data.navigation[3] : ""}</a></li>
                            <li><a href="/contact">{(data != null) ? data.navigation[4] : ""}</a></li>
                            <li><a className="order-btn" href="#order">{(data != null) ? data.hero.ctaText : ""}</a></li>
                        </ul>
                    </nav>
                </div>
            </header>
        </>
    )
}

export default Header
