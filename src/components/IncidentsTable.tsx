import React from "react";
import type { IncidentViewModel } from "../hooks/useIncidents";
import { PriorityIcon } from "./PriorityIcon";

interface Props {
  incidents: IncidentViewModel[];
}

export const IncidentsTable: React.FC<Props> = ({ incidents }) => {
  return (
    <table className="incidents-table" aria-label="Incidents table">
      <thead>
        <tr>
          <th scope="col" />
          <th scope="col">Date &amp; Time</th>
          <th scope="col">ID</th>
          <th scope="col">Location Name</th>
          <th scope="col">Incident Name</th>
          
        </tr>
      </thead>
      <tbody>
        {incidents.map((incident) => (
          <tr key={incident.id} className="incidents-row">
            <td>
              <PriorityIcon
                priority={incident.priority}
                label={incident.priorityLabel}
              />
            </td>
            <td>{incident.dateTimeText}</td>
            <td>{incident.id}</td>
            <td>{incident.locationName}</td>
            <td>{incident.name}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
};
