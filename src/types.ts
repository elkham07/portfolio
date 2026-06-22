export interface CleaningCalculatorState {
  bedrooms: number;
  bathrooms: number;
  frequency: "one-time" | "weekly" | "bi-weekly" | "monthly";
  serviceType: "standard" | "deep" | "move-out";
  extras: {
    insideFridge: boolean;
    insideOven: boolean;
    insideCabinets: boolean;
    windows: boolean;
    deepWash: boolean;
  };
}

export interface ContactSubmission {
  email: string;
  businessLink: string;
}
