import api from "./axios";

export async function getNotifications() {
  const { data } = await api.get("/notifications");
  return data.data;
}

export async function markNotificationRead(id) {
  const { data } = await api.put(`/notifications/${id}/read`);
  return data;
}
