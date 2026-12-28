export function navigateTo(href: string, external = false) {
  if (typeof window === "undefined") {
    return;
  }

  if (external) {
    window.open(href, "_blank", "noopener,noreferrer");
    return;
  }

  window.location.assign(href);
}
