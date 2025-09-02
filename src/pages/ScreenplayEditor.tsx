import React, { useState } from "react";
import { ScreenplayRichTextEditor } from "@/components/screenplay-editor/ScreenplayRichTextEditor";

const ScreenplayEditor = () => {
  const [editorContent, setEditorContent] = useState("<p>INT. COFFEE SHOP - DAY</p><p>A young WRITER (30s) sips coffee, staring at a blank screen.</p><p class='character'>WRITER</p><p class='dialogue'>(to himself)</p><p class='dialogue'>Another day, another blank page.</p><p class='transition'>FADE OUT.</p>");

  const handleEditorUpdate = (content: string) => {
    setEditorContent(content);
    // In a real app, you'd save this content to a database (e.g., Supabase)
    console.log("Editor content updated:", content);
  };

  return (
    <div className="flex flex-col h-full p-4">
      <h1 className="text-3xl font-bold mb-6">Screenplay Editor</h1>
      <div className="flex-1 border rounded-md p-0 bg-card text-card-foreground shadow-sm overflow-hidden">
        <ScreenplayRichTextEditor content={editorContent} onUpdate={handleEditorUpdate} />
      </div>
    </div>
  );
};

export default ScreenplayEditor;