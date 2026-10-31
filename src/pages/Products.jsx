import Navbar from "../components/Navbar.jsx";
import Typewriter from "../components/Typewriter.jsx";
import ProductCard from "../components/ProductCard.jsx";
import Footer from "../components/Footer.jsx";

import { useState, useEffect, useMemo } from "react";
import { useSearchParams } from "react-router-dom";

import "./Products.css";

const PAGE_SIZE = 18;

const groups = {
    clothing: ["t-shirts", "hoodies"],
    headwear: ["caps", "hats"],
    accessories: ["backpacks", "masks", "gloves"],
};

const categories = [
    { slug: "t-shirts", label: "T-shirts" },
    { slug: "hoodies", label: "Hoodies" },
    { slug: "caps", label: "Caps" },
    { slug: "hats", label: "Hats" },
    { slug: "backpacks", label: "Backpacks" },
    { slug: "masks", label: "Masks" },
    { slug: "gloves", label: "Gloves" },
];

const sorters = {
    featured: (a, b) => a.id - b.id,
    newest: (a, b) => new Date(b.created_at) - new Date(a.created_at),
    price_asc: (a, b) => a.price - b.price,
    price_desc: (a, b) => b.price - a.price,
    name_asc: (a, b) => a.name.localeCompare(b.name),
};

