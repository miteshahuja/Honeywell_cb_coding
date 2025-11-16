import React from "react";
import type { IncidentViewModel } from "../hooks/useIncidents";
import { PriorityIcon } from "./PriorityIcon";

interface Props {
  incidents: IncidentViewModel[];
}

export const IncidentsList: React.FC<Props> = ({ incidents }) => {
  return (
    <ul className="incidents-list" aria-label="Incidents list">
      {incidents.map((incident) => (
        <li key={incident.id} className="incidents-list-item">
          <div className="incidents-list-inner">
            <div className="incidents-list-icon">
              <PriorityIcon
                priority={incident.priority}
                label={incident.priorityLabel}
              />
            </div>

            <div className="incidents-list-content">
              <div className="incidents-list-datetime">
                {incident.dateTimeText}
              </div>

              <div className="incidents-list-location">
                {incident.locationName}
              </div>

              <div className="incidents-list-title">{incident.name}</div>
            </div>
          </div>
        </li>
      ))}
    </ul>
  );
};
