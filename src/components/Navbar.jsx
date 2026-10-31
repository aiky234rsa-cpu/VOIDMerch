import { useState, useEffect } from "react";
import { useAuth } from "../AuthContext";
import { useNavigate } from "react-router-dom";
import { useLocation } from "react-router-dom";

import "./Navbar.css";

function Navbar() {
    const [domain, setDomain] = useState("");

    const [searchOpen, setSearchOpen] = useState(false);
    const [searchText, setSearchText] = useState("");

    const { isSignedIn, setIsSignedIn, setUserId, setUsername, loading } = useAuth();

    const navigate = useNavigate();
    const location = useLocation();

    useEffect(() => {
        fetch("/domain.json")
            .then((response => response.json()))
            .then((data) => setDomain(data.domain_url))
            .catch(console.error);
    }, []);

    async function logout() {
        await fetch(
            `${domain}/VOIDMerch/logout.php`,
            {
                method: "POST",
                credentials: "include"
            }
        )
            .then(response => response.json())
            .then(data => {
                if (data.success) {
                    setIsSignedIn(false);
                    setUserId(0);
                    setUsername("");
                    navigate(location.pathname);
                }
            });
    }

    function searchProduct(event, query) {
        event.preventDefault();
        setSearchOpen(false);
        const trimmedQuery = query.trim();

        if (!trimmedQuery) return;

        navigate(`/products?q=${encodeURIComponent(trimmedQuery.toLowerCase())}`);
    }

    return (
        <nav className="navbar navbar-expand-lg void-navbar">
            <div className="container px-3 px-lg-5">
                <a href="/" className="navbar-brand void-logo">VOID<span>®</span></a>
                <div className="void-mobile-icons d-flex align-items-center gap-2 ms-auto me-3 d-lg-none">
                    <button
                        className="void-icon-btn"
                        type="button"
                        aria-label="Toggle search"
                        onClick={() => setSearchOpen(!searchOpen)}
                    >
                        <i className="bi bi-search"></i>
                    </button>
                    {loading ? (
                        <button className="void-icon-btn" type="button"><i className="bi bi-person-exclamation"></i></button>
                    ) : isSignedIn ? (
                        <button className="void-icon-btn" type="button"><i className="bi bi-person-check"></i></button>
                    ) : (
                        <a href="/login" className="void-icon-btn"><i className="bi bi-person"></i></a>
                    )}
                    <a href="/cart" className="void-icon-btn"><i className="bi bi-cart"></i></a>
                    {isSignedIn && (
                        <button className="void-icon-btn" onClick={logout}><i className="bi bi-box-arrow-right"></i></button>
                    )}
                </div>
                <button
                    className="navbar-toggler void-toggler"
                    type="button"
                    data-bs-toggle="collapse"
                    data-bs-target="#voidNavbarContent"
                    aria-controls="voidNavbarContent"
                    aria-expanded="false"
                    aria-label="Toggle navigation"
                >
                    <i className="bi bi-list void-white"></i>
                </button>
                <div className="collapse navbar-collapse" id="voidNavbarContent">
                    <ul className="navbar-nav mx-auto align-items-lg-center">
                        <li className="nav-item dropdown">
                            <button className="nav-link dropdown-toggle" type="button" data-bs-toggle="dropdown" aria-expanded="false">
                                Shop
                            </button>
                            <ul className="dropdown-menu void-dropdown">
                                <li>
                                    <a href="/products" className="dropdown-item">All Items</a>
                                </li>
                                <li>
                                    <a href="/products?category=t-shirts" className="dropdown-item">T-Shirts</a>
                                </li>
                                <li>
                                    <a href="/products?category=hoodies" className="dropdown-item">Hoodies</a>
                                </li>
                                <li>
                                    <a href="/products?category=caps" className="dropdown-item">Caps</a>
                                </li>
                                <li>
                                    <a href="/products?category=hats" className="dropdown-item">Hats</a>
                                </li>
                                <li>
                                    <a href="/products?category=backpacks" className="dropdown-item">Backpacks</a>
                                </li>
                                <li>
                                    <a href="/products?category=masks" className="dropdown-item">Masks</a>
                                </li>
                                <li>
                                    <a href="/products?category=gloves" className="dropdown-item">Gloves</a>
                                </li>
                            </ul>
                        </li>
                        <li className="nav-item">
                            <a href="/new-arrivals" className="nav-link">New Arrivals</a>
                        </li>
                        <li className="nav-item">
                            <a href="/about" className="nav-link">About</a>
                        </li>
                        <li className="nav-item">
                            <a href="/contact" className="nav-link">Contact</a>
                        </li>
                    </ul>
                    <div className="void-desktop-icons d-none d-lg-flex align-items-center gap-4">
                        <button
                            className="void-icon-btn"
                            type="button"
                            aria-label="Toggle search"
                            onClick={() => setSearchOpen(!searchOpen)}
                        >
                            <i className="bi bi-search"></i>
                        </button>
                        {loading ? (
                            <button className="void-icon-btn" type="button"><i className="bi bi-person-exclamation"></i></button>
                        ) : isSignedIn ? (
                            <button className="void-icon-btn" type="button"><i className="bi bi-person-check"></i></button>
                        ) : (
                            <a href="/login" className="void-icon-btn"><i className="bi bi-person"></i></a>
                        )}
                        <a href="/cart" className="void-icon-btn"><i className="bi bi-cart"></i></a>
                        {isSignedIn && (
                            <button className="void-icon-btn" onClick={logout}><i className="bi bi-box-arrow-right"></i></button>
                        )}
                    </div>
                </div>
            </div>
            {searchOpen && (
                <div className="void-search-panel">
                    <form className="void-search-form" onSubmit={(event) => searchProduct(event,searchText)}>
                        <i className="bi bi-search void-white"></i>
                        <input
                            type="search"
                            placeholder="Search products..."
                            aria-label="Search products"
                            value={searchText}
                            onChange={(event) => setSearchText(event.target.value)}
                            autoFocus
                        />
                        <button type="submit"><span className="void-white">Search</span></button>
                        <button
                            type="button"
                            className="void-search-close"
                            aria-label="Close search"
                            onClick={() => setSearchOpen(false)}
                        >
                            <i className="bi bi-x-lg void-white"></i>
                        </button>
                    </form>
                </div>
            )}
        </nav>
    );
}

export default Navbar