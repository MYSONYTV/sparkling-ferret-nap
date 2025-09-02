import React from "react";

const CharacterDetailsPage = () => {
  return (
    <div className="flex flex-col h-full p-4">
      <h1 className="text-3xl font-bold mb-6">Character Details</h1>
      <div className="flex-1 border rounded-md p-6 bg-card text-card-foreground shadow-sm">
        <p className="text-muted-foreground">
          Manage your characters here. You'll be able to add age, description, preferred casting, and see their scenes and dialogue.
        </p>
        {/* Placeholder for character management UI */}
      </div>
    </div>
  );
};

export default CharacterDetailsPage;