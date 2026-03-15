export type Workout = {
  id: string;
  name: string;
  muscleGroup: string;
  sets: number;
  reps: number;
  weight: number;
  date: string;
};

export type Meal = {
  id: string;
  name: string;
  calories: number;
  protein?: number;
  carbs?: number;
  fats?: number;
  date: string;
};

export type UserStats = {
  name: string;
  weight: number;
  dailyCalorieGoal: number;
  dailyHydrationGoal: number; // in ml
  hydration: number; // current ml
  macroGoals: {
    protein: number;
    carbs: number;
    fats: number;
  };
};

export type AppState = {
  userStats: UserStats;
  workouts: Workout[];
  meals: Meal[];
};
