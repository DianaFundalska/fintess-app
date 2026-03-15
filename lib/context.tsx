"use client";

import React, { createContext, useContext } from "react";
import { AppState, Meal, UserStats, Workout } from "./types";
import { useAppState } from "./hooks/useAppState";

type AppContextType = {
  state: AppState;
  addWorkout: (workout: Omit<Workout, "id" | "date">) => void;
  addMeal: (meal: Omit<Meal, "id" | "date">) => void;
  updateUserStats: (stats: Partial<UserStats>) => void;
  addHydration: (amount: number) => void;
  overrideState: (newState: AppState) => void;
  isLoaded: boolean;
};

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider = ({ children }: { children: React.ReactNode }) => {
  const appState = useAppState();

  return (
    <AppContext.Provider value={appState}>
      {children}
    </AppContext.Provider>
  );
};

export const useAppContext = () => {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error("useAppContext must be used within an AppProvider");
  }
  return context;
};
