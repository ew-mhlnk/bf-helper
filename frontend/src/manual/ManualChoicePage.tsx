import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Play, Key, FilePlus, CheckCircle, FileText, Receipt, Printer, Settings, FileCheck, AlertTriangle, ListTodo, Lock, Route, LayoutGrid, ClipboardList, LifeBuoy, RefreshCw } from 'lucide-react';
import Layout from '../components/Layout';

const ManualChoicePage: React.FC = () => {
  const navigate = useNavigate();

  const handleNavigate = (path: string) => {
    if (navigator.vibrate) navigator.vibrate(15);
    navigate(path);
  };

  const manuals = [
    {
      path: '/manual/trip-flow',
      title: 'Рейс от начала до конца',
      desc: 'Шпаргалка: порядок действий за рейс',
      icon: <Route size={24} />,
      color: 'text-blue-600 bg-blue-100 dark:text-blue-300 dark:bg-blue-900/30'
    },
    {
      path: '/manual/start-work',
      title: 'Начало работы',
      desc: 'Проверка аккаунта перед выездом',
      icon: <Play size={24} />,
      color: 'text-green-500 bg-green-100 dark:bg-green-900/30'
    },
    {
      path: '/manual/login-password',
      title: 'Логин и пароль',
      desc: 'Как войти, если QR не работает',
      icon: <Key size={24} />,
      color: 'text-orange-500 bg-orange-100 dark:bg-orange-900/30'
    },
    {
      path: '/manual/open-trip',
      title: 'Как открыть рейс',
      desc: 'Пошаговая инструкция',
      icon: <FilePlus size={24} />,
      color: 'text-blue-500 bg-blue-100 dark:bg-blue-900/30'
    },
    {
      path: '/manual/status-work',
      title: 'Работа со статусами',
      desc: 'Как отмечать погрузку, выгрузку и перецепку',
      icon: <ListTodo size={24} />,
      color: 'text-emerald-600 bg-emerald-100 dark:text-emerald-300 dark:bg-emerald-900/30'
    },
    {
      path: '/manual/close-trip',
      title: 'Как закрыть рейс',
      desc: 'Правильное завершение',
      icon: <CheckCircle size={24} />,
      color: 'text-red-500 bg-red-100 dark:bg-red-900/30'
    },
    {
      path: '/manual/add-cmr',
      title: 'Как добавить CMR',
      desc: 'Загрузка документов',
      icon: <FileText size={24} />,
      color: 'text-purple-500 bg-purple-100 dark:bg-purple-900/30'
    },
    {
      path: '/manual/add-plomb',
      title: 'Как добавить фото пломбы',
      desc: 'Отправка фото замка и пломбы к заказу',
      icon: <Lock size={24} />,
      color: 'text-cyan-600 bg-cyan-100 dark:text-cyan-300 dark:bg-cyan-900/30'
    },
    {
      path: '/manual/add-receipt',
      title: 'Как добавить чек',
      desc: 'Расходы и топливо',
      icon: <Receipt size={24} />,
      color: 'text-teal-500 bg-teal-100 dark:bg-teal-900/30'
    },
    {
      path: '/manual/print-report',
      title: 'Печать темп. отчета',
      desc: 'Инструкция по принтеру',
      icon: <Printer size={24} />,
      color: 'text-slate-600 bg-slate-200 dark:text-slate-300 dark:bg-slate-700/50'
    },
    {
      path: '/manual/install-printer',
      title: 'Установка принтера',
      desc: 'Настройка Kyocera (в офисе)',
      icon: <Settings size={24} />,
      color: 'text-indigo-600 bg-indigo-100 dark:text-indigo-300 dark:bg-indigo-900/30'
    },
    {
      path: '/manual/print-driver-report',
      title: 'Печать отчета водителя',
      desc: 'Печать расходов из приложения',
      icon: <FileCheck size={24} />,
      color: 'text-pink-600 bg-pink-100 dark:text-pink-300 dark:bg-pink-900/30'
    },
    {
      path: '/manual/essers-error',
      title: 'Ошибка в Essers',
      desc: 'Как отправить скриншот ошибки',
      icon: <AlertTriangle size={24} />,
      color: 'text-red-500 bg-red-100 dark:bg-red-900/30'
    },
    {
      path: '/manual/trip-tools',
      title: 'Экран рейса и заказа',
      desc: 'QR-код, печать, заметки, замечания по технике',
      icon: <ClipboardList size={24} />,
      color: 'text-amber-600 bg-amber-100 dark:text-amber-300 dark:bg-amber-900/30'
    },
    {
      path: '/trailer-swap',
      title: 'Правила перецепки',
      desc: 'Топливо в полуприцепе: правило 240/240',
      icon: <RefreshCw size={24} />,
      color: 'text-blue-500 bg-blue-100 dark:bg-blue-900/30'
    },
    {
      path: '/manual/app-sections',
      title: 'Разделы приложения',
      desc: 'Чат машины, SOS, документы, контакты, карта',
      icon: <LayoutGrid size={24} />,
      color: 'text-violet-600 bg-violet-100 dark:text-violet-300 dark:bg-violet-900/30'
    },
    {
      path: '/manual/troubleshooting',
      title: 'Если что-то не работает',
      desc: 'Частые ситуации и что делать',
      icon: <LifeBuoy size={24} />,
      color: 'text-rose-600 bg-rose-100 dark:text-rose-300 dark:bg-rose-900/30'
    },
  ];

  return (
    <Layout title="Инструкции">
      <div className="grid gap-3 mt-2">
        {manuals.map((item, index) => (
          <div
            key={index}
            onClick={() => handleNavigate(item.path)}
            className="flex items-center gap-4 p-4 rounded-xl cursor-pointer transition-all
                       bg-white dark:bg-[#1e1e1e]
                       border border-gray-200 dark:border-gray-800
                       shadow-sm hover:shadow-md hover:scale-[1.01] active:scale-[0.98]"
          >
            <div className={`p-3 rounded-full ${item.color}`}>
              {item.icon}
            </div>
            <div>
              <h3 className="font-bold text-lg text-gray-900 dark:text-white">
                {item.title}
              </h3>
              <p className="text-sm text-gray-500 dark:text-gray-400">
                {item.desc}
              </p>
            </div>
          </div>
        ))}
      </div>
    </Layout>
  );
};

export default ManualChoicePage;