"use client";

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, AreaChart, Area } from "recharts";
import { TrendingUp, Target, Award, Calendar } from "lucide-react";

const weightData = [
  { date: "01.10", weight: 85 },
  { date: "08.10", weight: 84.5 },
  { date: "15.10", weight: 83.8 },
  { date: "22.10", weight: 84.2 },
  { date: "29.10", weight: 83.5 },
  { date: "05.11", weight: 82.8 },
  { date: "12.11", weight: 82.1 },
];

const strengthData = [
  { date: "Тиждень 1", bench: 60, squat: 80, deadlift: 100 },
  { date: "Тиждень 2", bench: 62.5, squat: 85, deadlift: 105 },
  { date: "Тиждень 3", bench: 65, squat: 85, deadlift: 110 },
  { date: "Тиждень 4", bench: 67.5, squat: 90, deadlift: 115 },
];

export default function ProgressPage() {
  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <header>
        <h1 className="text-3xl font-bold">Твій Прогрес</h1>
        <p className="text-muted-foreground">Аналіз твоїх досягнень та фізичних показників.</p>
      </header>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <Card className="border-none shadow-sm bg-primary text-primary-foreground">
          <CardHeader className="pb-2">
            <Target className="h-5 w-5 mb-2 opacity-80" />
            <CardTitle className="text-sm font-medium">Поточна вага</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">82.1 кг</div>
            <p className="text-xs opacity-70">-2.9 кг за місяць</p>
          </CardContent>
        </Card>
        <Card className="border-none shadow-sm bg-secondary text-secondary-foreground">
          <CardHeader className="pb-2">
            <Award className="h-5 w-5 mb-2 opacity-80" />
            <CardTitle className="text-sm font-medium">Новий рекорд</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">Станова 115 кг</div>
            <p className="text-xs opacity-70">+15% до минулого місяця</p>
          </CardContent>
        </Card>
        <Card className="border-none shadow-sm bg-accent text-accent-foreground">
          <CardHeader className="pb-2">
            <Calendar className="h-5 w-5 mb-2 opacity-80 text-primary" />
            <CardTitle className="text-sm font-medium">Тренувальна серія</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-primary">12 днів</div>
            <p className="text-xs opacity-70">Ваш особистий рекорд!</p>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="strength" className="space-y-4">
        <TabsList>
          <TabsTrigger value="strength">Силові показники</TabsTrigger>
          <TabsTrigger value="weight">Вага тіла</TabsTrigger>
        </TabsList>
        <TabsContent value="strength" className="space-y-4">
          <Card className="border-none shadow-sm">
            <CardHeader>
              <CardTitle>Динаміка великої трійки</CardTitle>
              <CardDescription>Жим, присідання та станова тяга за останні 4 тижні</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="h-[400px]">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={strengthData}>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                    <XAxis dataKey="date" axisLine={false} tickLine={false} tick={{fill: '#64748b', fontSize: 12}} dy={10} />
                    <YAxis axisLine={false} tickLine={false} tick={{fill: '#64748b', fontSize: 12}} />
                    <Tooltip contentStyle={{borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)'}} />
                    <Line type="monotone" dataKey="bench" stroke="#1C59CC" strokeWidth={3} dot={{r: 4, fill: '#1C59CC'}} name="Жим" />
                    <Line type="monotone" dataKey="squat" stroke="#4ACBF4" strokeWidth={3} dot={{r: 4, fill: '#4ACBF4'}} name="Присідання" />
                    <Line type="monotone" dataKey="deadlift" stroke="#8b5cf6" strokeWidth={3} dot={{r: 4, fill: '#8b5cf6'}} name="Станова" />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
        <TabsContent value="weight" className="space-y-4">
          <Card className="border-none shadow-sm">
            <CardHeader>
              <CardTitle>Трекінг ваги</CardTitle>
              <CardDescription>Ваші щотижневі заміри</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="h-[400px]">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={weightData}>
                    <defs>
                      <linearGradient id="colorWeight" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#1C59CC" stopOpacity={0.1}/>
                        <stop offset="95%" stopColor="#1C59CC" stopOpacity={0}/>
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                    <XAxis dataKey="date" axisLine={false} tickLine={false} tick={{fill: '#64748b', fontSize: 12}} dy={10} />
                    <YAxis domain={['dataMin - 5', 'dataMax + 5']} axisLine={false} tickLine={false} tick={{fill: '#64748b', fontSize: 12}} />
                    <Tooltip contentStyle={{borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)'}} />
                    <Area type="monotone" dataKey="weight" stroke="#1C59CC" strokeWidth={3} fillOpacity={1} fill="url(#colorWeight)" name="Вага (кг)" />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}