
import React from 'react';

const UserProfile = ({ user }) => {
  // Вычисление процента до следующего уровня
  const progressPercentage = (user.experience / user.experienceToNextLevel) * 100;
  
  return (
    <div className="bg-gradient-to-r from-indigo-500 to-purple-600 rounded-2xl shadow-lg p-6 text-white">
      <div className="flex items-center mb-6">
        <div className="bg-indigo-300 border-2 border-white rounded-full w-16 h-16 flex items-center justify-center text-2xl">
          👤
        </div>
        <div className="ml-4">
          <h2 className="text-xl font-bold">{user.name}</h2>
          <p className="text-indigo-100">Уровень {user.level}</p>
        </div>
      </div>
      
      <div className="mb-4">
        <div className="flex justify-between text-sm mb-1">
          <span>Опыт: {user.experience}/{user.experienceToNextLevel}</span>
          <span>{Math.round(progressPercentage)}%</span>
        </div>
        <div className="h-3 bg-indigo-400 rounded-full overflow-hidden">
          <div 
            className="h-full bg-white rounded-full" 
            style={{ width: `${progressPercentage}%` }}
          ></div>
        </div>
      </div>
      
      <div className="grid grid-cols-2 gap-4">
        <div className="bg-indigo-400 bg-opacity-50 rounded-lg p-3 text-center">
          <div className="text-2xl font-bold">{user.totalTasksCompleted}</div>
          <div className="text-sm">Задач выполнено</div>
        </div>
        <div className="bg-indigo-400 bg-opacity-50 rounded-lg p-3 text-center">
          <div className="text-2xl font-bold">{user.streak}</div>
          <div className="text-sm">Дней подряд</div>
        </div>
      </div>
    </div>
  );
};

export default UserProfile;
