import React from "react";

const SceneDetailsPage = () => {
  return (
    <div className="flex flex-col h-full p-4">
      <h1 className="text-3xl font-bold mb-6">Scene Details</h1>
      <div className="flex-1 border rounded-md p-6 bg-card text-card-foreground shadow-sm">
        <p className="text-muted-foreground">
          View and manage your scenes here. You'll see scene numbers, day/night, interior/exterior, location, and other details.
        </p>
        {/* Placeholder for scene management UI */}
      </div>
    </div>
  );
};

export default SceneDetailsPage;