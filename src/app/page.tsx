"use client";

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { 
  TrendingUp, 
  Calendar, 
  Clock, 
  Zap, 
  Plus,
  ArrowRight,
  Target
} from "lucide-react";
import Link from "next/link";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";

const activityData = [
  { name: "Пн", calories: 400 },
  { name: "Вт", calories: 300 },
  { name: "Ср", calories: 500 },
  { name: "Чт", calories: 200 },
  { name: "Пт", calories: 600 },
  { name: "Сб", calories: 450 },
  { name: "Нд", calories: 150 },
];

export default function Dashboard() {
  return (
    <div className="space-y-8 animate-in fade-in duration-700">
      <header className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-4xl font-extrabold tracking-tight neon-text">Привіт, Олександре! 👋</h1>
          <p className="text-muted-foreground mt-1">Твій неоновий прогрес за тиждень.</p>
        </div>
        <Link href="/workouts">
          <Button className="bg-secondary hover:bg-secondary/80 text-white shadow-[0_0_20px_rgba(255,0,127,0.4)] transition-all hover:scale-105">
            <Plus className="mr-2 h-4 w-4" /> Додати тренування
          </Button>
        </Link>
      </header>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        {[
          { title: "Тренувань", value: "12", sub: "+2 за місяць", icon: Calendar, color: "text-primary" },
          { title: "Загальний час", value: "480 хв", sub: "+12% ефективності", icon: Clock, color: "text-secondary" },
          { title: "Калорії", value: "12,450", sub: "+5.4% прогресу", icon: Zap, color: "text-yellow-400" },
          { title: "Рейтинг", value: "Топ 5%", sub: "Серед користувачів", icon: Target, color: "text-green-400" },
        ].map((stat, i) => (
          <Card key={i} className="glass neon-border border-none bg-card/40">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">{stat.title}</CardTitle>
              <stat.icon className={`h-4 w-4 ${stat.color}`} />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold">{stat.value}</div>
              <p className="text-xs text-muted-foreground mt-1">{stat.sub}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-7">
        <Card className="lg:col-span-4 glass neon-border border-none bg-card/40">
          <CardHeader>
            <CardTitle className="neon-text">Тижнева активність</CardTitle>
            <CardDescription>Аналіз спалених калорій</CardDescription>
          </CardHeader>
          <CardContent className="pl-2">
            <div className="h-[300px]">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={activityData}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="rgba(255,255,255,0.05)" />
                  <XAxis 
                    dataKey="name" 
                    axisLine={false} 
                    tickLine={false} 
                    tick={{fill: '#64748b', fontSize: 12}}
                  />
                  <YAxis 
                    axisLine={false} 
                    tickLine={false} 
                    tick={{fill: '#64748b', fontSize: 12}}
                  />
                  <Tooltip 
                    cursor={{fill: 'rgba(0,255,255,0.05)'}}
                    contentStyle={{backgroundColor: '#0a0a0c', borderRadius: '12px', border: '1px solid rgba(0,255,255,0.2)'}}
                  />
                  <Bar dataKey="calories" fill="hsl(var(--primary))" radius={[6, 6, 0, 0]} barSize={35} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        <Card className="lg:col-span-3 glass neon-border-secondary border-none bg-card/40">
          <CardHeader>
            <CardTitle className="neon-text-secondary">Останні досягнення</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-6">
              {[
                { title: "Новий рекорд у присіданнях", date: "Сьогодні", type: "record" },
                { title: "7 днів поспіль", date: "Вчора", type: "streak" },
                { title: "Завершено програму 'Сила'", date: "2 дні тому", type: "program" },
              ].map((item, i) => (
                <div key={i} className="flex items-center gap-4 group cursor-pointer p-2 rounded-lg hover:bg-white/5 transition-all">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-secondary/20 group-hover:bg-secondary/40 transition-colors">
                    <Zap className="h-5 w-5 text-secondary" />
                  </div>
                  <div className="flex-1 space-y-1">
                    <p className="text-sm font-medium leading-none">{item.title}</p>
                    <p className="text-xs text-muted-foreground">{item.date}</p>
                  </div>
                  <ArrowRight className="h-4 w-4 text-muted-foreground group-hover:translate-x-1 transition-transform" />
                </div>
              ))}
              <Button variant="outline" className="w-full mt-4 border-primary/30 hover:bg-primary/10 text-primary" asChild>
                <Link href="/progress">Переглянути всі</Link>
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}