import React, { useState } from 'react';
import { QrCode, Printer, Wrench, FolderOpen, StickyNote, FileText, Info } from 'lucide-react';
import Layout from '../components/Layout';
import { StepSection, Shots, ModalViewer, Callout, Media } from '../components/Manual';

const P = '/photo/v27';

const TripToolsPage: React.FC = () => {
  const [media, setMedia] = useState<Media>(null);

  return (
    <Layout title="Экран рейса и заказа">
      <div className="space-y-6 pb-8">

        <Callout tone="blue" icon={<Info size={24} />} title="Где это находится">
          Раздел <strong>«Рейсы»</strong> → вкладка <strong>«выполняется»</strong>. На карточке рейса есть QR-код,
          кнопки «Печать» и «Завершить рейс». Значок списка справа на карточке открывает рейс с заказами.
          <div className="mt-3">
            <Shots items={[`${P}/trip-active.png`, `${P}/trip.png`]} onOpen={setMedia} />
          </div>
        </Callout>

        <StepSection title="QR-код рейса" icon={<QrCode size={20} className="text-white" />} headerColor="bg-slate-700">
          <p>
            Нажмите на QR-код на карточке рейса — он откроется крупно на весь экран. Покажите его тому, кто просит
            отсканировать код рейса. Закрыть — кнопка <strong>«Закрыть»</strong>.
          </p>
        </StepSection>

        <StepSection title="Печать" icon={<Printer size={20} className="text-white" />} headerColor="bg-amber-500">
          <p>Кнопка <strong>«Печать»</strong> на карточке рейса открывает три документа:</p>
          <ul className="list-disc list-inside space-y-1">
            <li><strong>Путевой лист</strong></li>
            <li><strong>Реестр расходов</strong> — отчёт по чекам и топливу</li>
            <li><strong>Температурный отчёт</strong></li>
          </ul>
          <p>Те же пункты есть в заказе: круглая кнопка внизу справа → «Печать».</p>
          <Shots items={[`${P}/print-menu.png`]} onOpen={setMedia} />
        </StepSection>

        <StepSection title="Замечание по технике в пути" icon={<Wrench size={20} className="text-white" />} headerColor="bg-orange-600">
          <p>Замечание можно добавить в любой момент рейса, а не только при открытии и закрытии.</p>
          <ul className="list-decimal list-inside space-y-1">
            <li>Откройте рейс и разверните оранжевую шапку (стрелка вниз).</li>
            <li>В блоке <strong>«Техническое состояние ТС»</strong> нажмите жёлтую кнопку <strong>«+»</strong>.</li>
            <li>Выберите, к чему относится замечание: <strong>автомобиль</strong> или <strong>прицеп</strong>.</li>
            <li>Опишите проблему в поле <strong>«Заметка»</strong> (обязательно) и приложите фото.</li>
            <li>Если проблема уже была раньше, включите <strong>«Повторно»</strong>.</li>
            <li>Нажмите <strong>«Сохранить»</strong>.</li>
          </ul>
          <Shots items={[`${P}/tech-note.png`]} onOpen={setMedia} />
        </StepSection>

        <StepSection title="Заказ: детали, файлы, заметки" icon={<FolderOpen size={20} className="text-white" />} headerColor="bg-blue-600">
          <p>Нажмите на заказ в рейсе. Вверху три вкладки:</p>
          <ul className="list-disc list-inside space-y-1">
            <li><strong>«Детали»</strong> — груз, адреса и время загрузки и разгрузки, кнопка «Статус заказа».</li>
            <li><strong>«Файлы»</strong> — документы, которые уже отправлены по этому заказу. Здесь проверяйте, что CMR или фото пломбы дошли.</li>
            <li><strong>«Заметки»</strong> — заметки по заказу.</li>
          </ul>
          <Shots items={[`${P}/order-tabs.png`, `${P}/action.png`]} onOpen={setMedia} />
        </StepSection>

        <StepSection title="Добавить заметку" icon={<StickyNote size={20} className="text-white" />} headerColor="bg-emerald-600">
          <ul className="list-decimal list-inside space-y-1">
            <li>В заказе нажмите круглую кнопку внизу справа и выберите <strong>«Добавить заметку»</strong>.</li>
            <li>Напишите текст. При необходимости отметьте тег, например «Документы» или «Загрузка».</li>
            <li>Нажмите галочку вверху справа, чтобы сохранить.</li>
          </ul>
          <Shots items={[`${P}/note.png`]} onOpen={setMedia} />
        </StepSection>

        <StepSection title="Какой тип документа выбрать" icon={<FileText size={20} className="text-white" />} headerColor="bg-purple-600">
          <p>Круглая кнопка → <strong>«Отправить документ»</strong>:</p>
          <ul className="list-disc list-inside space-y-1">
            <li><strong>Платежи</strong> — чеки и расходы.</li>
            <li><strong>Обмены валюты</strong> — документы об обмене валюты.</li>
            <li><strong>Прочие документы</strong> — всё остальное. Дальше выберите тип из списка:</li>
          </ul>
          <ul className="list-disc list-inside space-y-1 pl-5">
            <li><strong>CMR после загрузки</strong> и <strong>CMR после разгрузки</strong></li>
            <li><strong>Фото Замок + Пломба</strong></li>
            <li><strong>Temperature display</strong> — показания дисплея температуры</li>
            <li><strong>Карта простоя</strong></li>
            <li><strong>Прочие</strong> — если ни один тип не подходит</li>
          </ul>
          <Shots items={[`${P}/senddoc.png`, `${P}/doctypes.png`]} onOpen={setMedia} />
        </StepSection>

        <ModalViewer media={media} onClose={() => setMedia(null)} />
      </div>
    </Layout>
  );
};

export default TripToolsPage;
