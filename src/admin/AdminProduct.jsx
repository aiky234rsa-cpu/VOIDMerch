import { useState, useEffect } from "react";
import { useSearchParams } from "react-router-dom";

function AdminProduct() {
    const [searchParams, setSearchParams] = useSearchParams();
    const slug = searchParams.get("slug");

    const [domain, setDomain] = useState("");
    const [loading, setLoading] = useState(true);
    const [notFound, setNotFound] = useState(false);

    const [product, setProduct] = useState(null);
    const [form, setForm] = useState(null);
    const [savedForm, setSavedForm] = useState(null);
    const [images, setImages] = useState([]);
    const [variants, setVariants] = useState([]);
    const [categories, setCategories] = useState([]);
    const [allTags, setAllTags] = useState([]);

    const [saving, setSaving] = useState(false);
    const [imageBusy, setImageBusy] = useState(false);
    const [message, setMessage] = useState({ type: "", text: "" });

    const imgSrc = (url) => {
        if (!url) return "";
        if (/^https?:\/\//.test(url)) return url;
        return `${domain}/VOIDMerch${url.startsWith("/") ? "" : "/"}${url}`;
    };

    const buildForm = (data) => ({
        name: data.product.name,
        description: data.product.description ?? "",
        price: String(data.product.price),
        compare_at_price: data.product.compare_at_price !== null ? String(data.product.compare_at_price) : "",
        category_id: data.product.category_id,
        is_active: data.product.is_active,
        tag_ids: data.tag_ids,
        variants: data.variants.map((v) => ({ id: v.id, stock: String(v.stock), is_active: v.is_active })),
        attributes: data.attributes,
    });

    const load = async (targetSlug) => {
        try {
            const response = await fetch(
                `${domain}/VOIDMerch/admin_get_product.php?slug=${encodeURIComponent(targetSlug)}`,
                { credentials: "include" }
            );
            if (!response.ok) throw new Error(response.status);
            const data = await response.json();

            const nextForm = buildForm(data);
            setProduct(data.product);
            setImages(data.images);
            setVariants(data.variants);
            setCategories(data.categories);
            setAllTags(data.all_tags);
            setForm(nextForm);
            setSavedForm(nextForm);
            setNotFound(false);
            document.title = `${data.product.name} | VOID Admin`;
        } catch (error) {
            console.error(error);
            setNotFound(true);
        } finally {
            setLoading(false);
        }
    };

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
        if (!domain || !slug) return;
        setLoading(true);
        load(slug);
    }, [domain, slug]);

    const isDirty = form && savedForm && JSON.stringify(form) !== JSON.stringify(savedForm);

    const setField = (field, value) => setForm((f) => ({ ...f, [field]: value }));

    const toggleTag = (id) =>
        setForm((f) => ({
            ...f,
            tag_ids: f.tag_ids.includes(id) ? f.tag_ids.filter((t) => t !== id) : [...f.tag_ids, id],
        }));

    const updateVariant = (id, field, value) =>
        setForm((f) => ({
            ...f,
            variants: f.variants.map((v) => (v.id === id ? { ...v, [field]: value } : v)),
        }));

    const updateAttribute = (index, field, value) =>
        setForm((f) => ({
            ...f,
            attributes: f.attributes.map((a, i) => (i === index ? { ...a, [field]: value } : a)),
        }));

    const addAttribute = () =>
        setForm((f) => ({ ...f, attributes: [...f.attributes, { attribute_name: "", attribute_value: "" }] }));

    const removeAttribute = (index) =>
        setForm((f) => ({ ...f, attributes: f.attributes.filter((_, i) => i !== index) }));

    const save = async () => {
        setSaving(true);
        setMessage({ type: "", text: "" });
        try {
            const response = await fetch(`${domain}/VOIDMerch/admin_update_product.php`, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                credentials: "include",
                body: JSON.stringify({
                    product_id: product.id,
                    name: form.name,
                    description: form.description,
                    price: form.price,
                    compare_at_price: form.compare_at_price,
                    category_id: form.category_id,
                    is_active: form.is_active,
                    tag_ids: form.tag_ids,
                    variants: form.variants,
                    attributes: form.attributes,
                }),
            });
            const data = await response.json();
            if (!response.ok) throw new Error(data.message || "Request failed.");

            setMessage({ type: "success", text: data.message });

            if (data.slug !== slug) {
                setSearchParams({ slug: data.slug }, { replace: true });
            } else {
                await load(slug);
            }
        } catch (error) {
            setMessage({ type: "error", text: error.message });
        } finally {
            setSaving(false);
        }
    };

    const sendImageRequest = async (formData) => {
        setImageBusy(true);
        setMessage({ type: "", text: "" });
        try {
            formData.append("product_id", product.id);
            const response = await fetch(`${domain}/VOIDMerch/admin_product_images.php`, {
                method: "POST",
                credentials: "include",
                body: formData,
            });
            const data = await response.json();
            if (!response.ok) throw new Error(data.message || "Request failed.");

            setImages(data.images);
            setMessage({ type: "success", text: data.message });
        } catch (error) {
            setMessage({ type: "error", text: error.message });
        } finally {
            setImageBusy(false);
        }
    };

    const uploadImages = async (e) => {
        const files = Array.from(e.target.files);
        e.target.value = "";
        if (files.length === 0) return;

        const formData = new FormData();
        formData.append("action", "upload");
        files.forEach((file) => formData.append("images[]", file));
        await sendImageRequest(formData);
    };

    const deleteImage = async (image) => {
        if (!window.confirm("Delete this image? This can't be undone.")) return;
        const formData = new FormData();
        formData.append("action", "delete");
        formData.append("image_id", image.id);
        await sendImageRequest(formData);
    };

    const makePrimary = async (image) => {
        const formData = new FormData();
        formData.append("action", "primary");
        formData.append("image_id", image.id);
        await sendImageRequest(formData);
    };

    if (!slug) return <p className="void-black">No product selected.</p>;
    if (loading) return <p className="void-black">Loading...</p>;
    if (notFound || !form) return <p className="void-black">Product not found.</p>;

    return (
        <section className="py-4">
            <div className="container">
                <h1 className="void-black">{product.name}</h1>
                <p className="void-black">Slug: {product.slug} (updated automatically when the name changes)</p>

                {message.text && (
                    <p className={message.type === "error" ? "text-danger" : "text-success"}>{message.text}</p>
                )}

                <h4 className="void-black mt-4">Images</h4>
                <div className="d-flex flex-wrap gap-3 mb-3">
                    {images.length === 0 && <p className="void-black">No images yet.</p>}
                    {images.map((img) => (
                        <div key={img.id} style={{ width: "140px" }}>
                            <img
                                src={imgSrc(img.image_url)}
                                alt={img.alt_text ?? product.name}
                                style={{ width: "140px", height: "140px", objectFit: "cover" }}
                            />
                            {img.is_primary ? (
                                <p className="void-black my-1">Primary</p>
                            ) : (
                                <button className="black-button w-100 mt-1" disabled={imageBusy} onClick={() => makePrimary(img)}>
                                    Make primary
                                </button>
                            )}
                            <button className="black-button w-100 mt-1" disabled={imageBusy} onClick={() => deleteImage(img)}>
                                Delete
                            </button>
                        </div>
                    ))}
                </div>
                <input
                    type="file"
                    accept="image/jpeg,image/png,image/webp,image/gif"
                    multiple
                    disabled={imageBusy}
                    onChange={uploadImages}
                />
                {imageBusy && <span className="void-black ms-2">Working...</span>}

                <h4 className="void-black mt-4">Details</h4>
                <label className="void-black d-block" htmlFor="p-name">Name</label>
                <input
                    id="p-name"
                    type="text"
                    className="form-control mb-2"
                    value={form.name}
                    onChange={(e) => setField("name", e.target.value)}
                />

                <label className="void-black d-block" htmlFor="p-desc">Description</label>
                <textarea
                    id="p-desc"
                    className="form-control mb-2"
                    rows={5}
                    value={form.description}
                    onChange={(e) => setField("description", e.target.value)}
                />

                <div className="row">
                    <div className="col-6 col-md-3">
                        <label className="void-black d-block" htmlFor="p-price">Price</label>
                        <input
                            id="p-price"
                            type="number"
                            step="0.01"
                            min="0"
                            className="form-control mb-2"
                            value={form.price}
                            onChange={(e) => setField("price", e.target.value)}
                        />
                    </div>
                    <div className="col-6 col-md-3">
                        <label className="void-black d-block" htmlFor="p-compare">Compare at price</label>
                        <input
                            id="p-compare"
                            type="number"
                            step="0.01"
                            min="0"
                            className="form-control mb-2"
                            value={form.compare_at_price}
                            onChange={(e) => setField("compare_at_price", e.target.value)}
                        />
                    </div>
                    <div className="col-12 col-md-6">
                        <label className="void-black d-block" htmlFor="p-category">Category</label>
                        <select
                            id="p-category"
                            className="form-select mb-2"
                            value={form.category_id}
                            onChange={(e) => setField("category_id", Number(e.target.value))}
                        >
                            {categories.map((c) => (
                                <option key={c.id} value={c.id}>{c.name}</option>
                            ))}
                        </select>
                    </div>
                </div>

                <div className="form-check mb-3">
                    <input
                        id="p-active"
                        type="checkbox"
                        className="form-check-input"
                        checked={form.is_active}
                        onChange={(e) => setField("is_active", e.target.checked)}
                    />
                    <label className="form-check-label void-black" htmlFor="p-active">
                        Visible in the shop
                    </label>
                </div>

                <h4 className="void-black mt-4">Tags</h4>
                {allTags.map((t) => (
                    <div className="form-check form-check-inline" key={t.id}>
                        <input
                            id={`tag-${t.id}`}
                            type="checkbox"
                            className="form-check-input"
                            checked={form.tag_ids.includes(t.id)}
                            onChange={() => toggleTag(t.id)}
                        />
                        <label className="form-check-label void-black" htmlFor={`tag-${t.id}`}>{t.name}</label>
                    </div>
                ))}

                <h4 className="void-black mt-4">Variants and stock</h4>
                {variants.length === 0 ? (
                    <p className="void-black">This product has no variants.</p>
                ) : (
                    <div className="table-responsive">
                        <table className="table table-bordered align-middle">
                            <thead>
                                <tr>
                                    <th>SKU</th>
                                    <th>Size</th>
                                    <th>Color</th>
                                    <th>Stock</th>
                                    <th>Active</th>
                                </tr>
                            </thead>
                            <tbody>
                                {variants.map((v) => {
                                    const state = form.variants.find((fv) => fv.id === v.id);
                                    return (
                                        <tr key={v.id}>
                                            <td>{v.sku}</td>
                                            <td>{v.size ?? "-"}</td>
                                            <td>{v.color ?? "-"}</td>
                                            <td style={{ width: "140px" }}>
                                                <input
                                                    type="number"
                                                    min="0"
                                                    step="1"
                                                    className="form-control"
                                                    value={state.stock}
                                                    onChange={(e) => updateVariant(v.id, "stock", e.target.value)}
                                                />
                                            </td>
                                            <td>
                                                <input
                                                    type="checkbox"
                                                    className="form-check-input"
                                                    checked={state.is_active}
                                                    onChange={(e) => updateVariant(v.id, "is_active", e.target.checked)}
                                                />
                                            </td>
                                        </tr>
                                    );
                                })}
                            </tbody>
                        </table>
                    </div>
                )}

                <h4 className="void-black mt-4">Attributes</h4>
                {form.attributes.map((a, i) => (
                    <div className="d-flex gap-2 mb-2" key={i}>
                        <input
                            type="text"
                            className="form-control"
                            placeholder="Name (e.g. Material)"
                            value={a.attribute_name}
                            onChange={(e) => updateAttribute(i, "attribute_name", e.target.value)}
                        />
                        <input
                            type="text"
                            className="form-control"
                            placeholder="Value (e.g. 100% cotton)"
                            value={a.attribute_value}
                            onChange={(e) => updateAttribute(i, "attribute_value", e.target.value)}
                        />
                        <button className="black-button" onClick={() => removeAttribute(i)}>Remove</button>
                    </div>
                ))}
                <button className="black-button" onClick={addAttribute}>Add attribute</button>

                <hr className="void-black my-4" />

                <button className="black-button me-2" disabled={!isDirty || saving} onClick={save}>
                    {saving ? "Saving..." : "Save changes"}
                </button>
                <button className="black-button" disabled={!isDirty || saving} onClick={() => setForm(savedForm)}>
                    Reset
                </button>
                {isDirty && <span className="void-black ms-2">Unsaved changes</span>}
            </div>
        </section>
    );
}

export default AdminProduct