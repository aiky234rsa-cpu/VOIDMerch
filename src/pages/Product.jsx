import Navbar from "../components/Navbar.jsx";
import Footer from "../components/Footer.jsx";

import "./Product.css";

import { useState, useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import { useVariantPicker } from "../hooks/useVariantPicker.js";
import { useAuth } from "../AuthContext.jsx";
import { useNavigate } from "react-router-dom";
import Typewriter from "../components/Typewriter.jsx";

function Product() {
    const [searchParams, setSearchParams] = useSearchParams();
    const { isSignedIn } = useAuth();
    const navigate = useNavigate();

    const slug = searchParams.get("slug");

    const [domain, setDomain] = useState("");
    const [product, setProduct] = useState(null);
    const [loading, setLoading] = useState(true);
    const [cartProcessing,setCartProcessing] = useState(false);
    const [notFound, setNotFound] = useState(false);
    const [activeImage, setActiveImage] = useState(0);

    const [error,setError] = useState("");
    const [success,setSuccess] = useState("");

    const picker = useVariantPicker(product?.variants);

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

        let ignore = false;
        setNotFound(false);
        setProduct(null);
        setActiveImage(0);

        fetch(`${domain}/VOIDMerch/get_product.php?slug=${encodeURIComponent(slug)}`)
            .then((response) => response.json())
            .then((data) => {
                if (!ignore) setProduct(data);
                // console.log(data);
            })
            .catch((error) => {
                console.error(error);
                if (!ignore) setNotFound(true);
            })
            .finally(() => !ignore && setLoading(false));
        return () => {
            ignore = true;
        }
    }, [domain, slug]);

    useEffect(() => {
        if (product) document.title = `${product.name} | VOID`;
    }, [product]);


    async function handleAddToCart() {
        setSuccess("");
        setError("");
        if (!picker.selectedVariant) return;
        if (!isSignedIn) {
            navigate("/login");
            return;
        }

        setCartProcessing(true);

        await fetch(
            `${domain}/VOIDMerch/add_to_cart.php`,
            {
                method: "POST",
                credentials: "include",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    variant_id: String(picker.selectedVariant.id),
                    quantiy: "1"
                })
            }
        )
            .then(response => response.json())
            .then(data => {
                if (data.success) {
                    console.log("Add to cart:", picker.selectedVariant);
                    setSuccess(data.message);
                    navigate("/cart");
                } else {
                    setError(data.message);
                }
            })
            .catch(error => setError(error))
            .finally(() => setCartProcessing(false));
    }

    return (
        <>
            <Navbar />
            <section className="void-black-bg py-2">
                <div className="container">
                    <div className="d-flex justify-content-between align-items-center">
                        <h5 className="void-lime text-center">VOID® SUPPLY</h5>
                        <h5 className="void-grey">COLLECTION 001</h5>
                    </div>
                    {!loading && (
                        <h6 className="void-grey">SHOP / {product.category_name.toUpperCase()} / {product.name.toUpperCase()}</h6>
                    )}
                </div>
            </section>
            <section className="void-white-bg py-3">
                <div className="container">
                    {loading ? (
                        <h1 className="void-black">Loading...</h1>
                    ) : notFound ? (
                        <h1 className="void-black">Product not found</h1>
                    ) : (
                        <>
                            <div className="row g-3">
                                <div className="col-md-6 p-2">
                                    <div className="overflow-hidden w-100 rounded-2 d-block mb-3 prod-bg">
                                        <img src={`${domain}/VOIDMerch${product.images[activeImage].image_url}`} alt={product.images[activeImage].alt_text} className="img-fluid prod-card-img" />
                                    </div>
                                    <div className="row g-4">
                                        {product.images.map((image, index) => (
                                            <div className="col-4" key={index}>
                                                <div className={`overflow-hidden w-100 rounded-2 d-block ${activeImage == index && "active"}`} style={{ cursor: "pointer" }} onClick={() => setActiveImage(index)}>
                                                    <img src={`${domain}/VOIDMerch${image.image_url}`} alt={image.alt_text} className="img-fluid prod-card-img" />
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                                <div className="col-md-6 py-2">
                                    <Typewriter text={product.name} as="h1" className="void-black" />
                                    <Typewriter text={`$${product.price}.00`} as="h2" className="void-black" />
                                    <Typewriter text={product.description} as="h4" className="void-graphite" />
                                    <ul>
                                        {product.attributes.map((attribute, index) => (
                                            <li className="void-graphite" key={index}>{attribute.attribute_name}: {attribute.attribute_value}</li>
                                        ))}
                                    </ul>
                                    <hr className="void-black my-3" />
                                    {picker.inStock.length === 0 ? (
                                        <p>Out of stock</p>
                                    ) : (
                                        <>
                                            {picker.sizes.length > 0 && (
                                                <>
                                                    <h6>Size</h6>
                                                    {picker.sizes.map((s) => (
                                                        <div className="form-check" key={s}>
                                                            <input
                                                                className="form-check-input"
                                                                type="checkbox"
                                                                id={`size-${s}`}
                                                                checked={picker.pickedSize === s}
                                                                disabled={!picker.sizeAvailable(s)}
                                                                onChange={() => picker.toggleSize(s)}
                                                            />
                                                            <label className="form-check-label" htmlFor={`size-${s}`}>{s}</label>
                                                        </div>
                                                    ))}
                                                </>
                                            )}
                                            {picker.colors.length > 0 && (
                                                <>
                                                    <h6>Color</h6>
                                                    {picker.colors.map((c) => (
                                                        <div className="form-check" key={c}>
                                                            <input
                                                                className="form-check-input"
                                                                type="checkbox"
                                                                id={`color-${c}`}
                                                                checked={picker.pickedColor === c}
                                                                disabled={!picker.colorAvailable(c)}
                                                                onChange={() => picker.toggleColor(c)}
                                                            />
                                                            <label className="form-check-label" htmlFor={`color-${c}`}>{c}</label>
                                                        </div>
                                                    ))}
                                                </>
                                            )}
                                            <button className="nml-btn mt-2" disabled={!picker.selectedVariant || cartProcessing} style={{ width: "100%" }} onClick={handleAddToCart}><i className="bi bi-plus-circle"></i> Add to cart {`$${product.price}.00`}</button>
                                            {cartProcessing && (
                                                <p className="void-black">Loading...</p>
                                            )}
                                            {error && (
                                                <p className="void-red">{error}</p>
                                            )}
                                            {success && (
                                                <p className="void-lime">{success}</p>
                                            )}
                                        </>
                                    )}
                                </div>
                            </div>
                        </>
                    )}
                </div>
            </section>
            <Footer />
        </>
    );
}

export default Product