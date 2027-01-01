import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ChevronRight, Info } from 'lucide-react';
import Layout from '../components/Layout';
import { Callout } from '../components/Manual';

const steps: { title: string; text: string; path?: string }[] = [
  { title: 'Перед выездом', text: 'Проверьте, что в приложении ваш аккаунт и работает интернет.', path: '/manual/start-work' },
  { title: 'Откройте рейс', text: 'У машины: тягач и прицеп, показания приборов с фото, 4 фото техники, список проверки.', path: '/manual/open-trip' },
  { title: 'На загрузке', text: 'Отмечайте статусы заказа: прибыл, в процессе, завершено, убыл.', path: '/manual/status-work' },
  { title: 'После загрузки', text: 'Отправьте CMR после загрузки через сканер.', path: '/manual/add-cmr' },
  { title: 'Пломба', text: 'Сфотографируйте замок и пломбу и прикрепите к заказу.', path: '/manual/add-plomb' },
  { title: 'В пути', text: 'Добавляйте чеки по расходам и топливу, замечания по технике — сразу, не в конце рейса.', path: '/manual/add-receipt' },
  { title: 'Перецепка', text: 'Правило 240/240 по топливу в полуприцепе.', path: '/trailer-swap' },
  { title: 'На выгрузке', text: 'Снова статусы заказа и CMR после разгрузки.', path: '/manual/add-cmr' },
  { title: 'Закройте рейс', text: 'Показания приборов с фото, остатки топлива, 4 фото техники.', path: '/manual/close-trip' },
  { title: 'Отчёты', text: 'Распечатайте реестр расходов и, если нужно, температурный отчёт.', path: '/manual/print-driver-report' },
];

const TripFlowPage: React.FC = () => {
  const navigate = useNavigate();
  return (
    <Layout title="Рейс от начала до конца">
      <div className="space-y-4 pb-8">
        <Callout tone="blue" icon={<Info size={24} />} title="Шпаргалка">
          Порядок действий за один рейс. Нажмите на шаг, чтобы открыть подробную инструкцию.
        </Callout>
        <div className="space-y-3">
          {steps.map((s, i) => (
            <div
              key={i}
              onClick={() => s.path && navigate(s.path)}
              className="flex items-center gap-4 p-4 rounded-xl cursor-pointer bg-white dark:bg-[#1e1e1e] border border-gray-200 dark:border-gray-800 shadow-sm active:scale-[0.98] transition-transform"
            >
              <div className="w-9 h-9 shrink-0 rounded-full bg-blue-600 text-white font-bold flex items-center justify-center">{i + 1}</div>
              <div className="flex-1">
                <h3 className="font-bold text-gray-900 dark:text-white">{s.title}</h3>
                <p className="text-sm text-gray-600 dark:text-gray-400">{s.text}</p>
              </div>
              <ChevronRight size={20} className="text-gray-400 shrink-0" />
            </div>
          ))}
        </div>
        <Callout tone="amber" icon={<Info size={24} />} title="Если что-то пошло не так">
          <span className="underline cursor-pointer" onClick={() => navigate('/manual/troubleshooting')}>
            Откройте раздел «Если что-то не работает»
          </span>
          {' '}— там разобраны частые ситуации.
        </Callout>
      </div>
    </Layout>
  );
};

export default TripFlowPage;
