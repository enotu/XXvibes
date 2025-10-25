
import React, { useState } from 'react';

const MoodTracker = ({ onAddMood, moodEntries }) => {
  const [selectedMood, setSelectedMood] = useState(null);
  const [note, setNote] = useState('');

  const moods = [
    { id: 1, emoji: '😭', label: 'Ужасно' },
    { id: 2, emoji: '😞', label: 'Плохо' },
    { id: 3, emoji: '😐', label: 'Нормально' },
    { id: 4, emoji: '🙂', label: 'Хорошо' },
    { id: 5, emoji: '😄', label: 'Отлично' }
  ];

  const handleSubmit = (e) => {
    e.preventDefault();
    if (selectedMood) {
      onAddMood(selectedMood, note);
      setSelectedMood(null);
      setNote('');
    }
  };

  // Получение последних записей настроения
  const recentMoodEntries = [...moodEntries].reverse().slice(0, 5);

  return (
    <div className="bg-white rounded-2xl shadow-lg p-6">
      <h2 className="text-2xl font-bold text-indigo-800 mb-6">Трекер настроения</h2>
      
      <form onSubmit={handleSubmit} className="mb-8">
        <div className="mb-4">
          <label className="block text-gray-700 font-medium mb-2">
            Как вы себя чувствуете сегодня?
          </label>
          <div className="flex justify-between">
            {moods.map((mood) => (
              <button
                key={mood.id}
                type="button"
                onClick={() => setSelectedMood(mood.id)}
                className={`flex flex-col items-center p-3 rounded-xl transition duration-200 ${
                  selectedMood === mood.id
                    ? 'bg-indigo-100 border-2 border-indigo-500'
                    : 'bg-gray-100 hover:bg-gray-200'
                }`}
              >
                <span className="text-3xl mb-1">{mood.emoji}</span>
                <span className="text-sm">{mood.label}</span>
              </button>
            ))}
          </div>
        </div>
        
        <div className="mb-4">
          <label className="block text-gray-700 font-medium mb-2">
            Заметка (необязательно)
          </label>
          <textarea
            value={note}
            onChange={(e) => setNote(e.target.value)}
            placeholder="Что повлияло на ваше настроение?"
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
            rows="3"
          />
        </div>
        
        <button
          type="submit"
          disabled={!selectedMood}
          className={`w-full py-3 rounded-lg font-semibold transition duration-200 ${
            selectedMood
              ? 'bg-indigo-600 text-white hover:bg-indigo-700'
              : 'bg-gray-300 text-gray-500 cursor-not-allowed'
          }`}
        >
          Сохранить настроение
        </button>
      </form>
      
      {recentMoodEntries.length > 0 && (
        <div>
          <h3 className="text-lg font-semibold text-gray-800 mb-3">Последние записи</h3>
          <div className="space-y-3">
            {recentMoodEntries.map((entry) => {
              const mood = moods.find(m => m.id === entry.mood);
              return (
                <div key={entry.id} className="flex items-start p-3 bg-gray-50 rounded-lg">
                  <span className="text-2xl mr-3">{mood?.emoji || '😐'}</span>
                  <div>
                    <div className="font-medium">{mood?.label || 'Неизвестно'}</div>
                    {entry.note && <p className="text-gray-600 text-sm mt-1">{entry.note}</p>}
                    <div className="text-xs text-gray-500 mt-1">{entry.date}</div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
};

export default MoodTracker;
