export interface User {
  id: string;
  username: string;
  email: string;
  role: 'officer' | 'admin';
  fullName: string;
  phone?: string;
  isActive: boolean;
  createdAt: Date;
}

export interface Village {
  id: string;
  name: string;
  district: string;
  state: string;
  coordinates: {
    lat: number;
    lng: number;
  };
  population?: number;
}

export interface LandParcel {
  id: string;
  villageId: string;
  villageName?: string;
  name: string;
  area: number;
  areaUnit: string;
  classification: 'agricultural' | 'forest' | 'grazing' | 'water_body';
  geometry: GeoJSON.Polygon;
  status: 'clear' | 'encroached' | 'under_review';
}

export interface Alert {
  id: string;
  parcelId: string;
  severity: 'high' | 'medium' | 'low';
  status: 'new' | 'reviewed' | 'valid' | 'false_positive';
  detectedAt: Date;
  description: string;
  changeArea: number;
  changePercentage: number;
}

export interface Case {
  id: string;
  parcelId: string;
  alertId?: string;
  status: 'detected' | 'under_review' | 'verified' | 'action_taken';
  title: string;
  description: string;
  assignedTo?: string;
  createdBy: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface Report {
  id: string;
  parcelId: string;
  title: string;
  status: 'draft' | 'generated';
  comparisonImages: {
    before: string;
    after: string;
  };
  notes: string;
  metrics: {
    affectedArea: number;
    changePercentage: number;
  };
  createdBy: string;
  createdAt: Date;
  downloadUrl?: string;
}
