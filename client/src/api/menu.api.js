import api, { unwrap } from "./axios";

export async function getMenusByRestaurant(restaurantId) {
  const { data } = await api.get(`/menus/restaurant/${restaurantId}`);
  return data.data;
}

export async function createMenu(payload) {
  const res = await api.post("/menus", payload);
  return unwrap(res);
}

export async function updateMenu(id, payload) {
  const res = await api.put(`/menus/${id}`, payload);
  return unwrap(res);
}

export async function deleteMenu(id) {
  const { data } = await api.delete(`/menus/${id}`);
  return data;
}
