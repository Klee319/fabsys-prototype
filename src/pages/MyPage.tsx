import { useNavigate } from 'react-router-dom';
import { Layout } from '../components/Layout';
import { Card } from '../components/Card';
import { Button } from '../components/Button';
import { useApp } from '../context/AppContext';

/**
 * 直近の予約情報を表すインターフェース
 * モックデータ表示用の型定義
 */
interface UpcomingReservation {
  readonly id: string;
  readonly date: string;
  readonly timeSlot: string;
  readonly type: 'space_only' | 'equipment';
  readonly equipmentName?: string;
  readonly status: 'confirmed' | 'pending';
}

/**
 * モック予約データ
 * 開発・テスト用のダミーデータ
 */
const MOCK_UPCOMING_RESERVATIONS: readonly UpcomingReservation[] = [
  {
    id: 'res-001',
    date: '2025-01-15',
    timeSlot: '10:00 - 11:00',
    type: 'equipment',
    equipmentName: 'Ultimaker S5',
    status: 'confirmed',
  },
  {
    id: 'res-002',
    date: '2025-01-18',
    timeSlot: '14:00 - 15:00',
    type: 'space_only',
    status: 'pending',
  },
] as const;

/**
 * 予約タイプに対応する日本語ラベルを取得
 * @param type - 予約タイプ（'space_only' または 'equipment'）
 * @returns 日本語ラベル文字列
 */
function getReservationTypeLabel(type: 'space_only' | 'equipment'): string {
  const labels: Record<'space_only' | 'equipment', string> = {
    space_only: '場所のみ利用',
    equipment: '機材予約',
  };
  return labels[type];
}

/**
 * 予約ステータスに対応するスタイルクラスを取得
 * @param status - ステータス（'confirmed' または 'pending'）
 * @returns Tailwind CSSクラス文字列
 */
function getStatusStyles(status: 'confirmed' | 'pending'): string {
  const styles: Record<'confirmed' | 'pending', string> = {
    confirmed: 'bg-[var(--color-success)]/20 text-[var(--color-success)]',
    pending: 'bg-[var(--color-warning)]/20 text-[var(--color-warning)]',
  };
  return styles[status];
}

/**
 * 予約ステータスに対応する日本語ラベルを取得
 * @param status - ステータス（'confirmed' または 'pending'）
 * @returns 日本語ラベル文字列
 */
function getStatusLabel(status: 'confirmed' | 'pending'): string {
  const labels: Record<'confirmed' | 'pending', string> = {
    confirmed: '確定',
    pending: '確認中',
  };
  return labels[status];
}

/**
 * 機材アイコンSVGコンポーネント
 * 3Dプリンタや機材を表すアイコン
 */
