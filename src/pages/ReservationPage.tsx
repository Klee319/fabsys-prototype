import { useState, useMemo, useEffect } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { Layout } from '../components/Layout';
import { Button } from '../components/Button';
import { Card } from '../components/Card';
import { SelectMenu } from '../components/SelectMenu';
import { TimeScrollPicker } from '../components/TimeScrollPicker';
import { Tooltip } from '../components/Tooltip';
import { useApp } from '../context/AppContext';
import {
  EQUIPMENT_CATEGORIES,
  EQUIPMENT_LIST,
  generateMockBookings,
  getEquipmentAvailability,
} from '../types';
import type { Equipment, EquipmentBooking } from '../types';

// ステップの定義
type StepType = 'type' | 'equipment' | 'date' | 'time' | 'memo';

// 利用タイプの定義
type UsageType = 'equipment' | 'space_only' | null;

interface StepConfig {
  key: StepType;
  label: string;
}

// カレンダーコンポーネント
interface CalendarProps {
  selectedDate: string | null;
  onSelectDate: (date: string) => void;
  equipmentId?: string | null;
  bookings?: EquipmentBooking[];
}

function Calendar({ selectedDate, onSelectDate, equipmentId, bookings = [] }: CalendarProps) {
  const [currentMonth, setCurrentMonth] = useState(() => {
    const today = new Date();
    return new Date(today.getFullYear(), today.getMonth(), 1);
  });

  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const year = currentMonth.getFullYear();
  const month = currentMonth.getMonth();

  // 月の日数を取得
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  // 月の最初の日の曜日を取得 (0 = 日曜日)
  const firstDayOfMonth = new Date(year, month, 1).getDay();

  // カレンダーの日付配列を生成
  const calendarDays = useMemo(() => {
    const days: (number | null)[] = [];
    // 月初めの空白
    for (let i = 0; i < firstDayOfMonth; i++) {
      days.push(null);
    }
    // 日付
    for (let day = 1; day <= daysInMonth; day++) {
      days.push(day);
    }
    return days;
  }, [firstDayOfMonth, daysInMonth]);

  const handlePrevMonth = () => {
    setCurrentMonth(new Date(year, month - 1, 1));
  };

  const handleNextMonth = () => {
    setCurrentMonth(new Date(year, month + 1, 1));
  };

  const formatDateString = (day: number): string => {
    const m = (month + 1).toString().padStart(2, '0');
    const d = day.toString().padStart(2, '0');
    return `${year}-${m}-${d}`;
  };

  const isDateSelectable = (day: number): boolean => {
    const date = new Date(year, month, day);
    date.setHours(0, 0, 0, 0);
    return date >= today;
  };

  // 機材の予約状況を取得
  const getBookingStatus = (dateString: string): EquipmentBooking | null => {
    if (!equipmentId) return null;
    return getEquipmentAvailability(equipmentId, dateString, bookings);
  };

  // 予約状況に応じたスタイルとツールチップ内容を取得
  const getDateStatusInfo = (dateString: string): {
    isBookedFull: boolean;
    isBookedPartial: boolean;
    tooltipContent: React.ReactNode | null;
  } => {
    const booking = getBookingStatus(dateString);

    if (!booking || booking.status === 'available') {
      return { isBookedFull: false, isBookedPartial: false, tooltipContent: null };
    }

    if (booking.status === 'full') {
      return {
        isBookedFull: true,
        isBookedPartial: false,
        tooltipContent: (
          <div className="text-center">
            <div className="flex items-center gap-1.5 text-[var(--color-error)]">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M18.364 18.364A9 9 0 005.636 5.636m12.728 12.728A9 9 0 015.636 5.636m12.728 12.728L5.636 5.636" />
              </svg>
              <span className="font-semibold">予約で埋まっています</span>
            </div>
            <p className="text-[var(--color-text-muted)] mt-1">別の日付を選択してください</p>
          </div>
        ),
      };
    }

    // partial
    return {
      isBookedFull: false,
      isBookedPartial: true,
      tooltipContent: (
        <div className="text-center">
          <div className="flex items-center gap-1.5 text-[var(--color-warning)]">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
            </svg>
            <span className="font-semibold">一部予約あり</span>
          </div>
          {booking.bookedSlots && (
            <p className="text-[var(--color-text-muted)] mt-1">
              {booking.bookedSlots.join(', ')}
            </p>
          )}
        </div>
      ),
    };
  };

  const weekDays = ['日', '月', '火', '水', '木', '金', '土'];

  return (
    <div className="bg-[var(--color-card)] rounded-2xl border border-[var(--color-border)] p-4 sm:p-6">
      {/* 月のナビゲーション */}
      <div className="flex items-center justify-between mb-4">
        <button
          onClick={handlePrevMonth}
          className="p-2 hover:bg-[var(--color-surface-light)] rounded-lg transition-colors text-[var(--color-text-secondary)] hover:text-[var(--color-text)]"
          aria-label="前の月"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
        </button>
        <h3 className="text-lg font-medium text-[var(--color-text)]">
          {year}年{month + 1}月
        </h3>
        <button
          onClick={handleNextMonth}
          className="p-2 hover:bg-[var(--color-surface-light)] rounded-lg transition-colors text-[var(--color-text-secondary)] hover:text-[var(--color-text)]"
          aria-label="次の月"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
          </svg>
        </button>
      </div>

      {/* 凡例 */}
      {equipmentId && (
        <div className="flex items-center justify-center gap-4 mb-4 text-xs">
          <div className="flex items-center gap-1.5">
            <div className="w-3 h-3 rounded-full bg-[var(--color-success)]" />
            <span className="text-[var(--color-text-secondary)]">空き</span>
          </div>
          <div className="flex items-center gap-1.5">
            <div className="w-3 h-3 rounded-full bg-[var(--color-warning)]" />
            <span className="text-[var(--color-text-secondary)]">一部予約あり</span>
          </div>
          <div className="flex items-center gap-1.5">
            <div className="w-3 h-3 rounded-full bg-[var(--color-error)]" />
            <span className="text-[var(--color-text-secondary)]">予約済み</span>
          </div>
        </div>
      )}

      {/* 曜日ヘッダー */}
      <div className="grid grid-cols-7 mb-2">
        {weekDays.map((day, index) => (
          <div
            key={day}
            className={`text-center text-sm font-medium py-2 ${
              index === 0 ? 'text-[var(--color-error)]' : index === 6 ? 'text-[var(--color-primary)]' : 'text-[var(--color-text-secondary)]'
            }`}
          >
            {day}
          </div>
        ))}
      </div>

      {/* 日付グリッド */}
      <div className="grid grid-cols-7 gap-1">
        {calendarDays.map((day, index) => {
          if (day === null) {
            return <div key={`empty-${index}`} className="p-2" />;
          }

          const dateString = formatDateString(day);
          const isSelected = selectedDate === dateString;
          const isPastDate = !isDateSelectable(day);
          const dayOfWeek = (firstDayOfMonth + day - 1) % 7;
          const isSunday = dayOfWeek === 0;
          const isSaturday = dayOfWeek === 6;

          // 機材の予約状況を取得
          const { isBookedFull, isBookedPartial, tooltipContent } = getDateStatusInfo(dateString);
          const isSelectable = !isPastDate && !isBookedFull;

          // 日付ボタンの内容
          const dateButton = (
            <button
              onClick={() => isSelectable && onSelectDate(dateString)}
              disabled={!isSelectable}
              className={`
                relative w-full p-2 text-center rounded-lg transition-all
                ${isSelected
                  ? 'bg-[var(--color-primary)] text-white font-medium'
                  : isBookedFull
                    ? 'bg-[var(--color-error)]/10 text-[var(--color-text-muted)] cursor-not-allowed'
                    : isBookedPartial
                      ? 'bg-[var(--color-warning)]/10 hover:bg-[var(--color-warning)]/20 text-[var(--color-text)]'
                      : isPastDate
                        ? 'text-[var(--color-text-muted)] cursor-not-allowed'
                        : 'hover:bg-[var(--color-surface-light)] text-[var(--color-text)]'
                }
                ${!isSelected && isSelectable && isSunday ? 'text-[var(--color-error)]' : ''}
                ${!isSelected && isSelectable && isSaturday ? 'text-[var(--color-primary)]' : ''}
              `}
            >
              {day}
              {/* 予約状況インジケーター */}
              {!isSelected && !isPastDate && equipmentId && (
                <span
                  className={`
                    absolute bottom-1 left-1/2 -translate-x-1/2 w-1.5 h-1.5 rounded-full
                    ${isBookedFull
                      ? 'bg-[var(--color-error)]'
                      : isBookedPartial
                        ? 'bg-[var(--color-warning)]'
                        : 'bg-[var(--color-success)]'
                    }
                  `}
                />
              )}
            </button>
          );

          // ツールチップで包む（全日予約または一部予約の場合）
          if (tooltipContent && !isPastDate) {
            return (
              <Tooltip key={day} content={tooltipContent} position="top">
                {dateButton}
              </Tooltip>
            );
          }

          return <div key={day}>{dateButton}</div>;
        })}
      </div>
    </div>
  );
}

