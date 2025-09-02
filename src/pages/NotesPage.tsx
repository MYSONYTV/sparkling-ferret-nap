import React from "react";

const NotesPage = () => {
  return (
    <div className="flex flex-col h-full p-4">
      <h1 className="text-3xl font-bold mb-6">Notes</h1>
      <div className="flex-1 border rounded-md p-6 bg-card text-card-foreground shadow-sm">
        <p className="text-muted-foreground">
          Keep all your screenplay notes organized on this page.
        </p>
      </div>
    </div>
  );
};

export default NotesPage;