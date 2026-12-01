export function getDashboardLink(role?: string | null) {
  return role === "admin" ? "/dashboard/admin" : "/dashboard/customer";
}
