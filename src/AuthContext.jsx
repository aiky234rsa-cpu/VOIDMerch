import { createContext, useContext, useEffect, useState } from "react";

const AuthContext = createContext();

export function AuthProvider({ children }) {
    const [domain, setDomain] = useState("");

    const [isSignedIn, setIsSignedIn] = useState(false);
    const [userId, setUserId] = useState(0);
    const [username, setUsername] = useState("");
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetch("/domain.json")
            .then((response => response.json()))
            .then((data) => setDomain(data.domain_url))
            .catch(console.error)
    },[]);

    useEffect(() => {
        if (!domain) return;
        fetch(
            `${domain}/VOIDMerch/me.php`, {
            credentials: "include"
        }
        )
            .then(response => response.json())
            .then(data => {
                if (data.success) {
                    setIsSignedIn(true);
                    setUserId(data.user.id);
                    setUsername(data.user.username);
                } else {
                    setIsSignedIn(false);
                    setUserId(0);
                    setUsername("");
                    // console.log("Authentication check:", data.message);
                }
            })
            .catch(error => console.error(error))
            .finally(() => setLoading(false));
    }, [domain]);

    return (
        <AuthContext.Provider value={{ isSignedIn, setIsSignedIn, userId, setUserId, username, setUsername, loading }}>
            {children}
        </AuthContext.Provider>
    );
}

export function useAuth() {
    return useContext(AuthContext);
}