function EquipmentIcon() {
  return (
    <svg
      className="w-8 h-8 text-[var(--color-primary)]"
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
 * 講習会アイコンSVGコンポーネント
 * 講習会・教育を表すアイコン
 */
function TrainingIcon() {
  return (
    <svg
      className="w-8 h-8 text-[var(--color-accent)]"
      fill="none"
      stroke="currentColor"
      viewBox="0 0 24 24"
      aria-hidden="true"
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={2}
        d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"
      />
    </svg>
  );
}

/**
 * 材料費アイコンSVGコンポーネント
 * 材料費・費用申請を表すアイコン
 */
function MaterialsIcon() {
  return (
    <svg
      className="w-8 h-8 text-[var(--color-success)]"
      fill="none"
      stroke="currentColor"
      viewBox="0 0 24 24"
      aria-hidden="true"
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={2}
        d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01"
      />
    </svg>
  );
}

/**
 * カレンダーアイコンSVGコンポーネント
 * 予約履歴セクション用のアイコン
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
 * 矢印アイコンSVGコンポーネント
 * アクションカードのナビゲーション表示用
 */
function ArrowIcon() {
  return (
    <svg
      className="w-5 h-5 text-[var(--color-text-secondary)] group-hover:text-[var(--color-primary)] transition-colors"
      fill="none"
      stroke="currentColor"
      viewBox="0 0 24 24"
      aria-hidden="true"
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={2}
        d="M9 5l7 7-7 7"
      />
    </svg>
  );
}

/**
 * MyPage ダッシュボードコンポーネント
 *
 * FabSpaceアプリケーションのメインダッシュボード画面（S-04）
 * ユーザーへの歓迎メッセージ、予約アクションカード、直近の予約一覧を表示
 *
 * @returns MyPageダッシュボードのJSX要素
 */
export function MyPage() {
  const navigate = useNavigate();
  const { state, dispatch } = useApp();
  const { user } = state;

  /**
   * 利用予約ページへの遷移ハンドラ
   * 予約選択状態をリセットしてから遷移
   */
  const handleReservation = (): void => {
    dispatch({ type: 'RESET_SELECTION' });
    navigate('/reserve');
  };

  /**
   * 講習会予約ページへの遷移ハンドラ
   */
  const handleTrainingReservation = (): void => {
    navigate('/training');
  };

  /**
   * 材料費申請ページへの遷移ハンドラ
   */
  const handleMaterialsApplication = (): void => {
    navigate('/materials');
  };

  return (
    <Layout title="マイページ" wide>
      <div className="space-y-6 sm:space-y-8">
        {/* ウェルカムセクション */}
        <section aria-label="ウェルカムメッセージ">
          <Card padding="lg" className="bg-[var(--color-primary)]/5 border-[var(--color-primary)]/20">
            <div className="text-center sm:text-left sm:flex sm:items-center sm:justify-between">
              <div>
                <h2 className="text-xl sm:text-2xl font-bold text-[var(--color-text)]">
                  ようこそ、{user.name || 'ゲスト'}さん
                </h2>
                <p className="mt-2 text-sm sm:text-base text-[var(--color-text-secondary)]">
                  FabSpaceでものづくりを始めましょう
                </p>
              </div>
              <div className="hidden sm:block">
                <div className="w-16 h-16 bg-[var(--color-primary)]/20 border border-[var(--color-primary)]/30 rounded-2xl flex items-center justify-center">
                  <svg className="w-8 h-8 text-[var(--color-primary)]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
                  </svg>
                </div>
              </div>
            </div>
          </Card>
        </section>

        {/* アクションカードセクション */}
        <section aria-label="予約・申請アクション">
          <h3 className="text-base sm:text-lg font-semibold text-[var(--color-text)] mb-4">
            予約・申請
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6">
            {/* 利用予約カード */}
            <Card
              padding="lg"
              hoverable
              onClick={handleReservation}
              className="group"
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <div className="p-3 sm:p-4 bg-[var(--color-primary)]/10 rounded-xl group-hover:bg-[var(--color-primary)]/20 transition-colors">
                    <EquipmentIcon />
                  </div>
                  <div>
                    <h4 className="font-semibold text-[var(--color-text)] sm:text-lg">
                      利用予約
                    </h4>
                    <p className="text-sm text-[var(--color-text-secondary)] mt-1">
                      機材・スペースの予約
                    </p>
                  </div>
                </div>
                <ArrowIcon />
              </div>
            </Card>

            {/* 講習会予約カード */}
            <Card
              padding="lg"
              hoverable
              onClick={handleTrainingReservation}
              className="group"
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <div className="p-3 sm:p-4 bg-[var(--color-accent)]/10 rounded-xl group-hover:bg-[var(--color-accent)]/20 transition-colors">
                    <TrainingIcon />
                  </div>
                  <div>
                    <h4 className="font-semibold text-[var(--color-text)] sm:text-lg">
                      講習会予約・募集
                    </h4>
                    <p className="text-sm text-[var(--color-text-secondary)] mt-1">
                      講習会への参加申込
                    </p>
                  </div>
                </div>
                <ArrowIcon />
              </div>
            </Card>

            {/* 材料費申請カード */}
            <Card
              padding="lg"
              hoverable
              onClick={handleMaterialsApplication}
              className="group"
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <div className="p-3 sm:p-4 bg-[var(--color-success)]/10 rounded-xl group-hover:bg-[var(--color-success)]/20 transition-colors">
                    <MaterialsIcon />
                  </div>
                  <div>
                    <h4 className="font-semibold text-[var(--color-text)] sm:text-lg">
                      材料費利用申請
                    </h4>
                    <p className="text-sm text-[var(--color-text-secondary)] mt-1">
                      材料費の申請
                    </p>
                  </div>
                </div>
                <ArrowIcon />
              </div>
            </Card>
          </div>
        </section>

        {/* 直近の予約セクション */}
        <section aria-label="直近の予約">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-base sm:text-lg font-semibold text-[var(--color-text)]">
              直近の予約
            </h3>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => navigate('/reservations')}
            >
              すべて見る
            </Button>
          </div>

          {MOCK_UPCOMING_RESERVATIONS.length > 0 ? (
            <div className="space-y-3">
              {MOCK_UPCOMING_RESERVATIONS.map((reservation) => (
                <Card key={reservation.id} padding="md">
                  <div className="flex items-start justify-between">
                    <div className="flex items-start gap-3">
                      <div className="mt-0.5">
                        <CalendarIcon />
                      </div>
                      <div>
                        <p className="font-medium text-[var(--color-text)]">
                          {reservation.date} {reservation.timeSlot}
                        </p>
                        <p className="text-sm text-[var(--color-text-secondary)] mt-1">
                          {getReservationTypeLabel(reservation.type)}
                          {reservation.equipmentName && (
                            <span className="ml-2">- {reservation.equipmentName}</span>
                          )}
                        </p>
                      </div>
                    </div>
                    <span
                      className={`px-2 py-1 text-xs font-medium rounded-full ${getStatusStyles(reservation.status)}`}
                    >
                      {getStatusLabel(reservation.status)}
                    </span>
                  </div>
                </Card>
              ))}
            </div>
          ) : (
            <Card padding="lg">
              <div className="text-center py-4">
                <p className="text-[var(--color-text-secondary)]">
                  予約はありません
                </p>
                <p className="text-sm text-[var(--color-text-secondary)] mt-1">
                  上のボタンから新しい予約を作成しましょう
                </p>
              </div>
            </Card>
          )}
        </section>

        {/* クイックリンクセクション */}
        <section aria-label="クイックリンク">
          <h3 className="text-base sm:text-lg font-semibold text-[var(--color-text)] mb-4">
            その他
          </h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4">
            <Button
              variant="outline"
              fullWidth
              onClick={() => navigate('/usage-guide')}
            >
              利用ガイド
            </Button>
            <Button
              variant="outline"
              fullWidth
              onClick={() => navigate('/contact')}
            >
              お問い合わせ
            </Button>
            <Button
              variant="outline"
              fullWidth
              onClick={() => navigate('/reservations')}
            >
              予約履歴
            </Button>
            <Button
              variant="outline"
              fullWidth
              onClick={() => navigate('/settings')}
            >
              設定
            </Button>
          </div>
        </section>
      </div>
    </Layout>
  );
}

export default MyPage;
