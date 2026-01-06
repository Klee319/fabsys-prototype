import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Layout } from '../components/Layout';
import { Card } from '../components/Card';
import { Button } from '../components/Button';
import { useApp } from '../context/AppContext';

/**
 * 通知設定の状態を表すインターフェース
 */
interface NotificationSettings {
  reservationReminder: boolean;
  trainingNotice: boolean;
  systemNotice: boolean;
}

/**
 * 言語選択オプション
 */
type Language = 'ja' | 'en';

/**
 * トグルスイッチコンポーネント
 * 通知設定用のオン/オフスイッチ
 */
function ToggleSwitch({
  checked,
  onChange,
  label,
  description,
}: {
  checked: boolean;
  onChange: (checked: boolean) => void;
  label: string;
  description?: string;
}) {
  return (
    <div className="flex items-center justify-between py-3">
      <div className="flex-1 mr-4">
        <p className="text-[var(--color-text)] font-medium">{label}</p>
        {description && (
          <p className="text-sm text-[var(--color-text-secondary)] mt-1">
            {description}
          </p>
        )}
      </div>
      <button
        type="button"
        role="switch"
        aria-checked={checked}
        onClick={() => onChange(!checked)}
        className={`
          relative inline-flex h-6 w-11 flex-shrink-0 cursor-pointer rounded-full border-2 border-transparent
          transition-colors duration-200 ease-in-out focus:outline-none focus:ring-2 focus:ring-[var(--color-primary)] focus:ring-offset-2 focus:ring-offset-[var(--color-surface)]
          ${checked ? 'bg-[var(--color-primary)]' : 'bg-[var(--color-border)]'}
        `}
      >
        <span
          className={`
            pointer-events-none inline-block h-5 w-5 transform rounded-full bg-white shadow ring-0
            transition duration-200 ease-in-out
            ${checked ? 'translate-x-5' : 'translate-x-0'}
          `}
        />
      </button>
    </div>
  );
}

/**
 * 情報表示行コンポーネント
 * アカウント情報の各項目表示用
 */
function InfoRow({
  label,
  value,
}: {
  label: string;
  value: string;
}) {
  return (
    <div className="flex flex-col sm:flex-row sm:items-center py-3 border-b border-[var(--color-border)] last:border-b-0">
      <dt className="text-sm text-[var(--color-text-secondary)] sm:w-32 flex-shrink-0">
        {label}
      </dt>
      <dd className="text-[var(--color-text)] mt-1 sm:mt-0 sm:flex-1">
        {value || '-'}
      </dd>
    </div>
  );
}

/**
 * セクションヘッダーコンポーネント
 */
function SectionHeader({
  title,
  icon,
}: {
  title: string;
  icon: React.ReactNode;
}) {
  return (
    <div className="flex items-center gap-3 mb-4">
      <div className="p-2 bg-[var(--color-primary)]/10 rounded-lg">
        {icon}
      </div>
      <h2 className="text-lg font-semibold text-[var(--color-text)]">{title}</h2>
    </div>
  );
}

/**
 * ユーザーアイコンSVGコンポーネント
 */
function UserIcon() {
  return (
    <svg
      className="w-5 h-5 text-[var(--color-primary)]"
      fill="none"
      stroke="currentColor"
      viewBox="0 0 24 24"
      aria-hidden="true"
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={2}
        d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
      />
    </svg>
  );
}

/**
 * ベルアイコンSVGコンポーネント
 */
function BellIcon() {
  return (
    <svg
      className="w-5 h-5 text-[var(--color-primary)]"
      fill="none"
      stroke="currentColor"
      viewBox="0 0 24 24"
      aria-hidden="true"
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={2}
        d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9"
      />
    </svg>
  );
}

/**
 * 設定アイコンSVGコンポーネント
 */
function DisplayIcon() {
  return (
    <svg
      className="w-5 h-5 text-[var(--color-primary)]"
      fill="none"
      stroke="currentColor"
      viewBox="0 0 24 24"
      aria-hidden="true"
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={2}
        d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
      />
    </svg>
  );
}

/**
 * 警告アイコンSVGコンポーネント
 */
function WarningIcon() {
  return (
    <svg
      className="w-5 h-5 text-[var(--color-error)]"
      fill="none"
      stroke="currentColor"
      viewBox="0 0 24 24"
      aria-hidden="true"
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={2}
        d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"
      />
    </svg>
  );
}

/**
 * SettingsPage 設定ページコンポーネント
 *
 * ユーザー設定画面のモックアップページ
 * アカウント情報、通知設定、表示設定、危険ゾーンを表示
 *
 * @returns 設定ページのJSX要素
 */
