import api, { unwrap } from "./axios";

export async function getTablesByRestaurant(restaurantId) {
  const { data } = await api.get(`/tables/restaurant/${restaurantId}`);
  return data.data;
}

export async function createTable(payload) {
  const res = await api.post("/tables", payload);
  return unwrap(res);
}

export async function updateTable(id, payload) {
  const res = await api.put(`/tables/${id}`, payload);
  return unwrap(res);
}

export async function deleteTable(id) {
  const { data } = await api.delete(`/tables/${id}`);
  return data;
}
