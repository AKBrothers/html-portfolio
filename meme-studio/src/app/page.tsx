import dynamic from "next/dynamic";
import { TemplatePicker } from "@/components/TemplatePicker";
import { UploadDropzone } from "@/components/UploadDropzone";
import { ControlsPanel } from "@/components/ControlsPanel";
import { Toaster } from "react-hot-toast";

const CanvasEditor = dynamic(() => import("@/components/CanvasEditor").then(m => m.CanvasEditor), { ssr: false });

export default function Home() {
  return (
    <div className="min-h-screen p-4 sm:p-8">
      <Toaster position="top-right" />
      <div className="max-w-6xl mx-auto grid gap-6 md:grid-cols-[1fr_320px]">
        <div className="grid gap-4">
          <TemplatePicker />
          <UploadDropzone />
          <CanvasEditor />
        </div>
        <aside className="border rounded p-4 h-max sticky top-4">
          <h2 className="font-semibold mb-3">Controls</h2>
          <ControlsPanel />
        </aside>
      </div>
    </div>
  );
}
