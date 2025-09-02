import React from "react";

const LocationsPage = () => {
  return (
    <div className="flex flex-col h-full p-4">
      <h1 className="text-3xl font-bold mb-6">Locations</h1>
      <div className="flex-1 border rounded-md p-6 bg-card text-card-foreground shadow-sm">
        <p className="text-muted-foreground">
          Manage all the locations used in your screenplay here.
        </p>
      </div>
    </div>
  );
};

export default LocationsPage;