import { useState, useEffect, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { Layout } from '../components/Layout';
import { Button } from '../components/Button';
import { Card } from '../components/Card';
import { useApp } from '../context/AppContext';
import { EQUIPMENT_CATEGORIES } from '../types';

/**
 * 予約状態を表す型
 * - confirming: 確認画面（予約内容を表示し、確定ボタンを表示）
 * - processing: 処理中（ローディングアニメーション表示）
 * - completed: 完了（成功メッセージとマイページへ戻るボタンを表示）
 */
type ReservationStatus = 'confirming' | 'processing' | 'completed';

/**
 * 処理中のローディングアニメーションを表示する秒数
 */
const PROCESSING_DURATION_MS = 1500;

/**
 * 予約確認・完了ページ (S-06)
 *
 * このページでは予約内容の確認と予約確定処理を行う。
 * 確定後は完了メッセージを表示し、マイページへの遷移を促す。
 */
export function ConfirmPage() {
  const navigate = useNavigate();
  const { state, dispatch } = useApp();
  const { selection, user } = state;

  const [reservationStatus, setReservationStatus] = useState<ReservationStatus>('confirming');

  /**
   * 選択された機材のカテゴリ名を取得する
   */
  const getCategoryDisplayName = useCallback((categoryId: string | undefined): string => {
    if (!categoryId) return '';
    const category = EQUIPMENT_CATEGORIES.find((cat) => cat.id === categoryId);
    return category ? category.name : categoryId;
  }, []);

  /**
   * 予約タイプの表示名を取得する
   */
  const getReservationTypeDisplayName = useCallback((): string => {
    if (selection.type === 'equipment') {
      return '機材利用';
    }
    return 'スペースのみ';
  }, [selection.type]);

  /**
   * 日付をフォーマットする（YYYY-MM-DD → YYYY年MM月DD日（曜日））
   */
  const formatDate = useCallback((dateString: string | null): string => {
    if (!dateString) return '未選択';

    const date = new Date(dateString);
    const weekDays = ['日', '月', '火', '水', '木', '金', '土'];
    const year = date.getFullYear();
    const month = date.getMonth() + 1;
    const day = date.getDate();
    const weekDay = weekDays[date.getDay()];

    return `${year}年${month}月${day}日（${weekDay}）`;
  }, []);

  /**
   * 時間スロットをフォーマットする
   */
  const formatTimeSlot = useCallback((): string => {
    if (!selection.timeSlot) return '未選択';
    return `${selection.timeSlot.startTime} - ${selection.timeSlot.endTime}`;
  }, [selection.timeSlot]);

  /**
   * 予約確定ボタン押下時の処理
   * ローディングを表示し、一定時間後に完了状態へ遷移する
   */
  const handleConfirmReservation = useCallback(() => {
    setReservationStatus('processing');
    dispatch({ type: 'SET_LOADING', payload: true });

    // 処理中のローディングアニメーションを表示後、完了状態へ遷移
    const timer = setTimeout(() => {
      setReservationStatus('completed');
      dispatch({ type: 'SET_LOADING', payload: false });
    }, PROCESSING_DURATION_MS);

    return () => clearTimeout(timer);
  }, [dispatch]);

  /**
   * マイページへ戻るボタン押下時の処理
   * 選択状態をリセットしてマイページへ遷移する
   */
  const handleNavigateToMyPage = useCallback(() => {
    dispatch({ type: 'RESET_SELECTION' });
    navigate('/mypage');
  }, [dispatch, navigate]);

  /**
   * 予約情報が不足している場合はマイページにリダイレクト
   */
  useEffect(() => {
    const hasRequiredSelection = selection.type && selection.date && selection.timeSlot;
    if (!hasRequiredSelection) {
      navigate('/mypage');
    }
  }, [selection, navigate]);

  /**
   * 確認画面のレンダリング
   */
  const renderConfirmationView = () => (
    <>
      <div className="text-center mb-6 sm:mb-8">
        <h2 className="text-xl sm:text-2xl font-bold text-[var(--color-text)]">
          予約内容の確認
        </h2>
        <p className="text-sm sm:text-base text-[var(--color-text-secondary)] mt-2">
          以下の内容で予約を確定します
        </p>
      </div>

      {/* 予約内容サマリーカード */}
      <Card className="mb-6" padding="lg">
        <div className="space-y-4">
          {/* 予約タイプ */}
          <div className="flex justify-between items-start border-b border-[var(--color-border)] pb-3">
            <span className="text-sm text-[var(--color-text-secondary)] flex-shrink-0">
              予約タイプ
            </span>
            <span className="text-sm font-medium text-[var(--color-text)] text-right">
              {getReservationTypeDisplayName()}
            </span>
          </div>

          {/* 選択機材（機材利用の場合のみ表示） */}
          {selection.type === 'equipment' && selection.equipmentName && (
            <div className="flex justify-between items-start border-b border-[var(--color-border)] pb-3">
              <span className="text-sm text-[var(--color-text-secondary)] flex-shrink-0">
                使用機材
              </span>
              <div className="text-right">
                <span className="text-sm font-medium text-[var(--color-text)] block">
                  {selection.equipmentName}
                </span>
                <span className="text-xs text-[var(--color-text-secondary)]">
                  {getCategoryDisplayName(selection.equipmentCategory)}
                </span>
              </div>
            </div>
          )}

          {/* 利用日 */}
          <div className="flex justify-between items-start border-b border-[var(--color-border)] pb-3">
            <span className="text-sm text-[var(--color-text-secondary)] flex-shrink-0">
              利用日
            </span>
            <span className="text-sm font-medium text-[var(--color-text)] text-right">
              {formatDate(selection.date)}
            </span>
          </div>

          {/* 時間帯 */}
          <div className="flex justify-between items-start border-b border-[var(--color-border)] pb-3">
            <span className="text-sm text-[var(--color-text-secondary)] flex-shrink-0">
              時間帯
            </span>
            <span className="text-sm font-medium text-[var(--color-text)] text-right">
              {formatTimeSlot()}
            </span>
          </div>

          {/* メモ・備考（入力がある場合のみ表示） */}
          {selection.memo && (
            <div className="flex justify-between items-start">
              <span className="text-sm text-[var(--color-text-secondary)] flex-shrink-0">
                メモ・備考
              </span>
              <span className="text-sm text-[var(--color-text)] text-right max-w-[60%] break-words">
                {selection.memo}
              </span>
            </div>
          )}
        </div>
      </Card>

      {/* 予約者情報カード */}
      <Card className="mb-6" padding="md">
        <h3 className="text-sm font-medium text-[var(--color-text)] mb-3">
          予約者情報
        </h3>
        <div className="space-y-2 text-sm">
          <div className="flex justify-between">
            <span className="text-[var(--color-text-secondary)]">氏名</span>
            <span className="text-[var(--color-text)]">{user.name}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-[var(--color-text-secondary)]">学籍番号</span>
            <span className="text-[var(--color-text)]">{user.studentId}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-[var(--color-text-secondary)]">メール</span>
            <span className="text-[var(--color-text)] break-all">{user.email}</span>
          </div>
        </div>
      </Card>

      {/* 注意事項 */}
      <div className="bg-[var(--color-warning)]/10 border border-[var(--color-warning)]/30 rounded-lg p-4 mb-6">
        <p className="text-sm text-[var(--color-warning)]">
          予約確定後、確認メールが送信されます。
          キャンセルはマイページから行えます。
        </p>
      </div>

      {/* 予約確定ボタン */}
      <Button
        fullWidth
        size="lg"
        onClick={handleConfirmReservation}
      >
        予約確定
      </Button>
    </>
  );

  /**
   * 処理中画面のレンダリング
   */
  const renderProcessingView = () => (
    <div className="flex flex-col items-center justify-center py-16">
      {/* ローディングスピナー */}
      <div className="relative w-16 h-16 mb-6">
        <div className="absolute inset-0 border-4 border-[var(--color-border)] rounded-full" />
        <div className="absolute inset-0 border-4 border-[var(--color-primary)] rounded-full border-t-transparent animate-spin" />
      </div>
      <p className="text-lg font-medium text-[var(--color-text)]">
        予約を処理しています...
      </p>
      <p className="text-sm text-[var(--color-text-secondary)] mt-2">
        しばらくお待ちください
      </p>
    </div>
  );

  /**
   * 完了画面のレンダリング
   */
  const renderCompletedView = () => (
    <div className="flex flex-col items-center justify-center py-8 sm:py-12">
      {/* 成功チェックマークアイコン */}
      <div className="w-24 h-24 sm:w-28 sm:h-28 bg-[var(--color-success)]/20 rounded-full flex items-center justify-center mb-6 shadow-lg border border-[var(--color-success)]/30">
        <svg
          className="w-12 h-12 sm:w-14 sm:h-14 text-[var(--color-success)]"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2.5}
            d="M5 13l4 4L19 7"
          />
        </svg>
      </div>

      <h2 className="text-xl sm:text-2xl font-bold text-[var(--color-text)] mb-2">
        予約が完了しました
      </h2>

      <p className="text-sm sm:text-base text-[var(--color-text-secondary)] text-center mb-6 sm:mb-8">
        ご予約ありがとうございます
      </p>

      {/* メール送信通知 */}
      <Card className="w-full max-w-md mb-6" padding="md">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 bg-[var(--color-primary)]/20 rounded-xl flex items-center justify-center flex-shrink-0 border border-[var(--color-primary)]/30">
            <svg
              className="w-6 h-6 text-[var(--color-primary)]"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
              />
            </svg>
          </div>
          <div>
            <p className="text-sm sm:text-base font-medium text-[var(--color-text)]">
              メールを送信しました
            </p>
            <p className="text-xs sm:text-sm text-[var(--color-text-secondary)]">
              {user.email}
            </p>
          </div>
        </div>
      </Card>

      {/* 予約概要 */}
      <Card className="w-full max-w-md mb-6 sm:mb-8" padding="md">
        <h3 className="text-sm sm:text-base font-medium text-[var(--color-text)] mb-3">
          予約概要
        </h3>
        <div className="space-y-2 text-sm sm:text-base">
          <div className="flex justify-between">
            <span className="text-[var(--color-text-secondary)]">予約タイプ</span>
            <span className="text-[var(--color-text)]">{getReservationTypeDisplayName()}</span>
          </div>
          {selection.type === 'equipment' && selection.equipmentName && (
            <div className="flex justify-between">
              <span className="text-[var(--color-text-secondary)]">使用機材</span>
              <span className="text-[var(--color-text)]">{selection.equipmentName}</span>
            </div>
          )}
          <div className="flex justify-between">
            <span className="text-[var(--color-text-secondary)]">利用日時</span>
            <span className="text-[var(--color-text)] text-right">
              {formatDate(selection.date)}<br className="sm:hidden" />
              <span className="sm:ml-2">{formatTimeSlot()}</span>
            </span>
          </div>
        </div>
      </Card>

      {/* マイページへ戻るボタン */}
      <div className="w-full max-w-md">
        <Button
          fullWidth
          size="lg"
          onClick={handleNavigateToMyPage}
        >
          マイページへ戻る
        </Button>
      </div>
    </div>
  );

  /**
   * 現在の予約状態に応じたビューをレンダリング
   */
  const renderContent = () => {
    switch (reservationStatus) {
      case 'processing':
        return renderProcessingView();
      case 'completed':
        return renderCompletedView();
      case 'confirming':
      default:
        return renderConfirmationView();
    }
  };

  return (
    <Layout
      showBackButton={reservationStatus === 'confirming'}
      title={reservationStatus === 'completed' ? '予約完了' : '予約確認'}
    >
      {renderContent()}
    </Layout>
  );
}
