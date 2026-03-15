"use client";

import { useState, useEffect } from "react";
import { AppState, Meal, UserStats, Workout } from "../types";
import { INITIAL_STATE } from "../constants";

export function useAppState() {
  const [state, setState] = useState<AppState>(INITIAL_STATE);
  const [isLoaded, setIsLoaded] = useState(false);

  // Load from local storage on mount
  useEffect(() => {
    const savedState = localStorage.getItem("gainsTrackState");
    if (savedState) {
      try {
        const parsed = JSON.parse(savedState);
        // Merge with INITIAL_STATE to ensure new properties (like macroGoals) exist even for old users
        setState({
          userStats: { ...INITIAL_STATE.userStats, ...parsed.userStats },
          workouts: parsed.workouts || [],
          meals: parsed.meals || [],
        });
      } catch (error) {
        console.error("Failed to parse state from local storage", error);
      }
    }
    setIsLoaded(true);
  }, []);

  // Save to local storage on state change
  useEffect(() => {
    if (isLoaded) {
      localStorage.setItem("gainsTrackState", JSON.stringify(state));
    }
  }, [state, isLoaded]);

  const addWorkout = (workoutData: Omit<Workout, "id" | "date">) => {
    const newWorkout: Workout = {
      ...workoutData,
      id: crypto.randomUUID(),
      date: new Date().toISOString(),
    };
    setState((prev) => ({
      ...prev,
      workouts: [newWorkout, ...prev.workouts],
    }));
  };

  const addMeal = (mealData: Omit<Meal, "id" | "date">) => {
    const newMeal: Meal = {
      ...mealData,
      id: crypto.randomUUID(),
      date: new Date().toISOString(),
    };
    setState((prev) => ({
      ...prev,
      meals: [newMeal, ...prev.meals],
    }));
  };

  const updateUserStats = (newStats: Partial<UserStats>) => {
    setState((prev) => ({
      ...prev,
      userStats: { ...prev.userStats, ...newStats },
    }));
  };

  const addHydration = (amount: number) => {
    setState((prev) => ({
      ...prev,
      userStats: {
        ...prev.userStats,
        hydration: prev.userStats.hydration + amount,
      },
    }));
  };

  const overrideState = (newState: AppState) => {
    setState(newState);
  };

  return {
    state,
    isLoaded,
    addWorkout,
    addMeal,
    updateUserStats,
    addHydration,
    overrideState,
  };
}
