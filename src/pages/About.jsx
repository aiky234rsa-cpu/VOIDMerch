import Navbar from "../components/Navbar.jsx";
import Typewriter from "../components/Typewriter.jsx";
import Footer from "../components/Footer.jsx";

import "./About.css";

import nevermadeto from "../assets/aboutimgs/nevermadeto.jfif";
import apparel from "../assets/aboutimgs/apparel.jfif";
import headwear from "../assets/aboutimgs/headwear.jfif";
import carry from "../assets/aboutimgs/carry.jfif";
import accessories from "../assets/aboutimgs/accessories.jfif";
import identity from "../assets/aboutimgs/identity.jfif";

function About() {
    document.title = "About VOID";

    return (
        <>
            <Navbar />
            <section className="py-5 void-black-bg">
                <div className="container">
                    <div className="d-flex justify-content-between align-items-center mb-2">
                        <h6 className="void-lime text-center">ABOUT VOID® SUPPLY</h6>
                        <h6 className="void-grey">INDEPENDENT STREETWEAR</h6>
                    </div>
                    <Typewriter text="WE WERE NEVER MADETO FIT IN." as="h1" className="void-white" />
                    <Typewriter text="We create everyday essentials for people who refuse to let the world define who they are." as="p" className="void-grey mb-4" />
                    <img src={nevermadeto} alt="nevermadeto" className="void-img rectangle-full-width" />
                    <div className="d-flex justify-content-between align-items-center mt-3">
                        <h6 className="void-lime text-center">OUR WORLD / 001</h6>
                        <h6 className="void-grey">NO RULES. NO LIMITS</h6>
                    </div>
                </div>
            </section>
            <section className="py-5 void-white-bg">
                <div className="container">
                    <h6 className="void-graphite">02 / THE STORY</h6>
                    <Typewriter text="BUILT AROUND INDIVIDUALITY." as="h1" className="void-black" />
                    <Typewriter text="VOID® Supply is an independent streetwear concept built around a simple idea: what you wear should reflect who you are, not who you're expected to be." as="p" className="void-graphite"/>
                    <Typewriter text="From graphic tees and heavyweight hoodies to caps, backpacks, masks, and gloves, every category belongs to one versatile urban aesthetic — functional, expressive, and unapologetically individual." as="p" className="void-graphite"/>
                    <Typewriter text="We believe personal style isn't about following every trend. It's about finding your own identity and wearing it with confidence." as="p" className="void-graphite"/>
                    <Typewriter text="WHAT WE STAND FOR" as="h1" className="void-black mt-4" />
                    <div className="stand-container void-graphite-bg p-3">
                        <h1 className="void-white"><span className="void-lime">01</span> INDIVIDUALITY</h1>
                        <Typewriter text="There is no single way to express yourself. We make room for different styles, personalities, and perspectives." as="p" className="void-white ms-5"/>
                        <hr className="void-white my-4" />
                        <h1 className="void-white"><span className="void-lime">02</span> EVERYDAY FUNCTION</h1>
                        <Typewriter text="Clothing and accessories should fit into real life. We value versatile pieces that combine practical use with a distinct look." as="p" className="void-white ms-5"/>
                        <hr className="void-white my-4" />
                        <h1 className="void-white"><span className="void-lime">03</span> AUTHENTIC EXPRESSION</h1>
                        <Typewriter text="Style is personal. We create a visual language that encourages you to define your own standards instead of copying everyone else." as="p" className="void-white ms-5"/>
                    </div>
                </div>
            </section>
            <section className="py-5 void-white-bg">
                <div className="container">
                    <h6 className="void-graphite">04 / THE COLLECTION</h6>
                    <Typewriter text="ONE IDENTITY. EVERYDAY ESSENTIALS." as="h1" className="void-black" />
                    <div className="row g-4">
                        <div className="col-6 col-lg-3">
                            <div className="carto-w-100">
                                <a href="/products?group=clothing" className="overflow-hidden rounded-2 d-block"><img src={apparel} alt="apparel" className="carto-img w-100"/></a>
                                <a href="/products?group=clothing" className="nml-link-black"><h4 className="my-2">CLOTHING</h4></a>
                                <p className="void-graphite">Graphic tees and hoodies designed around the VOID aesthetic.</p>
                            </div>
                        </div>
                        <div className="col-6 col-lg-3">
                            <div className="carto-w-100">
                                <a href="/products?group=headwear" className="overflow-hidden rounded-2 d-block"><img src={headwear} alt="apparel" className="carto-img w-100"/></a>
                                <a href="/products?group=headwear" className="nml-link-black"><h4 className="my-2">HEADWEAR</h4></a>
                                <p className="void-graphite">Caps and hats that complete the look.</p>
                            </div>
                        </div>
                        <div className="col-6 col-lg-3">
                            <div className="carto-w-100">
                                <a href="/products?category=backpacks" className="overflow-hidden rounded-2 d-block"><img src={carry} alt="apparel" className="carto-img w-100"/></a>
                                <a href="/products?category=backpacks" className="nml-link-black"><h4 className="my-2">EVERYDAY CARRY</h4></a>
                                <p className="void-graphite">Backpacks built around an urban, practical aesthetic.</p>
                            </div>
                        </div>
                        <div className="col-6 col-lg-3">
                            <div className="carto-w-100">
                                <a href="/products?category=masks%2Cgloves" className="overflow-hidden rounded-2 d-block"><img src={accessories} alt="apparel" className="carto-img w-100"/></a>
                                <a href="/products?category=masks%2Cgloves" className="nml-link-black"><h4 className="my-2">ACCESSORIES</h4></a>
                                <p className="void-graphite">Masks and gloves that bring the collection together.</p>
                            </div>
                        </div>
                    </div>
                    <a href="/products"><button className="nml-btn-black" style={{width: "100%"}}>EXPLORE ALL PRODUCTS <i className="bi bi-arrow-up-right"></i></button></a>
                </div>
            </section>
            <section className="py-5 void-black-bg">
                <div className="container">
                    <img src={identity} alt="identity" className="w-100 void-img"/>
                    <h6 className="void-lime mt-4">OUR PHILOSOPHY</h6>
                    <Typewriter text="YOUR IDENTITY. YOUR RULES." as="h1" className="void-white"/>
                    <Typewriter text="Trends come and go. Your individuality is yours to define." as="p" className="void-grey"/>
                </div>
            </section>
            <section className="py-5 void-lime-bg">
                <div className="container">
                    <h6 className="void-graphite">THIS IS VOID® SUPPLY</h6>
                    <Typewriter text="READY TO DEFINEYOUR OWN STYLE?" as="h1" className="void-black"/>
                    <p className="void-graphite">Explore the collection and find the pieces that feel like you.</p>
                    <a href="/products"><button className="nml-btn-black">SHOP THE COLLECTION <i className="bi bi-arrow-up-right"></i></button></a>
                </div>
            </section>
            <Footer/>
        </>
    );
}

export default About