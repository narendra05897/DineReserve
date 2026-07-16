import api, { unwrap } from "./axios";

export async function getRestaurants(params = {}) {
  const { data } = await api.get("/restaurants", { params });
  return {
    items: data.data,
    total: data.total,
    currentPage: data.currentPage,
    totalPages: data.totalPages,
  };
}

export async function getRestaurantById(id) {
  const res = await api.get(`/restaurants/${id}`);
  return unwrap(res);
}

export async function createRestaurant(payload) {
  const res = await api.post("/restaurants", payload);
  return unwrap(res);
}

export async function updateRestaurant(id, payload) {
  const res = await api.put(`/restaurants/${id}`, payload);
  return unwrap(res);
}

export async function deleteRestaurant(id) {
  const { data } = await api.delete(`/restaurants/${id}`);
  return data;
}

export async function uploadRestaurantImage(id, file) {
  const formData = new FormData();
  formData.append("image", file);
  const res = await api.post(`/restaurants/${id}/upload`, formData, {
    headers: { "Content-Type": "multipart/form-data" },
  });
  return unwrap(res);
}
