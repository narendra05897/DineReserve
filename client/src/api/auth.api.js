import api, { setAccessToken } from "./axios";

export async function registerUser(payload) {
  const { data } = await api.post("/auth/register", payload);
  if (data?.data?.accessToken) setAccessToken(data.data.accessToken);
  return data.data;
}

export async function loginUser(payload) {
  const { data } = await api.post("/auth/login", payload);
  if (data?.data?.accessToken) setAccessToken(data.data.accessToken);
  return data.data;
}

export async function logoutUser() {
  await api.post("/auth/logout");
  setAccessToken(null);
}

export async function fetchProfile() {
  const { data } = await api.get("/auth/me");
  return data.user;
}

export async function updateProfile(payload) {
  const { data } = await api.put("/auth/profile", payload);
  return data.user;
}
