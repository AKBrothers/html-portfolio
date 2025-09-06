export async function shareImageBlob(blob: Blob, filename = "meme.png"): Promise<boolean> {
  type ShareWithFiles = Navigator & { canShare?: (data: ShareData) => boolean; share?: (data: ShareData) => Promise<void> };
  const nav = typeof navigator !== "undefined" ? (navigator as ShareWithFiles) : undefined;
  try {
    const file = new File([blob], filename, { type: blob.type });
    const data: ShareData = { files: [file], title: "My Meme" } as ShareData;
    if (nav?.canShare && nav?.canShare(data) && typeof nav.share === "function") {
      await nav.share(data);
      return true;
    }
  } catch {
    // ignore and fall back
  }
  return false;
}

export function triggerDownload(blob: Blob, filename = "meme.png") {
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  URL.revokeObjectURL(url);
}

