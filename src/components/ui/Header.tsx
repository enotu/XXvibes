
import React from "react";
import { Button } from "./Button";

export default function Header() {
  return (
    <header className="w-full bg-white border-b border-slate-100">
      <div className="container mx-auto px-4 py-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-gradient-to-br from-purple-500 to-indigo-500 flex items-center justify-center text-white font-bold">
            RPG
          </div>
          <div>
            <h1 className="text-lg font-semibold">RPG Tasks</h1>
            <p className="text-sm text-slate-500">Преобразуй свои задачи в приключения</p>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <Button>Создать квест</Button>
        </div>
      </div>
    </header>
  );
}
