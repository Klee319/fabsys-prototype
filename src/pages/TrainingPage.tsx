import React, { useState } from 'react';
import { Layout } from '../components/Layout';
import { Card } from '../components/Card';
import { Button } from '../components/Button';

// 開催予定の講習会データ型
interface UpcomingWorkshop {
  id: string;
  name: string;
  date: string;
  time: string;
  instructor: string;
  slots: number;
  maxSlots: number;
}

// 参加登録済みの講習会データ型
interface RegisteredWorkshop {
  id: string;
  name: string;
  date: string;
  time: string;
}

// モックデータ：開催予定の講習会
const upcomingWorkshops: UpcomingWorkshop[] = [
  { id: '1', name: '3Dプリンタ入門講習', date: '2026-01-15', time: '13:00-15:00', instructor: '山田講師', slots: 5, maxSlots: 10 },
  { id: '2', name: 'レーザーカッター安全講習', date: '2026-01-18', time: '10:00-12:00', instructor: '佐藤講師', slots: 2, maxSlots: 8 },
  { id: '3', name: 'Fusion360基礎講座', date: '2026-01-22', time: '14:00-17:00', instructor: '田中講師', slots: 8, maxSlots: 12 },
];

// モックデータ：参加登録済みの講習会
const initialRegisteredWorkshops: RegisteredWorkshop[] = [
  { id: '4', name: 'CNCフライス操作講習', date: '2026-01-20', time: '09:00-12:00' },
];

// カテゴリアイコンを取得する関数
function getCategoryIcon(workshopName: string): React.ReactNode {
  // 講習名に応じたアイコンを返す
  if (workshopName.includes('3D') || workshopName.includes('プリンタ')) {
    // 3Dプリンタアイコン
    return (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M6.827 6.175A2.31 2.31 0 015.186 7.23c-.38.054-.757.112-1.134.175C2.999 7.58 2.25 8.507 2.25 9.574V18a2.25 2.25 0 002.25 2.25h15A2.25 2.25 0 0021.75 18V9.574c0-1.067-.75-1.994-1.802-2.169a47.865 47.865 0 00-1.134-.175 2.31 2.31 0 01-1.64-1.055l-.822-1.316a2.192 2.192 0 00-1.736-1.039 48.774 48.774 0 00-5.232 0 2.192 2.192 0 00-1.736 1.039l-.821 1.316z" />
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M16.5 12.75a4.5 4.5 0 11-9 0 4.5 4.5 0 019 0zM18.75 10.5h.008v.008h-.008V10.5z" />
      </svg>
    );
  }
  if (workshopName.includes('レーザー') || workshopName.includes('カッター')) {
    // レーザーカッターアイコン
    return (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9.813 15.904L9 18.75l-.813-2.846a4.5 4.5 0 00-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 003.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 003.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 00-3.09 3.09zM18.259 8.715L18 9.75l-.259-1.035a3.375 3.375 0 00-2.455-2.456L14.25 6l1.036-.259a3.375 3.375 0 002.455-2.456L18 2.25l.259 1.035a3.375 3.375 0 002.456 2.456L21.75 6l-1.035.259a3.375 3.375 0 00-2.456 2.456zM16.894 20.567L16.5 21.75l-.394-1.183a2.25 2.25 0 00-1.423-1.423L13.5 18.75l1.183-.394a2.25 2.25 0 001.423-1.423l.394-1.183.394 1.183a2.25 2.25 0 001.423 1.423l1.183.394-1.183.394a2.25 2.25 0 00-1.423 1.423z" />
      </svg>
    );
  }
  if (workshopName.includes('Fusion') || workshopName.includes('CAD')) {
    // CADソフトアイコン
    return (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 17.25v1.007a3 3 0 01-.879 2.122L7.5 21h9l-.621-.621A3 3 0 0115 18.257V17.25m6-12V15a2.25 2.25 0 01-2.25 2.25H5.25A2.25 2.25 0 013 15V5.25m18 0A2.25 2.25 0 0018.75 3H5.25A2.25 2.25 0 003 5.25m18 0V12a2.25 2.25 0 01-2.25 2.25H5.25A2.25 2.25 0 013 12V5.25" />
      </svg>
    );
  }
  if (workshopName.includes('CNC') || workshopName.includes('フライス')) {
    // CNCアイコン
    return (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M11.42 15.17L17.25 21A2.652 2.652 0 0021 17.25l-5.877-5.877M11.42 15.17l2.496-3.03c.317-.384.74-.626 1.208-.766M11.42 15.17l-4.655 5.653a2.548 2.548 0 11-3.586-3.586l6.837-5.63m5.108-.233c.55-.164 1.163-.188 1.743-.14a4.5 4.5 0 004.486-6.336l-3.276 3.277a3.004 3.004 0 01-2.25-2.25l3.276-3.276a4.5 4.5 0 00-6.336 4.486c.091 1.076-.071 2.264-.904 2.95l-.102.085m-1.745 1.437L5.909 7.5H4.5L2.25 3.75l1.5-1.5L7.5 4.5v1.409l4.26 4.26m-1.745 1.437l1.745-1.437m6.615 8.206L15.75 15.75M4.867 19.125h.008v.008h-.008v-.008z" />
      </svg>
    );
  }
  // デフォルトアイコン（講習会アイコン）
  return (
    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4.26 10.147a60.436 60.436 0 00-.491 6.347A48.627 48.627 0 0112 20.904a48.627 48.627 0 018.232-4.41 60.46 60.46 0 00-.491-6.347m-15.482 0a50.57 50.57 0 00-2.658-.813A59.905 59.905 0 0112 3.493a59.902 59.902 0 0110.399 5.84c-.896.248-1.783.52-2.658.814m-15.482 0A50.697 50.697 0 0112 13.489a50.702 50.702 0 017.74-3.342M6.75 15a.75.75 0 100-1.5.75.75 0 000 1.5zm0 0v-3.675A55.378 55.378 0 0112 8.443m-7.007 11.55A5.981 5.981 0 006.75 15.75v-1.5" />
    </svg>
  );
}

