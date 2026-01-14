export function extractTextFromHtml(html: string): string {
  if (typeof window === "undefined") {
    return html.replace(/<[^>]+>/g, "").trim();
  }

  const div = document.createElement("div");
  div.innerHTML = html;
  return div.textContent?.replace(/\s+/g, " ").trim() ?? "";
}
