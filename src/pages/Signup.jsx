import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

import { useAuth } from "../AuthContext.jsx";

import Typewriter from "../components/Typewriter.jsx";

import "./Signup.css";

import img from "../assets/campaign_imgs/signup.jfif";

function Signup() {
    document.title = "Sign Up | VOID";

    const navigate = useNavigate();
    const { isSignedIn, setIsSignedIn, setUserId, setUsername } = useAuth();

    const [domain, setDomain] = useState("");

    const [windowWidth, setWindowWidth] = useState(window.innerWidth);

    const [processing, setProcessing] = useState(false);
    const [error,setError] = useState("");
    const [success,setSuccess] = useState("");

    const [usernom,setUsernom] = useState("");
    const [email,setEmail] = useState("");
    const [password,setPassword] = useState("");
    const [passwordConfirm,setPasswordConfirm] = useState("");
    const [agreement,setAgreement] = useState(false);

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

    async function handleSignUp(event) {
        event.preventDefault();
        setError("");
        setSuccess("");

        if (!agreement) {
            setError("You must agree to the Terms of Service and Privacy Policy.");
            return;
        }

        if (password !== passwordConfirm) {
            setError("Your passwords do not match.");
            return;
        }

        setProcessing(true);

        await fetch(
            `${domain}/VOIDMerch/signup.php`,
            {
                method: "POST",
                credentials: "include",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    username: usernom,
                    email: email,
                    password: password
                })
            }
        )
        .then(response => response.json())
        .then(data => {
            if (data.success) {
                setSuccess(data.message);
                setUsernom("");
                setEmail("");
                setPassword("");
                setPasswordConfirm("");
                navigate("/");

                setIsSignedIn(true);
                setUserId(data.user.id);
                setUsername(data.user.username);
            } else {
                setError(data.message);
            }
        })
        .catch(error => setError(error))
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
                        {windowWidth < 961 ? (
                            <>
                                <div className="col-md-6 d-flex flex-column justify-content-center gap-3">
                                    <Typewriter text="YOUR NEXT" as="h1" className="void-white" />
                                    <Typewriter text="CHAPTER." as="h1" className="void-lime" />
                                    <p className="void-grey">Create your account. Make it yours.</p>
                                </div>
                                <div className="col-md-6 d-flex justify-content-center justify-content-md-start">
                                    <img src={img} alt="none" className="img-fluid void-img" style={{ height: "500px", objectFit: "cover" }} />
                                </div>
                            </>
                        ) : (
                            <>
                                <div className="col-md-6 d-flex justify-content-center justify-content-md-start">
                                    <img src={img} alt="none" className="img-fluid void-img" style={{ height: "500px", objectFit: "cover" }} />
                                </div>
                                <div className="col-md-6 d-flex flex-column justify-content-center gap-3">
                                    <Typewriter text="YOUR NEXT" as="h1" className="void-white" />
                                    <Typewriter text="CHAPTER." as="h1" className="void-lime" />
                                    <p className="void-grey">Create your account. Make it yours.</p>
                                </div>
                            </>
                        )}
                    </div>
                    <h5 className="void-grey mt-4">AUTH / 002</h5>
                </div>
            </section>
            <section className="py-5 void-white">
                <div className={`container${windowWidth > 961 ? " w-50" : ""}`}>
                    <h5 className="void-graphite">JOIN THE COMMUNITY / 01</h5>
                    <Typewriter text="CREATE YOUR ACCOUNT." as="h1" className="void-black" />
                    <p className="void-graphite mb-4">Set up your account to make checkout and order tracking easier.</p>
                    <form id="signupForm" onSubmit={handleSignUp}>
                        <label htmlFor="username" className="my-1 void-black">Username</label>
                        <input type="text" id="username" name="username" placeholder="Choose a username" value={usernom} onChange={e => setUsernom(e.target.value)} required/>
                        <label htmlFor="email" className="my-1 void-black">Email address</label>
                        <input type="email" id="email" name="email" placeholder="you@example.com" value={email} onChange={e => setEmail(e.target.value)} required />
                        <label htmlFor="password" className="my-1 void-black">Password</label>
                        <input type="password" id="password" name="password" placeholder="Create a password" value={password} onChange={e => setPassword(e.target.value)} required />
                        <label htmlFor="passwordConfirm" className="my-1 void-black">Confirm your password</label>
                        <input type="password" id="passwordConfirm" name="passwordConfirm" placeholder="Repeat your password" value={passwordConfirm} onChange={e => setPasswordConfirm(e.target.value)} required />
                        <label className="my-2 void-black d-flex align-items-center">
                            <input type="checkbox" name="rememberMe" checked={agreement} onChange={e => setAgreement(e.target.checked)}/>
                            I agree to the Terms of Service and Privacy Policy.
                        </label>
                        <button className="nml-btn" type="submit" style={{width: "100%"}} disabled={processing}>
                            {processing ? (
                                <>Processing...</>
                            ) : (
                                <>CREATE ACCOUNT <i className="bi bi-arrow-up-right"></i></>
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
                        <a href="/login" className="nml-link-graphite">Already have an account? Sign in</a>
                    </div>
                </div>
            </section>
        </>
    );
}

export default Signup