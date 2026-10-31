import { useState, useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";

const MAX_FILE_SIZE = 5 * 1024 * 1024;
const ALLOWED_TYPES = ["image/jpeg", "image/png", "image/webp", "image/gif"];

function AdminCreateProduct() {
    document.title = "Create product | VOID Admin";

    const navigate = useNavigate();

    const [domain, setDomain] = useState("");
    const [loading, setLoading] = useState(true);
    const [loadFailed, setLoadFailed] = useState(false);

    const [categories, setCategories] = useState([]);
    const [allTags, setAllTags] = useState([]);
    const [sizes, setSizes] = useState([]);

    const [form, setForm] = useState({
        name: "",
        description: "",
        price: "",
        compare_at_price: "",
        category_id: "",
        is_active: true,
        tag_ids: [],
        variants: [],
        attributes: [],
    });

    const [staged, setStaged] = useState([]);
    const [primaryIndex, setPrimaryIndex] = useState(0);

    const [saving, setSaving] = useState(false);
    const [message, setMessage] = useState({ type: "", text: "" });

    const stagedRef = useRef([]);
    const keyCounter = useRef(0);

    stagedRef.current = staged;

    useEffect(() => {
        return () => stagedRef.current.forEach((s) => URL.revokeObjectURL(s.url));
    }, []);

    useEffect(() => {
        fetch("/domain.json")
            .then((response) => response.json())
            .then((data) => setDomain(data.domain_url))
            .catch((error) => {
                console.error(error);
                setLoadFailed(true);
                setLoading(false);
            });
    }, []);

    useEffect(() => {
        if (!domain) return;
        fetch(`${domain}/VOIDMerch/admin_product_options.php`, { credentials: "include" })
            .then((response) => {
                if (!response.ok) throw new Error(response.status);
                return response.json();
            })
            .then((data) => {
                setCategories(data.categories);
                setAllTags(data.all_tags);
                setSizes(data.sizes);
                setForm((f) => ({ ...f, category_id: data.categories[0]?.id ?? "" }));
            })
            .catch((error) => {
                console.error(error);
                setLoadFailed(true);
            })
            .finally(() => setLoading(false));
    }, [domain]);

    const setField = (field, value) => setForm((f) => ({ ...f, [field]: value }));

    const toggleTag = (id) =>
        setForm((f) => ({
            ...f,
            tag_ids: f.tag_ids.includes(id) ? f.tag_ids.filter((t) => t !== id) : [...f.tag_ids, id],
        }));

    const addVariant = () =>
        setForm((f) => ({
            ...f,
            variants: [
                ...f.variants,
                { key: ++keyCounter.current, size_id: "", color: "", sku: "", stock: "0", is_active: true },
            ],
        }));

    const updateVariant = (key, field, value) =>
        setForm((f) => ({
            ...f,
            variants: f.variants.map((v) => (v.key === key ? { ...v, [field]: value } : v)),
        }));

    const removeVariant = (key) =>
        setForm((f) => ({ ...f, variants: f.variants.filter((v) => v.key !== key) }));

    const updateAttribute = (index, field, value) =>
        setForm((f) => ({
            ...f,
            attributes: f.attributes.map((a, i) => (i === index ? { ...a, [field]: value } : a)),
        }));

    const addAttribute = () =>
        setForm((f) => ({ ...f, attributes: [...f.attributes, { attribute_name: "", attribute_value: "" }] }));

    const removeAttribute = (index) =>
        setForm((f) => ({ ...f, attributes: f.attributes.filter((_, i) => i !== index) }));

    const addImages = (e) => {
        const files = Array.from(e.target.files);
        e.target.value = "";

        const valid = [];
        for (const file of files) {
            if (!ALLOWED_TYPES.includes(file.type)) {
                setMessage({ type: "error", text: `${file.name}: only JPG, PNG, WEBP,JFIF and GIF images are allowed.` });
                continue;
            }
            if (file.size > MAX_FILE_SIZE) {
                setMessage({ type: "error", text: `${file.name}: images must be 5 MB or smaller.` });
                continue;
            }
            valid.push({ id: ++keyCounter.current, file, url: URL.createObjectURL(file) });
        }

        if (valid.length > 0) setStaged((prev) => [...prev, ...valid]);
    };

    const removeImage = (index) => {
        URL.revokeObjectURL(staged[index].url);
        setStaged((prev) => prev.filter((_, i) => i !== index));
        setPrimaryIndex((current) => {
            if (index === current) return 0;
            return index < current ? current - 1 : current;
        });
    };

    const submit = async () => {
        setMessage({ type: "", text: "" });

        if (form.name.trim() === "") return setMessage({ type: "error", text: "Name is required." });
        if (form.price === "" || Number(form.price) < 0) return setMessage({ type: "error", text: "Enter a valid price." });
        if (!form.category_id) return setMessage({ type: "error", text: "Choose a category." });
        if (staged.length === 0) return setMessage({ type: "error", text: "Add at least one image." });

        setSaving(true);
        try {
            const payload = {
                ...form,
                primary_index: primaryIndex,
                variants: form.variants.map(({ key, ...variant }) => variant),
            };

            const formData = new FormData();
            formData.append("data", JSON.stringify(payload));
            staged.forEach((s) => formData.append("images[]", s.file));

            const response = await fetch(`${domain}/VOIDMerch/admin_create_product.php`, {
                method: "POST",
                credentials: "include",
                body: formData,
            });
            const data = await response.json();
            if (!response.ok) throw new Error(data.message || "Request failed.");

            navigate(`/admin/products/product?slug=${encodeURIComponent(data.slug)}`);
        } catch (error) {
            setMessage({ type: "error", text: error.message });
            setSaving(false);
        }
    };

    if (loading) return <p className="void-black">Loading...</p>;
    if (loadFailed) return <p className="void-black">Couldn't load the form. Are you logged in as an admin?</p>;

    return (
        <section className="py-4">
            <div className="container">
                <h1 className="void-black">Create product</h1>
                <p className="void-black">The slug is generated automatically from the name.</p>

                {message.text && (
                    <p className={message.type === "error" ? "text-danger" : "text-success"}>{message.text}</p>
                )}

                <h4 className="void-black mt-4">Images</h4>
                <div className="d-flex flex-wrap gap-3 mb-3">
                    {staged.length === 0 && <p className="void-black">No images yet.</p>}
                    {staged.map((s, i) => (
                        <div key={s.id} style={{ width: "140px" }}>
                            <img
                                src={s.url}
                                alt={s.file.name}
                                style={{ width: "140px", height: "140px", objectFit: "cover" }}
                            />
                            {i === primaryIndex ? (
                                <p className="void-black my-1">Primary</p>
                            ) : (
                                <button className="black-button w-100 mt-1" disabled={saving} onClick={() => setPrimaryIndex(i)}>
                                    Make primary
                                </button>
                            )}
                            <button className="black-button w-100 mt-1" disabled={saving} onClick={() => removeImage(i)}>
                                Remove
                            </button>
                        </div>
                    ))}
                </div>
                <input
                    type="file"
                    accept="image/jpeg,image/png,image/webp,image/gif"
                    multiple
                    disabled={saving}
                    onChange={addImages}
                />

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
                <p className="void-black">
                    Each variant is one buyable version (a size and/or color). A product without variants can't be added to a cart.
                </p>
                {form.variants.length > 0 && (
                    <div className="table-responsive">
                        <table className="table table-bordered align-middle">
                            <thead>
                                <tr>
                                    <th>SKU</th>
                                    <th>Size</th>
                                    <th>Color</th>
                                    <th>Stock</th>
                                    <th>Active</th>
                                    <th></th>
                                </tr>
                            </thead>
                            <tbody>
                                {form.variants.map((v) => (
                                    <tr key={v.key}>
                                        <td style={{ minWidth: "160px" }}>
                                            <input
                                                type="text"
                                                className="form-control"
                                                value={v.sku}
                                                onChange={(e) => updateVariant(v.key, "sku", e.target.value)}
                                            />
                                        </td>
                                        <td style={{ minWidth: "140px" }}>
                                            <select
                                                className="form-select"
                                                value={v.size_id}
                                                onChange={(e) => updateVariant(v.key, "size_id", e.target.value)}
                                            >
                                                <option value="">No size</option>
                                                {sizes.map((s) => (
                                                    <option key={s.id} value={s.id}>
                                                        {s.size_type}: {s.label}
                                                    </option>
                                                ))}
                                            </select>
                                        </td>
                                        <td style={{ minWidth: "140px" }}>
                                            <input
                                                type="text"
                                                className="form-control"
                                                placeholder="No color"
                                                value={v.color}
                                                onChange={(e) => updateVariant(v.key, "color", e.target.value)}
                                            />
                                        </td>
                                        <td style={{ width: "120px" }}>
                                            <input
                                                type="number"
                                                min="0"
                                                step="1"
                                                className="form-control"
                                                value={v.stock}
                                                onChange={(e) => updateVariant(v.key, "stock", e.target.value)}
                                            />
                                        </td>
                                        <td>
                                            <input
                                                type="checkbox"
                                                className="form-check-input"
                                                checked={v.is_active}
                                                onChange={(e) => updateVariant(v.key, "is_active", e.target.checked)}
                                            />
                                        </td>
                                        <td>
                                            <button className="black-button" onClick={() => removeVariant(v.key)}>
                                                Remove
                                            </button>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                )}
                <button className="black-button" onClick={addVariant}>Add variant</button>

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

                <button className="black-button me-2" disabled={saving} onClick={submit}>
                    {saving ? "Creating..." : "Create product"}
                </button>
                <button className="black-button" disabled={saving} onClick={() => navigate("/admin/products")}>
                    Cancel
                </button>
            </div>
        </section>
    );
}

export default AdminCreateProduct