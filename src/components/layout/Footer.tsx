import React from "react";
import { MadeWithDyad } from "../made-with-dyad";
import { Button } from "@/components/ui/button";
import { Save } from "lucide-react";

export function Footer() {
  // Placeholder states for dynamic content
  const wordCount = 1234;
  const pageCount = 12;
  const isFreeUser = true;
  const lastSaved = "2 minutes ago";
  const autoSaveStatus = "Auto-saving...";

  const handleManualSave = () => {
    console.log("Manual save triggered!");
    // Implement actual save logic here
  };

  return (
    <footer className="sticky bottom-0 z-40 w-full border-t bg-background p-4 text-sm text-muted-foreground">
      <div className="container flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <span>Words: {wordCount}</span>
          <span>Pages: {pageCount}</span>
          {isFreeUser && (
            <span className="text-orange-500">
              (Free user: {10 - pageCount} pages remaining)
            </span>
          )}
        </div>
        <div className="flex items-center space-x-4">
          <span>Last saved: {lastSaved}</span>
          <span>{autoSaveStatus}</span>
          <Button variant="outline" size="sm" onClick={handleManualSave}>
            <Save className="h-4 w-4 mr-2" />
            Save Now
          </Button>
        </div>
        <MadeWithDyad />
      </div>
    </footer>
  );
}