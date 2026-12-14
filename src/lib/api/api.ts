import axios from "axios";

export const api = axios.create({
    // Stesso dominio del frontend: il proxy in next.config.ts inoltra al backend.
    baseURL: "/api",
    withCredentials: true,
    headers: {
        "Content-Type": "application/json",
    },
});

let isRefreshing = false;
let failedQueue: any[] = [];

// Su questi endpoint un 401 significa credenziali errate o refresh token non valido,
// non un access token scaduto: non va tentato il refresh. Senza questa esclusione un login
// fallito chiamava /auth/refresh, e un 401 dello stesso refresh restava in coda per sempre.
const NO_REFRESH_ENDPOINTS = ["/auth/login", "/auth/refresh", "/auth/forgot-password", "/auth/reset-password"];

const isNoRefreshEndpoint = (url?: string) => {
    if (!url) return false;
    const path = url.startsWith("/") ? url : `/${url}`;
    return NO_REFRESH_ENDPOINTS.some((endpoint) => path.startsWith(endpoint));
};

const processQueue = (error: any, token: string | null = null) => {
    failedQueue.forEach((prom) => {
        if (error) {
            prom.reject(error);
        } else {
            prom.resolve(token);
        }
    });

    failedQueue = [];
};

api.interceptors.response.use(
    (response) => response,
    async (error) => {
        const originalRequest = error.config;

        if (error.response?.status === 401 && originalRequest && !originalRequest._retry && !isNoRefreshEndpoint(originalRequest.url)) {
            if (isRefreshing) {
                return new Promise(function (resolve, reject) {
                    failedQueue.push({ resolve, reject });
                })
                    .then(() => {
                        return api(originalRequest);
                    })
                    .catch((err) => {
                        return Promise.reject(err);
                    });
            }

            originalRequest._retry = true;
            isRefreshing = true;

            try {
                await api.post("/auth/refresh");
                processQueue(null);
                return api(originalRequest);
            } catch (refreshError) {
                processQueue(refreshError, null);
                if (typeof window !== "undefined" && !window.location.pathname.startsWith("/auth")) {
                    window.location.href = "/auth";
                }
                return Promise.reject(refreshError);
            } finally {
                isRefreshing = false;
            }
        }

        return Promise.reject(error);
    }
);