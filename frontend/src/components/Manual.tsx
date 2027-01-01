import React from 'react';
import { ZoomIn, X, PlayCircle } from 'lucide-react';

// Общие блоки для страниц инструкций (скриншоты версии приложения 2.7)

export type Media = { type: 'img' | 'video'; src: string } | null;

interface StepProps {
  number?: number; // без номера — обычный раздел, не шаг
  title: string;
  icon: React.ReactNode;
  headerColor: string;
  children: React.ReactNode;
}

export const StepSection: React.FC<StepProps> = ({ number, title, icon, headerColor, children }) => (
  <div className="rounded-2xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-[#1e1e1e] overflow-hidden shadow-sm">
    <div className="flex items-center gap-3 p-3 border-b border-gray-100 dark:border-gray-800">
      <div className={`shrink-0 w-8 h-8 rounded-full flex items-center justify-center shadow-md ${headerColor}`}>
        {icon}
      </div>
      <h3 className="font-bold text-gray-900 dark:text-white flex-1">
        {number ? <>Шаг {number}: <span className="font-normal opacity-80">{title}</span></> : title}
      </h3>
    </div>
    <div className="p-4 space-y-3 text-sm text-gray-700 dark:text-gray-300 leading-relaxed">
      {children}
    </div>
  </div>
);

const GRID: Record<number, string> = {
  1: 'grid-cols-1 max-w-[220px] mx-auto',
  2: 'grid-cols-2',
  3: 'grid-cols-3',
};

// Ряд скриншотов телефона: показываем верх экрана, по нажатию — целиком
export const Shots: React.FC<{ items: string[]; onOpen: (m: Media) => void }> = ({ items, onOpen }) => (
  <div>
    <div className={`grid gap-2 ${GRID[Math.min(items.length, 3)]}`}>
      {items.map((src) => (
        <div
          key={src}
          className="relative cursor-pointer rounded-xl overflow-hidden border border-gray-200 dark:border-gray-700 shadow-sm bg-black/5 active:scale-[0.98] transition-transform"
          onClick={() => onOpen({ type: 'img', src })}
        >
          <img src={src} alt="Скриншот приложения" className="w-full aspect-[9/16] object-cover object-top" />
        </div>
      ))}
    </div>
    <p className="mt-1 text-xs text-center text-gray-400 flex items-center justify-center gap-1">
      <ZoomIn size={12} /> Нажмите на фото, чтобы увеличить
    </p>
  </div>
);

export const VideoThumb: React.FC<{ src: string; onOpen: (m: Media) => void }> = ({ src, onOpen }) => (
  <div
    className="relative cursor-pointer rounded-xl overflow-hidden border border-gray-200 dark:border-gray-700 shadow-sm bg-gray-900 h-48 flex items-center justify-center"
    onClick={() => onOpen({ type: 'video', src })}
  >
    <img src={src.replace(/\.mp4$/, '.jpg')} alt="Видео" className="w-full h-full object-cover object-top opacity-60" />
    <div className="absolute inset-0 flex items-center justify-center">
      <PlayCircle size={48} className="text-white opacity-90" />
    </div>
  </div>
);

// Плеер: сначала WebM (играет везде, в том числе в Opera без системных кодеков), затем MP4
export const WebVideo: React.FC<{ src: string }> = ({ src }) => (
  <video
    key={src}
    controls
    autoPlay
    playsInline
    poster={src.replace(/\.mp4$/, '.jpg')}
    className="max-w-full max-h-[85vh] rounded-lg shadow-2xl"
    onClick={(e) => e.stopPropagation()}
  >
    <source src={src.replace(/\.mp4$/, '.webm')} type="video/webm" />
    <source src={src} type="video/mp4" />
  </video>
);

export const ModalViewer: React.FC<{ media: Media; onClose: () => void }> = ({ media, onClose }) => {
  if (!media) return null;
  return (
    <div
      className="fixed inset-0 z-[100] bg-black/95 backdrop-blur-sm flex items-center justify-center p-4"
      onClick={onClose}
    >
      <div className="relative w-full max-w-4xl flex flex-col items-center">
        {media.type === 'img' ? (
          <img src={media.src} alt="Просмотр" className="max-w-full max-h-[85vh] rounded-lg shadow-2xl" />
        ) : (
          <WebVideo src={media.src} />
        )}
        <button
          className="absolute -top-12 right-0 p-2 text-white/80 hover:text-white bg-gray-800/50 rounded-full"
          onClick={onClose}
        >
          <X size={32} />
        </button>
      </div>
    </div>
  );
};

const TONES = {
  red: 'border-red-200 bg-red-50 dark:bg-red-900/20 dark:border-red-800 text-red-800 dark:text-red-300',
  amber: 'border-amber-200 bg-amber-50 dark:bg-amber-900/20 dark:border-amber-800 text-amber-800 dark:text-amber-300',
  blue: 'border-blue-100 bg-blue-50 dark:bg-blue-900/20 dark:border-blue-800 text-blue-900 dark:text-blue-200',
  green: 'border-green-200 bg-green-50 dark:bg-green-900/20 dark:border-green-800 text-green-800 dark:text-green-300',
};

export const Callout: React.FC<{
  tone: keyof typeof TONES;
  icon: React.ReactNode;
  title: string;
  children: React.ReactNode;
}> = ({ tone, icon, title, children }) => (
  <div className={`p-4 rounded-xl border flex gap-3 items-start ${TONES[tone]}`}>
    <div className="shrink-0 mt-0.5">{icon}</div>
    <div>
      <h3 className="font-bold text-lg leading-tight">{title}</h3>
      <div className="text-sm mt-1 leading-relaxed opacity-90">{children}</div>
    </div>
  </div>
);
