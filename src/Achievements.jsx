
import React from 'react';

const Achievements = ({ user, tasks, moodEntries }) => {
  // Определение достижений
  const achievements = [
    {
      id: 1,
      title: "Первые шаги",
      description: "Выполните первую задачу",
      icon: "🎯",
      unlocked: user.totalTasksCompleted >= 1,
    },
    {
      id: 2,
      title: "Планировщик",
      description: "Создайте 5 задач",
      icon: "📝",
      unlocked: tasks.length >= 5,
    },
    {
      id: 3,
      title: "Перфекционист",
      description: "Выполните 10 задач",
      icon: "✅",
      unlocked: user.totalTasksCompleted >= 10,
    },
    {
      id: 4,
      title: "Наблюдатель",
      description: "Запишите настроение 3 дня подряд",
      icon: "📊",
      unlocked: user.streak >= 3,
    },
    {
      id: 5,
      title: "Психолог",
      description: "Запишите настроение 7 раз",
      icon: "🧠",
      unlocked: moodEntries.length >= 7,
    },
    {
      id: 6,
      title: "Мастер",
      description: "Достигните 5 уровня",
      icon: "🏆",
      unlocked: user.level >= 5,
    },
  ];

  const unlockedCount = achievements.filter(a => a.unlocked).length;

  return (
    <div className="bg-white rounded-2xl shadow-lg p-6">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold text-indigo-800">Достижения</h2>
        <div className="bg-indigo-100 text-indigo-800 px-3 py-1 rounded-full font-semibold">
          {unlockedCount}/{achievements.length}
        </div>
      </div>
      
      <div className="grid grid-cols-2 gap-4">
        {achievements.map((achievement) => (
          <div 
            key={achievement.id} 
            className={`p-4 rounded-xl border-2 flex flex-col items-center text-center ${
              achievement.unlocked
                ? 'bg-gradient-to-br from-yellow-50 to-amber-50 border-amber-300'
                : 'bg-gray-50 border-gray-200'
            }`}
          >
            <div className={`text-3xl mb-2 ${achievement.unlocked ? '' : 'grayscale opacity-50'}`}>
              {achievement.icon}
            </div>
            <h3 className={`font-bold mb-1 ${
              achievement.unlocked ? 'text-amber-700' : 'text-gray-500'
            }`}>
              {achievement.title}
            </h3>
            <p className={`text-sm ${
              achievement.unlocked ? 'text-amber-600' : 'text-gray-400'
            }`}>
              {achievement.description}
            </p>
            {achievement.unlocked && (
              <div className="mt-2 bg-amber-500 text-white text-xs px-2 py-1 rounded-full">
                Разблокировано!
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default Achievements;
