import React from "react";

const ProjectNavigatorPage = () => {
  return (
    <div className="flex flex-col h-full p-4">
      <h1 className="text-3xl font-bold mb-6">Project Navigator</h1>
      <div className="flex-1 border rounded-md p-6 bg-card text-card-foreground shadow-sm">
        <p className="text-muted-foreground">
          This page will allow you to navigate through your projects and files.
        </p>
      </div>
    </div>
  );
};

export default ProjectNavigatorPage;