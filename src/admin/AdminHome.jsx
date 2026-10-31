import { useState, useEffect } from "react";

function AdminHome() {
    document.title = "Admin Panel | VOID Admin";

    const [domain, setDomain] = useState("");
    const [username,setUsername] = useState("");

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
        fetch(`${domain}/VOIDMerch/is_admin.php`, { credentials: "include" })
            .then(response => response.json())
            .then(data => {
                if (data.success) {
                    setUsername(data.username);
                }
            })
            .catch(console.error);
    }, [domain]);

    return (
        <section className="py-4">
            <div className="container">
                <h1 className="void-black">Welcome to the admin panel {username}!</h1>
                <p className="void-black">Manage your online shop and products here!</p>
            </div>
        </section>
    );
}

export default AdminHome