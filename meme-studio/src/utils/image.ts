export function uniqueFilename(originalName: string): string {
  const timestamp = Date.now();
  const safeName = originalName.toLowerCase().replace(/[^a-z0-9\.\-]+/g, "-");
  return `${timestamp}-${safeName}`;
}

export function isImageFile(file: File | Blob & { name?: string }): boolean {
  const type = (file as File).type || "";
  return type.startsWith("image/");
}

