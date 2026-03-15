"use client";

import { useAppContext } from "@/lib/context";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { PieChart as PieChartIcon, Activity, Flame } from "lucide-react";
import { 
  PieChart, Pie, Cell, ResponsiveContainer, Tooltip as RechartsTooltip, Legend,
  AreaChart, Area, XAxis, YAxis, CartesianGrid, LineChart, Line
} from "recharts";

export default function Analytics() {
  const { state, isLoaded } = useAppContext();
  const { workouts, meals, userStats } = state;

  if (!isLoaded) return null;

  // --- 1. Muscle Group Distribution (Pie Chart) ---
  const muscleGroupCount: Record<string, number> = {};
  workouts.forEach(w => {
    muscleGroupCount[w.muscleGroup] = (muscleGroupCount[w.muscleGroup] || 0) + 1;
  });

  const pieData = Object.keys(muscleGroupCount).map(key => ({
    name: key,
    value: muscleGroupCount[key]
  })).sort((a, b) => b.value - a.value);

  // Colors for Pie Chart slices
  const COLORS = ['#84cc16', '#3b82f6', '#f59e0b', '#ef4444', '#8b5cf6', '#14b8a6', '#f43f5e'];

  // --- 2. Calories Timeline (Area Chart) - Last 7 Days ---
  const last7Days = Array.from({ length: 7 }).map((_, i) => {
    const d = new Date();
    d.setDate(d.getDate() - (6 - i));
    return d.toDateString();
  });

  const caloriesData = last7Days.map(dateStr => {
    const dayMeals = meals.filter(m => new Date(m.date).toDateString() === dateStr);
    const consumed = dayMeals.reduce((sum, m) => sum + m.calories, 0);
    const dateObj = new Date(dateStr);
    return {
      date: dateObj.toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
      Consumed: consumed,
      Goal: userStats.dailyCalorieGoal
    };
  });

  // --- 3. Lifting Volume Trends (Line Chart) - Last 7 Days ---
  const volumeData = last7Days.map(dateStr => {
    const dayWorkouts = workouts.filter(w => new Date(w.date).toDateString() === dateStr);
    const volume = dayWorkouts.reduce((sum, w) => sum + (w.sets * w.reps * w.weight), 0);
    const dateObj = new Date(dateStr);
    return {
      date: dateObj.toLocaleDateString('en-US', { weekday: 'short' }),
      Volume: volume
    };
  });

  // Custom tooltips
  const PieTooltip = ({ active, payload }: any) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-card border border-border p-2 rounded-md shadow-lg text-xs">
          <p className="font-semibold">{`${payload[0].name}: ${payload[0].value} sets`}</p>
        </div>
      );
    }
    return null;
  };

  const AreaTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-card border border-border p-3 rounded-md shadow-lg text-xs space-y-1">
          <p className="font-semibold mb-1">{label}</p>
          <p className="text-orange-500">Consumed: {payload[0]?.value} kcal</p>
          <p className="text-muted-foreground">Goal: {payload[1]?.value} kcal</p>
        </div>
      );
    }
    return null;
  };

  const LineTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-card border border-border p-2 rounded-md shadow-lg text-xs">
          <p className="font-semibold">{label}</p>
          <p className="text-accent">Volume: {payload[0].value} kg</p>
        </div>
      );
    }
    return null;
  };

  return (
    <div className="space-y-6 animate-in slide-in-from-bottom-4 duration-500 max-w-7xl mx-auto">
      <header className="mb-8">
        <h1 className="text-3xl font-bold flex items-center gap-2">
          <PieChartIcon className="text-purple-500" /> Analytics
        </h1>
        <p className="text-muted-foreground mt-1">Deep dive into your progress</p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {/* Muscle Group Distribution */}
        <Card className="flex flex-col">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Muscle Focus</CardTitle>
            <CardDescription className="text-xs">Distribution of logged sets</CardDescription>
          </CardHeader>
          <CardContent className="flex-1">
            {pieData.length > 0 ? (
               <div className="h-[250px] w-full">
                 <ResponsiveContainer width="100%" height="100%">
                   <PieChart>
                     <Pie
                       data={pieData}
                       cx="50%"
                       cy="50%"
                       innerRadius={60}
                       outerRadius={80}
                       paddingAngle={5}
                       dataKey="value"
                       stroke="none"
                     >
                       {pieData.map((entry, index) => (
                         <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                       ))}
                     </Pie>
                     <RechartsTooltip content={<PieTooltip />} />
                     <Legend verticalAlign="bottom" height={36} iconType="circle" wrapperStyle={{ fontSize: '10px' }} />
                   </PieChart>
                 </ResponsiveContainer>
               </div>
            ) : (
               <p className="text-muted-foreground text-sm text-center py-10">No workout data available.</p>
            )}
          </CardContent>
        </Card>

        {/* Calories Over Time */}
        <Card className="flex flex-col">
          <CardHeader className="pb-2 flex flex-row items-center justify-between">
             <div>
               <CardTitle className="text-sm font-medium">Caloric Intake</CardTitle>
               <CardDescription className="text-xs">Last 7 Days vs Goal</CardDescription>
             </div>
             <Flame className="w-4 h-4 text-orange-500" />
          </CardHeader>
          <CardContent className="flex-1">
            <div className="h-[250px] w-full mt-4 -ml-4">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={caloriesData} margin={{ top: 5, right: 0, left: 0, bottom: 0 }}>
                  <defs>
                    <linearGradient id="colorConsumed" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#f97316" stopOpacity={0.3}/>
                      <stop offset="95%" stopColor="#f97316" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="var(--border)" />
                  <XAxis dataKey="date" axisLine={false} tickLine={false} tick={{ fontSize: 10, fill: 'var(--muted-foreground)' }} dy={10} />
                  <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 10, fill: 'var(--muted-foreground)' }} />
                  <RechartsTooltip content={<AreaTooltip />} cursor={{ stroke: 'var(--muted)', strokeWidth: 2, strokeDasharray: '5 5' }} />
                  <Area type="monotone" dataKey="Consumed" stroke="#f97316" strokeWidth={2} fillOpacity={1} fill="url(#colorConsumed)" />
                  <Area type="monotone" dataKey="Goal" stroke="var(--muted-foreground)" strokeDasharray="5 5" fill="none" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        {/* Volume Trend */}
        <Card className="flex flex-col md:col-span-2 lg:col-span-1">
          <CardHeader className="pb-2 flex flex-row items-center justify-between">
             <div>
               <CardTitle className="text-sm font-medium">Volume Trend</CardTitle>
               <CardDescription className="text-xs">Total weight lifted (kg)</CardDescription>
             </div>
             <Activity className="w-4 h-4 text-accent" />
          </CardHeader>
          <CardContent className="flex-1">
            <div className="h-[250px] w-full mt-4 -ml-4">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={volumeData} margin={{ top: 5, right: 0, left: 0, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="var(--border)" />
                  <XAxis dataKey="date" axisLine={false} tickLine={false} tick={{ fontSize: 10, fill: 'var(--muted-foreground)' }} dy={10} />
                  <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 10, fill: 'var(--muted-foreground)' }} />
                  <RechartsTooltip content={<LineTooltip />} cursor={{ stroke: 'var(--muted)', strokeWidth: 2, strokeDasharray: '5 5' }} />
                  <Line type="monotone" dataKey="Volume" stroke="var(--accent)" strokeWidth={3} dot={{ r: 4, fill: "var(--background)", strokeWidth: 2 }} activeDot={{ r: 6 }} />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>
      </div>

    </div>
  );
}
