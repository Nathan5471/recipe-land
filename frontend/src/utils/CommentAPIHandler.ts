import axios from "axios";

const apiUrl = `${window.location.origin}/api/comment`;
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

export const createComment = async (
  recipeId: string,
  message: string,
  signal?: AbortSignal,
) => {
  const response = await api.post("/", { recipeId, message }, { signal });
  return response.data;
};

export const getComments = async (recipeId: string, signal?: AbortSignal) => {
  const response = await api.get(`/${recipeId}`, { signal });
  return response.data;
};

export const deleteComment = async (id: string, signal?: AbortSignal) => {
  const response = await api.delete(`/${id}`, { signal });
  return response.data;
};
