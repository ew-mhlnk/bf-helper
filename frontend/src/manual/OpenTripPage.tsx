import React, { useState } from 'react';
import { Play, Truck, Gauge, Camera, Wrench, CheckCircle, AlertTriangle, Video } from 'lucide-react';
import Layout from '../components/Layout';
import { StepSection, Shots, VideoThumb, ModalViewer, Callout, Media } from '../components/Manual';

const P = '/photo/v27';

const OpenTripPage: React.FC = () => {
  const [media, setMedia] = useState<Media>(null);

  return (
    <Layout title="Как открыть рейс">
      <div className="space-y-6 pb-8">

        <Callout tone="blue" icon={<Video size={24} />} title="Видео: весь процесс">
          Открытие рейса от главного экрана до сообщения об успехе (около 2 минут). Оранжевый кружок показывает, куда нажимать.
          <div className="mt-3">
            <VideoThumb src={`${P}/open-full.mp4`} onOpen={setMedia} />
          </div>
        </Callout>

        <Callout tone="amber" icon={<AlertTriangle size={24} />} title="Важно знать">
          Открывайте рейс, находясь у машины — на базе или при перецепке. Открытие состоит из
          четырёх экранов: техника, показания приборов, фото техники и список проверки.
          Кнопка «Далее» не сработает, пока не заполнены поля со звёздочкой <strong>*</strong>.
        </Callout>

        <StepSection number={1} title="Запуск" icon={<Play size={20} className="text-white" />} headerColor="bg-blue-600">
          <p>
            Откройте раздел <strong>«Рейсы»</strong>. На вкладке <strong>«выполняется»</strong> нажмите
            зелёную кнопку <strong>«Начать новый рейс»</strong> (или круглую кнопку «+» внизу справа).
          </p>
          <Shots items={[`${P}/home.png`, `${P}/trips-empty.png`]} onOpen={setMedia} />
        </StepSection>

        <StepSection number={2} title="Тягач и прицеп" icon={<Truck size={20} className="text-white" />} headerColor="bg-indigo-600">
          <ul className="list-disc list-inside space-y-1">
            <li>Нажмите на поле <strong>«Автомобиль»</strong> и выберите тягач. Это поле обязательное.</li>
            <li>Так же выберите <strong>«Прицеп»</strong> (нужен не для всех рейсов).</li>
            <li>
              В списке показана техника рядом с вами. Если нужной машины нет — включите
              переключатель <strong>«Показать все»</strong> и найдите её по номеру через «Поиск».
            </li>
            <li>Нажмите <strong>«Далее»</strong>.</li>
          </ul>
          <Shots items={[`${P}/open-step1.png`, `${P}/open-pick.png`]} onOpen={setMedia} />
        </StepSection>

        <StepSection number={3} title="Показания приборов" icon={<Gauge size={20} className="text-white" />} headerColor="bg-emerald-600">
          <ul className="list-disc list-inside space-y-1">
            <li>Сверьте <strong>одометр</strong> и <strong>моточасы рефрижератора</strong> с приборами. Если цифры не совпадают — исправьте.</li>
            <li>Рядом с каждым показанием нажмите <strong>«фото»</strong> и сфотографируйте прибор. Оба фото обязательные.</li>
            <li>Впишите <strong>остаток топлива</strong> в тягаче и в прицепе.</li>
            <li><strong>AdBlue</strong> и фото к нему заполняйте, если это нужно для вашей машины.</li>
          </ul>
          <p>
            При нажатии на «фото» приложение спросит источник: <strong>сканер</strong>, <strong>камера</strong> или <strong>галерея</strong>.
            Для приборов выбирайте «камера». После снимка на месте кнопки появится миниатюра.
          </p>
          <Shots items={[`${P}/open-step2.png`, `${P}/source.png`]} onOpen={setMedia} />
        </StepSection>

        <StepSection number={4} title="Фото техники (4 снимка)" icon={<Camera size={20} className="text-white" />} headerColor="bg-orange-600">
          <p>
            Приложение по очереди просит снять машину с четырёх точек. На схеме оранжевым отмечено,
            откуда снимать сейчас. Нажмите <strong>«Сделать фото»</strong>, снимите и подтвердите.
          </p>
          <ol className="list-decimal list-inside space-y-1">
            <li><strong>Перед тягача</strong> — спереди по центру, 3–5 м от кабины: вся кабина и номер.</li>
            <li><strong>Левый бок тягача</strong> — 3–4 м: вся кабина и колёса тягача.</li>
            <li><strong>Правый бок тягача</strong> — 3–4 м: вся кабина и колёса тягача.</li>
            <li><strong>Левый борт прицепа</strong> — отойдите так, чтобы прицеп влез целиком.</li>
          </ol>
          <p>
            Снятая точка становится зелёной. Неудачный кадр можно заменить кнопкой <strong>«Переснять»</strong>.
            Когда все четыре точки зелёные — нажмите <strong>«Далее»</strong>.
          </p>
          <Shots items={[`${P}/open-step3.png`, `${P}/open-step3-done.png`]} onOpen={setMedia} />
        </StepSection>

        <StepSection number={5} title="Тех. состояние и список проверки" icon={<Wrench size={20} className="text-white" />} headerColor="bg-orange-500">
          <ul className="list-disc list-inside space-y-1">
            <li>Если есть замечания по технике — нажмите жёлтую кнопку <strong>«+»</strong>, опишите проблему и приложите фото.</li>
            <li>
              В <strong>«Списке для проверки»</strong> отметьте каждый пункт: зелёная галочка — есть,
              крестик — нет. В списке топливные карты и приборы оплаты дорог (BelToll, Платон).
            </li>
            <li>Включите переключатель <strong>«Данные проверены и верны»</strong> — без него рейс не откроется.</li>
          </ul>
          <Shots items={[`${P}/open-step4.png`, `${P}/open-confirm.png`]} onOpen={setMedia} />
        </StepSection>

        <div className="p-6 rounded-2xl bg-gradient-to-br from-green-600 to-teal-700 shadow-lg text-white space-y-3">
          <div className="flex items-center gap-3">
            <CheckCircle size={28} className="shrink-0" />
            <h3 className="text-xl font-bold">Подтверждение</h3>
          </div>
          <p className="text-sm opacity-95">
            Нажмите <strong>«Начать новый рейс»</strong>. Кнопка на несколько секунд превратится в
            <strong> «Отменить действие»</strong> с обратным отсчётом — нажмите её, если ошиблись.
            Если не нажимать, рейс откроется и появится на вкладке «выполняется».
          </p>
          <p className="text-sm opacity-95">
            Открыли рейс по ошибке? В течение часа на карточке рейса есть кнопка <strong>«Отмена»</strong> с таймером.
          </p>
          <Shots items={[`${P}/open-timer.png`, `${P}/trip-active.png`]} onOpen={setMedia} />
        </div>

      </div>

      <ModalViewer media={media} onClose={() => setMedia(null)} />
    </Layout>
  );
};

export default OpenTripPage;
