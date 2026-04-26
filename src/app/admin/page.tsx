
"use client";

import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { 
  Users, 
  QrCode, 
  History, 
  ArrowUpRight,
  UserCheck,
  CalendarDays,
  Lock
} from "lucide-react";
import { useCollection, useFirestore, useMemoFirebase, useUser } from "@/firebase";
import { collection, query, orderBy, limit } from "firebase/firestore";
import { format } from "date-fns";
import { uk } from "date-fns/locale";
import { ScannerDialog } from "@/components/ScannerDialog";
import { Badge } from "@/components/ui/badge";
import Link from "next/link";

export default function AdminDashboard() {
  const db = useFirestore();
  const { user, isUserLoading: isAuthLoading } = useUser();
  const [isScannerOpen, setIsScannerOpen] = useState(false);

  const visitsQuery = useMemoFirebase(() => {
    if (!db || !user) return null;
    return query(
      collection(db, "clubVisits"),
      orderBy("checkInTime", "desc"),
      limit(20)
    );
  }, [db, user]);

  const { data: visits, isLoading: isDataLoading } = useCollection(visitsQuery);

  if (isAuthLoading) {
    return (
      <div className="flex h-[60vh] items-center justify-center">
        <div className="text-primary animate-pulse font-black text-2xl uppercase tracking-widest">Перевірка доступу...</div>
      </div>
    );
  }

  if (!user) {
    return (
      <div className="flex flex-col items-center justify-center h-[60vh] space-y-6 text-center animate-in fade-in zoom-in duration-500">
        <div className="bg-primary/10 p-8 rounded-full shadow-[0_0_50px_rgba(0,255,255,0.1)]">
          <Lock className="h-16 w-16 text-primary" />
        </div>
        <div className="space-y-2">
          <h2 className="text-3xl font-black neon-text uppercase">Доступ обмежено</h2>
          <p className="text-muted-foreground max-w-sm">Будь ласка, увійдіть у свій акаунт адміністратора, щоб переглядати статистику клубу.</p>
        </div>
        <Button asChild className="bg-primary text-background font-black px-10 py-6 rounded-2xl hover:scale-105 transition-all">
          <Link href="/profile">УВІЙТИ В СИСТЕМУ</Link>
        </Button>
      </div>
    );
  }

  return (
    <div className="space-y-8 animate-in fade-in duration-700">
      <header className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-4xl font-black tracking-tight neon-text uppercase">Адмін Панель</h1>
          <p className="text-muted-foreground mt-1">Керування відвідувачами та статистикою клубу.</p>
        </div>
        <Button 
          onClick={() => setIsScannerOpen(true)}
          className="bg-primary hover:bg-primary/80 text-background font-black shadow-[0_0_20px_rgba(0,255,255,0.4)] transition-all hover:scale-105 py-6 px-8 rounded-2xl"
        >
          <QrCode className="mr-3 h-6 w-6" /> СКАНУВАТИ КОД
        </Button>
      </header>

      <div className="grid gap-6 md:grid-cols-3">
        <Card className="glass neon-border border-none bg-card/40">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-bold uppercase tracking-wider text-muted-foreground">Візитів сьогодні</CardTitle>
            <Users className="h-5 w-5 text-primary" />
          </CardHeader>
          <CardContent>
            <div className="text-4xl font-black neon-text">
              {visits?.filter(v => v.checkInTime?.startsWith(format(new Date(), 'yyyy-MM-dd'))).length || 0}
            </div>
            <p className="text-xs text-muted-foreground mt-2">Оновлюється в реальному часі</p>
          </CardContent>
        </Card>

        <Card className="glass neon-border-secondary border-none bg-card/40">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-bold uppercase tracking-wider text-muted-foreground">Активні учасники</CardTitle>
            <UserCheck className="h-5 w-5 text-secondary" />
          </CardHeader>
          <CardContent>
            <div className="text-4xl font-black neon-text-secondary">
              {visits?.filter(v => !v.checkOutTime).length || 0}
            </div>
            <p className="text-xs text-muted-foreground mt-2">Зараз у клубі</p>
          </CardContent>
        </Card>

        <Card className="glass border-none bg-card/40 border border-white/5">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-bold uppercase tracking-wider text-muted-foreground">Дата</CardTitle>
            <CalendarDays className="h-5 w-5 text-white/50" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-black uppercase">
              {format(new Date(), 'dd MMMM', { locale: uk })}
            </div>
            <p className="text-xs text-muted-foreground mt-2">{format(new Date(), 'EEEE', { locale: uk })}</p>
          </CardContent>
        </Card>
      </div>

      <Card className="glass border-none bg-card/40 overflow-hidden">
        <CardHeader className="border-b border-white/5 py-6">
          <CardTitle className="text-xl font-black flex items-center gap-3">
            <History className="h-6 w-6 text-primary" /> ОСТАННІ ВІДВІДУВАЧІ
          </CardTitle>
        </CardHeader>
        <CardContent className="p-0">
          {isDataLoading ? (
            <div className="p-12 text-center text-muted-foreground animate-pulse font-bold">ЗАВАНТАЖЕННЯ ДАНИХ...</div>
          ) : !visits || visits.length === 0 ? (
            <div className="p-12 text-center text-muted-foreground">Жодних візитів за сьогодні.</div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left">
                <thead className="bg-white/5 text-[10px] font-black uppercase tracking-widest text-muted-foreground">
                  <tr>
                    <th className="px-6 py-4">Користувач (ID)</th>
                    <th className="px-6 py-4">Вхід</th>
                    <th className="px-6 py-4">Вихід</th>
                    <th className="px-6 py-4">Тип коду</th>
                    <th className="px-6 py-4"></th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/5">
                  {visits.map((visit) => (
                    <tr key={visit.id} className="hover:bg-white/5 transition-colors group">
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-3">
                          <div className="h-8 w-8 rounded-full bg-primary/20 flex items-center justify-center text-primary font-black text-xs">
                            {visit.userId?.slice(0, 2).toUpperCase()}
                          </div>
                          <span className="font-bold text-sm">{visit.userId}</span>
                        </div>
                      </td>
                      <td className="px-6 py-4 text-sm font-medium">
                        {visit.checkInTime ? format(new Date(visit.checkInTime), 'HH:mm', { locale: uk }) : '-'}
                      </td>
                      <td className="px-6 py-4 text-sm font-medium text-muted-foreground">
                        {visit.checkOutTime ? format(new Date(visit.checkOutTime), 'HH:mm', { locale: uk }) : <Badge variant="outline" className="text-[10px] border-primary/50 text-primary">В КЛУБІ</Badge>}
                      </td>
                      <td className="px-6 py-4">
                        <Badge className="bg-white/10 text-[10px] uppercase font-black">{visit.scannedCodeType || 'QR'}</Badge>
                      </td>
                      <td className="px-6 py-4 text-right">
                        <Button variant="ghost" size="icon" className="group-hover:text-primary transition-colors">
                          <ArrowUpRight className="h-4 w-4" />
                        </Button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </CardContent>
      </Card>

      <ScannerDialog open={isScannerOpen} onOpenChange={setIsScannerOpen} />
    </div>
  );
}
