
import {
    createContext,
    useContext,
    useEffect,
    useState
} from "react";
import api, { logApiError } from "../api/axios";

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    // Check existing login
    const checkUser = async () => {
        try {
            const { data } = await api.get("/api/auth/me");

            if (data.success) {
                setUser(data.user);
            } else {
                setUser(null);
            }

        } catch (error) {
            if (error.response?.status !== 401) {
                logApiError("Check user request failed:", error);
            }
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
        try {
            const { data } = await api.post(
                "/api/auth/login",
                {
                    email,
                    password
                }
            );

            setUser(data.user);

            return data;
        } catch (error) {
            logApiError("Login request failed:", error);
            throw error;
        }
    };

    // Logout
    const logout = async () => {
        try {
            const { data } = await api.post("/api/auth/logout");

            setUser(null);

            return data;
        } catch (error) {
            logApiError("Logout request failed:", error);
            throw error;
        }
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
