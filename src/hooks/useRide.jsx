import { useContext } from "react";
import { RideContext } from "../contexts/RideContext";

/**
 * useRide - Custom hook for ride state logic.
 * Provides:
 *   ride: object (current ride session state)
 *   setRide: (rideObj) => void
 *   updateRide: (patchObj) => void
 *   clearRide: () => void
 */
export default function useRide() {
  const context = useContext(RideContext);

  if (!context) {
    throw new Error("useRide must be used within a RideProvider");
  }

  return context;
}