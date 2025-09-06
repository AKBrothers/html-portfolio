import { create } from "zustand";

export type FontOption =
  | "Impact"
  | "Arial"
  | "Helvetica"
  | "Times New Roman"
  | "Comic Sans MS"
  | "Courier New";

export type EditorState = {
  selectedTemplateId?: string;
  backgroundImageUrl?: string; // either uploaded or template path
  canvasWidth: number;
  canvasHeight: number;
  topText: string;
  bottomText: string;
  fontFamily: FontOption;
  fontSize: number; // base font size, will scale with canvas
  fillColor: string;
  strokeColor: string;
  strokeWidth: number;
  isUppercase: boolean;
  set<K extends keyof EditorState>(key: K, value: EditorState[K]): void;
  resetToDefaults(): void;
};

const DEFAULTS: Pick<EditorState, "fontFamily" | "fontSize" | "fillColor" | "strokeColor" | "strokeWidth" | "isUppercase" | "topText" | "bottomText"> = {
  fontFamily: "Impact",
  fontSize: 72,
  fillColor: "#ffffff",
  strokeColor: "#000000",
  strokeWidth: 6,
  isUppercase: true,
  topText: "TOP TEXT",
  bottomText: "BOTTOM TEXT",
};

export const useEditorStore = create<EditorState>((set) => ({
  selectedTemplateId: undefined,
  backgroundImageUrl: undefined,
  canvasWidth: 1024,
  canvasHeight: 1024,
  ...DEFAULTS,
  set: (key, value) => set((prev) => ({ ...(prev as EditorState), [key]: value })),
  resetToDefaults: () => set({ ...DEFAULTS }),
}));

