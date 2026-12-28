import axios from "axios";

const apiUrl = `${window.location.origin}/api/recipe`;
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

export const createRecipe = async (
  title: string,
  description: string,
  ingredients: { name: string; amount: number; unit: string }[],
  instructions: string[],
  signal?: AbortSignal,
) => {
  const response = await api.post(
    "/create",
    { title, description, ingredients, instructions },
    { signal },
  );
  return response.data;
};

export const updateRecipe = async (
  id: string,
  title: string,
  description: string,
  ingredients: { name: string; amount: number; unit: string }[],
  instructions: string[],
  signal?: AbortSignal,
) => {
  const response = await api.post(
    `/update/${id}`,
    { title, description, ingredients, instructions },
    { signal },
  );
  return response.data;
};

export const getRecentRecipes = async (signal?: AbortSignal) => {
  const response = await api.get("/recent", { signal });
  return response.data;
};

export const getPopularRecipes = async (signal?: AbortSignal) => {
  const response = await api.get("/popular", { signal });
  return response.data;
};

export const getCreatedRecipes = async (signal?: AbortSignal) => {
  const response = await api.get("/created", { signal });
  return response.data;
};

export const searchRecipes = async (query: string, signal?: AbortSignal) => {
  const response = await api.get(`/search/${query}`, { signal });
  return response.data;
};

export const getRecipe = async (id: string, signal?: AbortSignal) => {
  const response = await api.get(`/${id}`, { signal });
  return response.data;
};

export const deleteRecipe = async (id: string, signal?: AbortSignal) => {
  const response = await api.delete(`/${id}`, { signal });
  return response.data;
};