export function SettingsPage() {
  const navigate = useNavigate();
  const { state, dispatch } = useApp();
  const { user } = state;

  // 通知設定の状態管理（モックアップ用）
  const [notifications, setNotifications] = useState<NotificationSettings>({
    reservationReminder: true,
    trainingNotice: true,
    systemNotice: false,
  });

  // 言語設定の状態管理（モックアップ用）
  const [language, setLanguage] = useState<Language>('ja');

  /**
   * ログアウト処理
   */
  const handleLogout = (): void => {
    dispatch({ type: 'LOGOUT' });
    navigate('/');
  };

  /**
   * 通知設定の更新
   */
  const updateNotification = (
    key: keyof NotificationSettings,
    value: boolean
  ): void => {
    setNotifications((prev) => ({
      ...prev,
      [key]: value,
    }));
  };

  return (
    <Layout showBackButton title="設定">
      <div className="space-y-6 sm:space-y-8">
        {/* アカウント情報セクション */}
        <section aria-label="アカウント情報">
          <SectionHeader title="アカウント情報" icon={<UserIcon />} />
          <Card padding="lg">
            <dl className="divide-y-0">
              <InfoRow label="氏名" value={user.name} />
              <InfoRow label="学籍番号" value={user.studentId} />
              <InfoRow label="メールアドレス" value={user.email} />
              <InfoRow label="所属学部" value={user.faculty} />
            </dl>
            <div className="mt-4 pt-4 border-t border-[var(--color-border)]">
              <Button variant="outline" size="sm" disabled>
                編集
              </Button>
              <p className="text-xs text-[var(--color-text-muted)] mt-2">
                アカウント情報の変更は現在準備中です
              </p>
            </div>
          </Card>
        </section>

        {/* 通知設定セクション */}
        <section aria-label="通知設定">
          <SectionHeader title="通知設定" icon={<BellIcon />} />
          <Card padding="lg">
            <div className="divide-y divide-[var(--color-border)]">
              <ToggleSwitch
                checked={notifications.reservationReminder}
                onChange={(checked) =>
                  updateNotification('reservationReminder', checked)
                }
                label="予約リマインダー"
                description="予約日の前日にリマインダー通知を受け取ります"
              />
              <ToggleSwitch
                checked={notifications.trainingNotice}
                onChange={(checked) =>
                  updateNotification('trainingNotice', checked)
                }
                label="講習会のお知らせ"
                description="新しい講習会の開催情報を受け取ります"
              />
              <ToggleSwitch
                checked={notifications.systemNotice}
                onChange={(checked) =>
                  updateNotification('systemNotice', checked)
                }
                label="システムからのお知らせ"
                description="メンテナンス情報やサービス更新のお知らせを受け取ります"
              />
            </div>
          </Card>
        </section>

        {/* 表示設定セクション */}
        <section aria-label="表示設定">
          <SectionHeader title="表示設定" icon={<DisplayIcon />} />
          <Card padding="lg">
            <div className="space-y-4">
              <div>
                <label
                  htmlFor="language-select"
                  className="block text-sm font-medium text-[var(--color-text)] mb-2"
                >
                  言語 / Language
                </label>
                <select
                  id="language-select"
                  value={language}
                  onChange={(e) => setLanguage(e.target.value as Language)}
                  className="
                    w-full sm:w-auto min-w-[200px] px-4 py-2.5 rounded-lg
                    bg-[var(--color-surface-light)] border border-[var(--color-border)]
                    text-[var(--color-text)]
                    focus:outline-none focus:ring-2 focus:ring-[var(--color-primary)] focus:border-transparent
                    transition-colors
                  "
                >
                  <option value="ja">日本語</option>
                  <option value="en">English</option>
                </select>
                <p className="text-xs text-[var(--color-text-muted)] mt-2">
                  言語切り替え機能は現在準備中です
                </p>
              </div>
            </div>
          </Card>
        </section>

        {/* Danger Zone セクション */}
        <section aria-label="危険な操作">
          <div className="flex items-center gap-3 mb-4">
            <div className="p-2 bg-[var(--color-error)]/10 rounded-lg">
              <WarningIcon />
            </div>
            <h2 className="text-lg font-semibold text-[var(--color-error)]">
              Danger Zone
            </h2>
          </div>
          <Card
            padding="lg"
            className="border-[var(--color-error)]/30 bg-[var(--color-error)]/5"
          >
            <div className="space-y-4">
              {/* ログアウトボタン */}
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
                <div>
                  <p className="text-[var(--color-text)] font-medium">
                    ログアウト
                  </p>
                  <p className="text-sm text-[var(--color-text-secondary)]">
                    このデバイスからログアウトします
                  </p>
                </div>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={handleLogout}
                  className="border-[var(--color-error)] text-[var(--color-error)] hover:bg-[var(--color-error)]/10"
                >
                  ログアウト
                </Button>
              </div>

              <div className="border-t border-[var(--color-error)]/20" />

              {/* アカウント削除ボタン */}
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
                <div>
                  <p className="text-[var(--color-text)] font-medium">
                    アカウント削除
                  </p>
                  <p className="text-sm text-[var(--color-text-secondary)]">
                    アカウントと全てのデータを完全に削除します
                  </p>
                  <p className="text-xs text-[var(--color-error)] mt-1">
                    この操作は取り消すことができません
                  </p>
                </div>
                <Button
                  variant="outline"
                  size="sm"
                  disabled
                  className="border-[var(--color-error)] text-[var(--color-error)] disabled:border-[var(--color-error)]/50 disabled:text-[var(--color-error)]/50"
                >
                  アカウント削除
                </Button>
              </div>
            </div>
          </Card>
        </section>
      </div>
    </Layout>
  );
}

export default SettingsPage;
