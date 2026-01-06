import { useState } from 'react';
import { Layout } from '../components/Layout';
import { Card } from '../components/Card';

/**
 * 予約ステータスの型定義
 */
type ReservationStatus = 'upcoming' | 'completed' | 'cancelled';

/**
 * フィルタータブの型定義
 */
type FilterTab = 'all' | 'upcoming' | 'completed' | 'cancelled';

/**
 * 予約情報を表すインターフェース
 */
interface Reservation {
  readonly id: string;
  readonly date: string;
  readonly time: string;
  readonly equipment: string;
  readonly category: string;
  readonly status: ReservationStatus;
}

/**
 * モック予約データ
 * 開発・テスト用のダミーデータ
 */
const mockReservations: readonly Reservation[] = [
  {
    id: '1',
    date: '2026-01-10',
    time: '10:00-12:00',
    equipment: 'Ultimaker S5',
    category: '3Dプリンタ',
    status: 'upcoming',
  },
  {
    id: '2',
    date: '2026-01-08',
    time: '14:00-16:00',
    equipment: 'trotec Speedy 360',
    category: 'レーザーカッター',
    status: 'completed',
  },
  {
    id: '3',
    date: '2025-12-20',
    time: '09:00-11:00',
    equipment: 'Roland MDX-50',
    category: 'CNCフライス',
    status: 'cancelled',
  },
] as const;

/**
 * フィルタータブの設定
 */
const filterTabs: readonly { key: FilterTab; label: string }[] = [
  { key: 'all', label: 'すべて' },
  { key: 'upcoming', label: '予約中' },
  { key: 'completed', label: '利用済み' },
  { key: 'cancelled', label: 'キャンセル' },
] as const;

/**
 * ステータスに対応する日本語ラベルを取得
 * @param status - 予約ステータス
 * @returns 日本語ラベル文字列
 */
function getStatusLabel(status: ReservationStatus): string {
  const labels: Record<ReservationStatus, string> = {
    upcoming: '予約済み',
    completed: '利用済み',
    cancelled: 'キャンセル',
  };
  return labels[status];
}

/**
 * ステータスに対応するスタイルクラスを取得
 * @param status - 予約ステータス
 * @returns Tailwind CSSクラス文字列
 */
function getStatusStyles(status: ReservationStatus): string {
  const styles: Record<ReservationStatus, string> = {
    upcoming: 'bg-[var(--color-primary)]/20 text-[var(--color-primary)]',
    completed: 'bg-[var(--color-success)]/20 text-[var(--color-success)]',
    cancelled: 'bg-[var(--color-error)]/20 text-[var(--color-error)]',
  };
  return styles[status];
}

/**
 * カレンダーアイコンSVGコンポーネント
 */
function CalendarIcon() {
  return (
    <svg
      className="w-5 h-5 text-[var(--color-text-secondary)]"
      fill="none"
      stroke="currentColor"
      viewBox="0 0 24 24"
      aria-hidden="true"
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={2}
        d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
      />
    </svg>
  );
}

/**
 * 時計アイコンSVGコンポーネント
 */
function ClockIcon() {
  return (
    <svg
      className="w-4 h-4 text-[var(--color-text-muted)]"
      fill="none"
      stroke="currentColor"
      viewBox="0 0 24 24"
      aria-hidden="true"
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={2}
        d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
      />
    </svg>
  );
}

/**
 * 機材アイコンSVGコンポーネント
 */
function EquipmentIcon() {
  return (
    <svg
      className="w-4 h-4 text-[var(--color-text-muted)]"
      fill="none"
      stroke="currentColor"
      viewBox="0 0 24 24"
      aria-hidden="true"
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={2}
        d="M9 3v2m6-2v2M9 19v2m6-2v2M5 9H3m2 6H3m18-6h-2m2 6h-2M7 19h10a2 2 0 002-2V7a2 2 0 00-2-2H7a2 2 0 00-2 2v10a2 2 0 002 2zM9 9h6v6H9V9z"
      />
    </svg>
  );
}

/**
 * ReservationHistoryPage コンポーネント
 *
 * 予約履歴を表示するモックアップページ
 * フィルタリング機能付きで、予約済み・利用済み・キャンセル済みの予約を一覧表示
 *
 * @returns 予約履歴ページのJSX要素
 */
