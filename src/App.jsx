import React, { useState, useEffect } from 'react';
import TaskList from './TaskList';
import MoodTracker from './MoodTracker';
import Stats from './Stats';
import Achievements from './Achievements';
import UserProfile from './UserProfile';

/* Импорт реальных shadcn-подобных компонентов из локальной папки components/ui.
   В структуре, типичной для shadcn, каждый компонент находится в отдельном файле:
   src/components/ui/button.jsx, card.jsx, avatar.jsx и т.д.
   Если у вас другая структура — скорректируйте пути.
*/
import { Button } from './components/ui/button';
import { Card, CardHeader, CardTitle, CardContent } from './components/ui/card';
import { Avatar } from './components/ui/avatar';
import { Separator } from './components/ui/separator';
import { Shell, ShellHeader, ShellBody } from './components/ui/shell';

function App() {
    const [tasks, setTasks] = useState([]);
    const [moodEntries, setMoodEntries] = useState([]);
    const [user, setUser] = useState({
        name: 'Пользователь',
        level: 1,
        experience: 0,
        experienceToNextLevel: 100,
        totalTasksCompleted: 0,
        streak: 0,
        lastActiveDate: null
    });

    // Загрузка данных из localStorage при запуске
    useEffect(() => {
        const savedTasks = localStorage.getItem('tasks');
        const savedMoodEntries = localStorage.getItem('moodEntries');
        const savedUser = localStorage.getItem('user');

        if (savedTasks) setTasks(JSON.parse(savedTasks));
        if (savedMoodEntries) setMoodEntries(JSON.parse(savedMoodEntries));
        if (savedUser) setUser(JSON.parse(savedUser));
    }, []);

    // Сохранение данных в localStorage при изменении
    useEffect(() => {
        localStorage.setItem('tasks', JSON.stringify(tasks));
        localStorage.setItem('moodEntries', JSON.stringify(moodEntries));
        localStorage.setItem('user', JSON.stringify(user));
    }, [tasks, moodEntries, user]);

    // Добавление новой задачи
    const addTask = (taskText) => {
        const newTask = {
            id: Date.now(),
            text: taskText,
            completed: false,
            createdAt: new Date().toISOString().split('T')[0]
        };
        setTasks([...tasks, newTask]);
    };

    // Переключение статуса задачи
    const toggleTask = (id) => {
        setTasks(tasks.map(task => {
            if (task.id === id) {
                const updatedTask = { ...task, completed: !task.completed };

                // Если задача была завершена, добавляем опыт
                if (!task.completed && updatedTask.completed) {
                    updateUserExperience(10);
                    updateUserStats();
                }

                return updatedTask;
            }
            return task;
        }));
    };

    // Удаление задачи
    const deleteTask = (id) => {
        setTasks(tasks.filter(task => task.id !== id));
    };

    // Добавление записи настроения
    const addMoodEntry = (mood, note) => {
        const newEntry = {
            id: Date.now(),
            mood,
            note,
            date: new Date().toISOString().split('T')[0]
        };
        setMoodEntries([...moodEntries, newEntry]);
    };

    // Обновление опыта пользователя
    const updateUserExperience = (points) => {
        setUser(prevUser => {
            let newExperience = prevUser.experience + points;
            let newLevel = prevUser.level;
            let experienceToNextLevel = prevUser.experienceToNextLevel;

            // Проверка на повышение уровня
            if (newExperience >= experienceToNextLevel) {
                newLevel += 1;
                newExperience -= experienceToNextLevel;
                experienceToNextLevel = Math.floor(experienceToNextLevel * 1.5);
            }

            return {
                ...prevUser,
                experience: newExperience,
                level: newLevel,
                experienceToNextLevel
            };
        });
    };

    // Обновление статистики пользователя
    const updateUserStats = () => {
        setUser(prevUser => {
            const completedTasks = tasks.filter(task => task.completed).length;
            const today = new Date().toISOString().split('T')[0];

            // Проверка серии дней
            let newStreak = prevUser.streak;
            if (!prevUser.lastActiveDate || prevUser.lastActiveDate !== today) {
                if (prevUser.lastActiveDate) {
                    const lastActive = new Date(prevUser.lastActiveDate);
                    const todayDate = new Date(today);
                    const diffTime = Math.abs(todayDate - lastActive);
                    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

                    if (diffDays === 1) {
                        newStreak += 1;
                    } else if (diffDays > 1) {
                        newStreak = 1;
                    }
                } else {
                    newStreak = 1;
                }
            }

            return {
                ...prevUser,
                totalTasksCompleted: completedTasks,
                streak: newStreak,
                lastActiveDate: today
            };
        });
    };

    return (
        <Shell className="min-h-screen bg-slate-50 text-slate-800">
            <ShellHeader className="max-w-7xl mx-auto px-6 py-6 flex items-center justify-between">
                <div className="flex items-center gap-4">
                    <Avatar className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white">
                        GT
                    </Avatar>

                    <div>
                        <h1 className="text-2xl font-semibold">Геймифицированный Трекер</h1>
                        <p className="text-sm text-slate-500">Сделай каждый день немного лучше</p>
                    </div>
                </div>

                <div className="flex items-center gap-3">
                    <div className="hidden sm:block text-sm text-slate-600">Добро пожаловать, {user.name}</div>
                    <Button variant="ghost" aria-label="menu">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor"><path d="M4 5h12v2H4zM4 9h12v2H4zM4 13h12v2H4z" /></svg>
                    </Button>
                </div>
            </ShellHeader>

            <ShellBody className="max-w-7xl mx-auto px-6 pb-12">
                <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
                    <aside className="lg:col-span-1 space-y-6">
                        <Card>
                            <CardHeader>
                                <CardTitle>Профиль</CardTitle>
                            </CardHeader>
                            <CardContent>
                                <UserProfile user={user} />
                                <Separator className="my-3" />
                                <div className="flex gap-3">
                                    <div>
                                        <div className="text-xs text-slate-500">Уровень</div>
                                        <div className="text-lg font-semibold">{user.level}</div>
                                    </div>
                                    <div>
                                        <div className="text-xs text-slate-500">Серия</div>
                                        <div className="text-lg font-semibold">{user.streak} дн.</div>
                                    </div>
                                    <div>
                                        <div className="text-xs text-slate-500">Всего задач</div>
                                        <div className="text-lg font-semibold">{tasks.length}</div>
                                    </div>
                                </div>
                            </CardContent>
                        </Card>

                        <Card>
                            <CardHeader>
                                <CardTitle>Достижения</CardTitle>
                            </CardHeader>
                            <CardContent>
                                <Achievements user={user} tasks={tasks} moodEntries={moodEntries} />
                            </CardContent>
                        </Card>
                    </aside>

                    <main className="lg:col-span-3 space-y-6">
                        <Card>
                            <CardHeader>
                                <CardTitle>Мои задачи</CardTitle>
                            </CardHeader>
                            <CardContent>
                                <TaskList
                                    tasks={tasks}
                                    onAddTask={addTask}
                                    onToggleTask={toggleTask}
                                    onDeleteTask={deleteTask}
                                />
                            </CardContent>
                        </Card>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <Card>
                                <CardHeader>
                                    <CardTitle>Трекер настроения</CardTitle>
                                </CardHeader>
                                <CardContent>
                                    <MoodTracker onAddMood={addMoodEntry} moodEntries={moodEntries} />
                                </CardContent>
                            </Card>

                            <Card>
                                <CardHeader>
                                    <CardTitle>Статистика</CardTitle>
                                </CardHeader>
                                <CardContent>
                                    <Stats tasks={tasks} moodEntries={moodEntries} user={user} />
                                </CardContent>
                            </Card>
                        </div>

                        <Card className="bg-gradient-to-r from-indigo-50 to-purple-50 border-transparent">
                            <CardHeader>
                                <CardTitle>Ежедневные советы</CardTitle>
                            </CardHeader>
                            <CardContent>
                                <p className="text-sm text-slate-600">Не забывайте разбивать большие задачи на маленькие шаги. Награждайте себя за прогресс!</p>
                                <div className="mt-4 flex gap-2">
                                    <Button>Подробнее</Button>
                                    <Button variant="outline">Оценить прогресс</Button>
                                </div>
                            </CardContent>
                        </Card>
                    </main>
                </div>

                <footer className="mt-8 text-center text-sm text-slate-500">
                    © {new Date().getFullYear()} Gamified Tracker — создано с заботой
                </footer>
            </ShellBody>
        </Shell>
    );
}

export default App;