function Products() {
    const [windowWidth, setWindowWidth] = useState(window.innerWidth);

    const [domain, setDomain] = useState("");
    const [loading, setLoading] = useState(true);
    const [filterMobileVisible, setFilterMobileVisible] = useState(false);
    const [all, setAll] = useState([]);
    const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);
    const [searchParams, setSearchParams] = useSearchParams();

    const categoryParam = searchParams.get("category");
    const group = searchParams.get("group");
    const query = searchParams.get("q") || "";
    const sizeParam = searchParams.get("size");
    const colorParam = searchParams.get("color");
    const tagParam = searchParams.get("tag");
    const sort = searchParams.get("sort") || "featured";
    const minPrice = searchParams.get("minPrice") ? Number(searchParams.get("minPrice")) : null;
    const maxPrice = searchParams.get("maxPrice") ? Number(searchParams.get("maxPrice")) : null;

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
        setVisibleCount(PAGE_SIZE);
    }, [searchParams]);

    const selectedCategories = useMemo(() => {
        if (categoryParam) return categoryParam.split(",");
        if (group && groups[group]) return groups[group];
        return [];
    }, [categoryParam, group]);

    const selectedSizes = useMemo(() => (sizeParam ? sizeParam.split(",") : []), [sizeParam]);
    const selectedColors = useMemo(() => (colorParam ? colorParam.split(",") : []), [colorParam]);
    const selectedTags = useMemo(() => (tagParam ? tagParam.split(",") : []), [tagParam]);

    const toggleInList = (key, list, value) => {
        const next = list.includes(value)
            ? list.filter((v) => v !== value)
            : [...list, value];
        updateFilter(key, next.join(","));
    };

    const updateFilters = (changes) => {
        const next = new URLSearchParams(searchParams);
        Object.entries(changes).forEach(([key, value]) => {
            if (value === null || value === undefined || value === "") {
                next.delete(key);
            } else {
                next.set(key, value);
            }
        });
        setSearchParams(next);
    };

    const updateFilter = (key, value) => updateFilters({ [key]: value });

    const toggleCategory = (slug) => {
        const next = selectedCategories.includes(slug)
            ? selectedCategories.filter((s) => s !== slug)
            : [...selectedCategories, slug];
        updateFilters({ category: next.join(","), group: null });
    };

    const selectGroup = (name) => updateFilters({ group: name, category: null });

    const clearFilters = () => setSearchParams({});

    const filtered = useMemo(() => {
        const q = query.trim().toLowerCase();

        return all
            .filter((p) => selectedCategories.length === 0 || selectedCategories.includes(p.category_slug))
            .filter((p) => !q || p.name.toLowerCase().includes(q) || p.description.toLowerCase().includes(q))
            .filter((p) => minPrice === null || p.price >= minPrice)
            .filter((p) => maxPrice === null || p.price <= maxPrice)
            .filter((p) => selectedTags.length === 0 || p.tags.some((t) => selectedTags.includes(t.slug)))
            .filter(
                (p) =>
                    (selectedSizes.length === 0 && selectedColors.length === 0) ||
                    p.variants.some(
                        (v) =>
                            v.stock > 0 &&
                            (selectedSizes.length === 0 || selectedSizes.includes(v.size)) &&
                            (selectedColors.length === 0 || selectedColors.includes(v.color))
                    )
            )
            .sort(sorters[sort] ?? sorters.featured);
    }, [all, selectedCategories, query, selectedTags, selectedSizes, selectedColors, minPrice, maxPrice, sort]);

    const products = filtered.slice(0, visibleCount);
    const total = filtered.length;
    const hasMore = visibleCount < total;
    const showMore = () => setVisibleCount((count) => count + PAGE_SIZE);

    const availableSizes = useMemo(() => {
        const map = new Map();
        all.forEach((p) =>
            p.variants.forEach((v) => {
                if (v.size && v.stock > 0) map.set(v.size, v.size_order ?? 0);
            })
        );
        return [...map.entries()].sort((a, b) => a[1] - b[1]).map(([label]) => label);
    }, [all]);

    const availableColors = useMemo(
        () =>
            [...new Set(
                all.flatMap((p) => p.variants.filter((v) => v.stock > 0).map((v) => v.color)).filter(Boolean)
            )].sort(),
        [all]
    );

    const availableTags = useMemo(() => {
        const map = new Map();
        all.forEach((p) => p.tags.forEach((t) => map.set(t.slug, t)));
        return [...map.values()];
    }, [all]);

    query ? document.title = `Search for: ${query} | VOID`
        : selectedCategories.length == 0 ? document.title = "All Products | VOID"
        : selectedCategories.length == 1 ? document.title =  selectedCategories[0].charAt(0).toUpperCase() + selectedCategories[0].slice(1) + " | VOID"
        : group ? document.title = group.charAt(0).toUpperCase() + group.slice(1) + " | VOID"
        : document.title = "Products | VOID";

    return (
        <>
            <Navbar />
            <section className="py-5 void-black-bg">
                <div className="container">
                    <div className="d-flex justify-content-between align-items-center">
                        <h5 className="void-lime text-center">VOID® SUPPLY / SHOP</h5>
                        <h5 className="void-grey">COLLECTION 001</h5>
                    </div>
                    <Typewriter text="BUILT TOSTAND OUT." as="h1" className="void-white" />
                    <Typewriter text="Everyday essentials. Uncompromising identity." as="p" className="void-grey" />
                </div>
            </section>
            <section className="void-white-bg py-2 px-3">
                {query ? (
                    <h1 className="void-black">Search for: {query}</h1>
                ) : selectedCategories.length == 1 ? (
                    <h1 className="void-black">{selectedCategories[0].charAt(0).toUpperCase() + selectedCategories[0].slice(1)}</h1>
                ) : selectedCategories.length == 0 ? (
                    <h1 className="void-black">All products</h1>
                ) : group ? (
                    <h1 className="void-black">{group.charAt(0).toUpperCase() + group.slice(1)}</h1>
                ) : (
                    <h1 className="void-black">Products</h1>
                )}
                {total > 1 ? (
                    <p className="void-black">{total} products</p>
                ) : (
                    <p className="void-black">{total} product</p>
                )}
                <input type="text" placeholder="Search for your product" style={{ width: `${windowWidth < 961 ? "100%" : "300px"}` }} value={query} onChange={(e) => updateFilter("q", e.target.value)} />
                <hr className="void-black my-4" />
                <div className="row">
                    <div className="col-12 col-md-3">
                        {windowWidth < 961 ? (
                            <>
                                <button className="nml-btn my-2 w-100" onClick={() => setFilterMobileVisible(!filterMobileVisible)}><i className="bi bi-filter"></i> Filter</button>
                                {filterMobileVisible && (
                                    <>
                                        <div className="void-black-bg w-100 p-2" style={{ borderRadius: "10px" }}>
                                            <h4 className="void-white">Category</h4>
                                            {categories.map((c) => (
                                                <label key={c.slug} className="void-white d-flex align-items-center ms-3">
                                                    <input
                                                        type="checkbox"
                                                        checked={selectedCategories.includes(c.slug)}
                                                        onChange={() => toggleCategory(c.slug)}
                                                    />
                                                    {c.label}
                                                </label>
                                            ))}
                                            <hr className="void-white" />
                                            <h4 className="void-white">Price</h4>
                                            <input type="number" placeholder="Min Price" className="w-75 my-1 ms-3" value={searchParams.get("minPrice") ?? ""} onChange={(e) => updateFilter("minPrice", e.target.value)} />
                                            <input type="number" placeholder="Max Price" className="w-75 my-1 ms-3" value={searchParams.get("maxPrice") ?? ""} onChange={(e) => updateFilter("maxPrice", e.target.value)} />
                                            <hr className="void-white" />
                                            <h4 className="void-white">Size</h4>
                                            {availableSizes.map((s) => (
                                                <label key={s} className="void-white d-flex align-items-center ms-3">
                                                    <input
                                                        type="checkbox"
                                                        checked={selectedSizes.includes(s)}
                                                        onChange={() => toggleInList("size", selectedSizes, s)}
                                                    />
                                                    {s}
                                                </label>
                                            ))}
                                            <hr className="void-white" />
                                            <h4 className="void-white">Color</h4>
                                            {availableColors.map((c) => (
                                                <label key={c} className="void-white d-flex align-items-center ms-3">
                                                    <input
                                                        type="checkbox"
                                                        checked={selectedColors.includes(c)}
                                                        onChange={() => toggleInList("color", selectedColors, c)}
                                                    />
                                                    {c}
                                                </label>
                                            ))}
                                            <hr className="void-white" />
                                            <h4 className="void-white">Tags</h4>
                                            {availableTags.map((t) => (
                                                <label key={t.slug} className="void-white d-flex align-items-center ms-3">
                                                    <input
                                                        type="checkbox"
                                                        checked={selectedTags.includes(t.slug)}
                                                        onChange={() => toggleInList("tag", selectedTags, t.slug)}
                                                    />{" "}
                                                    {t.name}
                                                </label>
                                            ))}
                                        </div>
                                        <button className="nml-btn my-1 w-100" onClick={clearFilters}><i className="bi bi-eraser"></i> Clear Filters</button>
                                    </>
                                )}
                            </>
                        ) : (
                            <>
                                <div className="void-black-bg w-100 p-2" style={{ borderRadius: "10px" }}>
                                    <h4 className="void-white">Category</h4>
                                    {categories.map((c) => (
                                        <label key={c.slug} className="void-white d-flex align-items-center ms-3">
                                            <input
                                                type="checkbox"
                                                checked={selectedCategories.includes(c.slug)}
                                                onChange={() => toggleCategory(c.slug)}
                                            />
                                            {c.label}
                                        </label>
                                    ))}
                                    <hr className="void-white" />
                                    <h4 className="void-white">Price</h4>
                                    <input type="number" placeholder="Min Price" className="w-75 my-1 ms-3" value={searchParams.get("minPrice") ?? ""} onChange={(e) => updateFilter("minPrice", e.target.value)} />
                                    <input type="number" placeholder="Max Price" className="w-75 my-1 ms-3" value={searchParams.get("maxPrice") ?? ""} onChange={(e) => updateFilter("maxPrice", e.target.value)} />
                                    <hr className="void-white" />
                                    <h4 className="void-white">Size</h4>
                                    {availableSizes.map((s) => (
                                        <label key={s} className="void-white d-flex align-items-center ms-3">
                                            <input
                                                type="checkbox"
                                                checked={selectedSizes.includes(s)}
                                                onChange={() => toggleInList("size", selectedSizes, s)}
                                            />
                                            {s}
                                        </label>
                                    ))}
                                    <hr className="void-white" />
                                    <h4 className="void-white">Color</h4>
                                    {availableColors.map((c) => (
                                        <label key={c} className="void-white d-flex align-items-center ms-3">
                                            <input
                                                type="checkbox"
                                                checked={selectedColors.includes(c)}
                                                onChange={() => toggleInList("color", selectedColors, c)}
                                            />
                                            {c}
                                        </label>
                                    ))}
                                    <hr className="void-white" />
                                    <h4 className="void-white">Tags</h4>
                                    {availableTags.map((t) => (
                                        <label key={t.slug} className="void-white d-flex align-items-center ms-3">
                                            <input
                                                type="checkbox"
                                                checked={selectedTags.includes(t.slug)}
                                                onChange={() => toggleInList("tag", selectedTags, t.slug)}
                                            />{" "}
                                            {t.name}
                                        </label>
                                    ))}
                                </div>
                                <button className="nml-btn my-1 w-100" onClick={clearFilters}><i className="bi bi-eraser"></i> Clear Filters</button>
                            </>
                        )}
                    </div>
                    <div className="col-12 col-md-9">
                        {loading ? (
                            <p className="void-black">Loading products</p>
                        ) : (
                            <div className="row g-3">
                                {products.map((pro) => (
                                    <div className="col-6 col-lg-4" key={pro.id}>
                                        <ProductCard
                                            key={pro.id}
                                            link={`/product?slug=${pro.slug}`}
                                            image={`${domain}/VOIDMerch${pro.main_image}`}
                                            alt={pro.name}
                                            name={pro.name}
                                            desc={pro.description}
                                            domain={domain}
                                            price={pro.price}
                                            variants={pro.variants}
                                        />
                                    </div>
                                ))}
                                <div className="text-center">
                                    {hasMore && (
                                        <button className="nml-btn" onClick={() => showMore()}><i className="bi bi-plus-circle"></i> Show More</button>
                                    )}
                                </div>
                            </div>
                        )}
                    </div>
                </div>
            </section>
            <Footer />
        </>
    );
}

export default Products