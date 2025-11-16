export interface Location {
  id: string | number;
  name: string;
}

export type PriorityValue = 1 | 2 | 3;

export interface Incident {
  id: string | number;
  name: string;
  datetime: string;      // ISO string from the fake API
  priority: PriorityValue;
  locationId: string | number;
}

export interface FakeApi {
  getLocations(): Promise<Location[]>;
  getIncidentsByLocationId(locationId: string | number): Promise<Incident[]>;
}

const api: FakeApi;

export default api;