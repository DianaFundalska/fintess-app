"use client";

import { useState } from "react";
import { useAppContext } from "@/lib/context";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Utensils, Plus } from "lucide-react";

export default function Meals() {
  const { state, addMeal, isLoaded } = useAppContext();
  const [name, setName] = useState("");
  const [calories, setCalories] = useState("");
  const [protein, setProtein] = useState("");
  const [carbs, setCarbs] = useState("");
  const [fats, setFats] = useState("");

  if (!isLoaded) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !calories) return;

    addMeal({
      name,
      calories: parseInt(calories, 10),
      protein: parseInt(protein, 10) || 0,
      carbs: parseInt(carbs, 10) || 0,
      fats: parseInt(fats, 10) || 0,
    });

    setName("");
    setCalories("");
    setProtein("");
    setCarbs("");
    setFats("");
  };

  return (
    <div className="space-y-6 animate-in slide-in-from-bottom-4 duration-500 max-w-7xl mx-auto">
      <header className="mb-6">
        <h1 className="text-3xl font-bold flex items-center gap-2">
          <Utensils className="text-orange-500" /> Meals
        </h1>
        <p className="text-muted-foreground mt-1">Track your nutrition</p>
      </header>

      <div className="lg:grid lg:grid-cols-3 lg:gap-8 space-y-6 lg:space-y-0 relative items-start">
        <div className="lg:col-span-1 lg:sticky lg:top-8">
          <Card className="border-orange-500/20">
            <CardHeader>
              <CardTitle>Log Food</CardTitle>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-3 gap-3">
                  <div className="col-span-2">
                    <label className="text-sm font-medium mb-1 block">Food Item</label>
                    <input
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="e.g., Chicken & Rice"
                      className="w-full bg-background border rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-orange-500"
                      required
                    />
                  </div>
                  <div className="col-span-1">
                    <label className="text-sm font-medium mb-1 block">Calories</label>
                    <input
                      type="number"
                      value={calories}
                      onChange={(e) => setCalories(e.target.value)}
                      min="0"
                      placeholder="kcal"
                      className="w-full bg-background border rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-orange-500"
                      required
                    />
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-3 border-t border-border pt-4">
                  <div>
                    <label className="text-xs font-medium mb-1 block text-red-500/80">Protein (g)</label>
                    <input
                      type="number"
                      value={protein}
                      onChange={(e) => setProtein(e.target.value)}
                      min="0"
                      className="w-full bg-background border rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-red-400"
                    />
                  </div>
                  <div>
                    <label className="text-xs font-medium mb-1 block text-yellow-500/80">Carbs (g)</label>
                    <input
                      type="number"
                      value={carbs}
                      onChange={(e) => setCarbs(e.target.value)}
                      min="0"
                      className="w-full bg-background border rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-yellow-400"
                    />
                  </div>
                  <div>
                    <label className="text-xs font-medium mb-1 block text-orange-400/80">Fats (g)</label>
                    <input
                      type="number"
                      value={fats}
                      onChange={(e) => setFats(e.target.value)}
                      min="0"
                      className="w-full bg-background border rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-orange-300"
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  className="w-full bg-orange-500 text-white font-semibold rounded-md py-2 px-4 hover:bg-orange-600 transition-colors flex items-center justify-center gap-2 mt-4"
                >
                  <Plus className="w-4 h-4" /> Add Meal
                </button>
              </form>
            </CardContent>
          </Card>
        </div>

        <div className="lg:col-span-2 space-y-3">
          <h3 className="font-semibold text-lg border-b pb-2 mb-4">Recent Meals</h3>
          {state.meals.length === 0 ? (
            <p className="text-muted-foreground text-sm text-center py-6">No meals logged yet.</p>
          ) : (
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
              {state.meals.map((meal) => (
                <div key={meal.id} className="glass p-4 rounded-xl flex justify-between items-center transition-all hover:border-orange-500/40">
                  <div>
                    <h4 className="font-medium">{meal.name}</h4>
                    <div className="text-xs text-muted-foreground flex gap-2 mt-1">
                      <span>{new Date(meal.date).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
                      {meal.protein || meal.carbs || meal.fats ? (
                        <span className="flex gap-1.5 border-l pl-2">
                          {meal.protein ? <span className="text-red-400">{meal.protein}p</span> : null}
                          {meal.carbs ? <span className="text-yellow-400">{meal.carbs}c</span> : null}
                          {meal.fats ? <span className="text-orange-300">{meal.fats}f</span> : null}
                        </span>
                      ) : null}
                    </div>
                  </div>
                  <div className="font-semibold text-orange-500">
                    {meal.calories} kcal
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
