import { create } from "zustand";
import { immer } from "zustand/middleware/immer";
import { locations } from "../constants";

const DEFAULT_LOCATION = locations.work;

const useLocationStore = create(immer((set) => ({
    activeLocation: DEFAULT_LOCATION,
    locationHistory: [],


    setActiveLocation: (location) => set((state) => {
        state.activeLocation = location;
    }),

    resetActiveLocation: () => set((state) => {
        state.activeLocation = DEFAULT_LOCATION;
    }),

    resetLocationHistory: () => set((state) => {
        state.locationHistory = [];
    }),

    addLocationToHistory: (location) => set((state) => {
        state.locationHistory.push(location);
    }),

    popLocationFromHistory: () => set((state) => {
        state.locationHistory.pop();
    }),

    setLocationHistory: (locationHistory) => set((state) => {
        state.locationHistory = locationHistory;
    }),

})))

export default useLocationStore;