export function getRedirectPath(fallback = "/dashboard") {
  const redirectTo = new URLSearchParams(window.location.search).get("redirect");

  // only allow paths on this site, never a full URL to another website
  if (redirectTo && redirectTo.startsWith("/") && !redirectTo.startsWith("//")) {
    return redirectTo;
  }
  return fallback;
}
