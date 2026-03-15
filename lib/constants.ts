export const DEFAULT_USER_STATS = {
  name: "Guest",
  weight: 75,
  dailyCalorieGoal: 2500,
  dailyHydrationGoal: 3000,
  hydration: 0,
  macroGoals: {
    protein: 150,
    carbs: 300,
    fats: 70,
  },
};

export const INITIAL_STATE = {
  userStats: DEFAULT_USER_STATS,
  workouts: [],
  meals: [],
};

export const MUSCLE_GROUPS = [
  "Chest",
  "Back",
  "Legs",
  "Shoulders",
  "Arms",
  "Core",
  "Full Body",
  "Cardio",
] as const;

export type MuscleGroup = typeof MUSCLE_GROUPS[number];
