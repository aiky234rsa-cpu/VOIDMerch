import Typewriter from "./Typewriter";

import "./Footer.css";

function Footer() {
    return (
        <footer className="py-5 void-black-bg">
            <div className="container">
                <Typewriter text="VOID" as="h1" className="void-white"/>
                <Typewriter text="Streetwear without boundaries. Built for your own reality." as="p" className="void-white"/>
                <a href="#" className="nml-link-white mx-1"><i className="bi bi-youtube"></i></a>
                <a href="#" className="nml-link-white mx-1"><i className="bi bi-instagram"></i></a>
                <a href="#" className="nml-link-white mx-1"><i className="bi bi-tiktok"></i></a>
                <a href="#" className="nml-link-white mx-1"><i className="bi bi-twitter-x"></i></a>
                <hr className="void-white my-4" />
                <div className="row g-4">
                    <div className="col-6 col-md-3"  >
                        <h5 className="void-lime">SHOP</h5>
                        <ul style={{ listStyle: "none", paddingLeft: 0 }}>
                            <li><a href="/products" className="nml-link-white">All products</a></li>
                            <li><a href="/products?group=headwear" className="nml-link-white">Headwear</a></li>
                            <li><a href="/products?group=clothing" className="nml-link-white">T-shirts & hoodies</a></li>
                            <li><a href="/products?group=accessories" className="nml-link-white">Accessories</a></li>
                        </ul>
                    </div>
                    <div className="col-6 col-md-3"  >
                        <h5 className="void-lime">SUPPORT</h5>
                        <ul style={{ listStyle: "none", paddingLeft: 0 }}>
                            <li><a href="/contact" className="nml-link-white">Contact us</a></li>
                            <li><a href="#" className="nml-link-white">Shipping information</a></li>
                            <li><a href="#" className="nml-link-white">Returns & exchanges</a></li>
                            <li><a href="#" className="nml-link-white">FAQ</a></li>
                        </ul>
                    </div>
                    <div className="col-6 col-md-3"  >
                        <h5 className="void-lime">THE BRAND</h5>
                        <ul style={{ listStyle: "none", paddingLeft: 0 }}>
                            <li><a href="about" className="nml-link-white">About VOID</a></li>
                            <li><a href="/campaign" className="nml-link-white">Our campaigns</a></li>
                            <li><a href="#" className="nml-link-white">Community</a></li>
                        </ul>
                    </div>
                    <div className="col-6 col-md-3"  >
                        <h5 className="void-lime">LEGAL</h5>
                        <ul style={{ listStyle: "none", paddingLeft: 0 }}>
                            <li><a href="#" className="nml-link-white">Privacy policy</a></li>
                            <li><a href="#" className="nml-link-white">Terms of service</a></li>
                            <li><a href="#" className="nml-link-white">Cookie policy</a></li>
                        </ul>
                    </div>
                </div>
                <hr className="void-white my-4" />
                <div className="d-flex justify-content-between align-items-center">
                    <p className="text-center void-grey">© 2026 VOID® SUPPLY</p>
                    <p className="text-center void-grey">MADE TOSTAND OUT</p>
                </div>
            </div>
        </footer>
    );
}

export default Footer