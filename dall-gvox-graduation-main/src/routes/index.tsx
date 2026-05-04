import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Presentation } from "@/components/Presentation";
import { generatePptx } from "@/lib/generatePptx";

export const Route = createFileRoute("/")({
  component: Index,
});

function Index() {
  const [isExporting, setIsExporting] = useState(false);

  const handleDownload = async () => {
    try {
      setIsExporting(true);
      await generatePptx();
    } catch (err) {
      console.error("PPTX export failed", err);
      alert("تعذّر إنشاء ملف PowerPoint. حاولي مرة أخرى.");
    } finally {
      setIsExporting(false);
    }
  };

  return <Presentation onDownloadPptx={handleDownload} isExporting={isExporting} />;
}
