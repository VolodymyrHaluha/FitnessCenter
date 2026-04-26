"use client";

import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Search, Filter, Info, ChevronRight } from "lucide-react";
import Image from "next/image";
import { PlaceHolderImages } from "@/lib/placeholder-images";

const exercises = [
  { 
    id: "squats", 
    name: "Присідання зі штангою", 
    category: "Ноги", 
    level: "Початківець", 
    imageId: "ex-squats",
    description: "Базова вправа для розвитку м'язів ніг та сідниць." 
  },
  { 
    id: "pushups", 
    name: "Віджимання", 
    category: "Груди", 
    level: "Початківець", 
    imageId: "ex-pushups",
    description: "Ефективна вправа з власною вагою для грудей та трицепсів." 
  },
  { 
    id: "deadlift", 
    name: "Станова тяга", 
    category: "Спина", 
    level: "Просунутий", 
    imageId: "ex-deadlift",
    description: "Потужна вправа для всієї задньої ланцюга м'язів." 
  },
  { 
    id: "running", 
    name: "Біг на вулиці", 
    category: "Кардіо", 
    level: "Початківець", 
    imageId: "ex-running",
    description: "Найкращий спосіб покращити витривалість та спалити калорії." 
  },
];

export default function LibraryPage() {
  const getImageUrl = (id: string) => {
    return PlaceHolderImages.find(img => img.id === id)?.imageUrl || "https://picsum.photos/seed/fitness/400/300";
  };

  const getImageHint = (id: string) => {
    return PlaceHolderImages.find(img => img.id === id)?.imageHint || "fitness exercise";
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <h1 className="text-3xl font-bold">Бібліотека вправ</h1>
        <div className="relative w-full sm:w-72">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input placeholder="Шукати вправу..." className="pl-10" />
        </div>
      </div>

      <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
        {["Всі", "Ноги", "Груди", "Спина", "Руки", "Кардіо", "Прес"].map(cat => (
          <Badge 
            key={cat} 
            variant={cat === "Всі" ? "default" : "outline"} 
            className="px-4 py-1.5 cursor-pointer hover:bg-primary hover:text-primary-foreground transition-colors"
          >
            {cat}
          </Badge>
        ))}
      </div>

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {exercises.map((ex) => (
          <Card key={ex.id} className="overflow-hidden border-none shadow-sm group cursor-pointer hover:shadow-md transition-shadow">
            <div className="relative h-48 w-full overflow-hidden">
              <Image 
                src={getImageUrl(ex.imageId)} 
                alt={ex.name} 
                fill 
                className="object-cover transition-transform group-hover:scale-105"
                data-ai-hint={getImageHint(ex.imageId)}
              />
              <div className="absolute top-2 right-2">
                <Badge className="bg-black/50 backdrop-blur-sm border-none">{ex.level}</Badge>
              </div>
            </div>
            <CardHeader className="p-4 pb-2">
              <CardTitle className="text-lg leading-tight group-hover:text-primary transition-colors">{ex.name}</CardTitle>
              <CardDescription>{ex.category}</CardDescription>
            </CardHeader>
            <CardContent className="p-4 pt-0 space-y-4">
              <p className="text-sm text-muted-foreground line-clamp-2">{ex.description}</p>
              <div className="flex items-center text-primary text-sm font-bold pt-2 border-t">
                Детальніше <ChevronRight className="h-4 w-4 ml-1" />
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}