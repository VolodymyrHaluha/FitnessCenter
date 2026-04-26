"use client";

import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Sparkles, Loader2, Dumbbell, Calendar, Info } from "lucide-react";
import { generateWorkoutProgram, type WorkoutProgramGeneratorOutput } from "@/ai/flows/generate-workout-program";
import { useToast } from "@/hooks/use-toast";
import { Badge } from "@/components/ui/badge";

export default function AIPlannerPage() {
  const { toast } = useToast();
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<WorkoutProgramGeneratorOutput | null>(null);

  const [formData, setFormData] = useState({
    goals: [] as string[],
    equipment: [] as string[],
    fitnessLevel: "середній" as "початківець" | "середній" | "просунутий",
  });

  const goalsOptions = ["набір м'язової маси", "схуднення", "збільшення витривалості", "гнучкість", "сила"];
  const equipmentOptions = ["гантелі", "штанги", "тренажери", "власна вага", "резинки"];

  const handleToggle = (type: 'goals' | 'equipment', value: string) => {
    setFormData(prev => ({
      ...prev,
      [type]: prev[type].includes(value) 
        ? prev[type].filter(i => i !== value) 
        : [...prev[type], value]
    }));
  };

  const handleSubmit = async () => {
    if (formData.goals.length === 0) {
      toast({ title: "Виберіть цілі", description: "Оберіть хоча б одну ціль тренувань", variant: "destructive" });
      return;
    }
    
    setLoading(true);
    setResult(null);
    try {
      const output = await generateWorkoutProgram({
        goals: formData.goals,
        equipment: formData.equipment.length > 0 ? formData.equipment : ["власна вага"],
        fitnessLevel: formData.fitnessLevel,
      });
      setResult(output);
      toast({ title: "Програма готова!", description: "ШІ розробив для вас оптимальний план." });
    } catch (error) {
      toast({ title: "Помилка", description: "Не вдалося згенерувати програму. Спробуйте пізніше.", variant: "destructive" });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
      <div className="space-y-2">
        <h1 className="text-4xl font-black flex items-center gap-3 neon-text">
          <Sparkles className="h-10 w-10 text-primary" /> ШІ ПЛАНУВАЛЬНИК
        </h1>
        <p className="text-muted-foreground text-lg">Створи свою ідеальну програму в один клік.</p>
      </div>

      {!result ? (
        <Card className="glass neon-border border-none bg-card/40 overflow-hidden">
          <CardHeader className="border-b border-white/5 pb-8">
            <CardTitle className="text-2xl font-bold">Налаштування параметрів</CardTitle>
            <CardDescription>Заповніть анкету для максимальної точності ШІ</CardDescription>
          </CardHeader>
          <CardContent className="space-y-10 pt-8">
            <div className="space-y-6">
              <Label className="text-xl font-bold flex items-center gap-2">
                <div className="w-2 h-6 bg-primary rounded-full" /> Які ваші цілі?
              </Label>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {goalsOptions.map(goal => (
                  <div key={goal} className="group flex items-center space-x-3 p-4 border border-white/5 rounded-2xl hover:border-primary/50 hover:bg-primary/5 transition-all cursor-pointer" onClick={() => handleToggle('goals', goal)}>
                    <Checkbox id={goal} checked={formData.goals.includes(goal)} className="border-primary" />
                    <label htmlFor={goal} className="text-sm font-bold uppercase tracking-wider cursor-pointer flex-1 group-hover:text-primary transition-colors">
                      {goal}
                    </label>
                  </div>
                ))}
              </div>
            </div>

            <div className="space-y-6">
              <Label className="text-xl font-bold flex items-center gap-2">
                <div className="w-2 h-6 bg-secondary rounded-full" /> Доступне обладнання
              </Label>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {equipmentOptions.map(eq => (
                  <div key={eq} className="group flex items-center space-x-3 p-4 border border-white/5 rounded-2xl hover:border-secondary/50 hover:bg-secondary/5 transition-all cursor-pointer" onClick={() => handleToggle('equipment', eq)}>
                    <Checkbox id={eq} checked={formData.equipment.includes(eq)} className="border-secondary" />
                    <label htmlFor={eq} className="text-sm font-bold uppercase tracking-wider cursor-pointer flex-1 group-hover:text-secondary transition-colors">
                      {eq}
                    </label>
                  </div>
                ))}
              </div>
            </div>

            <div className="space-y-6">
              <Label className="text-xl font-bold flex items-center gap-2">
                <div className="w-2 h-6 bg-white/20 rounded-full" /> Рівень підготовки
              </Label>
              <RadioGroup value={formData.fitnessLevel} onValueChange={(v) => setFormData(prev => ({ ...prev, fitnessLevel: v as any }))} className="flex flex-col sm:flex-row gap-4">
                {["початківець", "середній", "просунутий"].map(level => (
                  <div key={level} className="flex items-center space-x-3 p-4 border border-white/5 rounded-2xl hover:bg-white/5 transition-all flex-1 cursor-pointer">
                    <RadioGroupItem value={level} id={level} className="border-primary" />
                    <Label htmlFor={level} className="text-sm font-bold uppercase tracking-widest cursor-pointer flex-1">{level}</Label>
                  </div>
                ))}
              </RadioGroup>
            </div>

            <Button 
              onClick={handleSubmit} 
              disabled={loading} 
              className="w-full py-8 text-xl font-black uppercase tracking-widest bg-primary hover:bg-primary/80 shadow-[0_0_30px_rgba(0,255,255,0.3)] hover:scale-[1.02] transition-all"
            >
              {loading ? (
                <>
                  <Loader2 className="mr-3 h-6 w-6 animate-spin" /> Аналіз даних...
                </>
              ) : (
                <>
                  <Sparkles className="mr-3 h-6 w-6" /> Сгенерувати План
                </>
              )}
            </Button>
          </CardContent>
        </Card>
      ) : (
        <div className="space-y-8 animate-in zoom-in duration-500">
          <Card className="glass neon-border border-none bg-card/40 overflow-hidden">
            <div className="bg-primary h-2 w-full shadow-[0_0_15px_rgba(0,255,255,0.8)]" />
            <CardHeader className="bg-white/5 py-10">
              <div className="flex flex-col md:flex-row justify-between items-start gap-4">
                <div className="space-y-3">
                  <Badge className="bg-secondary text-white font-bold px-4 py-1">ШІ ГЕНЕРАЦІЯ</Badge>
                  <CardTitle className="text-4xl font-black neon-text">{result.programName}</CardTitle>
                </div>
                <div className="flex items-center gap-3 px-6 py-3 rounded-2xl bg-primary/20 border border-primary/30 text-primary font-black text-xl">
                  <Calendar className="h-6 w-6" /> {result.durationWeeks} ТИЖНІ
                </div>
              </div>
              <CardDescription className="text-lg mt-6 leading-relaxed text-foreground/80">{result.introduction}</CardDescription>
            </CardHeader>
            <CardContent className="pt-10 space-y-12">
              <div className="space-y-10">
                {result.dailyWorkouts.map((day, idx) => (
                  <div key={idx} className="space-y-6 border-l-4 border-primary/30 pl-8 relative">
                    <div className="absolute left-[-10px] top-0 h-5 w-5 rounded-full bg-primary shadow-[0_0_10px_rgba(0,255,255,0.8)]" />
                    <div className="flex flex-col sm:flex-row sm:items-center gap-4">
                      <h3 className="text-2xl font-black text-primary uppercase italic">{day.day}</h3>
                      <div className="hidden sm:block w-2 h-2 rounded-full bg-white/20" />
                      <p className="text-xl font-bold text-muted-foreground">{day.focus}</p>
                    </div>
                    <div className="grid gap-4">
                      {day.exercises.map((ex, exIdx) => (
                        <Card key={exIdx} className="bg-white/5 border-none hover:bg-white/10 transition-all border-l-4 border-l-transparent hover:border-l-primary group">
                          <CardContent className="p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
                            <div className="space-y-3">
                              <p className="font-black text-xl group-hover:text-primary transition-colors">{ex.name}</p>
                              <div className="flex flex-wrap gap-3">
                                <Badge variant="outline" className="border-primary/50 text-primary font-bold">{ex.sets} СЕТИ</Badge>
                                <Badge variant="outline" className="border-secondary/50 text-secondary font-bold">{ex.reps} ПОВТОРЕНЬ</Badge>
                              </div>
                            </div>
                            <div className="sm:text-right border-l sm:border-l-0 sm:border-r border-white/10 sm:pr-6 pl-4 sm:pl-0">
                              <p className="text-[10px] text-muted-foreground font-black uppercase tracking-widest mb-2">Навантаження</p>
                              <p className="text-sm font-bold italic">{ex.weightInstruction}</p>
                            </div>
                          </CardContent>
                          {ex.notes && (
                            <div className="bg-black/20 px-6 py-3 border-t border-white/5">
                              <p className="text-xs italic text-muted-foreground flex items-center gap-2">
                                <Info className="h-3 w-3 text-primary" /> {ex.notes}
                              </p>
                            </div>
                          )}
                        </Card>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
              <Card className="neon-border-secondary border-none bg-secondary/10 p-8 rounded-3xl">
                <h4 className="font-black text-2xl mb-4 flex items-center gap-3 neon-text-secondary">
                  <Sparkles className="h-7 w-7" /> ПОРАДИ ТРЕНЕРА
                </h4>
                <p className="text-lg opacity-90 leading-relaxed italic">{result.conclusion}</p>
              </Card>
              <Button variant="ghost" className="w-full py-8 text-muted-foreground hover:text-white hover:bg-white/5 font-bold uppercase tracking-widest" onClick={() => setResult(null)}>
                Згенерувати інший план
              </Button>
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  );
}