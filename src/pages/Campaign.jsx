import Navbar from "../components/Navbar.jsx";
import Typewriter from "../components/Typewriter.jsx";
import Footer from "../components/Footer.jsx";

import "./Campaign.css";

import identity from "../assets/campaign_imgs/identity.jfif";
import look1 from "../assets/campaign_imgs/look1.jfif";
import look2 from "../assets/campaign_imgs/look2.jfif";
import look3 from "../assets/campaign_imgs/look3.jfif";
import cta from "../assets/campaign_imgs/cta.jfif";

function Campaign() {
    document.title = "Campaign | VOID";
    return (
        <>
            <Navbar />
            <img src={identity} alt="identity" style={{ width: "100%" }} />
            <section className="p-5 void-black-bg">
                <div className="container">
                    <div className="d-flex justify-content-between align-items-center mb-4">
                        <h6 className="void-lime text-center">VOID® SUPPLY / CAMPAIGN 001</h6>
                        <h6 className="void-grey">AUTUMN / WINTER</h6>
                    </div>
                    <Typewriter text="NOT MADE TO" as="h1" className="void-white" />
                    <Typewriter text="FIT IN." as="h1" className="void-lime" />
                    <Typewriter text="Forget the rules. Define your own uniform. Discover the pieces made for your everyday expression." as="p" className="void-grey" />
                </div>
            </section>
            <section className="p-5 void-white-bg">
                <div className="container">
                    <h6 className="void-graphite">THE IDEA / 001</h6>
                    <Typewriter text="STYLE HAS NO UNIFORM." as="h1" className="void-black" />
                    <p className="void-graphite">The world is full of expectations. The way you dress doesn't have to be one of them. VOID® Supply brings together everyday streetwear and functional accessories for people who prefer to make their own statement.</p>
                    <p className="void-graphite">No fixed rules. No single identity. Just pieces you can make your own.</p>
                    <h5 className="void-graphite mb-5"><i className="bi bi-arrow-down-right"></i> SCROLL TO EXPLORE THE DROP</h5>
                    <div className="row g-3">
                        <div className="col-md-6">
                            <img src={look1} alt="look1" className="void-img w-100" />
                            <h5 className="void-graphite mt-2">LOOK 01 / THE EVERYDAY</h5>
                            <h2 className="void-black">BUILT FOR YOUR OWN RULES.</h2>
                        </div>
                        <div className="col-md-6">
                            <img src={look2} alt="look1" className="void-img w-100" />
                            <h5 className="void-graphite mt-2">LOOK 02 / AFTER HOURS</h5>
                            <h2 className="void-black">MADE FOR THE UNSEEN.</h2>
                        </div>
                    </div>
                    <img src={look3} alt="look1" className="void-img w-100" />
                    <h5 className="void-graphite mt-2">LOOK 03 / DAILY MOVEMENT</h5>
                    <h2 className="void-black">CARRY YOUR OWN DIRECTION.</h2>
                </div>
            </section>
            <img src={cta} alt="cta" style={{width: "100%"}}/>
            <section className="p-5 void-graphite-bg">
                <div className="container">
                    <h6 className="void-lime">VOID® / OUR PHILOSOPHY</h6>
                    <Typewriter text="YOUR IDENTITY." as="h1" className="void-white" />
                    <Typewriter text="YOUR RULES." as="h1" className="void-lime" />
                    <p className="void-grey">Trends change. Your individuality is yours to define.</p>
                </div>
            </section>
            <section className="p-5 void-lime-bg">
                <div className="container">
                    <h6 className="void-graphite">CAMPAIGN 001 / THE DROP</h6>
                    <Typewriter text="MAKE IT YOURS." as="h1" className="void-black" />
                    <Typewriter text="Find the pieces that fit your life — not somebody else's expectations." as="p" className="void-graphite" />
                    <a href="/products"><button className="nml-btn-black">SHOP ALL PRODUCTS <i className="bi bi-arrow-up-right"></i></button></a>
                </div>
            </section>
            <Footer/>
        </>
    );
}

export default Campaign