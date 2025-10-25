
import React from 'react';
import { Bar } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
} from 'chart.js';

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend
);

const Stats = ({ tasks, moodEntries, user }) => {
  // Подготовка данных для графика задач по дням
  const taskStats = {};
  tasks.forEach(task => {
    const date = task.createdAt;
    if (!taskStats[date]) {
      taskStats[date] = { total: 0, completed: 0 };
    }
    taskStats[date].total += 1;
    if (task.completed) {
      taskStats[date].completed += 1;
    }
  });
  
  const dates = Object.keys(taskStats).sort();
  const taskData = {
    labels: dates,
    datasets: [
      {
        label: 'Всего задач',
        data: dates.map(date => taskStats[date].total),
        backgroundColor: 'rgba(99, 102, 241, 0.5)',
      },
      {
        label: 'Выполнено',
        data: dates.map(date => taskStats[date].completed),
        backgroundColor: 'rgba(16, 185, 129, 0.5)',
      },
    ],
  };
  
  // Подготовка данных для настроения
  const moodStats = {};
  moodEntries.forEach(entry => {
    if (!moodStats[entry.mood]) {
      moodStats[entry.mood] = 0;
    }
    moodStats[entry.mood] += 1;
  });
  
  const moodLabels = ['Ужасно', 'Плохо', 'Нормально', 'Хорошо', 'Отлично'];
  const moodData = {
    labels: moodLabels,
    datasets: [
      {
        label: 'Количество записей',
        data: [1, 2, 3, 4, 5].map(id => moodStats[id] || 0),
        backgroundColor: [
          'rgba(239, 68, 68, 0.7)',
          'rgba(249, 115, 22, 0.7)',
          'rgba(245, 158, 11, 0.7)',
          'rgba(34, 197, 94, 0.7)',
          'rgba(59, 130, 246, 0.7)',
        ],
      },
    ],
  };
  
  const options = {
    responsive: true,
    plugins: {
      legend: {
        position: 'top',
      },
    },
  };

  return (
    <div className="bg-white rounded-2xl shadow-lg p-6">
      <h2 className="text-2xl font-bold text-indigo-800 mb-6">Статистика</h2>
      
      <div className="mb-8">
        <h3 className="text-lg font-semibold text-gray-800 mb-3">Задачи по дням</h3>
        {dates.length > 0 ? (
          <Bar data={taskData} options={options} />
        ) : (
          <div className="text-center py-8 text-gray-500">
            Нет данных для отображения
          </div>
        )}
      </div>
      
      <div>
        <h3 className="text-lg font-semibold text-gray-800 mb-3">Настроение</h3>
        {moodEntries.length > 0 ? (
          <Bar data={moodData} options={options} />
        ) : (
          <div className="text-center py-8 text-gray-500">
            Нет данных для отображения
          </div>
        )}
      </div>
    </div>
  );
};

export default Stats;
