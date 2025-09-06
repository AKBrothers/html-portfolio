"use client";
import Image from "next/image";
import { memeTemplates } from "@/lib/templates";
import { useEditorStore } from "@/store/editor";
import clsx from "classnames";

export function TemplatePicker() {
  const selectedTemplateId = useEditorStore((s) => s.selectedTemplateId);
  const set = useEditorStore((s) => s.set);

  return (
    <div className="flex gap-3 overflow-x-auto py-2">
      {memeTemplates.map((t) => (
        <button
          key={t.id}
          type="button"
          onClick={() => {
            set("selectedTemplateId", t.id);
            set("backgroundImageUrl", t.imagePath);
            set("canvasWidth", t.width);
            set("canvasHeight", t.height);
          }}
          className={clsx(
            "flex-shrink-0 border rounded-md p-1 hover:opacity-90 transition",
            selectedTemplateId === t.id ? "border-foreground" : "border-black/20 dark:border-white/20"
          )}
        >
          <div className="text-xs text-center mb-1">{t.name}</div>
          <Image src={t.imagePath} alt={t.name} width={120} height={80} className="rounded" />
        </button>
      ))}
    </div>
  );
}

