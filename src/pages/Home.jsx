import { useState, useEffect } from "react";
import Navbar from "../components/Navbar.jsx";
import CategoryCard from "../components/CategoryCard.jsx";
import Typewriter from "../components/Typewriter.jsx";
import FeaturedCard from "../components/FeaturedCard.jsx";
import ArrivalCard from "../components/ArrivalCard.jsx";
import Footer from "../components/Footer.jsx";

import "./Home.css";

import cap from "../assets/imgs/cap.jfif";
import hat from "../assets/imgs/hat.jfif";
import glove from "../assets/imgs/glove.jfif";
import mask from "../assets/imgs/mask.jfif";
import hoodie from "../assets/imgs/hoodie.jfif";
import t_shirt from "../assets/imgs/t-shirt.jfif";
import backpack from "../assets/imgs/backpack.jfif";

import void_core_tee from "../assets/imgs/void-core-tee.jfif";
import after_hour_hoodie from "../assets/imgs/after-hour-hoodie.jfif";
import daily_carry_backpack from "../assets/imgs/daily-carry-backpack.jfif";
import void_logo_cap from "../assets/imgs/void-logo-cap.jfif";
import static_tee from "../assets/imgs/static-tee.jfif";
import transit_pack from "../assets/imgs/transit-pack.jfif";
import single_utility_gloves from "../assets/imgs/single-utility-gloves.jfif";
import signal_bucket_hat from "../assets/imgs/signal-bucket-hat.jfif";

import madeto from "../assets/imgs/madeto.jfif";

