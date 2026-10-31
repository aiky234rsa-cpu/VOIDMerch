import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../AuthContext.jsx";

import Typewriter from "../components/Typewriter.jsx";

import "./Login.css";

import img from "../assets/campaign_imgs/look1.jfif";

function Login() {
    document.title = "Log In | VOID";

    const navigate = useNavigate();

    const [windowWidth, setWindowWidth] = useState(window.innerWidth);

    const { isSignedIn, setIsSignedIn, setUserId, setUsername } = useAuth();

    const [domain, setDomain] = useState("");

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [remember, setRemember] = useState(false);
    const [processing, setProcessing] = useState(false);

    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");

    useEffect(() => {
        fetch("/domain.json")
            .then((response => response.json()))
            .then((data) => setDomain(data.domain_url))
            .catch(console.error)
    },[]);

    useEffect(() => {
        const handleResize = () => setWindowWidth(window.innerWidth);
        window.addEventListener("resize", handleResize);
        return () => {
            window.removeEventListener("resize", handleResize);
        };
    }, []);

    async function handleLogin(event) {
        event.preventDefault();
        setError("");
        setSuccess("");

        setProcessing(true);

        await fetch(
            `${domain}/VOIDMerch/login.php`,
            {
                method: "POST",
                credentials: "include",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    email: email,
                    password: password,
                    remember: remember
                })
            }
        )
            .then(response => response.json())
            .then(data => {
                if (data.success) {
                    setSuccess(data.message);
                    setEmail("");
                    setPassword("");
                    setRemember(false);
                    navigate("/");

                    setIsSignedIn(true);
                    setUserId(data.user.id);
                    setUsername(data.user.username);
                } else {
                    setError(data.message);
                }
            })
            .catch((error) => setError(error))
            .finally(() => setProcessing(false));
    }

    if (isSignedIn) {
        navigate("/");
        return;
    }

    return (
        <>
            <section className="py-5 void-black-bg">
                <div className="container">
                    <a href="/" className="nml-link-lime"><h5 className="mb-4">VOID® SUPPLY</h5></a>
                    <div className="row g-3">
                        <div className="col-md-6 d-flex flex-column justify-content-center gap-3">
                            <Typewriter text="WELCOME" as="h1" className="void-white" />
                            <Typewriter text="BACK." as="h1" className="void-lime" />
                            <p className="void-grey">Your style. Your identity. Your space.</p>
                        </div>
                        <div className="col-md-6 d-flex justify-content-center justify-content-md-start">
                            <img src={img} alt="none" className="img-fluid void-img" style={{ height: "500px", objectFit: "cover" }} />
                        </div>
                    </div>
                    <h5 className="void-grey mt-4">AUTH / 001</h5>
                </div>
            </section>
            <section className="py-5 void-white">
                <div className={`container${windowWidth > 961 ? " w-50" : ""}`}>
                    <h5 className="void-graphite">YOUR ACCOUNT / 01</h5>
                    <Typewriter text="SIGN IN." as="h1" className="void-black" />
                    <p className="void-graphite mb-4">Pick up where you left off.</p>
                    <form id="loginForm" onSubmit={handleLogin}>
                        <label htmlFor="email" className="my-1 void-black">Email address</label>
                        <input type="email" id="email" name="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@example.com" required />
                        <label htmlFor="password" className="my-1 void-black">Password</label>
                        <input type="password" id="password" name="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="Enter your password" required />
                        <label className="my-2 void-black d-flex align-items-center">
                            <input type="checkbox" name="rememberMe" checked={remember} onChange={(e) => setRemember(e.target.checked)} />
                            Remember me
                        </label>
                        <button type="submit" className="nml-btn" style={{ width: "100%" }} disabled={processing}>
                            {processing ? (
                                <>Processing...</>
                            ) : (
                                <>SIGN IN <i className="bi bi-arrow-up-right"></i></>
                            )}
                        </button>
                    </form>
                    {error && (
                        <p className="void-red">{error}</p>
                    )}
                    {success && (
                        <p className="void-lime">{success}</p>
                    )}
                    <div className="text-center mt-2">
                        <a href="/signup" className="nml-link-graphite">New to VOID®? Create an account</a>
                    </div>
                </div>
            </section>
        </>
    )
}

export default Login