export function ReservationHistoryPage() {
  const [activeFilter, setActiveFilter] = useState<FilterTab>('all');

  /**
   * フィルターに基づいて予約をフィルタリング
   * @param filter - 現在のフィルター
   * @returns フィルタリングされた予約リスト
   */
  const filteredReservations = mockReservations.filter((reservation) => {
    if (activeFilter === 'all') return true;
    return reservation.status === activeFilter;
  });

  /**
   * キャンセルボタンのクリックハンドラ
   * @param reservationId - キャンセル対象の予約ID
   */
  const handleCancel = (reservationId: string): void => {
    // モックアップのためアラート表示のみ
    alert(`予約ID: ${reservationId} のキャンセル処理を実行します`);
  };

  /**
   * 詳細ボタンのクリックハンドラ
   * @param reservationId - 詳細表示対象の予約ID
   */
  const handleViewDetails = (reservationId: string): void => {
    // モックアップのためアラート表示のみ
    alert(`予約ID: ${reservationId} の詳細を表示します`);
  };

  return (
    <Layout showBackButton title="予約履歴">
      <div className="space-y-6">
        {/* フィルタータブ */}
        <section aria-label="フィルター">
          <div className="flex gap-2 overflow-x-auto hide-scrollbar pb-2">
            {filterTabs.map((tab) => (
              <button
                key={tab.key}
                onClick={() => setActiveFilter(tab.key)}
                className={`
                  px-4 py-2 text-sm font-medium rounded-lg whitespace-nowrap transition-all duration-200
                  ${
                    activeFilter === tab.key
                      ? 'bg-[var(--color-primary)] text-white'
                      : 'bg-[var(--color-surface-light)] text-[var(--color-text-secondary)] hover:bg-[var(--color-card-hover)] hover:text-[var(--color-text)]'
                  }
                `}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </section>

        {/* 予約一覧 */}
        <section aria-label="予約一覧">
          {filteredReservations.length > 0 ? (
            <div className="space-y-4">
              {filteredReservations.map((reservation) => (
                <Card key={reservation.id} padding="md">
                  <div className="space-y-4">
                    {/* ヘッダー: ステータスバッジ */}
                    <div className="flex items-center justify-between">
                      <span
                        className={`px-3 py-1 text-xs font-medium rounded-full ${getStatusStyles(reservation.status)}`}
                      >
                        {getStatusLabel(reservation.status)}
                      </span>
                    </div>

                    {/* 予約情報 */}
                    <div className="space-y-3">
                      {/* 日付と時間 */}
                      <div className="flex items-center gap-3">
                        <CalendarIcon />
                        <div className="flex flex-col sm:flex-row sm:items-center sm:gap-3">
                          <span className="font-medium text-[var(--color-text)]">
                            {reservation.date}
                          </span>
                          <div className="flex items-center gap-1 text-sm text-[var(--color-text-secondary)]">
                            <ClockIcon />
                            <span>{reservation.time}</span>
                          </div>
                        </div>
                      </div>

                      {/* 機材情報 */}
                      <div className="flex items-center gap-3">
                        <EquipmentIcon />
                        <div className="flex flex-col sm:flex-row sm:items-center sm:gap-2">
                          <span className="text-[var(--color-text)]">
                            {reservation.equipment}
                          </span>
                          <span className="text-sm text-[var(--color-text-muted)]">
                            ({reservation.category})
                          </span>
                        </div>
                      </div>
                    </div>

                    {/* アクションボタン */}
                    <div className="flex gap-3 pt-2 border-t border-[var(--color-border)]">
                      {reservation.status === 'upcoming' && (
                        <button
                          onClick={() => handleCancel(reservation.id)}
                          className="flex-1 sm:flex-none px-4 py-2 text-sm font-medium rounded-lg bg-[var(--color-error)]/10 text-[var(--color-error)] hover:bg-[var(--color-error)]/20 transition-colors"
                        >
                          キャンセル
                        </button>
                      )}
                      <button
                        onClick={() => handleViewDetails(reservation.id)}
                        className="flex-1 sm:flex-none px-4 py-2 text-sm font-medium rounded-lg bg-[var(--color-surface-light)] text-[var(--color-text-secondary)] hover:bg-[var(--color-card-hover)] hover:text-[var(--color-text)] transition-colors"
                      >
                        詳細
                      </button>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          ) : (
            <Card padding="lg">
              <div className="text-center py-8">
                <div className="w-16 h-16 mx-auto mb-4 bg-[var(--color-surface-light)] rounded-full flex items-center justify-center">
                  <svg
                    className="w-8 h-8 text-[var(--color-text-muted)]"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                    aria-hidden="true"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"
                    />
                  </svg>
                </div>
                <p className="text-[var(--color-text-secondary)] font-medium">
                  該当する予約がありません
                </p>
                <p className="text-sm text-[var(--color-text-muted)] mt-2">
                  別のフィルターを選択するか、新しい予約を作成してください
                </p>
              </div>
            </Card>
          )}
        </section>
      </div>
    </Layout>
  );
}
