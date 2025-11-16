import { useEffect, useState } from "react";
import fakeApi from "../js/fake-api";

const { getLocations, getIncidentsByLocationId } = fakeApi;

export type PriorityValue = 1 | 2 | 3;

export interface RawIncident {
  id: string | number;
  name: string;
  datetime: string; // from API
  priority: PriorityValue;
  locationId: string | number;
}

export interface Location {
  id: string | number;
  name: string;
}

export interface IncidentViewModel {
  id: string;
  name: string;
  dateTime: Date;
  dateTimeText: string;
  priority: PriorityValue;
  priorityLabel: string;
  locationName: string;
}

const PRIORITY_LABELS: Record<PriorityValue, string> = {
  1: "High",
  2: "Medium",
  3: "Low",
};

export function formatPriority(priority: PriorityValue): string {
  return PRIORITY_LABELS[priority];
}

interface UseIncidentsResult {
  incidents: IncidentViewModel[];
  isLoading: boolean;
  error: string | null;
}

export function useIncidents(): UseIncidentsResult {
  const [incidents, setIncidents] = useState<IncidentViewModel[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let isCancelled = false;

    async function load() {
      try {
        setIsLoading(true);
        setError(null);

        const locations: Location[] = await getLocations();

        // Map for quick lookup
        const locationById = new Map<string | number, Location>();
        locations.forEach((loc) => locationById.set(loc.id, loc));

        // Fetch incidents for all locations in parallel
        const incidentArrays = await Promise.all(
          locations.map((loc) => getIncidentsByLocationId(loc.id))
        );

        // Flatten
        const allRawIncidents: RawIncident[] = incidentArrays.flat();

        const uniqueById = new Map<string | number, RawIncident>();
        for (const inc of allRawIncidents) {
          if (!uniqueById.has(inc.id)) {
            uniqueById.set(inc.id, inc);
          }
        }

        // Transform to view models
        const viewModels: IncidentViewModel[] = Array.from(
          uniqueById.values()
        ).map((inc) => {
          const location = locationById.get(inc.locationId);
          const parsed = new Date(inc.datetime);
          const isValid = !Number.isNaN(parsed.getTime());

          const dateTimeText = isValid
            ? parsed.toLocaleString("en-US", {
                year: "numeric",
                month: "numeric",
                day: "numeric",
                hour: "numeric",
                minute: "numeric",
                second: "numeric",
              })
            : inc.datetime || "Unknown";
          return {
            id: String(inc.id),
            name: inc.name,
            dateTime: parsed,
            dateTimeText,
            priority: inc.priority,
            priorityLabel: formatPriority(inc.priority),
            locationName: location ? location.name : "Unknown",
          };
        });

        //Sort priority asc, then date desc
        viewModels.sort((a, b) => {
          if (a.priority !== b.priority) {
            return a.priority - b.priority; // 1=High, 3=Low
          }
          return b.dateTime.getTime() - a.dateTime.getTime(); // latest first
        });

        if (!isCancelled) {
          setIncidents(viewModels);
        }
      } catch (err: unknown) {
        if (!isCancelled) {
          if (err instanceof Error) {
            setError(err.message);
          } else if (typeof err === "string") {
            setError(err);
          } else {
            setError("Failed to load incidents");
          }
        }
      } finally {
        if (!isCancelled) {
          setIsLoading(false);
        }
      }
    }

    load();

    return () => {
      isCancelled = true;
    };
  }, []);

  return { incidents, isLoading, error };
}
