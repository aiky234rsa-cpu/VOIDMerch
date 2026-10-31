import { useState, useEffect } from "react";
import { Link } from "react-router-dom";

function AdminProducts() {
    document.title = "Products | VOID Admin";

    const [domain, setDomain] = useState("");
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);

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
            .then((data) => setProducts(data))
            .catch(console.error)
            .finally(() => setLoading(false));
    }, [domain]);

    return (
        <section className="py-4">
            <div className="container">
                <h1 className="void-black">Products</h1>
                <h6 className="void-black">Add, edit or remove your products.</h6>

                <Link to="/admin/products/create"><button className="black-button my-2">+ Add product</button></Link>

                {loading && <p className="void-black">Loading...</p>}

                {!loading && products.length === 0 && (
                    <p className="void-black">No products yet.</p>
                )}

                {products.length > 0 && (
                    <div className="table-responsive">
                        <table className="table table-bordered align-middle">
                            <thead>
                                <tr>
                                    <th>ID</th>
                                    <th>Image</th>
                                    <th>Name</th>
                                    <th>Category</th>
                                    <th>Price</th>
                                </tr>
                            </thead>
                            <tbody>
                                {products.map((p) => (
                                    <tr key={p.id}>
                                        <td>{p.id}</td>
                                        <td>
                                            <img
                                                src={`${domain}/VOIDMerch${p.main_image}`}
                                                alt={p.name}
                                                style={{ width: "50px", height: "50px", objectFit: "cover" }}
                                            />
                                        </td>
                                        <td>
                                            <Link to={`/admin/products/product?slug=${encodeURIComponent(p.slug)}`}>
                                                {p.name}
                                            </Link>
                                        </td>
                                        <td>{p.category_name}</td>
                                        <td>${p.price.toFixed(2)}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                )}
            </div>
        </section>
    );
}

export default AdminProducts