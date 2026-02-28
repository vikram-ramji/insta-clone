import axios from "axios";

const api = axios.create({
  baseURL: "http://localhost:3000/api/users",
  withCredentials: true,
});

export const getUsers = async () => {
  const response = await api.get("/");
  return response.data;
};

export const followUser = async (userId) => {
  const response = await api.post(`/follow/${userId}`);
  return response.data;
};

export const unfollowUser = async (userId) => {
  const response = await api.post(`/unfollow/${userId}`);
  return response.data;
};
