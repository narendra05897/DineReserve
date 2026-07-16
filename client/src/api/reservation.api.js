import api, { unwrap } from "./axios";

export async function createReservation(payload) {
  const res = await api.post("/reservations", payload);
  return unwrap(res);
}

export async function getMyReservations() {
  const { data } = await api.get("/reservations/my");
  return data.data;
}

export async function getReservationById(id) {
  const res = await api.get(`/reservations/${id}`);
  return unwrap(res);
}

export async function getReservationQR(id) {
  const res = await api.get(`/reservations/${id}/qr`);
  return unwrap(res);
}

export async function cancelReservation(id) {
  const { data } = await api.put(`/reservations/${id}/cancel`);
  return data;
}

export async function getAllReservations() {
  const { data } = await api.get("/reservations");
  return data.data;
}

export async function checkInReservation(reservationId) {
  const res = await api.patch(
    `/reservations/checkin/${reservationId}`
  );
  return unwrap(res);
}