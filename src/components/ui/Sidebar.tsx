
import React from "react";
import { Avatar, AvatarImage, AvatarFallback } from "./Avatar";
import { Progress } from "./Progress";
import { Button } from "./Button";

export default function Sidebar() {
  const user = { name: "Андрей", level: 7, xp: 340, xpToNext: 500 };
  
  return (
    <div className="bg-white rounded-lg shadow-sm border border-slate-100 p-4 sticky top-6">
      <div className="flex items-center gap-3">
        <Avatar className="w-14 h-14">
          <AvatarImage src={`https://ui-avatars.com/api/?name=${encodeURIComponent(user.name)}&background=7c3aed&color=fff`} alt={user.name} />
          <AvatarFallback className="bg-gradient-to-br from-indigo-600 to-purple-500 text-white font-semibold">
            {user.name.split(" ").map((s) => s[0]).slice(0,2).join("")}
          </AvatarFallback>
        </Avatar>
        <div>
          <div className="text-sm font-medium">{user.name}</div>
          <div className="text-xs text-slate-500">Level {user.level}</div>
        </div>
      </div>
      
      <div className="mt-4">
        <h3 className="text-sm font-medium">Уровень {user.level}</h3>
        <p className="text-xs text-slate-500">XP: {user.xp}/{user.xpToNext}</p>
        <div className="mt-2">
          <Progress value={(user.xp / user.xpToNext) * 100} className="h-3" />
        </div>
      </div>

      <div className="mt-6">
        <h4 className="text-sm font-semibold">Фильтры</h4>
        <div className="mt-2 flex flex-col gap-2">
          <Button variant="outline" className="w-full justify-start">
            Все квесты
          </Button>
          <Button variant="outline" className="w-full justify-start">
            Основные
          </Button>
          <Button variant="outline" className="w-full justify-start">
            Повседневные
          </Button>
        </div>
      </div>
    </div>
  );
}
