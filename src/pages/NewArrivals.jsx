import "./NewArrivals.css";
import { useState, useEffect } from "react";

import Navbar from "../components/Navbar.jsx";
import Typewriter from "../components/Typewriter.jsx";
import FeaturedCard from "../components/FeaturedCard.jsx";
import Footer from "../components/Footer.jsx";

function NewArrivals() {
    document.title = "New Arrivals | VOID";

    const [domain, setDomain] = useState("");
    const [loading, setLoading] = useState(true);
    const [all, setAll] = useState([]);
    const [featuredProducts, setFeaturedProducts] = useState([]);

    useEffect(() => {
        fetch("/domain.json")
            .then((response) => response.json())
            .then((data) => setDomain(data.domain_url))
            .catch((error) => {
                console.error(error);
                setLoading(false);
            });
    }, []);

    useEffect(() => {
        if (!domain) return;
        fetch(`${domain}/VOIDMerch/get_products.php`)
            .then((response) => response.json())
            .then((data) => setAll(data))
            .catch(console.error)
            .finally(() => setLoading(false));
    }, [domain]);

    useEffect(() => {
        if (all != []) {
            let result = all.filter(prods =>
                prods.tags.some(tag => tag.name === "New")
            );
            setFeaturedProducts(result);
        }
    }, [all]);

    return (
        <>
            <Navbar />
            <section className="void-black-bg py-5">
                <div className="container">
                    <div className="d-flex justify-content-between align-items-center">
                        <h5 className="void-lime">VOID® SUPPLY</h5>
                        <h5 className="void-grey">DROP 002 / 2026</h5>
                    </div>
                    <hr className="my-4 void-white" />
                    <h5 className="void-lime">THE LATEST RELEASE</h5>
                    <Typewriter text="FRESH OUT." as="h1" className="void-white" />
                    <Typewriter text="NOT HERE TO FIT IN." as="h1" className="void-white" />
                    <p className="void-grey">New pieces. New energy. Same independent attitude.</p>
                    <h6 className="void-lime">EXPLORE THE DROP <i className="bi bi-arrow-down"></i></h6>
                </div>
            </section>
            <section className="void-white-bg py-5">
                <div className="container">
                    <div className="d-flex justify-content-between align-items-center">
                        <h5 className="void-black">JUST LANDED</h5>
                        <h5 className="void-graphite">LATEST RELEASES</h5>
                    </div>
                    <hr className="my-4 void-black" />
                    <div className="row g-3">
                        {!loading && featuredProducts.map((fPro, index) => (
                            <div className="col-6 col-md-3" key={index}>
                                <FeaturedCard
                                    image={`${domain}/VOIDMerch${fPro.main_image}`}
                                    title={fPro.name}
                                    price={fPro.price.toFixed(2)}
                                    link={`/product?slug=${fPro.slug}`}
                                    tags={fPro.tags}
                                />
                            </div>
                        ))}
                    </div>
                </div>
            </section>
            <section className="void-lime-bg py-4">
                <div className="container">
                    <h5 className="void-black">DON'T FOLLOW THE STANDARD.</h5>
                    <Typewriter text="MAKE YOUR OWN UNIFORM." as="h1" className="void-black"/>
                    <p className="void-graphite mb-0">Discover the full collection and find your next everyday essential.</p>
                </div>
            </section>
            <Footer/>
        </>
    );
}

export default NewArrivals