import React, { useState } from 'react';
import { Siren, MessageCircle, Files, Users, CreditCard, Info, AlertTriangle, LayoutGrid } from 'lucide-react';
import Layout from '../components/Layout';
import { StepSection, Shots, ModalViewer, Callout, Media } from '../components/Manual';

const P = '/photo/v27';

const AppSectionsPage: React.FC = () => {
  const [media, setMedia] = useState<Media>(null);

  return (
    <Layout title="Разделы приложения">
      <div className="space-y-6 pb-8">

        <Callout tone="blue" icon={<LayoutGrid size={24} />} title="Главный экран">
          На главном экране девять плиток. Красный кружок с цифрой на плитке — сколько там нового.
          Внизу всегда доступны четыре кнопки: главная, рейсы, чаты и тревога.
          <div className="mt-3">
            <Shots items={[`${P}/home.png`]} onOpen={setMedia} />
          </div>
        </Callout>

        <StepSection title="SOS и Тревога" icon={<Siren size={20} className="text-white" />} headerColor="bg-red-600">
          <p>
            <strong>«SOS»</strong> и <strong>«Тревога»</strong> — экстренные кнопки. «Тревога» есть и на главном экране,
            и в нижней панели на любом экране.
          </p>
          <Callout tone="red" icon={<AlertTriangle size={24} />} title="Не нажимайте для проверки">
            Используйте эти кнопки только в настоящей экстренной ситуации. В каких случаях нажимать «SOS»,
            а в каких «Тревогу», уточните у своего диспетчера до выезда.
          </Callout>
        </StepSection>

        <StepSection title="Чаты" icon={<MessageCircle size={20} className="text-white" />} headerColor="bg-amber-500">
          <p>
            У каждого тягача есть свой чат. Он называется по номеру машины, например <strong>«🚛 AT 0000-5»</strong>.
            <strong> Вся переписка во время рейса ведётся в чате машины.</strong>
          </p>
          <ul className="list-disc list-inside space-y-1">
            <li>Чат создавать не нужно: вы попадаете в него автоматически, когда открываете рейс на этом тягаче.</li>
            <li>Кроме вас в чате сотрудники офиса, которые работают с этой машиной.</li>
            <li>Пересели на другой тягач и открыли на нём рейс — вы автоматически переходите в чат новой машины, а из прежнего выходите.</li>
            <li>Чат привязан к тягачу, а не к прицепу: при перецепке чат остаётся тем же.</li>
            <li>В чате сохраняется вся история по машине, в том числе переписка прежних водителей.</li>
            <li>После завершения рейса вы остаётесь в чате машины, пока на ней не откроет рейс другой водитель.</li>
          </ul>
          <p>
            <strong>Документы в чат не отправляйте.</strong> CMR, чеки и фото пломбы из чата в рейс не попадают — менеджер
            их там не проверит. Отправляйте их через заказ: «Рейсы» → текущий рейс → заказ → «Отправить документ».
          </p>
          <p>
            Если вы всё же пришлёте в чат фото документа, помощник <strong>«Траки»</strong> ответит на него и подскажет,
            как отправить этот документ в рейс, со ссылкой на инструкцию. Сам он документ в рейс не переносит.
            На текстовые вопросы «Траки» не отвечает.
          </p>
          <p>
            Вкладки вверху списка — <strong>«Все»</strong>, <strong>«Непрочитанные»</strong>, <strong>«Групповые»</strong>,
            <strong> «Личные»</strong>. Чат <strong>«Системные уведомления»</strong> только для чтения: в него пишет система.
          </p>
          <Shots items={[`${P}/chats.png`]} onOpen={setMedia} />
        </StepSection>

        <StepSection title="Доки — ваши документы" icon={<Files size={20} className="text-white" />} headerColor="bg-orange-600">
          <p>
            Список ваших личных документов: контракт, водительское удостоверение, карточка водителя, медицинская справка,
            страховка, ADR и другие. У каждого указаны номер и <strong>срок действия</strong> с числом оставшихся дней.
          </p>
          <ul className="list-disc list-inside space-y-1">
            <li>Оранжевым выделены документы, срок которых скоро заканчивается. Сообщите об этом в офис заранее.</li>
            <li>Кнопка справа от документа позволяет поделиться им.</li>
          </ul>
          <Shots items={[`${P}/docs.png`]} onOpen={setMedia} />
        </StepSection>

        <StepSection title="Контакты" icon={<Users size={20} className="text-white" />} headerColor="bg-green-600">
          <p>
            Справочник сотрудников: имя, должность, телефон и когда человек был в приложении. Нужного человека
            можно найти через поиск (лупа вверху). Здесь же ищите телефон диспетчера или менеджера.
          </p>
          <Shots items={[`${P}/contacts.png`]} onOpen={setMedia} />
        </StepSection>

        <StepSection title="Карта" icon={<CreditCard size={20} className="text-white" />} headerColor="bg-yellow-500">
          <p>
            Чтение карточки водителя. Подключите считыватель к телефону, вставьте карту и нажмите
            <strong> «Прочитать карту»</strong>. Пока считыватель не подключён, кнопка неактивна.
          </p>
          <Shots items={[`${P}/card.png`]} onOpen={setMedia} />
        </StepSection>

        <StepSection title="Инф. экран и Справка" icon={<Info size={20} className="text-white" />} headerColor="bg-sky-600">
          <ul className="list-disc list-inside space-y-1">
            <li><strong>«Инф. экран»</strong> — информационный экран. Если вместо данных видите «Ошибка авторизации, повторите попытку» — откройте раздел ещё раз, а если не помогло, напишите диспетчеру.</li>
            <li><strong>«Справка»</strong> — эти инструкции.</li>
          </ul>
        </StepSection>

        <ModalViewer media={media} onClose={() => setMedia(null)} />
      </div>
    </Layout>
  );
};

export default AppSectionsPage;