function Home() {
    document.title = "VOID";
    const [announcementVisible, setAnnouncementVisible] = useState(true);
    const [windowWidth, setWindowWidth] = useState(window.innerWidth);
    const [loading, setLoading] = useState(true);
    const [all, setAll] = useState([]);
    const [featuredProducts, setFeaturedProducts] = useState([]);
    const [arrivalProducts, setArrivalProducts] = useState([]);
    const [domain, setDomain] = useState("");

    const [currentIndex, setCurrentIndex] = useState(0);
    const [visibleCards, setVisibleCards] = useState(3);

    const [totalCards, setTotalCards] = useState(8);

    useEffect(() => {
        function updateVisibleCards() {
            if (window.innerWidth <= 768) {
                setVisibleCards(1);
            } else {
                setVisibleCards(3);
            }
        }

        updateVisibleCards();

        window.addEventListener("resize", updateVisibleCards);

        return () => {
            window.removeEventListener("resize", updateVisibleCards);
        };
    }, []);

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
        setCurrentIndex(index =>
            Math.min(index, Math.max(0, totalCards - visibleCards))
        );
    }, [totalCards, visibleCards]);

    useEffect(() => {
        if (all != []) {
            let shuffled = [...all];
            for (let i = shuffled.length - 1; i > 0; i--) {
                let j = Math.floor(Math.random() * (i + 1));

                let temp = shuffled[i];
                shuffled[i] = shuffled[j];
                shuffled[j] = temp;
            }

            let result = shuffled.slice(0, 4);
            let result2 = shuffled.filter(prods =>
                prods.tags.some(tag => tag.name === "New")
            ).slice(0,8);
            setTotalCards(result2.length);
            setFeaturedProducts(result);
            setArrivalProducts(result2);
        }
    }, [all])

    function nextGroup() {
        setCurrentIndex(index => {
            if (index + 1 > totalCards - visibleCards) {
                return 0;
            }

            return index + 1;
        });
    }

    function previousGroup() {
        setCurrentIndex(index => {
            if (index - 1 < 0) {
                return Math.max(0, totalCards - visibleCards);
            }

            return index - 1;
        });
    }

    useEffect(() => {
        const handleResize = () => setWindowWidth(window.innerWidth);
        window.addEventListener("resize", handleResize);
        return () => {
            window.removeEventListener("resize", handleResize);
        };
    }, []);

    return (
        <>
            <Navbar />
            {announcementVisible && (
                <section className="void-lime-bg p-1">
                    <div className="container">
                        <div className="d-flex justify-content-between align-items-center">
                            <Typewriter text="DROP 001 AVAILABLE NOW" as="h5" className="text-center void-black" />
                            <button className="void-black close-icon" onClick={() => setAnnouncementVisible(false)}><i className="bi bi-x"></i></button>
                        </div>
                    </div>
                </section>
            )}
            <section className="py-5 void-black-bg">
                <div className="container">
                    <h5 className="void-lime">COLLECTION 001/2026</h5>
                    <Typewriter text="BUILT TOSTAND OUT" as="h1" className="void-white" />
                    <Typewriter text="Streetwear without boundaries. Everyday essentials with an edge." as="p" className="void-grey" />
                    <a href="/products"><button className="nml-btn">SHOP THE COLLECTION <i className="bi bi-arrow-right"></i></button></a>
                </div>
            </section>
            <section className="py-5 void-black-bg">
                <div className="container">
                    <h6 className="void-white">01 / EXPLORE</h6>
                    <div className="d-flex justify-content-between align-items-center">
                        <Typewriter text="SHOP BY CATEGORY" as="h2" className="text-center void-lime" />
                        <a href="/products" className="nml-link-white">VIEW ALL <i className="bi bi-arrow-up-right"></i></a>
                    </div>
                    <hr className="void-white mb-4" />
                    <div className="row g-3">
                        <div className="col-6 col-md-4">
                            <CategoryCard image={cap} title="CAPS" minidesc="01 / HEADWEAR" link="/products?category=caps" />
                        </div>
                        <div className="col-6 col-md-4">
                            <CategoryCard image={hat} title="HATS" minidesc="02 / HEADWEAR" link="/products?category=hats" />
                        </div>
                        <div className="col-6 col-md-4">
                            <CategoryCard image={backpack} title="BACKPACKS" minidesc="03 / EVERYDAY CARRY" link="/products?category=backpacks" />
                        </div>
                        <div className="col-6 col-md-4">
                            <CategoryCard image={t_shirt} title="T-SHIRTS" minidesc="04 / CLOTHING" link="/products?category=t-shirts" />
                        </div>
                        <div className="col-6 col-md-4">
                            <CategoryCard image={hoodie} title="HOODIES" minidesc="05 / CLOTHING" link="/products?category=hoodies" />
                        </div>
                        <div className="col-6 col-md-4">
                            <CategoryCard image={mask} title="MASKS" minidesc="06 / ACCESSORIES" link="/products?category=masks" />
                        </div>
                        {windowWidth < 768 ? (
                            <div className="col-12">
                                <CategoryCard image={glove} title="GLOVES" minidesc="07 / ACCESSORIES" link="/products?category=gloves" />
                            </div>
                        ) : (
                            <>
                                <div className="col-6 col-md-4"></div>
                                <div className="col-6 col-md-4">
                                    <CategoryCard image={glove} title="GLOVES" minidesc="07 / ACCESSORIES" link="/products?category=gloves" />
                                </div>
                            </>
                        )}
                    </div>
                </div>
            </section>
            <section className="py-5 void-white-bg">
                <div className="container">
                    <h6 className="void-black">02 / THE ESSENTIALS</h6>
                    <div className="d-flex justify-content-between align-items-center">
                        <Typewriter text="FEATURED PRODUCTS" as="h2" className="text-center void-lime" />
                        <a href="/products" className="nml-link-black">SHOP ALL <i className="bi bi-arrow-up-right"></i></a>
                    </div>
                    <hr className="void-black mb-4" />
                    <div className="row g-3">
                        {!loading && featuredProducts.map((fPro, index) => (
                            <div className="col-md-3" key={index}>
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
            <section className="py-5 void-black-bg">
                <div className="container">
                    <div className="d-flex justify-content-between align-items-center mb-5">
                        <h6 className="void-lime text-center">VOID® CAMPAIGN / 001</h6>
                        <h6 className="void-grey">NO RULES. NO LIMITS.</h6>
                    </div>
                    <div className="row g-4">
                        {windowWidth < 768 ? (
                            <>
                                <div className="col-md-6 d-flex justify-content-center justify-content-md-start">
                                    <img src={madeto} alt="car" className="img-fluid void-img" style={{ height: "500px", objectFit: "cover" }} />
                                </div>
                                <div className="col-md-6 d-flex flex-column justify-content-center gap-3">
                                    <Typewriter text="NEVER MADETO FIT IN" as="h1" className="void-white" />
                                    <Typewriter text="Your style. Your rules. Your reality." as="p" className="void-grey" />
                                    <a href="/campaign" className="nml-link-lime"><i className="bi bi-arrow-right"></i> DISCOVER THE CAMPAIGN</a>
                                </div>
                            </>
                        ) : (
                            <>
                                <div className="col-md-6 d-flex flex-column justify-content-center gap-3">
                                    <Typewriter text="NEVER MADETO FIT IN" as="h1" className="void-white" />
                                    <Typewriter text="Your style. Your rules. Your reality." as="p" className="void-grey" />
                                    <a href="/campaign" className="nml-link-lime"><i className="bi bi-arrow-right"></i> DISCOVER THE CAMPAIGN</a>
                                </div>
                                <div className="col-md-6 d-flex justify-content-center justify-content-md-start">
                                    <img src={madeto} alt="car" className="img-fluid void-img" style={{ height: "500px", objectFit: "cover" }} />
                                </div>
                            </>
                        )}
                    </div>
                    <hr className="void-white my-4" />
                    <div className="d-flex justify-content-between align-items-center">
                        <h6 className="void-grey text-center">INDEPENDENT STREETWEAR</h6>
                        <h6 className="void-lime">EST.2026</h6>
                    </div>
                </div>
            </section>
            <section className="py-5 void-black-bg">
                <div className="container">
                    <h6 className="void-white">04 / JUST DROPPED</h6>
                    <div className="d-flex justify-content-between align-items-center">
                        <Typewriter text="NEW ARRIVALS" as="h2" className="text-center void-lime" />
                        <div>
                            <i className="bi bi-arrow-left mx-1 nml-link-white" onClick={previousGroup}></i>
                            <i className="bi bi-arrow-right mx-1 nml-link-white" onClick={nextGroup}></i>
                        </div>
                    </div>
                    <div className="arr-slider">
                        <div className="arr-window">
                            <div
                                className="arr-track"
                                style={{
                                    "--total-cards": totalCards,
                                    width: `${(totalCards / visibleCards) * 100}%`,
                                    transform: `translateX(-${currentIndex * (100 / totalCards)}%)`
                                }}
                            >
                                {!loading && arrivalProducts.map((prods, index) => (
                                    <ArrivalCard image={`${domain}/VOIDMerch${prods.main_image}`} title={prods.name} price={prods.price.toFixed(2)} link={`/product?slug=${prods.slug}`} key={index} />
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </section>
            <section className="py-5 void-lime-bg">
                <div className="container">
                    <div className="d-flex justify-content-between align-items-center">
                        <h6 className="void-black text-center">VOID® MEMBERSHIP</h6>
                        <h6 className="void-black"><i className="bi bi-envelope"></i></h6>
                    </div>
                    <Typewriter text="GET IN BEFORETHE DROP" as="h1" className="void-black" />
                    <p className="void-graphite">New releases, exclusive drops and 10% of your first order. Straight to your inbox.</p>
                    <div className="input-group newsletter-form">
                        <input
                            type="email"
                            className="form-control"
                            placeholder="Enter your email address"
                            aria-label="Email address"
                        />
                        <button className="btn" type="submit" aria-label="Subscribe">
                            <i className="bi bi-arrow-right"></i>
                        </button>
                    </div>
                    <p className="void-graphite mt-1">By subscribing, you agree to receive marketing emails. Unsubscribe anytime.</p>
                </div>
            </section>
            <Footer />
        </>
    );
}

export default Home