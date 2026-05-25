import { defineStore } from "pinia";

// *********************************************************************************

const JWT_SAVE_KEY = "WANX-EXAMPLE-TOKEN";
let JWT: string | null = null;

const saveToken = (jwt: string) => {
    JWT = null;
    localStorage.setItem(JWT_SAVE_KEY, jwt);
};

const loadToken = () => {
    if (JWT) return JWT;
    JWT = localStorage.getItem(JWT_SAVE_KEY);
    return JWT;
};

const removeToken = () => {
    JWT = null;
    localStorage.removeItem(JWT_SAVE_KEY);
};

// *********************************************************************************

type IAuthStatus = "authenticated" | "unauthenticated" | "authenticating";

export const useAuthStore = defineStore("auth", {
    state: () => ({
        token: "",
        status: "unauthenticated" as IAuthStatus,
    }),
    getters: {
        /**
         * true 已登录
         */
        isAuthenticated: (state) => state.status === "authenticated",
    },
    actions: {
        setToken(token: string) {
            this.token = token;
            saveToken(token);
        },
        loadToken() {
            const token = loadToken();
            if (token) {
                this.token = token;
            } else {
                this.status = "unauthenticated";
            }
        },
        clearToken() {
            this.token = "";
            removeToken();
        },

        authenticating() {
            this.status = "authenticating";
        },

        loginSuccess(token: string) {
            this.setToken(token);
            this.status = "authenticated";
        },

        logout() {
            this.clearToken();
            this.status = "unauthenticated";
        },
    },
});

export type AuthStore = ReturnType<typeof useAuthStore>;
