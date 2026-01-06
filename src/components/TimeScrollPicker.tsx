import { useState, useRef, useEffect, useCallback } from 'react';

interface TimeScrollPickerProps {
  startTime: string;
  endTime: string;
  onStartTimeChange: (time: string) => void;
  onEndTimeChange: (time: string) => void;
  minHour?: number;
  maxHour?: number;
}

// 時間の選択肢を生成
function generateHours(min: number, max: number): string[] {
  const hours: string[] = [];
  for (let h = min; h <= max; h++) {
    hours.push(h.toString().padStart(2, '0'));
  }
  return hours;
}

// 分の選択肢を生成 (15分刻み)
function generateMinutes(): string[] {
  return ['00', '15', '30', '45'];
}

interface ScrollWheelProps {
  items: string[];
  selectedIndex: number;
  onSelect: (index: number) => void;
  compact?: boolean;
}

function ScrollWheel({ items, selectedIndex, onSelect, compact = false }: ScrollWheelProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const itemHeight = compact ? 36 : 44;
  const visibleItems = compact ? 3 : 5;
  const containerHeight = itemHeight * visibleItems;
  const centerOffset = Math.floor(visibleItems / 2) * itemHeight;

  // スクロール位置を選択に同期
  useEffect(() => {
    if (containerRef.current) {
      const scrollPosition = selectedIndex * itemHeight;
      containerRef.current.scrollTo({
        top: scrollPosition,
        behavior: 'smooth',
      });
    }
  }, [selectedIndex, itemHeight]);

  // スクロール終了時に最も近いアイテムを選択
  const handleScroll = useCallback(() => {
    if (containerRef.current) {
      const scrollTop = containerRef.current.scrollTop;
      const newIndex = Math.round(scrollTop / itemHeight);
      const clampedIndex = Math.max(0, Math.min(items.length - 1, newIndex));
      if (clampedIndex !== selectedIndex) {
        onSelect(clampedIndex);
      }
    }
  }, [items.length, onSelect, selectedIndex, itemHeight]);

  // スクロール終了を検知するためのデバウンス
  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    let scrollTimeout: ReturnType<typeof setTimeout>;

    const handleScrollEnd = () => {
      clearTimeout(scrollTimeout);
      scrollTimeout = setTimeout(handleScroll, 100);
    };

    container.addEventListener('scroll', handleScrollEnd);
    return () => {
      container.removeEventListener('scroll', handleScrollEnd);
      clearTimeout(scrollTimeout);
    };
  }, [handleScroll]);

  return (
    <div className={`relative overflow-hidden ${compact ? 'w-12' : 'w-14'}`} style={{ height: containerHeight }}>
      {/* 選択インジケーター */}
      <div
        className="absolute left-0 right-0 pointer-events-none z-10 border-y border-[var(--color-primary)] bg-[var(--color-primary)]/5"
        style={{
          top: centerOffset,
          height: itemHeight,
        }}
      />

      {/* 上下のフェード */}
      <div
        className="absolute inset-x-0 top-0 pointer-events-none z-10"
        style={{
          height: centerOffset,
          background: 'linear-gradient(to bottom, var(--color-card) 0%, transparent 100%)',
        }}
      />
      <div
        className="absolute inset-x-0 bottom-0 pointer-events-none z-10"
        style={{
          height: centerOffset,
          background: 'linear-gradient(to top, var(--color-card) 0%, transparent 100%)',
        }}
      />

      {/* スクロールコンテナ */}
      <div
        ref={containerRef}
        className="h-full overflow-y-scroll scroll-smooth hide-scrollbar"
        style={{
          scrollSnapType: 'y mandatory',
          paddingTop: centerOffset,
          paddingBottom: centerOffset,
        }}
      >
        {items.map((item, index) => (
          <div
            key={item}
            onClick={() => onSelect(index)}
            className={`
              flex items-center justify-center cursor-pointer transition-all duration-200
              ${index === selectedIndex
                ? `text-[var(--color-primary)] font-bold ${compact ? 'text-xl' : 'text-2xl'}`
                : `text-[var(--color-text-muted)] ${compact ? 'text-base' : 'text-lg'} hover:text-[var(--color-text-secondary)]`
              }
            `}
            style={{
              height: itemHeight,
              scrollSnapAlign: 'center',
            }}
          >
            {item}
          </div>
        ))}
      </div>
    </div>
  );
}

