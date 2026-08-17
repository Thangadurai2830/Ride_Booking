import React, { createContext, useContext, useState } from "react";

// Create and export the RideContext
export const RideContext = createContext();

/**
 * useRide
 * Custom hook to access ride context easily.
 */
export function useRide() {
  return useContext(RideContext);
}

/**
 * RideProvider
 * Wrap your app with this provider to share current ride/session info.
 *
 * Provides:
 *   ride: {
 *     status: "idle" | "searching" | "confirmed" | "ongoing" | "completed" | "cancelled",
 *     pickup: { address, lat, lng },
 *     drop: { address, lat, lng },
 *     rideType: string,
 *     fare: number,
 *     driver: object,
 *     vehicle: object,
 *     eta: number,
 *     ...etc
 *   }
 *   setRide: (rideObj) => void
 *   updateRide: (patchObj) => void
 *   clearRide: () => void
 */
const initialRideState = {
  status: "idle",
  pickup: null,
  drop: null,
  rideType: "standard",
  fare: 0,
  driver: null,
  vehicle: null,
  eta: null,
};

export function RideProvider({ children }) {
  const [ride, setRideState] = useState(initialRideState);

  // Set whole ride object
  const setRide = (rideObj) => {
    setRideState({ ...initialRideState, ...rideObj });
  };

  // Patch ride object
  const updateRide = (patchObj) => {
    setRideState((prev) => ({ ...prev, ...patchObj }));
  };

  // Clear ride session
  const clearRide = () => {
    setRideState(initialRideState);
  };

  return (
    <RideContext.Provider
      value={{
        ride,
        setRide,
        updateRide,
        clearRide,
      }}
    >
      {children}
    </RideContext.Provider>
  );
}