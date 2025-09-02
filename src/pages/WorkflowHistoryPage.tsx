import React from "react";

const WorkflowHistoryPage = () => {
  return (
    <div className="flex flex-col h-full p-4">
      <h1 className="text-3xl font-bold mb-6">Workflow History</h1>
      <div className="flex-1 border rounded-md p-6 bg-card text-card-foreground shadow-sm">
        <p className="text-muted-foreground">
          Track your editing history and workflow progress here.
        </p>
      </div>
    </div>
  );
};

export default WorkflowHistoryPage;