import AsyncStorage from "@react-native-async-storage/async-storage";
import React, { createContext, useEffect, useState } from "react";
import { loginRequest, registerRequest } from "../services/authService";

export const AuthContext = createContext({
    token: null,
    login: (email: string, password: string) => { },
    logout: () => { },
    register: (info: any) => { },
});

export const AuthProvider = ({ children }: any) => {
    const [token, setToken] = useState<string | null>(null);
    const [user, setUser] = useState({
        birthdate: '',
        email: '',
        fullname: ''

    });

    useEffect(() => {
        loadToken();
    }, []);

    const loadToken = async () => {
        const savedToken = await AsyncStorage.getItem("token");
        if (savedToken) setToken(savedToken);
    };



    const logout = async () => {
        setToken(null);
        await AsyncStorage.removeItem("token");
    };

    const login = async (email: string, password: string) => {
        const data = await loginRequest(email, password);

        setUser({
            birthdate: data.birthdate,
            email: data.email,
            fullname: data.fullname
        });
        if (data.token) {
            setToken(data.token);
            await AsyncStorage.setItem("token", data.token);

        }
        return data;
    };

    const register = async (info: any) => {
       await registerRequest(info);
 
    };

    return (
        <AuthContext.Provider value={{ token, login, logout, register }}>
            {children}
        </AuthContext.Provider>
    );
};
