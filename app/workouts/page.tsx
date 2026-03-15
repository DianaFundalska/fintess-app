"use client";

import { useState } from "react";
import { useAppContext } from "@/lib/context";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Dumbbell, Plus, Timer, Pause, Play, RotateCcw } from "lucide-react";
import { MUSCLE_GROUPS, MuscleGroup } from "@/lib/constants";
import { useRestTimer } from "@/lib/hooks/useRestTimer";
import { cn } from "@/lib/utils";

export default function Workouts() {
  const { state, addWorkout, isLoaded } = useAppContext();
  const [name, setName] = useState("");
  const [muscleGroup, setMuscleGroup] = useState<MuscleGroup>(MUSCLE_GROUPS[0]);
  const [sets, setSets] = useState("");
  const [reps, setReps] = useState("");
  const [weight, setWeight] = useState("");

  const {
    formattedTime,
    isActive,
    timeLeft,
    startTimer,
    pauseTimer,
    resumeTimer,
    stopTimer,
  } = useRestTimer(90);

  if (!isLoaded) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !sets || !reps || !weight) return;

    addWorkout({
      name,
      muscleGroup,
      sets: parseInt(sets, 10),
      reps: parseInt(reps, 10),
      weight: parseFloat(weight),
    });

    setName("");
    setSets("");
    setReps("");
    setWeight("");
    
    // Auto-start rest timer
    startTimer(90);
  };

  return (
    <div className="space-y-6 animate-in slide-in-from-bottom-4 duration-500 max-w-7xl mx-auto">
      <header className="mb-6 flex justify-between items-start">
        <div>
          <h1 className="text-3xl font-bold flex items-center gap-2">
            <Dumbbell className="text-accent" /> Workouts
          </h1>
          <p className="text-muted-foreground mt-1">Log your exercises</p>
        </div>

        {/* Rest Timer Widget */}
        <div className={cn(
          "flex items-center gap-2 bg-card border rounded-full px-3 py-1.5 shadow-sm transition-all",
          isActive ? "border-accent text-accent" : (timeLeft > 0 ? "border-yellow-500 text-yellow-500" : "text-muted-foreground border-transparent")
        )}>
          <Timer className="w-4 h-4" />
          <span className="font-mono text-sm font-semibold w-11 text-center">{formattedTime}</span>
          {timeLeft > 0 && (
            <div className="flex items-center border-l pl-2 gap-1 border-current">
              {isActive ? (
                <button onClick={pauseTimer}><Pause className="w-3.5 h-3.5" /></button>
              ) : (
                <button onClick={resumeTimer}><Play className="w-3.5 h-3.5" /></button>
              )}
              <button onClick={stopTimer}><RotateCcw className="w-3.5 h-3.5" /></button>
            </div>
          )}
          {timeLeft === 0 && (
             <button onClick={() => startTimer(90)} className="text-xs hover:text-foreground border-l pl-2 border-border ml-1">90s</button>
          )}
        </div>
      </header>

      <div className="lg:grid lg:grid-cols-3 lg:gap-8 space-y-6 lg:space-y-0 relative items-start">
        <div className="lg:col-span-1 lg:sticky lg:top-8">
          <Card className="border-accent/20">
            <CardHeader>
              <CardTitle>Add Exercise</CardTitle>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-2 gap-3">
                  <div className="col-span-1">
                    <label className="text-sm font-medium mb-1 block">Exercise Name</label>
                    <input
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="e.g., Bench Press"
                      className="w-full bg-background border rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-accent"
                      required
                    />
                  </div>
                  <div className="col-span-1">
                    <label className="text-sm font-medium mb-1 block">Muscle Group</label>
                    <select
                      value={muscleGroup}
                      onChange={(e) => setMuscleGroup(e.target.value as MuscleGroup)}
                      className="w-full bg-background border rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-accent"
                      required
                    >
                      {MUSCLE_GROUPS.map(mg => (
                        <option key={mg} value={mg}>{mg}</option>
                      ))}
                    </select>
                  </div>
                </div>
                <div className="grid grid-cols-3 gap-3">
                  <div>
                    <label className="text-sm font-medium mb-1 block">Sets</label>
                    <input
                      type="number"
                      value={sets}
                      onChange={(e) => setSets(e.target.value)}
                      min="1"
                      className="w-full bg-background border rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-accent"
                      required
                    />
                  </div>
                  <div>
                    <label className="text-sm font-medium mb-1 block">Reps</label>
                    <input
                      type="number"
                      value={reps}
                      onChange={(e) => setReps(e.target.value)}
                      min="1"
                      className="w-full bg-background border rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-accent"
                      required
                    />
                  </div>
                  <div>
                    <label className="text-sm font-medium mb-1 block">Weight (kg)</label>
                    <input
                      type="number"
                      value={weight}
                      onChange={(e) => setWeight(e.target.value)}
                      min="0"
                      step="0.5"
                      className="w-full bg-background border rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-accent"
                      required
                    />
                  </div>
                </div>
                <button
                  type="submit"
                  className="w-full bg-accent text-accent-foreground font-semibold rounded-md py-2 px-4 hover:bg-accent/90 transition-colors flex items-center justify-center gap-2"
                >
                  <Plus className="w-4 h-4" /> Log Set & Rest (90s)
                </button>
              </form>
            </CardContent>
          </Card>
        </div>

        <div className="lg:col-span-2 space-y-3">
          <h3 className="font-semibold text-lg border-b pb-2 mb-4">Recent History</h3>
          {state.workouts.length === 0 ? (
            <p className="text-muted-foreground text-sm text-center py-6">No workouts logged yet.</p>
          ) : (
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
              {state.workouts.map((workout) => (
                <div key={workout.id} className="glass p-4 rounded-xl flex justify-between items-center transition-all hover:border-accent/40">
                  <div>
                    <h4 className="font-medium flex flex-wrap items-center gap-2">
                      {workout.name} 
                      <span className="text-[10px] bg-muted px-2 py-0.5 rounded-full border">{workout.muscleGroup}</span>
                    </h4>
                    <p className="text-xs text-muted-foreground mt-1">
                      {new Date(workout.date).toLocaleDateString()}
                    </p>
                  </div>
                  <div className="text-right whitespace-nowrap pl-2">
                    <div className="font-semibold">
                      {workout.sets} × {workout.reps}
                    </div>
                    <div className="text-sm text-accent">{workout.weight} kg</div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
      
      <div className="h-10"></div>
    </div>
  );
}
