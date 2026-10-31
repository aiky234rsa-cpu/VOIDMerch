import Navbar from "../components/Navbar.jsx";
import Typewriter from "../components/Typewriter.jsx";
import Footer from "../components/Footer.jsx";

import "./Cart.css";

import { useAuth } from "../AuthContext.jsx";
import { redirect, useNavigate } from "react-router-dom";
import { useState, useEffect, useMemo } from "react";

function Cart() {
    document.title = "Your Cart | VOID";

    const [windowWidth, setWindowWidth] = useState(window.innerWidth);
    const navigate = useNavigate();

    const { isSignedIn, loading } = useAuth();

    const [domain, setDomain] = useState("");
    const [pageLoading, setPageLoading] = useState(true);
    const [busyId, setBusyId] = useState(null);
    const [products, setProducts] = useState([]);

    const [updateError, setUpdateError] = useState("");
    const [loadError, setLoadError] = useState("");

    useEffect(() => {
        const handleResize = () => setWindowWidth(window.innerWidth);
        window.addEventListener("resize", handleResize);
        return () => {
            window.removeEventListener("resize", handleResize);
        };
    }, []);

    useEffect(() => {
        fetch("/domain.json")
            .then((response) => response.json())
            .then((data) => setDomain(data.domain_url))
            .catch((error) => {
                console.error(error);
                setPageLoading(false);
            });
    }, []);

    useEffect(() => {
        if (!domain) return;

        fetch(
            `${domain}/VOIDMerch/get_cart.php`, {
            credentials: "include"
        }
        )
            .then(response => response.json())
            .then(data => {
                if (!data.error) {
                    console.log(data);
                    setProducts(data)
                } else {
                    setLoadError(data.error);
                }
            })
            .catch(error => setLoadError(error))
            .finally(() => setPageLoading(false));
    }, [domain]);

    async function updateCart(variantId, action) {
        setBusyId(variantId);
        setUpdateError("");
        try {
            const response = await fetch(`${domain}/VOIDMerch/update_cart.php`, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                credentials: "include",
                body: JSON.stringify({ variant_id: variantId, action }),
            });
            const data = await response.json();

            if (!response.ok) {
                setUpdateError(data.message);
                if (data.quantity) {
                    setProducts((prev) =>
                        prev.map((i) => (i.variant_id === variantId ? { ...i, quantity: data.quantity } : i))
                    );
                }
                return;
            }

            setProducts((prev) =>
                data.removed
                    ? prev.filter((i) => i.variant_id !== variantId)
                    : prev.map((i) => (i.variant_id === variantId ? { ...i, quantity: data.quantity } : i))
            );
        } catch (err) {
            console.error(err);
            setUpdateError("Something went wrong.");
        } finally {
            setBusyId(null);
        }
    }

    const totalQuantity = useMemo(() => products.reduce((sum, i) => sum + i.quantity, 0), [products]);
    const totalPrice = useMemo(() => products.reduce((sum, i) => sum + i.price * i.quantity, 0), [products]);

    if (!isSignedIn && !loading) {
        navigate("/");
        return;
    }

    return (
        <>
            <Navbar />
            <section className="py-5 void-black-bg">
                <div className="container">
                    <div className="d-flex justify-content-between align-items-center">
                        <h5 className="void-lime text-center">VOID® SUPPLY</h5>
                        <h5 className="void-grey">YOUR SELECTION</h5>
                    </div>
                    <Typewriter text="YOUR CART." as="h1" className="void-white" />
                    <Typewriter text="Good choices. Let's make them yours." as="p" className="void-grey" />
                </div>
            </section>
            <section className="py-3 void-white-bg">
                <div className="container">
                    {pageLoading ? (
                        <h1 className="void-black">Loading...</h1>
                    ) : loadError ? (
                        <h1 className="void-black">{loadError}</h1>
                    ) : (
                        <>
                            <div className="d-flex justify-content-between align-items-center">
                                <h2 className="void-black">Shopping Bag</h2>
                                <p className="void-graphite">
                                    {totalQuantity > 1 ? (
                                        <>{totalQuantity} items</>
                                    ) : (
                                        <>{totalQuantity} item</>
                                    )}
                                </p>
                            </div>
                            <hr className="void-black" />
                            {products.map((product, index) => {
                                const imgSize = windowWidth < 961 ? "100px" : "250px";
                                return (
                                    <div key={index}>
                                        <div className="d-flex justify-content-between align-items-center">
                                            <div
                                                className="overflow-hidden rounded-2 flex-shrink-0"
                                                style={{ width: imgSize, height: imgSize }}
                                            >
                                                <img
                                                    src={`${domain}/VOIDMerch${product.main_image}`}
                                                    alt={product.name}
                                                    className="cart-img"
                                                    style={{
                                                        width: "100%",
                                                        height: "100%",
                                                        objectFit: "cover",
                                                        display: "block"
                                                    }}
                                                />
                                            </div>
                                            <div className="stats mx-3 w-100">
                                                <h4 className="void-black mb-1">{product.name}</h4>
                                                <p className="void-graphite mb-0">
                                                    {product.color}{product.size && `-Size ${product.size}`}
                                                </p>
                                                <p className="void-graphite mb-0">${`${product.price.toFixed(2)}`}</p>
                                                <div className="d-flex justify-content-between align-items-center mb-0" style={{ width: "60px" }}>
                                                    <i 
                                                        className="bi bi-chevron-left"
                                                        style={{cursor:"pointer"}}
                                                        onClick={() => {
                                                            if (!(busyId === product.variant_id || product.quantity <= 1)) {
                                                                updateCart(product.variant_id, "decrease")
                                                            }
                                                        }}
                                                    >
                                                    </i>
                                                    <p className="void-graphite mb-0">{product.quantity}</p>
                                                    <i 
                                                        className="bi bi-chevron-right"
                                                        style={{cursor:"pointer"}}
                                                        onClick={() => {
                                                            if (!(busyId === product.variant_id || product.quantity >= product.stock)) {
                                                                updateCart(product.variant_id, "increase")
                                                            }
                                                        }}
                                                    >
                                                    </i>
                                                </div>
                                            </div>
                                            <div className="text-center flex-shrink-0" style={{ width: "50px" }}>
                                                <h3 className="void-red mb-0">
                                                    <i 
                                                        className="bi bi-trash-fill"
                                                        style={{cursor:"pointer"}}
                                                        onClick={() => {
                                                            if (!(busyId === product.variant_id)) {
                                                                updateCart(product.variant_id, "remove")
                                                            }
                                                        }}
                                                    >
                                                    </i>
                                                </h3>
                                            </div>
                                        </div>
                                        <hr className="void-black my-3" />
                                    </div>
                                );
                            })}
                            {updateError && (
                                <p className="void-red">{updateError}</p>
                            )}
                            <div className="rounded-2 void-graphite-bg p-3 mb-2">
                                <div className="d-flex justify-content-between align-items-center">
                                    <h5 className="void-grey">Subtotal</h5>
                                    <h5 className="void-white">
                                        ${totalPrice.toFixed(2)}
                                    </h5>
                                </div>
                                <div className="d-flex justify-content-between align-items-center">
                                    <h5 className="void-grey">Shipping</h5>
                                    <h5 className="void-white">Calculated at checkout</h5>
                                </div>
                                <hr className="void-white my-3" />
                                <button className="nml-btn" style={{ width: "100%" }}>PROCEED TO CHECKOUT <i className="bi bi-arrow-right"></i></button>
                                <p className="text-center void-grey mb-0 mt-2">Secure checkout · Shipping calculated next</p>
                            </div>
                            <a href="/products" className="nml-link-black"><i className="bi bi-arrow-left"></i>Continue shopping</a>
                        </>
                    )}
                </div>
            </section>
            <Footer />
        </>
    );
}

export default Cart