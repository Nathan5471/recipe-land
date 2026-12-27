import axios from "axios";

const apiUrl = `${window.location.origin}/api/auth`;
const api = axios.create({
  baseURL: apiUrl,
  withCredentials: true,
});

api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (axios.isCancel(error)) {
      return Promise.reject("Axios request cancelled");
    }

    return Promise.reject(
      error.response ? error.response.data : { message: "Network Error" },
    );
  },
);

export const signup = async (
  username: string,
  password: string,
  signal?: AbortSignal,
) => {
  const response = await api.post(
    "/signup",
    { username, password },
    { signal },
  );
  return response.data;
};

export const login = async (
  username: string,
  password: string,
  signal?: AbortSignal,
) => {
  const response = await api.post("/login", { username, password }, { signal });
  return response.data;
};

export const updateUsername = async (
  username: string,
  signal?: AbortSignal,
) => {
  const response = await api.post("/update/username", { username }, { signal });
  return response.data;
};

export const updatePassword = async (
  password: string,
  signal?: AbortSignal,
) => {
  const response = await api.post("/update/password", { password }, { signal });
  return response.data;
};

export const logout = async (signal?: AbortSignal) => {
  const response = await api.post("/logout", {}, { signal });
  return response.data;
};

export const getMe = async (signal?: AbortSignal) => {
  const response = await api.get("/me", { signal });
  return response.data;
};