// 日付を表示用にフォーマットする関数
function formatDate(dateString: string): string {
  const date = new Date(dateString);
  const year = date.getFullYear();
  const month = date.getMonth() + 1;
  const day = date.getDate();
  const weekDays = ['日', '月', '火', '水', '木', '金', '土'];
  const weekDay = weekDays[date.getDay()];
  return `${year}/${month}/${day}(${weekDay})`;
}

export function TrainingPage() {
  // 登録済み講習会の状態管理
  const [registeredWorkshops, setRegisteredWorkshops] = useState<RegisteredWorkshop[]>(initialRegisteredWorkshops);
  // 申し込み済みIDを追跡
  const [appliedIds, setAppliedIds] = useState<Set<string>>(new Set());

  // 講習会に申し込む処理
  const handleApply = (workshop: UpcomingWorkshop) => {
    // 既に登録済みの場合は何もしない
    if (appliedIds.has(workshop.id)) return;

    // 登録済みリストに追加
    const newRegistration: RegisteredWorkshop = {
      id: workshop.id,
      name: workshop.name,
      date: workshop.date,
      time: workshop.time,
    };
    setRegisteredWorkshops(prev => [...prev, newRegistration]);
    setAppliedIds(prev => new Set(prev).add(workshop.id));
  };

  // 講習会をキャンセルする処理
  const handleCancel = (workshopId: string) => {
    setRegisteredWorkshops(prev => prev.filter(w => w.id !== workshopId));
    setAppliedIds(prev => {
      const newSet = new Set(prev);
      newSet.delete(workshopId);
      return newSet;
    });
  };

  return (
    <Layout showBackButton title="講習会予約・募集">
      <div className="space-y-6 sm:space-y-8">
        {/* 開催予定の講習会セクション */}
        <section>
          <h2 className="text-lg sm:text-xl font-semibold text-[var(--color-text)] mb-4 flex items-center gap-2">
            <svg className="w-5 h-5 text-[var(--color-primary)]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
            </svg>
            開催予定の講習会
          </h2>
          <div className="space-y-3 sm:space-y-4">
            {upcomingWorkshops.map((workshop) => {
              const isApplied = appliedIds.has(workshop.id);
              const isFull = workshop.slots === 0;

              return (
                <Card key={workshop.id} padding="md">
                  <div className="flex flex-col sm:flex-row sm:items-center gap-4">
                    {/* アイコン */}
                    <div className="hidden sm:flex w-12 h-12 bg-gradient-to-br from-[var(--color-primary)]/10 to-[var(--color-accent)]/10 rounded-xl items-center justify-center text-[var(--color-primary)] flex-shrink-0">
                      {getCategoryIcon(workshop.name)}
                    </div>

                    {/* 講習会情報 */}
                    <div className="flex-1 min-w-0">
                      <div className="flex items-start gap-2 sm:hidden mb-2">
                        <div className="w-10 h-10 bg-gradient-to-br from-[var(--color-primary)]/10 to-[var(--color-accent)]/10 rounded-lg flex items-center justify-center text-[var(--color-primary)] flex-shrink-0">
                          {getCategoryIcon(workshop.name)}
                        </div>
                        <h3 className="text-base font-medium text-[var(--color-text)]">{workshop.name}</h3>
                      </div>
                      <h3 className="hidden sm:block text-base font-medium text-[var(--color-text)] mb-1">{workshop.name}</h3>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-1 text-sm">
                        <div className="flex items-center gap-2 text-[var(--color-text-secondary)]">
                          <svg className="w-4 h-4 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                          </svg>
                          <span>{formatDate(workshop.date)} {workshop.time}</span>
                        </div>
                        <div className="flex items-center gap-2 text-[var(--color-text-secondary)]">
                          <svg className="w-4 h-4 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                          </svg>
                          <span>{workshop.instructor}</span>
                        </div>
                      </div>
                    </div>

                    {/* 残り席数と申し込みボタン */}
                    <div className="flex items-center gap-3 sm:gap-4 sm:flex-shrink-0">
                      <div className="flex items-center gap-1.5">
                        <span
                          className={`
                            px-2.5 py-1 text-xs font-medium rounded-full
                            ${isFull
                              ? 'bg-[var(--color-error)]/10 text-[var(--color-error)]'
                              : workshop.slots <= 3
                                ? 'bg-[var(--color-warning)]/10 text-[var(--color-warning)]'
                                : 'bg-[var(--color-success)]/10 text-[var(--color-success)]'
                            }
                          `}
                        >
                          {isFull ? '満席' : `残り${workshop.slots}席`}
                        </span>
                        <span className="text-xs text-[var(--color-text-muted)]">
                          /{workshop.maxSlots}
                        </span>
                      </div>
                      <Button
                        variant={isApplied ? 'outline' : 'primary'}
                        size="sm"
                        disabled={isFull || isApplied}
                        onClick={() => handleApply(workshop)}
                        className="whitespace-nowrap"
                      >
                        {isApplied ? '申込済' : '申し込む'}
                      </Button>
                    </div>
                  </div>
                </Card>
              );
            })}
          </div>
        </section>

        {/* 参加登録済みの講習会セクション */}
        <section>
          <h2 className="text-lg sm:text-xl font-semibold text-[var(--color-text)] mb-4 flex items-center gap-2">
            <svg className="w-5 h-5 text-[var(--color-success)]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            参加登録済みの講習会
          </h2>

          {registeredWorkshops.length === 0 ? (
            <Card padding="lg">
              <div className="text-center py-4">
                <svg className="w-12 h-12 mx-auto text-[var(--color-text-muted)] mb-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                </svg>
                <p className="text-[var(--color-text-secondary)]">登録済みの講習会はありません</p>
              </div>
            </Card>
          ) : (
            <div className="space-y-3 sm:space-y-4">
              {registeredWorkshops.map((workshop) => (
                <Card key={workshop.id} padding="md">
                  <div className="flex flex-col sm:flex-row sm:items-center gap-4">
                    {/* アイコン */}
                    <div className="hidden sm:flex w-12 h-12 bg-gradient-to-br from-[var(--color-success)]/10 to-[var(--color-primary)]/10 rounded-xl items-center justify-center text-[var(--color-success)] flex-shrink-0">
                      {getCategoryIcon(workshop.name)}
                    </div>

                    {/* 講習会情報 */}
                    <div className="flex-1 min-w-0">
                      <div className="flex items-start gap-2 sm:hidden mb-2">
                        <div className="w-10 h-10 bg-gradient-to-br from-[var(--color-success)]/10 to-[var(--color-primary)]/10 rounded-lg flex items-center justify-center text-[var(--color-success)] flex-shrink-0">
                          {getCategoryIcon(workshop.name)}
                        </div>
                        <h3 className="text-base font-medium text-[var(--color-text)]">{workshop.name}</h3>
                      </div>
                      <h3 className="hidden sm:block text-base font-medium text-[var(--color-text)] mb-1">{workshop.name}</h3>

                      <div className="flex items-center gap-2 text-sm text-[var(--color-text-secondary)]">
                        <svg className="w-4 h-4 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                        </svg>
                        <span>{formatDate(workshop.date)} {workshop.time}</span>
                      </div>
                    </div>

                    {/* 登録済みバッジとキャンセルボタン */}
                    <div className="flex items-center gap-3 sm:gap-4 sm:flex-shrink-0">
                      <span className="px-2.5 py-1 text-xs font-medium rounded-full bg-[var(--color-success)]/10 text-[var(--color-success)]">
                        参加予定
                      </span>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => handleCancel(workshop.id)}
                        className="whitespace-nowrap text-[var(--color-error)] border-[var(--color-error)]/30 hover:bg-[var(--color-error)]/10 hover:border-[var(--color-error)]"
                      >
                        キャンセル
                      </Button>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          )}
        </section>
      </div>
    </Layout>
  );
}
