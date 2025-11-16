import React from "react";
import { useIncidents } from "../hooks/useIncidents";
import { useIsMobile } from "../hooks/useIsMobile";
import { IncidentsTable } from "./IncidentsTable";
import { IncidentsList } from "./IncidentsList";

export const IncidentsPage: React.FC = () => {
  const { incidents, isLoading, error } = useIncidents();
  const isMobile = useIsMobile();

  if (isLoading) {
    return <div className="status-message">Loading incidents…</div>;
  }

  if (error) {
    return <div className="status-message status-error">{error}</div>;
  }

  if (!incidents.length) {
    return <div className="status-message">No incidents found.</div>;
  }

  return (
    <div className="incidents-container">
      <h1 className="incidents-title">Incidents</h1>
      {isMobile ? (
        <IncidentsList incidents={incidents} />
      ) : (
        <IncidentsTable incidents={incidents} />
      )}
    </div>
  );
};
