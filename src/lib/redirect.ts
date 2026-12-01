
export function getRedirectPath() {
  const redirectTo = new URLSearchParams(window.location.search).get("redirect");

  if (redirectTo && redirectTo.startsWith("/") && !redirectTo.startsWith("//")) {
    return redirectTo;
  }
  return "/";
}
