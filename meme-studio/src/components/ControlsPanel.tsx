"use client";
import { useEditorStore, FontOption } from "@/store/editor";

const FONTS: FontOption[] = [
  "Impact",
  "Arial",
  "Helvetica",
  "Times New Roman",
  "Comic Sans MS",
  "Courier New",
];

export function ControlsPanel() {
  const state = useEditorStore();

  return (
    <div className="grid gap-3">
      <div className="grid gap-1">
        <label className="text-sm">Top Text</label>
        <input
          className="border rounded px-2 py-1 bg-transparent"
          value={state.topText}
          onChange={(e) => state.set("topText", e.target.value)}
        />
      </div>
      <div className="grid gap-1">
        <label className="text-sm">Bottom Text</label>
        <input
          className="border rounded px-2 py-1 bg-transparent"
          value={state.bottomText}
          onChange={(e) => state.set("bottomText", e.target.value)}
        />
      </div>

      <div className="grid grid-cols-2 gap-2">
        <div className="grid gap-1">
          <label className="text-sm">Font</label>
          <select
            className="border rounded px-2 py-1 bg-transparent"
            value={state.fontFamily}
            onChange={(e) => state.set("fontFamily", e.target.value as FontOption)}
          >
            {FONTS.map((f) => (
              <option key={f} value={f}>{f}</option>
            ))}
          </select>
        </div>
        <div className="grid gap-1">
          <label className="text-sm">Font Size</label>
          <input
            type="number"
            className="border rounded px-2 py-1 bg-transparent"
            value={state.fontSize}
            onChange={(e) => state.set("fontSize", Number(e.target.value))}
            min={12}
            max={300}
          />
        </div>
      </div>

      <div className="grid grid-cols-2 gap-2">
        <div className="grid gap-1">
          <label className="text-sm">Fill</label>
          <input
            type="color"
            className="border rounded px-2 py-1"
            value={state.fillColor}
            onChange={(e) => state.set("fillColor", e.target.value)}
          />
        </div>
        <div className="grid gap-1">
          <label className="text-sm">Stroke</label>
          <input
            type="color"
            className="border rounded px-2 py-1"
            value={state.strokeColor}
            onChange={(e) => state.set("strokeColor", e.target.value)}
          />
        </div>
      </div>

      <div className="grid grid-cols-2 gap-2">
        <div className="grid gap-1">
          <label className="text-sm">Stroke Width</label>
          <input
            type="number"
            className="border rounded px-2 py-1 bg-transparent"
            value={state.strokeWidth}
            onChange={(e) => state.set("strokeWidth", Number(e.target.value))}
            min={0}
            max={20}
          />
        </div>
        <div className="flex items-end gap-2">
          <label className="text-sm flex items-center gap-2">
            <input
              type="checkbox"
              checked={state.isUppercase}
              onChange={(e) => state.set("isUppercase", e.target.checked)}
            />
            Uppercase
          </label>
        </div>
      </div>
    </div>
  );
}

