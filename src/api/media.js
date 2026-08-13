import { apiFetch } from "./client";

export async function uploadMediaFile({ token, file }) {
  const fd = new FormData();
  fd.append("file", file);

  return apiFetch("/api/media/upload", {
    token,
    method: "POST",
    body: fd
  });
}
