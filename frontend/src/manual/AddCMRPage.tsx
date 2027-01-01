import React, { useState } from 'react';
import { Navigation, FileText, Camera, UserCheck, AlertTriangle, BrainCircuit } from 'lucide-react';
import Layout from '../components/Layout';
import { StepSection, Shots, ModalViewer, Media } from '../components/Manual';

const P = '/photo/v27';

const AddCMRPage: React.FC = () => {
  const [media, setMedia] = useState<Media>(null);

  return (
    <Layout title="Как добавить CMR">
      <div className="space-y-6 pb-8">

        <StepSection number={1} title="Вход в заказ" icon={<Navigation size={20} className="text-white" />} headerColor="bg-blue-600">
          <ol className="list-decimal list-inside space-y-2">
            <li>Зайдите в раздел <strong>«Рейсы»</strong> и откройте свой текущий рейс.</li>
            <li>В «Списке заказов» нажмите на нужный <strong>заказ</strong>.</li>
            <li>Нажмите <strong>круглую кнопку внизу справа</strong> и выберите <strong>«Отправить документ»</strong>.</li>
          </ol>
          <Shots items={[`${P}/trip.png`, `${P}/order.png`, `${P}/action.png`]} onOpen={setMedia} />
        </StepSection>

        <StepSection number={2} title="Выбор типа документа" icon={<FileText size={20} className="text-white" />} headerColor="bg-purple-600">
          <ol className="list-decimal list-inside space-y-2">
            <li>Выберите пункт <strong>«Прочие документы»</strong>.</li>
            <li>
              Выберите тип: <strong>«CMR после загрузки»</strong> или <strong>«CMR после разгрузки»</strong> —
              строго тот, который соответствует этапу.
            </li>
            <li>В окне «Изображение» нажмите <strong>«сканер»</strong>.</li>
          </ol>
          <Shots items={[`${P}/senddoc.png`, `${P}/doctypes.png`, `${P}/source.png`]} onOpen={setMedia} />
        </StepSection>

        <StepSection number={3} title="Сканирование (советы)" icon={<Camera size={20} className="text-white" />} headerColor="bg-amber-500">
          <p className="font-bold text-gray-900 dark:text-white">Чтобы фото приняли с первого раза:</p>
          <ul className="list-disc list-inside space-y-2">
            <li><strong>Подготовка:</strong> положите документ на ровную поверхность. Обязательно <strong>протрите камеру</strong>.</li>
            <li><strong>Освещение:</strong> если темно, включите вспышку (значок молнии вверху справа).</li>
            <li><strong>Дистанция:</strong> не фотографируйте слишком далеко — текст будет размытым.</li>
            <li><strong>Кадр:</strong> в кадре не должно быть посторонних предметов, теней и бликов.</li>
          </ul>
          <p>
            Нажмите круглую кнопку съёмки. На экране <strong>«Кадрировать»</strong> поправьте синие
            углы по краям документа и нажмите <strong>«Применить»</strong>, затем <strong>«Далее»</strong>.
          </p>
          <Shots items={[`${P}/scanner.png`, `${P}/scan-crop.png`]} onOpen={setMedia} />
        </StepSection>

        <StepSection number={4} title="Автоматическая проверка качества" icon={<BrainCircuit size={20} className="text-white" />} headerColor="bg-pink-600">
          <p>
            Сразу после сканирования фото проверяет ИИ. Если снимок плохой, появится сообщение
            <strong> «Фото не принято. Плохое качество изображения»</strong>.
          </p>
          <p>В этом случае закройте сообщение и отсканируйте документ заново. Проверьте, что:</p>
          <ul className="list-disc list-inside space-y-1">
            <li>фокус камеры настроен чётко;</li>
            <li>на фото нет теней и бликов;</li>
            <li>изображение не перевёрнуто;</li>
            <li>в кадре нет посторонних предметов.</li>
          </ul>
          <Shots items={[`${P}/ai-reject.png`]} onOpen={setMedia} />
        </StepSection>

        <StepSection number={5} title="Проверка менеджером" icon={<UserCheck size={20} className="text-white" />} headerColor="bg-teal-600">
          <p>
            После загрузки у документа появится статус <strong>«Ожидание»</strong>. Это значит, что менеджер проверяет качество.
            Загруженные документы видны в заказе на вкладке <strong>«Файлы»</strong>.
          </p>
          <Shots items={['/photo/CMR-waiting.png']} onOpen={setMedia} />
        </StepSection>

        <StepSection number={6} title="Если фото НЕ одобрят" icon={<AlertTriangle size={20} className="text-white" />} headerColor="bg-red-500">
          <div className="p-3 bg-red-50 dark:bg-red-900/20 border border-red-100 dark:border-red-800 rounded-lg text-red-800 dark:text-red-300">
            Вам придёт уведомление об ошибке.
          </div>
          <ol className="list-decimal list-inside space-y-2">
            <li>Нажмите на <strong>«Три точки»</strong> (меню) рядом с отклонённым фото.</li>
            <li>Выберите пункт <strong>«Заменить фото»</strong>.</li>
            <li>Сделайте новый снимок и отправьте снова.</li>
          </ol>
          <Shots items={['/photo/CMR-rephoto.png']} onOpen={setMedia} />
        </StepSection>

      </div>

      <ModalViewer media={media} onClose={() => setMedia(null)} />
    </Layout>
  );
};

export default AddCMRPage;
