import api, { unwrap } from "./axios";

export async function getCustomerDashboard() {
  const res = await api.get("/dashboard/customer");
  return unwrap(res);
}

export async function getAdminDashboard() {
  const res = await api.get("/dashboard/admin");
  return unwrap(res);
}

export async function getAnalytics() {
  const res = await api.get("/dashboard/analytics");
  return unwrap(res);
}

export async function getPopularRestaurants() {
  const res = await api.get("/dashboard/popular-restaurants");
  return unwrap(res);
}

export async function getReports() {
  const res = await api.get("/dashboard/reports");
  return unwrap(res);
}
