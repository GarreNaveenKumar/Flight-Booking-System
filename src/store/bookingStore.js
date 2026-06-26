// src/store/bookingStore.js
import { create } from "zustand";

export const useBookingStore = create((set) => ({
  searchParams: {},
  selectedFlight: null,
  selectedHotel: null,
  passengers: [],

  setSearchParams: (params) => set({ searchParams: params }),
  setSelectedFlight: (flight) => set({ selectedFlight: flight }),
  setSelectedHotel: (hotel) => set({ selectedHotel: hotel }),
  addPassenger: (passenger) =>
    set((state) => ({ passengers: [...state.passengers, passenger] })),
  clearBooking: () =>
    set({ selectedFlight: null, selectedHotel: null, passengers: [] }),
}));