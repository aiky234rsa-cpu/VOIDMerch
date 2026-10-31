import { useState, useEffect, useMemo, useId } from "react";
import { useNavigate } from "react-router-dom";
import { createPortal } from "react-dom";

import "./ProductCard.css";

function ProductCard({ link, image, alt, name, desc, price, variants = [], domain, onAddToCart }) {
    const uid = useId();
    const navigate = useNavigate();

    const [open, setOpen] = useState(false);
    const [pickedSize, setPickedSize] = useState("");
    const [pickedColor, setPickedColor] = useState("");
    const [adding, setAdding] = useState(false);
    const [error, setError] = useState("");

    const openQuickAdd = () => {
        setPickedSize("");
        setPickedColor("");
        setError("");
        setOpen(true);
    };

    const closeQuickAdd = () => setOpen(false);

    useEffect(() => {
        if (!open) return;
        const onKey = (e) => e.key === "Escape" && setOpen(false);
        document.body.classList.add("modal-open");
        window.addEventListener("keydown", onKey);
        return () => {
            document.body.classList.remove("modal-open");
            window.removeEventListener("keydown", onKey);
        };
    }, [open]);

    const inStock = useMemo(() => variants.filter((v) => v.stock > 0), [variants]);

    const sizes = useMemo(() => {
        const map = new Map();
        inStock.forEach((v) => {
            if (v.size) map.set(v.size, v.size_order ?? 0);
        });
        return [...map.entries()].sort((a, b) => a[1] - b[1]).map(([label]) => label);
    }, [inStock]);

    const colors = useMemo(
        () => [...new Set(inStock.map((v) => v.color).filter(Boolean))],
        [inStock]
    );

    const sizeAvailable = (s) =>
        inStock.some((v) => v.size === s && (!pickedColor || v.color === pickedColor));

    const colorAvailable = (c) =>
        inStock.some((v) => v.color === c && (!pickedSize || v.size === pickedSize));

    const ready =
        (sizes.length === 0 || pickedSize) && (colors.length === 0 || pickedColor);

    const selectedVariant = ready
        ? inStock.find(
            (v) =>
                (sizes.length === 0 || v.size === pickedSize) &&
                (colors.length === 0 || v.color === pickedColor)
        )
        : null;

    const handleAdd = async () => {
        if (!selectedVariant || adding) return;

        setAdding(true);
        setError("");

        try {
            const response = await fetch(`${domain}/VOIDMerch/add_to_cart.php`, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                credentials: "include",
                body: JSON.stringify({
                    variant_id: selectedVariant.id,
                    quantity: 1,
                }),
            });
            const data = await response.json();

            if (!response.ok) {
                setError(response.status === 401 ? "Please log in to add items to your cart." : data.message);
                return;
            }

            if (onAddToCart) onAddToCart(selectedVariant);
            closeQuickAdd();
            navigate("/cart");
        } catch (err) {
            console.error(err);
            setError("Something went wrong. Please try again.");
        } finally {
            setAdding(false);
        }
    };

    return (
        <>
            <div className="w-100 product-card border-0 p-3 h-100">
                <a href={link} className="overflow-hidden rounded-2 d-block">
                    <img src={image} alt={alt} className="img-fluid product-card-img" />
                </a>
                <button className="black-button w-100 mt-2" onClick={openQuickAdd}>
                    + QUICK ADD
                </button>
                <h5 className="my-2 void-black">{name}</h5>
                <p className="my-1 void-black">${price}</p>
                <p className="my-1 void-black">{desc}</p>
            </div>

            {open &&
                createPortal(
                    <>
                        <div className="modal d-block" tabIndex="-1" onClick={closeQuickAdd}>
                            <div
                                className="modal-dialog modal-dialog-centered"
                                onClick={(e) => e.stopPropagation()}
                            >
                                <div className="modal-content">
                                    <div className="modal-header">
                                        <h5 className="modal-title">{name}</h5>
                                        <button
                                            type="button"
                                            className="btn-close"
                                            onClick={closeQuickAdd}
                                        ></button>
                                    </div>
                                    <div className="modal-body">
                                        {error && <p className="mt-3 mb-0 void-red">{error}</p>}
                                        {inStock.length === 0 ? (
                                            <p>This product is currently out of stock.</p>
                                        ) : (
                                            <>
                                                {sizes.length > 0 && (
                                                    <>
                                                        <h6>Size</h6>
                                                        {sizes.map((s) => (
                                                            <div className="form-check" key={s}>
                                                                <input
                                                                    className="form-check-input"
                                                                    type="checkbox"
                                                                    id={`${uid}-size-${s}`}
                                                                    checked={pickedSize === s}
                                                                    disabled={!sizeAvailable(s)}
                                                                    onChange={() =>
                                                                        setPickedSize(pickedSize === s ? "" : s)
                                                                    }
                                                                />
                                                                <label
                                                                    className="form-check-label"
                                                                    htmlFor={`${uid}-size-${s}`}
                                                                >
                                                                    {s}
                                                                </label>
                                                            </div>
                                                        ))}
                                                    </>
                                                )}

                                                {colors.length > 0 && (
                                                    <>
                                                        <h6 className="mt-3">Color</h6>
                                                        {colors.map((c) => (
                                                            <div className="form-check" key={c}>
                                                                <input
                                                                    className="form-check-input"
                                                                    type="checkbox"
                                                                    id={`${uid}-color-${c}`}
                                                                    checked={pickedColor === c}
                                                                    disabled={!colorAvailable(c)}
                                                                    onChange={() =>
                                                                        setPickedColor(pickedColor === c ? "" : c)
                                                                    }
                                                                />
                                                                <label
                                                                    className="form-check-label"
                                                                    htmlFor={`${uid}-color-${c}`}
                                                                >
                                                                    {c}
                                                                </label>
                                                            </div>
                                                        ))}
                                                    </>
                                                )}
                                            </>
                                        )}
                                    </div>
                                    <div className="modal-footer">
                                        <button className="black-button" onClick={closeQuickAdd}>
                                            Close
                                        </button>
                                        <button
                                            className="black-button"
                                            disabled={!selectedVariant || adding}
                                            onClick={handleAdd}
                                        >
                                            {adding ? "Adding..." : "Add to cart"}
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="modal-backdrop show"></div>
                    </>,
                    document.body
                )}
        </>
    );
}

export default ProductCard