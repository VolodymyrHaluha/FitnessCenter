"use client";

import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Plus, Trash2, History, Dumbbell, Save } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

type Exercise = {
  id: string;
  name: string;
  sets: { reps: string; weight: string }[];
};

export default function WorkoutsPage() {
  const { toast } = useToast();
  const [exercises, setExercises] = useState<Exercise[]>([]);
  const [currentWorkout, setCurrentWorkout] = useState<Exercise[]>([]);

  const addExercise = () => {
    const newEx: Exercise = {
      id: Math.random().toString(36).substr(2, 9),
      name: "",
      sets: [{ reps: "", weight: "" }],
    };
    setCurrentWorkout([...currentWorkout, newEx]);
  };

  const removeExercise = (id: string) => {
    setCurrentWorkout(currentWorkout.filter(ex => ex.id !== id));
  };

  const addSet = (exId: string) => {
    setCurrentWorkout(currentWorkout.map(ex => 
      ex.id === exId ? { ...ex, sets: [...ex.sets, { reps: "", weight: "" }] } : ex
    ));
  };

  const updateExercise = (id: string, name: string) => {
    setCurrentWorkout(currentWorkout.map(ex => ex.id === id ? { ...ex, name } : ex));
  };

  const updateSet = (exId: string, setIdx: number, field: 'reps' | 'weight', value: string) => {
    setCurrentWorkout(currentWorkout.map(ex => {
      if (ex.id === exId) {
        const newSets = [...ex.sets];
        newSets[setIdx] = { ...newSets[setIdx], [field]: value };
        return { ...ex, sets: newSets };
      }
      return ex;
    }));
  };

  const handleSave = () => {
    if (currentWorkout.length === 0) {
      toast({ title: "Помилка", description: "Спершу додайте вправи", variant: "destructive" });
      return;
    }
    toast({ title: "Збережено!", description: "Ваше тренування було успішно записане." });
    setCurrentWorkout([]);
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8 animate-in slide-in-from-bottom-4 duration-500">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold">Журнал тренувань</h1>
        <Button onClick={addExercise} className="bg-primary text-primary-foreground">
          <Plus className="mr-2 h-4 w-4" /> Додати вправу
        </Button>
      </div>

      <Tabs defaultValue="current" className="w-full">
        <TabsList className="grid w-full grid-cols-2">
          <TabsTrigger value="current">Поточне тренування</TabsTrigger>
          <TabsTrigger value="history">Історія</TabsTrigger>
        </TabsList>
        <TabsContent value="current" className="space-y-4 pt-4">
          {currentWorkout.length === 0 ? (
            <Card className="border-dashed border-2 bg-transparent">
              <CardContent className="flex flex-col items-center justify-center py-12 text-center">
                <Dumbbell className="h-12 w-12 text-muted-foreground mb-4 opacity-20" />
                <p className="text-muted-foreground font-medium">Жодної вправи не додано</p>
                <p className="text-sm text-muted-foreground mt-1">Почніть тренування, натиснувши кнопку вище</p>
              </CardContent>
            </Card>
          ) : (
            <>
              {currentWorkout.map((ex) => (
                <Card key={ex.id} className="border-none shadow-sm">
                  <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-4">
                    <div className="flex-1 mr-4">
                      <Input 
                        placeholder="Назва вправи (напр. Присідання)" 
                        value={ex.name}
                        onChange={(e) => updateExercise(ex.id, e.target.value)}
                        className="font-semibold text-lg border-none bg-accent/50 focus-visible:ring-1"
                      />
                    </div>
                    <Button variant="ghost" size="icon" onClick={() => removeExercise(ex.id)}>
                      <Trash2 className="h-4 w-4 text-destructive" />
                    </Button>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="grid grid-cols-12 gap-2 text-xs font-medium text-muted-foreground px-2">
                      <div className="col-span-2">Підхід</div>
                      <div className="col-span-4">Вага (кг)</div>
                      <div className="col-span-4">Повторення</div>
                      <div className="col-span-2"></div>
                    </div>
                    {ex.sets.map((set, idx) => (
                      <div key={idx} className="grid grid-cols-12 gap-2 items-center">
                        <div className="col-span-2 flex justify-center font-bold text-primary">{idx + 1}</div>
                        <div className="col-span-4">
                          <Input 
                            type="number" 
                            placeholder="0" 
                            value={set.weight}
                            onChange={(e) => updateSet(ex.id, idx, 'weight', e.target.value)}
                          />
                        </div>
                        <div className="col-span-4">
                          <Input 
                            type="number" 
                            placeholder="0" 
                            value={set.reps}
                            onChange={(e) => updateSet(ex.id, idx, 'reps', e.target.value)}
                          />
                        </div>
                        <div className="col-span-2 flex justify-end">
                          <Button variant="ghost" size="icon" className="h-8 w-8">
                            <Plus className="h-4 w-4" />
                          </Button>
                        </div>
                      </div>
                    ))}
                    <Button variant="outline" size="sm" onClick={() => addSet(ex.id)} className="w-full">
                      + Додати підхід
                    </Button>
                  </CardContent>
                </Card>
              ))}
              <div className="pt-4">
                <Button onClick={handleSave} className="w-full py-6 text-lg bg-secondary text-secondary-foreground hover:bg-secondary/90">
                  <Save className="mr-2 h-5 w-5" /> Завершити та зберегти
                </Button>
              </div>
            </>
          )}
        </TabsContent>
        <TabsContent value="history" className="pt-4">
          <Card className="border-none shadow-sm">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <History className="h-5 w-5" /> Минулі тренування
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {[
                  { date: "12 Жовтня, 2023", title: "Нижня частина тіла", duration: "45 хв" },
                  { date: "10 Жовтня, 2023", title: "Кардіо", duration: "30 хв" },
                  { date: "08 Жовтня, 2023", title: "Верхня частина тіла", duration: "60 хв" },
                ].map((item, i) => (
                  <div key={i} className="flex items-center justify-between p-4 rounded-lg bg-accent/30 hover:bg-accent/50 transition-colors cursor-pointer">
                    <div>
                      <p className="font-semibold">{item.title}</p>
                      <p className="text-xs text-muted-foreground">{item.date}</p>
                    </div>
                    <p className="text-sm font-medium">{item.duration}</p>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}