import React from "react";
import Header from "./components/ui/Header";
import Sidebar from "./components/ui/Sidebar";
import QuestList from "./components/ui/QuestList";

/**
 * Главная страница — layout: sidebar + content
 * Следуем best practices: чистые компоненты, props, семантическая разметка
 */
export default function App() {
  return (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-red-500 text-white p-4 mb-4">
        Тест: если вы видите этот красный блок, Tailwind работает
      </div>
      <Header />
      <main className="container mx-auto px-4 py-6 grid grid-cols-1 lg:grid-cols-4 gap-6">
        <aside className="lg:col-span-1">
          <Sidebar />
        </aside>
        <section className="lg:col-span-3">
          <QuestList />
        </section>
      </main>
    </div>
  );
}
