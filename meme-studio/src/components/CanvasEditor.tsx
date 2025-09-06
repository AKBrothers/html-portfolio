"use client";
import { useCallback, useEffect, useRef, useState } from "react";
import * as fabric from "fabric";
import { useEditorStore } from "@/store/editor";
import { ensureTextObject, getCanvasInstance, updateBackgroundImage, exportCanvasToBlob } from "@/utils/canvas";
import { shareImageBlob, triggerDownload } from "@/utils/share";
import { toast } from "react-hot-toast";

export function CanvasEditor() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [canvas, setCanvas] = useState<fabric.Canvas | null>(null);

  const {
    backgroundImageUrl,
    canvasWidth,
    canvasHeight,
    topText,
    bottomText,
    fontFamily,
    fontSize,
    fillColor,
    strokeColor,
    strokeWidth,
    isUppercase,
  } = useEditorStore();

  // Initialize canvas
  useEffect(() => {
    if (!canvasRef.current) return;
    const instance = getCanvasInstance(canvasRef.current);
    setCanvas(instance);
    return () => {
      instance.dispose();
    };
  }, []);

  // Update background image and dimensions
  useEffect(() => {
    if (!canvas) return;
    if (!backgroundImageUrl) return;
    updateBackgroundImage(canvas, backgroundImageUrl, { width: canvasWidth, height: canvasHeight }).catch(() => {
      toast.error("Failed to set background image");
    });
  }, [canvas, backgroundImageUrl, canvasWidth, canvasHeight]);

  // Update texts
  useEffect(() => {
    if (!canvas) return;
    ensureTextObject(canvas, "topText", topText, {
      uppercase: isUppercase,
      fontFamily,
      fill: fillColor,
      stroke: strokeColor,
      strokeWidth,
      fontSize,
    });
  }, [canvas, topText, fontFamily, fillColor, strokeColor, strokeWidth, fontSize, isUppercase]);

  useEffect(() => {
    if (!canvas) return;
    ensureTextObject(canvas, "bottomText", bottomText, {
      uppercase: isUppercase,
      fontFamily,
      fill: fillColor,
      stroke: strokeColor,
      strokeWidth,
      fontSize,
    });
  }, [canvas, bottomText, fontFamily, fillColor, strokeColor, strokeWidth, fontSize, isUppercase]);

  const onDownload = useCallback(async () => {
    if (!canvas) return;
    const blob = await exportCanvasToBlob(canvas, 2);
    triggerDownload(blob, "meme.png");
  }, [canvas]);

  const onShare = useCallback(async () => {
    if (!canvas) return;
    const blob = await exportCanvasToBlob(canvas, 2);
    const shared = await shareImageBlob(blob, "meme.png");
    if (!shared) {
      triggerDownload(blob, "meme.png");
      toast("Sharing not supported, downloaded instead");
    }
  }, [canvas]);

  return (
    <div className="w-full flex flex-col items-center gap-3">
      <div className="w-full overflow-auto border rounded bg-black/5 dark:bg-white/5">
        <canvas ref={canvasRef} width={canvasWidth} height={canvasHeight} className="block mx-auto" />
      </div>
      <div className="flex gap-2">
        <button onClick={onDownload} className="border rounded px-3 py-1">Download</button>
        <button onClick={onShare} className="border rounded px-3 py-1">Share</button>
      </div>
    </div>
  );
}

