
"use client";

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useUser, useAuth, initiateAnonymousSignIn } from "@/firebase";
import { signOut } from "firebase/auth";
import { 
  UserCircle, 
  LogOut, 
  LogIn, 
  Shield, 
  Trophy, 
  Flame,
  User
} from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

export default function ProfilePage() {
  const { user, isUserLoading } = useUser();
  const auth = useAuth();

  const handleSignIn = () => {
    initiateAnonymousSignIn(auth);
  };

  const handleSignOut = () => {
    signOut(auth);
  };

  if (isUserLoading) {
    return (
      <div className="flex h-[60vh] items-center justify-center">
        <div className="text-primary animate-pulse font-black text-2xl uppercase tracking-widest">Завантаження профілю...</div>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto space-y-8 animate-in fade-in duration-700">
      <header className="space-y-2">
        <h1 className="text-4xl font-black neon-text uppercase tracking-tight">Профіль</h1>
        <p className="text-muted-foreground">Керування акаунтом та персональні досягнення.</p>
      </header>

      <div className="grid gap-8 md:grid-cols-3">
        <Card className="glass neon-border border-none bg-card/40 md:col-span-1">
          <CardContent className="pt-8 flex flex-col items-center space-y-6">
            <div className="relative">
              <div className="absolute inset-0 bg-primary/20 blur-2xl rounded-full" />
              <Avatar className="h-32 w-32 border-4 border-primary/20 relative z-10">
                <AvatarImage src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${user?.uid}`} />
                <AvatarFallback className="bg-primary/10 text-primary text-4xl font-black">
                  {user?.email?.slice(0, 2).toUpperCase() || "FT"}
                </AvatarFallback>
              </Avatar>
            </div>
            
            <div className="text-center space-y-1">
              <h2 className="text-xl font-black uppercase tracking-wider">
                {user ? (user.isAnonymous ? "Гість" : user.displayName || "Користувач") : "Не авторизовано"}
              </h2>
              <p className="text-xs text-muted-foreground font-medium truncate w-full max-w-[150px]">
                {user?.uid || "ID відсутній"}
              </p>
            </div>

            {user ? (
              <Button 
                onClick={handleSignOut} 
                variant="destructive" 
                className="w-full font-black uppercase tracking-widest py-6 rounded-2xl"
              >
                <LogOut className="mr-2 h-5 w-5" /> Вийти
              </Button>
            ) : (
              <Button 
                onClick={handleSignIn} 
                className="w-full bg-primary text-background font-black uppercase tracking-widest py-6 rounded-2xl shadow-[0_0_20px_rgba(0,255,255,0.3)] hover:scale-105 transition-all"
              >
                <LogIn className="mr-2 h-5 w-5" /> Увійти як гість
              </Button>
            )}
          </CardContent>
        </Card>

        <div className="md:col-span-2 space-y-6">
          <div className="grid grid-cols-2 gap-4">
            <Card className="glass border-none bg-card/40 p-6 flex flex-col items-center justify-center text-center space-y-2">
              <Flame className="h-8 w-8 text-secondary" />
              <div className="text-2xl font-black neon-text-secondary">0</div>
              <p className="text-[10px] uppercase font-black tracking-widest text-muted-foreground">Днів поспіль</p>
            </Card>
            <Card className="glass border-none bg-card/40 p-6 flex flex-col items-center justify-center text-center space-y-2">
              <Trophy className="h-8 w-8 text-yellow-500" />
              <div className="text-2xl font-black text-yellow-500">Бронза</div>
              <p className="text-[10px] uppercase font-black tracking-widest text-muted-foreground">Ранг клубу</p>
            </Card>
          </div>

          <Card className="glass border-none bg-card/40">
            <CardHeader>
              <CardTitle className="text-lg font-black uppercase flex items-center gap-2">
                <Shield className="h-5 w-5 text-primary" /> Статус доступу
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between p-4 bg-white/5 rounded-2xl">
                <div>
                  <p className="text-sm font-bold uppercase tracking-wider">Роль адміністратора</p>
                  <p className="text-xs text-muted-foreground">Дозвіл на сканування та перегляд статистики</p>
                </div>
                <Badge variant="outline" className="border-white/20 text-muted-foreground">НЕАКТИВНО</Badge>
              </div>
              <div className="flex items-center justify-between p-4 bg-white/5 rounded-2xl">
                <div>
                  <p className="text-sm font-bold uppercase tracking-wider">Абонемент</p>
                  <p className="text-xs text-muted-foreground">Активний до 20.05.2024</p>
                </div>
                <Badge className="bg-primary/20 text-primary border-primary/30 font-black">ACTIVE</Badge>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
