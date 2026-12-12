
import {
    createContext,
    useContext,
    useEffect,
    useState
} from "react";

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    // Check existing login
    const checkUser = async () => {
        try {
            const response = await fetch(
                "http://localhost:5000/api/auth/me",
                {
                    credentials: "include"
                }
            );

            const data = await response.json();

            if (response.ok && data.success) {
                setUser(data.user);
            } else {
                setUser(null);
            }

        } catch (error) {
            console.error("Check user error:", error);
            setUser(null);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        checkUser();
    }, []);

    // Login
    const login = async (email, password) => {
        const response = await fetch(
            "http://localhost:5000/api/auth/login",
            {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                credentials: "include",
                body: JSON.stringify({
                    email,
                    password
                })
            }
        );

        const data = await response.json();

        if (!response.ok) {
            throw new Error(
                data.message || "Login failed"
            );
        }

        setUser(data.user);

        return data;
    };

    // Logout
    const logout = async () => {
        const response = await fetch(
            "http://localhost:5000/api/auth/logout",
            {
                method: "POST",
                credentials: "include"
            }
        );

        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.message || "Logout failed");
        }

        setUser(null);

        return data;
    };

    return (
        <AuthContext.Provider
            value={{
                user,
                loading,
                login,
                logout,
                checkUser
            }}
        >
            {children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => useContext(AuthContext);
