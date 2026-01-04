import { Routes, Route } from "react-router-dom";

function Home({ data }) {
    return (
        <>
        <main>
            <section className="hero" style={(data != null) ? { backgroundImage: `url(${data.hero.image})` } : undefined}>
                <div className="hero-overlay">
                    <h1 className="hero-headline">{ (data != null) ? data.hero.title : "" }</h1>
                    <p className="hero-cta"><a className="primary-btn" href="#order">{ (data != null) ? data.hero.ctaText : "" }</a></p>
                </div>
            </section>

            <section className="why container fade-in">
                <h2>{ (data != null) ? data.sections.whyChooseUs.title : "" }</h2>
                <p className="lead">{ (data != null) ? data.sections.whyChooseUs.description : "" }</p>

                <div className="cards">
                    { (data != null) ? data.sections.whyChooseUs.features.map(cat => (
                    <article className="card">
                        <div className="card-image" style={(data != null) ? { backgroundImage: `url(${cat.image})` } : undefined}></div>
                        <h3>{ cat.name }</h3>
                        <p>{ cat.description }</p>
                        <p><a className="secondary-btn" href="#gallery">{ cat.cta }</a></p>
                    </article>
                    )) : null }
                </div>
            </section>

            <section id="gallery" className="gallery container fade-in">
                <h2>Gallery</h2>
                <div className="gallery-grid">
                    { (data != null) ? data.sections.gallery.map(img => (
                    <div className="g-item" style={(data != null) ? { backgroundImage: `url(${img})` } : undefined}></div>
                    )) : null }
                </div>
            </section>

            <section className="visit container fade-in">
                <div className="visit-text">
                    <h2>{ (data != null) ? data.footer.visitUs : "" }</h2>
                    <p>{ (data != null) ? data.footer.visitUsDescription : "" }</p>
                    <a className="primary-btn" href="/contact">{ (data != null) ? data.footer.visitUsCta_text : "" }</a>
                </div>
                <div className="visit-info">
                    <h4>Visit</h4>
                    <p><strong>Address:</strong> { (data != null) ? data.footer.address : "" }</p>
                    <p><strong>Phone:</strong> { (data != null) ? data.footer.phone : "" }</p>
                </div>
            </section>

            <section className="bottom container fade-in">
                <div className="bottom-items">
                    { (data != null) ? data.footer.bottom.map(item => (
                    <div className="bottom-item">
                        <h4>{ item.title }</h4>
                        <p>{ item.description }</p>
                    </div>
                    )) : null }
                </div>
            </section>
        </main>
        </>
    )
}

export default Home
