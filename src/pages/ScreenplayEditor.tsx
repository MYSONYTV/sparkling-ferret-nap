import React from "react";

const ScreenplayEditor = () => {
  return (
    <div className="flex flex-col h-full p-4">
      <h1 className="text-3xl font-bold mb-6">Screenplay Editor</h1>
      <div className="flex-1 border rounded-md p-6 bg-card text-card-foreground shadow-sm">
        <p className="text-muted-foreground">
          This is where you will write your screenplay.
          More features like formatting, multi-language support, and auto-save will be added here.
        </p>
        {/* Placeholder for the actual editor */}
        <textarea
          className="w-full h-full mt-4 p-4 border rounded-md resize-none focus:outline-none focus:ring-2 focus:ring-primary bg-background text-foreground"
          placeholder="Start writing your masterpiece..."
        ></textarea>
      </div>
    </div>
  );
};

export default ScreenplayEditor;