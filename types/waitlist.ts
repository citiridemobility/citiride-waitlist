export const WAITLIST_CATEGORIES = ["Driver", "Rider"] as const;
export const DRIVER_VEHICLE_ACCESS_OPTIONS = [
  "own_vehicle",
  "partner_vehicle",
] as const;

export type WaitlistCategory = (typeof WAITLIST_CATEGORIES)[number];
export type DriverVehicleAccess =
  (typeof DRIVER_VEHICLE_ACCESS_OPTIONS)[number];

export type WaitlistEntryPayload = {
  category: WaitlistCategory;
  firstName: string;
  lastName: string;
  city: string;
  state: string;
  email: string;
  whatsappPhone: string;
  vehicleAccess?: DriverVehicleAccess;
  referralCode?: string;
};

export type WaitlistApiResponse = {
  entry?: {
    category: WaitlistCategory;
    createdAt: string;
    id: string;
    referralCode: string;
  };
  message: string;
  referralCode?: string;
};
