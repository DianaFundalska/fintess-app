"use client";

import { useAppContext } from "@/lib/context";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ProgressRing } from "@/components/ui/progress-ring";
import { ThemeToggle } from "@/components/ui/theme-toggle";
import { Activity, Droplets, Flame, Beef, Wheat, Droplet } from "lucide-react";
import { BarChart, Bar, ResponsiveContainer, Tooltip, XAxis } from "recharts";

export default function Dashboard() {
  const { state, addHydration, isLoaded } = useAppContext();
  const { userStats, workouts, meals } = state;

  if (!isLoaded) return null;

  // --- Calculations ---
  const todayStr = new Date().toDateString();

  // Daily totals
  const todayMeals = meals.filter((m) => new Date(m.date).toDateString() === todayStr);
  const totalCalories = todayMeals.reduce((sum, meal) => sum + meal.calories, 0);
  const totalProtein = todayMeals.reduce((sum, meal) => sum + (meal.protein || 0), 0);
  const totalCarbs = todayMeals.reduce((sum, meal) => sum + (meal.carbs || 0), 0);
  const totalFats = todayMeals.reduce((sum, meal) => sum + (meal.fats || 0), 0);

  const calorieProgress = userStats.dailyCalorieGoal > 0 ? (totalCalories / userStats.dailyCalorieGoal) * 100 : 0;
  const hydrationProgress = userStats.dailyHydrationGoal > 0 ? (userStats.hydration / userStats.dailyHydrationGoal) * 100 : 0;

  // Macro progress calculations
  const pProgress = userStats.macroGoals?.protein > 0 ? Math.min((totalProtein / userStats.macroGoals.protein), 1) * 100 : 0;
  const cProgress = userStats.macroGoals?.carbs > 0 ? Math.min((totalCarbs / userStats.macroGoals.carbs), 1) * 100 : 0;
  const fProgress = userStats.macroGoals?.fats > 0 ? Math.min((totalFats / userStats.macroGoals.fats), 1) * 100 : 0;

  // Weekly Activity (last 7 days volume)
  const last7Days = Array.from({ length: 7 }).map((_, i) => {
    const d = new Date();
    d.setDate(d.getDate() - (6 - i));
    return d.toDateString();
  });

  const chartData = last7Days.map((dateStr) => {
    const dayWorkouts = workouts.filter((w) => new Date(w.date).toDateString() === dateStr);
    const volume = dayWorkouts.reduce((sum, w) => sum + w.sets * w.reps * w.weight, 0);
    const dateObj = new Date(dateStr);
    return {
      day: dateObj.toLocaleDateString('en-US', { weekday: 'short' }),
      volume: volume
    };
  });

  // Custom tooltip for dark mode
  const CustomTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-card border border-border p-2 rounded-md shadow-lg text-xs">
          <p className="font-semibold">{label}</p>
          <p className="text-accent">{`${payload[0].value} kg`}</p>
        </div>
      );
    }
    return null;
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-500 max-w-7xl mx-auto">
      <header className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">GainsTrack</h1>
          <p className="text-muted-foreground mt-1">Welcome back, {userStats.name}</p>
        </div>
        <ThemeToggle />
      </header>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
        {/* Calories Card */}
        <Card className="flex flex-col items-center justify-center p-4 text-center md:col-span-1">
          <CardHeader className="p-0 mb-4 flex flex-row items-center gap-2">
            <Flame className="w-4 h-4 text-orange-500" />
            <CardTitle className="text-sm">Calories</CardTitle>
          </CardHeader>
          <ProgressRing
            value={calorieProgress}
            label={totalCalories.toString()}
            sublabel={`/ ${userStats.dailyCalorieGoal}`}
            color="text-orange-500"
            size={120}
            strokeWidth={10}
          />
        </Card>

        {/* Hydration Card */}
        <Card className="flex flex-col items-center justify-center p-4 text-center relative md:col-span-1">
          <CardHeader className="p-0 mb-4 flex flex-row items-center gap-2">
            <Droplets className="w-4 h-4 text-blue-500" />
            <CardTitle className="text-sm">Hydration</CardTitle>
          </CardHeader>
          <ProgressRing
            value={hydrationProgress}
            label={`${userStats.hydration}ml`}
            sublabel={`/ ${userStats.dailyHydrationGoal}ml`}
            color="text-blue-500"
            size={120}
            strokeWidth={10}
          />
          <div className="absolute top-2 right-2 flex flex-col gap-1">
             <button onClick={() => addHydration(250)} className="bg-card border shadow-sm rounded-full w-6 h-6 flex items-center justify-center hover:bg-muted" aria-label="Add 250ml water">
                <span className="text-xs font-bold leading-none">+</span>
             </button>
          </div>
        </Card>

        {/* Macros Section */}
        <Card className="col-span-2 md:col-span-2 flex flex-col justify-center">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Daily Macros</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-1">
              <div className="flex justify-between text-xs text-muted-foreground">
                <span className="flex items-center gap-1"><Beef className="w-3 h-3 text-red-400" /> Protein</span>
                <span>{totalProtein} / {userStats.macroGoals?.protein || 0}g</span>
              </div>
              <div className="h-2 w-full bg-muted rounded-full overflow-hidden">
                 <div className="h-full bg-red-400 transition-all" style={{ width: `${pProgress}%` }} />
              </div>
            </div>
            <div className="space-y-1">
              <div className="flex justify-between text-xs text-muted-foreground">
                <span className="flex items-center gap-1"><Wheat className="w-3 h-3 text-yellow-400" /> Carbs</span>
                <span>{totalCarbs} / {userStats.macroGoals?.carbs || 0}g</span>
              </div>
              <div className="h-2 w-full bg-muted rounded-full overflow-hidden">
                 <div className="h-full bg-yellow-400 transition-all" style={{ width: `${cProgress}%` }} />
              </div>
            </div>
            <div className="space-y-1">
              <div className="flex justify-between text-xs text-muted-foreground">
                <span className="flex items-center gap-1"><Droplet className="w-3 h-3 text-orange-300" /> Fats</span>
                <span>{totalFats} / {userStats.macroGoals?.fats || 0}g</span>
              </div>
              <div className="h-2 w-full bg-muted rounded-full overflow-hidden">
                 <div className="h-full bg-orange-300 transition-all" style={{ width: `${fProgress}%` }} />
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Weekly Activity Volume Chart */}
        <Card className="col-span-2 md:col-span-4">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
             <div>
              <CardTitle className="text-sm font-medium">Weekly Volume Trends</CardTitle>
              <p className="text-[10px] text-muted-foreground mt-0.5">Trailing 7 Days</p>
             </div>
            <Activity className="h-4 w-4 text-accent" />
          </CardHeader>
          <CardContent>
            <div className="h-[200px] w-full mt-2">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={chartData} margin={{ top: 0, right: 0, left: 0, bottom: 0 }}>
                  <Tooltip content={<CustomTooltip />} cursor={{ fill: 'var(--muted)', opacity: 0.4 }} />
                  <Bar 
                    dataKey="volume" 
                    fill="var(--accent)" 
                    radius={[4, 4, 0, 0]} 
                    animationDuration={1500}
                    maxBarSize={60}
                  />
                  <XAxis 
                     dataKey="day" 
                     axisLine={false} 
                     tickLine={false} 
                     tick={{ fontSize: 12, fill: 'var(--muted-foreground)' }} 
                     dy={10}
                  />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>
      </div>
      
    </div>
  );
}
