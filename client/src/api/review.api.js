import api, { unwrap } from "./axios";

export async function getRestaurantReviews(restaurantId) {
  const { data } = await api.get(`/reviews/restaurant/${restaurantId}`);
  return data.data;
}

export async function createReview(payload) {
  const res = await api.post("/reviews", payload);
  return unwrap(res);
}

export async function deleteReview(id) {
  const { data } = await api.delete(`/reviews/${id}`);
  return data;
}
