import Navbar from "../components/Navbar.jsx";
import Typewriter from "../components/Typewriter.jsx";
import Footer from "../components/Footer.jsx";

import { useState, useEffect } from "react";

import "./Contact.css";

function Contact() {
    document.title = "Contact | VOID";

    const [domain, setDomain] = useState("");
    const [faq, setFaq] = useState([]);

    useEffect(() => {
        fetch("/domain.json")
            .then((response => response.json()))
            .then((data) => setDomain(data.domain_url))
            .catch(console.error);
    }, []);

    useEffect(() => {
        if (!domain) return;
        fetch(`${domain}/VOIDMerch/faq.php`)
            .then((response => response.json()))
            .then((data) => setFaq(data))
            .catch(console.error);
    }, [domain]);

    return (
        <>
            <Navbar />
            <section className="py-5 void-black-bg">
                <div className="container">
                    <h6 className="void-lime mb-5">VOID® SUPPLY / CUSTOMER SUPPORT</h6>
                    <Typewriter text="NEED TO TALK?" as="h1" className="void-white" />
                    <Typewriter text="WE'RE LISTENING." as="h1" className="void-lime" />
                    <p className="void-grey">Questions about an order, a product, or something else? Send us a message. We'll help you figure it out.</p>
                    <h5 className="void-white"><span className="void-lime"><i className="bi bi-chat"></i></span> CUSTOMER SUPPORT</h5>
                    <p className="void-grey ms-4">ORDERS · PRODUCTS · RETURNS</p>
                </div>
            </section>
            <section className="py-5 void-white-bg">
                <div className="container">
                    <h6 className="void-graphite">02 / SEND A MESSAGE</h6>
                    <Typewriter text="LET'S GET THIS SORTED." as="h1" className="void-black" />
                    <p className="void-graphite">Fill in the details below and tell us how we can help.</p>
                    <form id="supportForm">
                        <div className="row g-2">
                            <div className="col-md-6">
                                <label htmlFor="firstName" className="my-1">First name</label>
                                <input type="text" id="firstName" name="firstName" placeholder="Your first name" required />
                            </div>
                            <div className="col-md-6">
                                <label htmlFor="lastName" className="my-1">Last name</label>
                                <input type="text" id="lastName" name="lastName" placeholder="Your last name" required />
                            </div>
                        </div>
                        <label htmlFor="email" className="my-1">Email address</label>
                        <input type="email" id="email" name="email" placeholder="you@example.com" required />
                        <label htmlFor="orderNumber" className="my-1">Order number (optional)</label>
                        <input type="text" id="orderNumber" name="orderNumber" placeholder="e.g. VOID-1042" />
                        <label htmlFor="message" className="my-1">Your message</label>
                        <textarea name="message" id="message" rows="4" placeholder="Tell us a little more about your request..." style={{ height: "150px" }} required></textarea>
                        <button className="nml-btn mt-2" type="submit" style={{ width: "100%" }}>SEND MESSAGE <i className="bi bi-arrow-up-right"></i></button>
                    </form>
                    <p className="void-grey mt-2">We'll use your details only as described in the site's privacy policy.</p>
                    <div className="pannel-container p-3">
                        <h4 className="void-lime"><i className="bi bi-box"></i></h4>
                        <h4 className="void-white">ORDER SUPPORT</h4>
                        <Typewriter text="Need help with a purchase? Include your order number so the team can identify the order." as="p" className="void-grey" />
                        <hr className="void-white my-4" />
                        <h4 className="void-lime"><i className="bi bi-patch-question"></i></h4>
                        <h4 className="void-white">PRODUCT QUESTION</h4>
                        <Typewriter text="Ask about sizing, materials, colors, or product availability." as="p" className="void-grey" />
                        <hr className="void-white my-4" />
                        <h4 className="void-lime"><i className="bi bi-clock"></i></h4>
                        <h4 className="void-white">RESPONSE TIME</h4>
                        <Typewriter text="Display your actual support hours or expected response time here once you've decided on them." as="p" className="void-grey" />
                    </div>
                    <h6 className="void-graphite mt-5">03 / FAQ</h6>
                    <Typewriter text="FREQUENTLY ASKED QUESTIONS" as="h1" className="void-black" />
                    <div className="accordion custom-accordion" id="customAccordion">
                        {faq && faq.map((qa, index) => (
                            <div className="accordion-item" key={index}>
                                <h2 className="accordion-header">
                                    <button
                                        className="accordion-button collapsed"
                                        type="button"
                                        data-bs-toggle="collapse"
                                        data-bs-target={`#question${index + 1}`}
                                        aria-expanded="false"
                                        aria-controls={`question${index + 1}`}
                                    >
                                        <span className="void-lime">0{index + 1}-</span>
                                        <span className="void-white">{qa.question}</span>
                                    </button>
                                </h2>

                                <div
                                    id={`question${index + 1}`}
                                    className="accordion-collapse collapse"
                                    data-bs-parent="#customAccordion"
                                >
                                    <div className="accordion-body">
                                        <p className="void-white mb-0">{qa.answer}</p>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
            <section className="py-5 void-lime-bg">
                <div className="container">
                    <h6 className="void-graphite">VOID® SUPPLY / KEEP EXPLORING</h6>
                    <Typewriter text="NOT HERE FOR SUPPORT?" as="h1" className="void-black" />
                    <p className="void-graphite">Your next favorite piece might be waiting in the collection.</p>
                    <a href="/products"><button className="nml-btn-black">SHOP THE COLLECTION <i className="bi bi-arrow-up-right"></i></button></a>
                </div>
            </section>
            <Footer />
        </>
    );
}

export default Contact