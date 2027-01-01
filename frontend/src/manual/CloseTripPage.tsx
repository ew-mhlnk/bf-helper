import React, { useState } from 'react';
import { LogOut, FileText, CheckCircle, Undo, Camera, Fuel, Wrench, AlertCircle, Video } from 'lucide-react';
import Layout from '../components/Layout';
import { StepSection, Shots, VideoThumb, ModalViewer, Callout, Media } from '../components/Manual';

const P = '/photo/v27';

const CloseTripPage: React.FC = () => {
  const [media, setMedia] = useState<Media>(null);

  return (
    <Layout title="Как закрыть рейс">
      <div className="space-y-6 pb-8">

        <Callout tone="blue" icon={<Video size={24} />} title="Видео: весь процесс">
          Закрытие рейса от главного экрана до сообщения об успехе (около 1,5 минуты). Оранжевый кружок показывает, куда нажимать.
          <div className="mt-3">
            <VideoThumb src={`${P}/close-full.mp4`} onOpen={setMedia} />
          </div>
        </Callout>

        <StepSection number={1} title="Начало завершения" icon={<LogOut size={20} className="text-white pl-0.5" />} headerColor="bg-blue-600">
          <ol className="list-decimal list-inside space-y-1">
            <li>Откройте раздел <strong>«Рейсы»</strong>, вкладка <strong>«выполняется»</strong>.</li>
            <li>Под карточкой текущего рейса нажмите красную кнопку <strong>«Завершить рейс»</strong>.</li>
          </ol>
          <Shots items={[`${P}/trip-active.png`]} onOpen={setMedia} />
        </StepSection>

        <StepSection number={2} title="Заполнение данных" icon={<FileText size={20} className="text-white" />} headerColor="bg-purple-600">
          <div className="flex gap-2 p-3 bg-purple-50 dark:bg-purple-900/20 rounded-lg border border-purple-100 dark:border-purple-800">
            <AlertCircle size={20} className="text-purple-600 dark:text-purple-400 shrink-0 mt-0.5" />
            <p className="text-purple-900 dark:text-purple-200 font-medium">
              Обязательно заполните все поля, отмеченные звёздочкой (*).
            </p>
          </div>

          <div>
            <h4 className="font-bold text-gray-900 dark:text-white flex items-center gap-2 mb-1">
              <Camera size={16} className="text-blue-500" /> Одометр и рефрижератор
            </h4>
            <ul className="list-disc list-inside ml-1 space-y-1">
              <li>Сравните одометр в кабине и моточасы рефрижератора с цифрами в приложении.</li>
              <li>Если не совпадают — исправьте.</li>
              <li>Нажмите <strong>«фото»</strong> рядом с каждым показанием и сфотографируйте прибор. Оба фото обязательные.</li>
            </ul>
          </div>

          <div className="border-t border-gray-100 dark:border-gray-800 pt-3">
            <h4 className="font-bold text-gray-900 dark:text-white flex items-center gap-2 mb-1">
              <Fuel size={16} className="text-amber-500" /> Остаток топлива
            </h4>
            <ul className="list-disc list-inside ml-1 space-y-1">
              <li>Впишите остаток в <strong>автомобиле</strong> (тягаче).</li>
              <li>Впишите остаток в <strong>прицепе</strong> (рефрижераторе).</li>
              <li><strong>AdBlue</strong> и фото к нему — если это нужно для вашей машины.</li>
            </ul>
          </div>

          <Shots items={[`${P}/close-form.png`, `${P}/close-filled.png`]} onOpen={setMedia} />
        </StepSection>

        <StepSection number={3} title="Фото техники (4 снимка)" icon={<Camera size={20} className="text-white" />} headerColor="bg-orange-600">
          <p>
            Нажмите оранжевую кнопку <strong>«Фото техники: 0 из 4»</strong> и снимите машину с четырёх
            точек — так же, как при открытии рейса: перед тягача, левый бок, правый бок, левый борт прицепа.
          </p>
          <p>
            После четвёртого снимка нажмите <strong>«Готово»</strong>. Кнопка станет зелёной:
            <strong> «Фото техники: 4 из 4»</strong>.
          </p>
          <Shots items={[`${P}/close-photos.png`]} onOpen={setMedia} />
        </StepSection>

        <StepSection number={4} title="Технические проблемы" icon={<Wrench size={20} className="text-white" />} headerColor="bg-red-500">
          <p>Если всё в порядке — пропускайте.</p>
          <p>Если есть поломка — нажмите жёлтую кнопку <strong>«+»</strong>, напишите текстом и приложите фото.</p>
        </StepSection>

        <StepSection number={5} title="Отправка" icon={<CheckCircle size={20} className="text-white" />} headerColor="bg-green-600">
          <p>Проверьте, всё ли верно, и нажмите <strong>«Завершить рейс»</strong> внизу формы.</p>
          <ul className="list-disc list-inside space-y-1">
            <li>Кнопка на несколько секунд превратится в <strong>«Отменить действие»</strong> с отсчётом. Ошиблись — нажмите её.</li>
            <li>Если всё верно — просто ждите.</li>
          </ul>
          <div className="p-2 bg-gray-100 dark:bg-gray-800 rounded text-center font-medium">
            Сообщение «Запрос на завершение рейса успешно отправлен» означает успех.
          </div>
          <p>
            Обработка обычно занимает около минуты. Чтобы обновить список, потяните экран вниз —
            рейс перейдёт на вкладку <strong>«завершено»</strong>.
          </p>
          <Shots items={[`${P}/close-timer.png`, `${P}/close-sent.png`]} onOpen={setMedia} />
        </StepSection>

        <StepSection number={6} title="Как отменить?" icon={<Undo size={20} className="text-white" />} headerColor="bg-red-500">
          <p className="font-bold text-red-600 dark:text-red-400">Таймер 1 час</p>
          <p>
            Если вы закрыли рейс по ошибке или забыли что-то добавить — у вас есть 1 час, чтобы вернуть всё назад.
          </p>
          <p>
            Откройте вкладку <strong>«завершено»</strong> и нажмите кнопку <strong>«Отмена»</strong> с таймером
            на карточке закрытого рейса.
          </p>
          <Shots items={[`${P}/trips-done.png`]} onOpen={setMedia} />
        </StepSection>

      </div>

      <ModalViewer media={media} onClose={() => setMedia(null)} />
    </Layout>
  );
};

export default CloseTripPage;