// ステッププログレスインジケーター
interface StepProgressProps {
  steps: StepConfig[];
  currentStepIndex: number;
}

function StepProgress({ steps, currentStepIndex }: StepProgressProps) {
  return (
    <div className="mb-6 sm:mb-8">
      <div className="flex items-center justify-between">
        {steps.map((step, index) => (
          <div key={step.key} className="flex items-center flex-1">
            <div className="flex flex-col items-center flex-1">
              <div
                className={`
                  w-8 h-8 sm:w-10 sm:h-10 rounded-full flex items-center justify-center text-sm sm:text-base font-medium
                  transition-all duration-200 shadow-sm
                  ${index < currentStepIndex
                    ? 'bg-[var(--color-success)] text-white'
                    : index === currentStepIndex
                      ? 'bg-gradient-to-br from-[var(--color-primary)] to-[var(--color-accent)] text-white shadow-md'
                      : 'bg-[var(--color-surface-light)] text-[var(--color-text-muted)] border border-[var(--color-border)]'
                  }
                `}
              >
                {index < currentStepIndex ? (
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                ) : (
                  index + 1
                )}
              </div>
              <span
                className={`
                  text-xs mt-1 text-center
                  ${index <= currentStepIndex ? 'text-[var(--color-text)]' : 'text-[var(--color-text-muted)]'}
                `}
              >
                {step.label}
              </span>
            </div>
            {index < steps.length - 1 && (
              <div
                className={`
                  h-0.5 flex-1 mx-2 -mt-5
                  ${index < currentStepIndex ? 'bg-[var(--color-success)]' : 'bg-[var(--color-border)]'}
                `}
              />
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

export function ReservationPage() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const { dispatch } = useApp();

  // 利用タイプ選択状態
  const [usageType, setUsageType] = useState<UsageType>(null);
  const isSpaceOnly = usageType === 'space_only';

  // 機材選択状態
  const [selectedCategory, setSelectedCategory] = useState<string>('');
  const [selectedEquipment, setSelectedEquipment] = useState<Equipment | null>(null);

  // 日付選択状態
  const [selectedDate, setSelectedDate] = useState<string | null>(null);

  // 時間選択状態（新しいスクロールピッカー用）
  const [startTime, setStartTime] = useState<string>('09:00');
  const [endTime, setEndTime] = useState<string>('10:00');

  // メモ状態
  const [memo, setMemo] = useState('');

  // 現在のステップ
  const [currentStep, setCurrentStep] = useState<StepType>('type');

  // ステップ設定（利用タイプに応じて動的に変更）
  const steps: StepConfig[] = useMemo(() => {
    if (usageType === 'space_only') {
      return [
        { key: 'type', label: '利用タイプ' },
        { key: 'date', label: '日付選択' },
        { key: 'time', label: '時間選択' },
        { key: 'memo', label: '詳細入力' },
      ];
    }
    if (usageType === 'equipment') {
      return [
        { key: 'type', label: '利用タイプ' },
        { key: 'equipment', label: '機材選択' },
        { key: 'date', label: '日付選択' },
        { key: 'time', label: '時間選択' },
        { key: 'memo', label: '詳細入力' },
      ];
    }
    // usageTypeが未選択の場合
    return [
      { key: 'type', label: '利用タイプ' },
      { key: 'equipment', label: '機材選択' },
      { key: 'date', label: '日付選択' },
      { key: 'time', label: '時間選択' },
      { key: 'memo', label: '詳細入力' },
    ];
  }, [usageType]);

  // searchParamsは使用しないが互換性のために残す
  void searchParams;

  const currentStepIndex = steps.findIndex(s => s.key === currentStep);

  // カテゴリでフィルタリングされた機材リスト
  const filteredEquipment = useMemo(() => {
    if (!selectedCategory) return [];
    return EQUIPMENT_LIST.filter(eq => eq.category === selectedCategory);
  }, [selectedCategory]);

  // モック予約データを生成（コンポーネント初期化時に一度だけ）
  const mockBookings = useMemo(() => generateMockBookings(), []);

  // 予約タイプをコンテキストに設定（利用タイプが選択されたとき）
  useEffect(() => {
    if (usageType) {
      dispatch({ type: 'SET_RESERVATION_TYPE', payload: usageType });
    }
  }, [usageType, dispatch]);

  // 次のステップへ進む
  const handleNext = () => {
    const nextIndex = currentStepIndex + 1;
    if (nextIndex < steps.length) {
      setCurrentStep(steps[nextIndex].key);
    }
  };

  // 前のステップへ戻る
  const handleBack = () => {
    const prevIndex = currentStepIndex - 1;
    if (prevIndex >= 0) {
      setCurrentStep(steps[prevIndex].key);
    }
  };

  // 予約確認画面へ進む
  const handleConfirm = () => {
    // 選択内容をコンテキストに保存
    if (!isSpaceOnly && selectedEquipment) {
      dispatch({
        type: 'SET_EQUIPMENT',
        payload: {
          id: selectedEquipment.id,
          name: selectedEquipment.name,
          category: selectedEquipment.category,
        },
      });
    }
    if (selectedDate) {
      dispatch({ type: 'SET_DATE', payload: selectedDate });
    }
    // 新しい時間形式でタイムスロットを設定
    dispatch({
      type: 'SET_TIMESLOT',
      payload: {
        id: `slot-${startTime}-${endTime}`,
        startTime,
        endTime,
        available: true,
      },
    });
    dispatch({ type: 'SET_MEMO', payload: memo });

    navigate('/confirm');
  };

  // 時間の妥当性チェック
  const isTimeValid = (): boolean => {
    const [startH, startM] = startTime.split(':').map(Number);
    const [endH, endM] = endTime.split(':').map(Number);
    const startMinutes = startH * 60 + startM;
    const endMinutes = endH * 60 + endM;
    return endMinutes > startMinutes;
  };

  // 次へボタンの有効/無効判定
  const isNextEnabled = (): boolean => {
    switch (currentStep) {
      case 'type':
        return usageType !== null;
      case 'equipment':
        return selectedEquipment !== null;
      case 'date':
        return selectedDate !== null;
      case 'time':
        return isTimeValid();
      case 'memo':
        return true;
      default:
        return false;
    }
  };

  // 利用タイプ選択ステップのレンダリング
  const renderTypeStep = () => (
    <div className="space-y-4 sm:space-y-6">
      <h2 className="text-lg sm:text-xl font-medium text-[var(--color-text)]">利用タイプを選択してください</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {/* 機材利用カード */}
        <Card
          onClick={() => setUsageType('equipment')}
          selected={usageType === 'equipment'}
          hoverable
          padding="lg"
        >
          <div className="flex flex-col items-center text-center py-4">
            <div className="w-16 h-16 bg-gradient-to-br from-[var(--color-primary)]/10 to-[var(--color-accent)]/10 rounded-2xl flex items-center justify-center mb-4">
              <svg className="w-8 h-8 text-[var(--color-primary)]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 3v2m6-2v2M9 19v2m6-2v2M5 9H3m2 6H3m18-6h-2m2 6h-2M7 19h10a2 2 0 002-2V7a2 2 0 00-2-2H7a2 2 0 00-2 2v10a2 2 0 002 2zM9 9h6v6H9V9z" />
              </svg>
            </div>
            <h3 className="text-lg font-semibold text-[var(--color-text)] mb-2">機材利用</h3>
            <p className="text-sm text-[var(--color-text-secondary)]">
              3Dプリンタ、レーザーカッター等の機材を予約
            </p>
          </div>
        </Card>

        {/* スペースのみカード */}
        <Card
          onClick={() => setUsageType('space_only')}
          selected={usageType === 'space_only'}
          hoverable
          padding="lg"
        >
          <div className="flex flex-col items-center text-center py-4">
            <div className="w-16 h-16 bg-gradient-to-br from-[var(--color-accent)]/10 to-[var(--color-primary)]/10 rounded-2xl flex items-center justify-center mb-4">
              <svg className="w-8 h-8 text-[var(--color-accent)]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
              </svg>
            </div>
            <h3 className="text-lg font-semibold text-[var(--color-text)] mb-2">スペースのみ</h3>
            <p className="text-sm text-[var(--color-text-secondary)]">
              作業スペースのみを予約（機材なし）
            </p>
          </div>
        </Card>
      </div>
    </div>
  );

  // カテゴリ選択用のオプション
  const categoryOptions = useMemo(() => {
    return EQUIPMENT_CATEGORIES.map((cat) => ({
      value: cat.id,
      label: cat.name,
      icon: (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 3v2m6-2v2M9 19v2m6-2v2M5 9H3m2 6H3m18-6h-2m2 6h-2M7 19h10a2 2 0 002-2V7a2 2 0 00-2-2H7a2 2 0 00-2 2v10a2 2 0 002 2zM9 9h6v6H9V9z" />
        </svg>
      ),
    }));
  }, []);

  // 機材選択ステップのレンダリング
  const renderEquipmentStep = () => (
    <div className="space-y-4 sm:space-y-6">
      <h2 className="text-lg sm:text-xl font-medium text-[var(--color-text)]">機材を選択してください</h2>

      {/* カテゴリ選択 */}
      <SelectMenu
        label="カテゴリ"
        options={categoryOptions}
        value={selectedCategory}
        onChange={(value) => {
          setSelectedCategory(value);
          setSelectedEquipment(null);
        }}
        placeholder="カテゴリを選択"
      />

      {/* 機材リスト */}
      {selectedCategory && (
        <div className="space-y-2">
          <label className="block text-sm font-medium text-[var(--color-text)]">
            機材
          </label>
          {filteredEquipment.length === 0 ? (
            <p className="text-sm text-[var(--color-text-secondary)]">
              このカテゴリに機材がありません
            </p>
          ) : (
            <div className="space-y-2">
              {filteredEquipment.map((equipment) => (
                <Card
                  key={equipment.id}
                  onClick={() => equipment.available && setSelectedEquipment(equipment)}
                  selected={selectedEquipment?.id === equipment.id}
                  hoverable={equipment.available}
                  className={!equipment.available ? 'opacity-50' : ''}
                >
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-medium text-[var(--color-text)]">{equipment.name}</p>
                      <p className="text-sm text-[var(--color-text-secondary)]">
                        ID: {equipment.id}
                      </p>
                    </div>
                    <span
                      className={`
                        px-2 py-1 text-xs rounded-full
                        ${equipment.available
                          ? 'bg-[var(--color-success)]/20 text-[var(--color-success)]'
                          : 'bg-[var(--color-error)]/20 text-[var(--color-error)]'
                        }
                      `}
                    >
                      {equipment.available ? '利用可能' : '使用中'}
                    </span>
                  </div>
                </Card>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );

  // 日付選択ステップのレンダリング
  const renderDateStep = () => (
    <div className="space-y-4 sm:space-y-6">
      <h2 className="text-lg sm:text-xl font-medium text-[var(--color-text)]">日付を選択してください</h2>
      {selectedEquipment && (
        <p className="text-sm text-[var(--color-text-secondary)]">
          {selectedEquipment.name}の予約状況を表示しています
        </p>
      )}
      <Calendar
        selectedDate={selectedDate}
        onSelectDate={setSelectedDate}
        equipmentId={selectedEquipment?.id}
        bookings={mockBookings}
      />
      {selectedDate && (
        <p className="text-sm text-[var(--color-text-secondary)]">
          選択中: {selectedDate.replace(/-/g, '/')}
        </p>
      )}
    </div>
  );

  // 時間選択ステップのレンダリング
  const renderTimeStep = () => (
    <div className="space-y-4 sm:space-y-6">
      <div>
        <h2 className="text-lg sm:text-xl font-medium text-[var(--color-text)]">利用時間を設定してください</h2>
        <p className="text-sm text-[var(--color-text-secondary)] mt-1">
          {selectedDate?.replace(/-/g, '/')}の利用時間
        </p>
      </div>

      <TimeScrollPicker
        startTime={startTime}
        endTime={endTime}
        onStartTimeChange={setStartTime}
        onEndTimeChange={setEndTime}
        minHour={9}
        maxHour={21}
      />

      {/* エラーメッセージ */}
      {!isTimeValid() && (
        <div className="p-3 bg-[var(--color-error)]/10 border border-[var(--color-error)]/30 rounded-lg">
          <p className="text-sm text-[var(--color-error)]">
            終了時刻は開始時刻より後に設定してください
          </p>
        </div>
      )}
    </div>
  );

  // メモ入力ステップのレンダリング
  const renderMemoStep = () => (
    <div className="space-y-4 sm:space-y-6">
      <h2 className="text-lg sm:text-xl font-medium text-[var(--color-text)]">詳細を入力してください</h2>

      {/* 選択内容のサマリー */}
      <Card padding="md" className="bg-[var(--color-surface-light)]/50">
        <div className="space-y-2 text-sm">
          {!isSpaceOnly && selectedEquipment && (
            <div className="flex justify-between">
              <span className="text-[var(--color-text-secondary)]">機材:</span>
              <span className="font-medium text-[var(--color-text)]">{selectedEquipment.name}</span>
            </div>
          )}
          <div className="flex justify-between">
            <span className="text-[var(--color-text-secondary)]">予約タイプ:</span>
            <span className="font-medium text-[var(--color-text)]">
              {isSpaceOnly ? 'スペースのみ' : '機材利用'}
            </span>
          </div>
          <div className="flex justify-between">
            <span className="text-[var(--color-text-secondary)]">日付:</span>
            <span className="font-medium text-[var(--color-text)]">{selectedDate?.replace(/-/g, '/')}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-[var(--color-text-secondary)]">時間:</span>
            <span className="font-medium text-[var(--color-primary)]">
              {startTime} - {endTime}
            </span>
          </div>
        </div>
      </Card>

      <div>
        <label className="block text-sm font-medium text-[var(--color-text)] mb-2">
          メモ・連絡事項（任意）
        </label>
        <textarea
          value={memo}
          onChange={(e) => setMemo(e.target.value)}
          placeholder="作業内容や特記事項があれば入力してください"
          rows={4}
          className="w-full px-4 py-2.5 text-base border border-[var(--color-border)] rounded-lg bg-[var(--color-surface-light)] text-[var(--color-text)] placeholder:text-[var(--color-text-muted)] focus:outline-none focus:ring-2 focus:ring-[var(--color-primary)]/30 focus:border-[var(--color-primary)] resize-none"
        />
      </div>
    </div>
  );

  // 現在のステップに応じたコンテンツをレンダリング
  const renderStepContent = () => {
    switch (currentStep) {
      case 'type':
        return renderTypeStep();
      case 'equipment':
        return renderEquipmentStep();
      case 'date':
        return renderDateStep();
      case 'time':
        return renderTimeStep();
      case 'memo':
        return renderMemoStep();
      default:
        return null;
    }
  };

  return (
    <Layout
      showBackButton
      title="利用予約"
    >
      <div className="space-y-6 sm:space-y-8">
        {/* ステッププログレス */}
        <StepProgress steps={steps} currentStepIndex={currentStepIndex} />

        {/* ステップコンテンツ */}
        <Card padding="lg" className="shadow-sm">
          {renderStepContent()}
        </Card>

        {/* ナビゲーションボタン */}
        <div className="flex gap-3 sm:gap-4 pt-2">
          {currentStepIndex > 0 && (
            <Button
              variant="outline"
              onClick={handleBack}
              className="flex-1"
            >
              戻る
            </Button>
          )}
          {currentStep === 'memo' ? (
            <Button
              variant="primary"
              onClick={handleConfirm}
              fullWidth={currentStepIndex === 0}
              className={currentStepIndex > 0 ? 'flex-1' : ''}
            >
              確認画面へ
            </Button>
          ) : (
            <Button
              variant="primary"
              onClick={handleNext}
              disabled={!isNextEnabled()}
              fullWidth={currentStepIndex === 0}
              className={currentStepIndex > 0 ? 'flex-1' : ''}
            >
              次へ
            </Button>
          )}
        </div>
      </div>
    </Layout>
  );
}
