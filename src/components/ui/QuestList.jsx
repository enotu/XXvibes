import React, { useEffect, useRef, useState } from "react";
import QuestCard from "./QuestCard";

// Ключ для localStorage
const STORAGE_KEY = "rpg_tasks_v1";

// Стартовые данные (однократно, если нет сохранённых)
const DEFAULT_QUESTS = [
  { id: 1, title: "Подготовить отчёт", xp: 50, difficulty: "easy", completed: false },
  { id: 2, title: "Оптимизировать компонент", xp: 120, difficulty: "medium", completed: false },
  { id: 3, title: "Промо-кампания", xp: 300, difficulty: "hard", completed: true },
];

export default function QuestList() {
  // Состояния UI формы
  const [title, setTitle] = useState("");
  const [difficulty, setDifficulty] = useState("easy");
  const [xp, setXp] = useState(50);

  // Список задач
  const [quests, setQuests] = useState([]);
  // Флаг, что первичная загрузка из кэша завершена (не перезаписывать раньше времени)
  const loadedRef = useRef(false);

  // Загрузка из localStorage
  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) {
          setQuests(parsed);
          loadedRef.current = true;
          return;
        }
      }
      // если нет сохранённых — используем дефолт
      setQuests(DEFAULT_QUESTS);
      loadedRef.current = true;
    } catch {
      setQuests(DEFAULT_QUESTS);
      loadedRef.current = true;
    }
  }, []);

  // Сохранение в localStorage при любом изменении после загрузки
  useEffect(() => {
    if (!loadedRef.current) return;
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(quests));
    } catch {
      // игнорируем ошибки записи
    }
  }, [quests]);

  // CRUD
  const addQuest = (e) => {
    e?.preventDefault?.();
    const name = title.trim();
    const xpValue = Math.max(0, Number.isFinite(+xp) ? +xp : 0);
    if (!name) return;
    setQuests((prev) => [
      ...prev,
      {
        id: (crypto?.randomUUID?.() ?? `${Date.now()}_${Math.random().toString(36).slice(2)}`),
        title: name,
        difficulty,
        xp: xpValue,
        completed: false,
      },
    ]);
    setTitle("");
    setDifficulty("easy");
    setXp(50);
  };

  const toggleQuest = (id) => {
    setQuests((prev) => prev.map((q) => (q.id === id ? { ...q, completed: !q.completed } : q)));
  };

  const removeQuest = (id) => {
    setQuests((prev) => prev.filter((q) => q.id !== id));
  };

  return (
    <div className="space-y-6">
      {/* Форма создания задачи */}
      <form onSubmit={addQuest} className="bg-white p-4 rounded-lg shadow-sm border border-slate-100">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-3 items-end">
          <div className="md:col-span-2">
            <label className="block text-sm font-medium text-slate-600 mb-1">Название</label>
            <input
              type="text"
              placeholder="Например: Написать тесты"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="w-full rounded-md border border-slate-200 px-3 py-2 outline-none focus:ring-2 focus:ring-indigo-500"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-600 mb-1">Сложность</label>
            <select
              value={difficulty}
              onChange={(e) => setDifficulty(e.target.value)}
              className="w-full rounded-md border border-slate-200 px-3 py-2 outline-none focus:ring-2 focus:ring-indigo-500"
            >
              <option value="easy">Легкий</option>
              <option value="medium">Средний</option>
              <option value="hard">Сложный</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-600 mb-1">XP</label>
            <input
              type="number"
              min="0"
              step="10"
              value={xp}
              onChange={(e) => setXp(e.target.value)}
              className="w-full rounded-md border border-slate-200 px-3 py-2 outline-none focus:ring-2 focus:ring-indigo-500"
            />
          </div>
        </div>
        <div className="mt-3">
          <button
            type="submit"
            className="inline-flex items-center px-4 py-2 rounded-md bg-indigo-600 text-white text-sm font-medium hover:bg-indigo-700 transition-colors"
          >
            Добавить
          </button>
        </div>
      </form>

      {/* Список задач */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {quests.map((q) => (
          <div key={q.id} className="relative">
            <QuestCard quest={q} onToggle={() => toggleQuest(q.id)} />
            <button
              onClick={() => removeQuest(q.id)}
              className="absolute top-2 right-2 text-xs text-slate-400 hover:text-red-500"
              aria-label="Удалить"
              title="Удалить"
            >
              Удалить
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}