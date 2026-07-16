import api, { unwrap } from "./axios";

export async function getFavorites() {
  const { data } = await api.get("/favorites");
  return data.data;
}

export async function addFavorite(restaurantId) {
  const res = await api.post(`/favorites/${restaurantId}`);
  return unwrap(res);
}

export async function removeFavorite(restaurantId) {
  const { data } = await api.delete(`/favorites/${restaurantId}`);
  return data;
}