export function TimeScrollPicker({
  startTime,
  endTime,
  onStartTimeChange,
  onEndTimeChange,
  minHour = 9,
  maxHour = 21,
}: TimeScrollPickerProps) {
  const hours = generateHours(minHour, maxHour);
  const minutes = generateMinutes();

  // 時刻をパース（15分刻みに対応）
  const parseTime = (time: string): { hour: string; minute: string } => {
    const [h, m] = time.split(':');
    const hour = h || hours[0];
    // 分を15分刻みの最も近い値に丸める
    const minuteNum = parseInt(m || '0', 10);
    const roundedMinute = Math.round(minuteNum / 15) * 15;
    const minute = (roundedMinute % 60).toString().padStart(2, '0');
    return { hour, minute };
  };

  const startParsed = parseTime(startTime);
  const endParsed = parseTime(endTime);

  const startHourIndex = hours.indexOf(startParsed.hour);
  const startMinuteIndex = minutes.indexOf(startParsed.minute);
  const endHourIndex = hours.indexOf(endParsed.hour);
  const endMinuteIndex = minutes.indexOf(endParsed.minute);

  // プリセットボタンの状態
  const [activePreset, setActivePreset] = useState<string | null>(null);

  // 時刻変更ハンドラー
  const handleStartHourChange = (index: number) => {
    const newTime = `${hours[index]}:${startParsed.minute}`;
    onStartTimeChange(newTime);
    setActivePreset(null);
  };

  const handleStartMinuteChange = (index: number) => {
    const newTime = `${startParsed.hour}:${minutes[index]}`;
    onStartTimeChange(newTime);
    setActivePreset(null);
  };

  const handleEndHourChange = (index: number) => {
    const newTime = `${hours[index]}:${endParsed.minute}`;
    onEndTimeChange(newTime);
    setActivePreset(null);
  };

  const handleEndMinuteChange = (index: number) => {
    const newTime = `${endParsed.hour}:${minutes[index]}`;
    onEndTimeChange(newTime);
    setActivePreset(null);
  };

  // プリセット設定
  const handlePreset = (preset: 'morning' | 'afternoon' | 'allday') => {
    setActivePreset(preset);
    switch (preset) {
      case 'morning':
        onStartTimeChange('09:00');
        onEndTimeChange('12:00');
        break;
      case 'afternoon':
        onStartTimeChange('13:00');
        onEndTimeChange('18:00');
        break;
      case 'allday':
        onStartTimeChange('09:00');
        onEndTimeChange('21:00');
        break;
    }
  };

  return (
    <div className="space-y-4 sm:space-y-6">
      {/* プリセットボタン */}
      <div className="grid grid-cols-3 gap-2 sm:gap-3">
        <button
          type="button"
          onClick={() => handlePreset('morning')}
          className={`
            py-2 sm:py-3 px-2 sm:px-4 rounded-xl text-sm font-medium transition-all duration-200
            ${activePreset === 'morning'
              ? 'bg-[var(--color-primary)] text-white'
              : 'bg-[var(--color-card)] text-[var(--color-text-secondary)] border border-[var(--color-border)] hover:bg-[var(--color-card-hover)] hover:text-[var(--color-text)]'
            }
          `}
        >
          <span className="block text-base sm:text-lg mb-0.5">AM</span>
          <span className="text-[10px] sm:text-xs opacity-80">9:00-12:00</span>
        </button>
        <button
          type="button"
          onClick={() => handlePreset('afternoon')}
          className={`
            py-2 sm:py-3 px-2 sm:px-4 rounded-xl text-sm font-medium transition-all duration-200
            ${activePreset === 'afternoon'
              ? 'bg-[var(--color-primary)] text-white'
              : 'bg-[var(--color-card)] text-[var(--color-text-secondary)] border border-[var(--color-border)] hover:bg-[var(--color-card-hover)] hover:text-[var(--color-text)]'
            }
          `}
        >
          <span className="block text-base sm:text-lg mb-0.5">PM</span>
          <span className="text-[10px] sm:text-xs opacity-80">13:00-18:00</span>
        </button>
        <button
          type="button"
          onClick={() => handlePreset('allday')}
          className={`
            py-2 sm:py-3 px-2 sm:px-4 rounded-xl text-sm font-medium transition-all duration-200
            ${activePreset === 'allday'
              ? 'bg-[var(--color-primary)] text-white'
              : 'bg-[var(--color-card)] text-[var(--color-text-secondary)] border border-[var(--color-border)] hover:bg-[var(--color-card-hover)] hover:text-[var(--color-text)]'
            }
          `}
        >
          <span className="block text-base sm:text-lg mb-0.5">ALL</span>
          <span className="text-[10px] sm:text-xs opacity-80">9:00-21:00</span>
        </button>
      </div>

      {/* 時刻ピッカー */}
      <div className="bg-[var(--color-card)] border border-[var(--color-border)] rounded-2xl p-4 sm:p-6">
        {/* モバイル: 縦並び / デスクトップ: 横並び */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-6">
          {/* 開始時刻 */}
          <div className="flex flex-col items-center w-full sm:w-auto">
            <span className="text-sm font-medium text-[var(--color-text)] mb-2 sm:mb-3">開始</span>
            <div className="flex items-center justify-center gap-1">
              <ScrollWheel
                items={hours}
                selectedIndex={startHourIndex >= 0 ? startHourIndex : 0}
                onSelect={handleStartHourChange}
                compact
              />
              <span className="text-xl sm:text-2xl font-bold text-[var(--color-text)] px-0.5 sm:px-1">:</span>
              <ScrollWheel
                items={minutes}
                selectedIndex={startMinuteIndex >= 0 ? startMinuteIndex : 0}
                onSelect={handleStartMinuteChange}
                compact
              />
            </div>
          </div>

          {/* 矢印 */}
          <div className="flex items-center justify-center py-2 sm:py-0 sm:px-2">
            {/* モバイル: 下矢印 / デスクトップ: 右矢印 */}
            <svg
              className="w-6 h-6 sm:w-8 sm:h-8 text-[var(--color-text-muted)] hidden sm:block"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
            </svg>
            <svg
              className="w-6 h-6 text-[var(--color-text-muted)] block sm:hidden"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
            </svg>
          </div>

          {/* 終了時刻 */}
          <div className="flex flex-col items-center w-full sm:w-auto">
            <span className="text-sm font-medium text-[var(--color-text)] mb-2 sm:mb-3">終了</span>
            <div className="flex items-center justify-center gap-1">
              <ScrollWheel
                items={hours}
                selectedIndex={endHourIndex >= 0 ? endHourIndex : 0}
                onSelect={handleEndHourChange}
                compact
              />
              <span className="text-xl sm:text-2xl font-bold text-[var(--color-text)] px-0.5 sm:px-1">:</span>
              <ScrollWheel
                items={minutes}
                selectedIndex={endMinuteIndex >= 0 ? endMinuteIndex : 0}
                onSelect={handleEndMinuteChange}
                compact
              />
            </div>
          </div>
        </div>

        {/* 選択された時間表示 */}
        <div className="mt-4 sm:mt-6 pt-3 sm:pt-4 border-t border-[var(--color-border)] text-center">
          <span className="text-xs sm:text-sm text-[var(--color-text-secondary)]">利用時間: </span>
          <span className="text-base sm:text-lg font-semibold text-[var(--color-primary)]">
            {startTime} - {endTime}
          </span>
        </div>
      </div>
    </div>
  );
}
