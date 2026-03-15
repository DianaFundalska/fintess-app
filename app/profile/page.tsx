"use client";

import { useState, useEffect, useRef } from "react";
import { useAppContext } from "@/lib/context";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { User, Save, Download, Upload } from "lucide-react";

export default function Profile() {
  const { state, updateUserStats, overrideState, isLoaded } = useAppContext();
  
  const [name, setName] = useState("");
  const [weight, setWeight] = useState("");
  const [calorieGoal, setCalorieGoal] = useState("");
  const [hydrationGoal, setHydrationGoal] = useState("");
  
  // Macros
  const [proteinGoal, setProteinGoal] = useState("");
  const [carbsGoal, setCarbsGoal] = useState("");
  const [fatsGoal, setFatsGoal] = useState("");

  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isLoaded) {
      setName(state.userStats.name);
      setWeight(state.userStats.weight.toString());
      setCalorieGoal(state.userStats.dailyCalorieGoal.toString());
      setHydrationGoal(state.userStats.dailyHydrationGoal.toString());
      
      setProteinGoal(state.userStats.macroGoals?.protein?.toString() || "150");
      setCarbsGoal(state.userStats.macroGoals?.carbs?.toString() || "300");
      setFatsGoal(state.userStats.macroGoals?.fats?.toString() || "70");
    }
  }, [isLoaded, state.userStats]);

  if (!isLoaded) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    updateUserStats({
      name,
      weight: parseFloat(weight) || 0,
      dailyCalorieGoal: parseInt(calorieGoal, 10) || 2000,
      dailyHydrationGoal: parseInt(hydrationGoal, 10) || 2500,
      macroGoals: {
         protein: parseInt(proteinGoal, 10) || 150,
         carbs: parseInt(carbsGoal, 10) || 300,
         fats: parseInt(fatsGoal, 10) || 70,
      }
    });
    alert("Profile saved successfully!");
  };

  const handleExport = () => {
    const dataStr = JSON.stringify(state);
    const dataUri = 'data:application/json;charset=utf-8,'+ encodeURIComponent(dataStr);
    const exportFileDefaultName = 'gainstrack_backup.json';

    const linkElement = document.createElement('a');
    linkElement.setAttribute('href', dataUri);
    linkElement.setAttribute('download', exportFileDefaultName);
    linkElement.click();
  };

  const handleImportClick = () => {
    fileInputRef.current?.click();
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      try {
        const json = JSON.parse(event.target?.result as string);
        if (json && typeof json === "object" && json.userStats && json.workouts && json.meals) {
           overrideState(json);
           alert("Data imported successfully!");
        } else {
           alert("Invalid GainsTrack backup file.");
        }
      } catch (error) {
        alert("Error parsing backup file.");
      }
    };
    reader.readAsText(file);
    // reset input
    if (fileInputRef.current) fileInputRef.current.value = "";
  };

  return (
    <div className="space-y-6 animate-in slide-in-from-bottom-4 duration-500 max-w-7xl mx-auto">
      <header className="mb-6 flex justify-between items-start">
        <div>
          <h1 className="text-3xl font-bold flex items-center gap-2">
            <User className="text-primary" /> Profile
          </h1>
          <p className="text-muted-foreground mt-1">Manage goals & data</p>
        </div>
      </header>

      <div className="lg:grid lg:grid-cols-2 lg:gap-8 space-y-6 lg:space-y-0 relative items-start">
        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Your Information</CardTitle>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="text-sm font-medium mb-1 block">Name</label>
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full bg-background border rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
                    required
                  />
                </div>
                <div>
                  <label className="text-sm font-medium mb-1 block">Weight (kg)</label>
                  <input
                    type="number"
                    value={weight}
                    onChange={(e) => setWeight(e.target.value)}
                    step="0.1"
                    min="0"
                    className="w-full bg-background border rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
                    required
                  />
                </div>
                
                <div className="pt-4 border-t mt-4">
                  <h3 className="font-semibold mb-4 text-sm text-muted-foreground">Main Goals</h3>
                  <div className="space-y-4">
                    <div>
                      <label className="text-sm font-medium mb-1 block">Calories (kcal)</label>
                      <input
                        type="number"
                        value={calorieGoal}
                        onChange={(e) => setCalorieGoal(e.target.value)}
                        min="1000"
                        step="50"
                        className="w-full bg-background border rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-orange-500"
                        required
                      />
                    </div>
                    <div>
                      <label className="text-sm font-medium mb-1 block">Hydration (ml)</label>
                      <input
                        type="number"
                        value={hydrationGoal}
                        onChange={(e) => setHydrationGoal(e.target.value)}
                        min="500"
                        step="100"
                        className="w-full bg-background border rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                        required
                      />
                    </div>
                  </div>
                </div>

                <div className="pt-4 border-t mt-4">
                  <h3 className="font-semibold mb-4 text-sm text-muted-foreground">Macro Goals</h3>
                  <div className="grid grid-cols-3 gap-3">
                    <div>
                      <label className="text-xs font-medium mb-1 block text-red-500/80">Protein (g)</label>
                      <input
                        type="number"
                        value={proteinGoal}
                        onChange={(e) => setProteinGoal(e.target.value)}
                        min="1"
                        className="w-full bg-background border rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-red-400"
                        required
                      />
                    </div>
                    <div>
                      <label className="text-xs font-medium mb-1 block text-yellow-500/80">Carbs (g)</label>
                      <input
                        type="number"
                        value={carbsGoal}
                        onChange={(e) => setCarbsGoal(e.target.value)}
                        min="1"
                        className="w-full bg-background border rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-yellow-400"
                        required
                      />
                    </div>
                    <div>
                      <label className="text-xs font-medium mb-1 block text-orange-400/80">Fats (g)</label>
                      <input
                        type="number"
                        value={fatsGoal}
                        onChange={(e) => setFatsGoal(e.target.value)}
                        min="1"
                        className="w-full bg-background border rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-orange-300"
                        required
                      />
                    </div>
                  </div>
                </div>

                <button
                  type="submit"
                  className="w-full bg-primary text-primary-foreground font-semibold rounded-md py-2 px-4 hover:bg-primary/90 transition-colors flex items-center justify-center gap-2 mt-6"
                >
                  <Save className="w-4 h-4" /> Save Changes
                </button>
              </form>
            </CardContent>
          </Card>
        </div>

        <div className="space-y-6">
          <Card>
             <CardHeader>
               <CardTitle className="text-sm">Data Management</CardTitle>
               <CardDescription>Export your data for backup or import from a previous save.</CardDescription>
             </CardHeader>
             <CardContent>
                <div className="flex gap-3">
                   <button onClick={handleExport} className="flex-1 border bg-card hover:bg-muted text-card-foreground text-sm font-medium py-2 rounded-md flex items-center justify-center gap-2 transition-colors">
                      <Download className="w-4 h-4" /> Export
                   </button>
                   <input type="file" accept=".json" ref={fileInputRef} className="hidden" onChange={handleFileChange} />
                   <button onClick={handleImportClick} className="flex-1 border bg-card hover:bg-muted text-card-foreground text-sm font-medium py-2 rounded-md flex items-center justify-center gap-2 transition-colors">
                      <Upload className="w-4 h-4" /> Import
                   </button>
                </div>
                <p className="text-[10px] text-muted-foreground mt-3 text-center">
                   Create a backup before importing. Importing overwrites all current local data.
                </p>
             </CardContent>
          </Card>
          
          <div className="text-center pt-4">
             <p className="text-xs text-muted-foreground">GainsTrack v1.3.0 Desktop</p>
          </div>
        </div>
      </div>
      
      <div className="h-10"></div>
    </div>
  );
}
