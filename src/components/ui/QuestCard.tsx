
import React from "react";
import { Button } from "./Button";
import { cn } from "./cn";

export default function QuestCard({ quest, onToggle }) {
  return (
    <div className={cn(
      "bg-white rounded-lg shadow-sm border p-4 transition-all hover:shadow-md",
      quest.completed && "opacity-75"
    )}>
      <div className="flex items-start justify-between">
        <div>
          <h3 className={cn(
            "font-medium",
            quest.completed && "line-through text-slate-500"
          )}>
            {quest.title}
          </h3>
          <div className="flex items-center gap-2 mt-1">
            <span className={cn(
              "inline-flex items-center rounded-full px-2 py-1 text-xs font-medium",
              quest.difficulty === "easy" && "bg-green-100 text-green-800",
              quest.difficulty === "medium" && "bg-yellow-100 text-yellow-800",
              quest.difficulty === "hard" && "bg-red-100 text-red-800"
            )}>
              {quest.difficulty === "easy" && "Легкий"}
              {quest.difficulty === "medium" && "Средний"}
              {quest.difficulty === "hard" && "Сложный"}
            </span>
            <span className="text-xs text-slate-500">+{quest.xp} XP</span>
          </div>
        </div>
        <Button
          variant={quest.completed ? "secondary" : "outline"}
          size="sm"
          onClick={onToggle}
        >
          {quest.completed ? "✓" : "Начать"}
        </Button>
      </div>
    </div>
  );
}
