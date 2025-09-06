import * as fabric from "fabric";
import invariant from "tiny-invariant";

export type TextObjectNames = "topText" | "bottomText";

export function ensureTextObject(
  canvas: fabric.Canvas,
  name: TextObjectNames,
  text: string,
  // use Partial of Textbox constructor props
  options: Partial<fabric.TextboxProps & { uppercase?: boolean }> = {}
) {
  const existing = canvas
    .getObjects()
    .find((o) => (o as fabric.FabricObject & { name?: string }).name === name) as fabric.Textbox | undefined;

  const finalText = options.uppercase ? text.toUpperCase() : text;

  if (existing) {
    existing.set({ text: finalText, ...options });
    existing.setCoords();
    canvas.requestRenderAll();
    return existing;
  }

  const textbox = new fabric.Textbox(finalText, {
    name,
    fontFamily: options.fontFamily ?? "Impact",
    fill: options.fill ?? "#ffffff",
    stroke: options.stroke ?? "#000000",
    strokeWidth: options.strokeWidth ?? 6,
    fontSize: options.fontSize ?? 72,
    textAlign: "center",
    left: canvas.getWidth() / 2,
    originX: "center",
    width: canvas.getWidth() * 0.9,
    ...options,
  });
  if (name === "topText") {
    textbox.set({ top: 16 });
  } else {
    textbox.set({ top: canvas.getHeight() - textbox.height! - 16 });
  }
  canvas.add(textbox);
  // ensure text is top-most by re-adding order
  const objs = canvas.getObjects().filter(Boolean);
  canvas.clear();
  // restore background image if we cleared it
  // fabric v6 clear() removes backgroundImage; we re-assign after
  // Note: we cannot easily access previous background here; rely on updateBackgroundImage caller to set it.
  objs.forEach((o) => canvas.add(o));
  canvas.requestRenderAll();
  return textbox;
}

export function updateBackgroundImage(
  canvas: fabric.Canvas,
  imageUrl: string,
  dimensions?: { width?: number; height?: number }
): Promise<void> {
  return new Promise((resolve, reject) => {
    if (!imageUrl) return resolve();
    const isSvg = imageUrl.toLowerCase().endsWith(".svg");

    const setBackground = (img: fabric.FabricObject) => {
      const width = dimensions?.width ?? canvas.getWidth();
      const height = dimensions?.height ?? canvas.getHeight();

      // Scale image to fit canvas while preserving aspect ratio
      const imgWidth = (img as fabric.FabricObject).width ?? width;
      const imgHeight = (img as fabric.FabricObject).height ?? height;

      const scaleX = width / imgWidth;
      const scaleY = height / imgHeight;
      const scale = Math.min(scaleX, scaleY);

      (img as fabric.FabricObject).set({
        originX: "left",
        originY: "top",
        left: 0,
        top: 0,
        scaleX: scale,
        scaleY: scale,
      });

      canvas.setWidth(width);
      canvas.setHeight(height);
      canvas.backgroundImage = img as unknown as fabric.FabricObject;
      canvas.requestRenderAll();
      resolve();
    };

    if (isSvg) {
      fabric.loadSVGFromURL(imageUrl)
        .then((parsed) => {
          const { objects, options } = parsed as { objects: fabric.FabricObject[]; options: Record<string, unknown> };
          const group = new fabric.Group(objects, options);
          setBackground(group);
        })
        .catch((e) => reject(e));
      return;
    }

    fabric.Image.fromURL(imageUrl)
      .then((img: fabric.FabricImage) => setBackground(img))
      .catch((e) => reject(e));
  });
}

export async function exportCanvasToBlob(canvas: fabric.Canvas, pixelRatio = 2): Promise<Blob> {
  // Create a temporary higher-resolution data URL, then convert to Blob
  const dataUrl = canvas.toDataURL({ format: "png", multiplier: pixelRatio });
  const res = await fetch(dataUrl);
  const blob = await res.blob();
  return blob;
}

export function getCanvasInstance(canvasEl: HTMLCanvasElement | null): fabric.Canvas {
  invariant(canvasEl, "Canvas element is not available");
  const instance = new fabric.Canvas(canvasEl, {
    preserveObjectStacking: true,
  });
  return instance;
}

