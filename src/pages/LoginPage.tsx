import { useState, useCallback } from 'react';
import type { FormEvent } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Layout } from '../components/Layout';
import { Button } from '../components/Button';
import { Input } from '../components/Input';
import { useApp } from '../context/AppContext';

// 定数定義
const VALID_PASSWORD = 'test123';
const VALID_STUDENT_ID_PREFIX = '2';

// エラーメッセージ
const ERROR_MESSAGES = {
  EMPTY_FIELDS: '学籍番号とパスワードを入力してください',
  INVALID_CREDENTIALS: '学籍番号またはパスワードが正しくありません',
} as const;

// 入力バリデーション
interface ValidationResult {
  isValid: boolean;
  errorMessage: string | null;
}

function validateLoginInput(studentId: string, password: string): ValidationResult {
  if (!studentId.trim() || !password.trim()) {
    return {
      isValid: false,
      errorMessage: ERROR_MESSAGES.EMPTY_FIELDS,
    };
  }
  return { isValid: true, errorMessage: null };
}

// モック認証ロジック
// 学籍番号が"2"で始まり、パスワードが"test123"の場合に認証成功
function authenticateUser(studentId: string, password: string): boolean {
  const trimmedStudentId = studentId.trim();
  const trimmedPassword = password.trim();

  return (
    trimmedStudentId.startsWith(VALID_STUDENT_ID_PREFIX) &&
    trimmedPassword === VALID_PASSWORD
  );
}

// ユーザー情報生成（モック）
function generateMockUserInfo(studentId: string) {
  return {
    studentId: studentId.trim(),
    name: `テストユーザー (${studentId.trim()})`,
    email: `${studentId.trim()}@example.ac.jp`,
    faculty: '工学部',
  };
}

export function LoginPage() {
  const navigate = useNavigate();
  const { dispatch } = useApp();

  const [studentId, setStudentId] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = useCallback(async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError(null);

    // 入力バリデーション
    const validation = validateLoginInput(studentId, password);
    if (!validation.isValid) {
      setError(validation.errorMessage);
      return;
    }

    setIsLoading(true);

    // 非同期処理のシミュレーション（実際のAPI呼び出しを想定）
    await new Promise((resolve) => setTimeout(resolve, 800));

    // 認証処理
    const isAuthenticated = authenticateUser(studentId, password);

    if (isAuthenticated) {
      const userInfo = generateMockUserInfo(studentId);
      dispatch({ type: 'LOGIN', payload: userInfo });
      navigate('/mypage');
    } else {
      setError(ERROR_MESSAGES.INVALID_CREDENTIALS);
    }

    setIsLoading(false);
  }, [studentId, password, dispatch, navigate]);

  return (
    <Layout showHeader={true}>
      <div className="flex flex-col lg:flex-row items-center justify-center min-h-[calc(100vh-200px)] gap-8 lg:gap-16">
        {/* ロゴとタイトル */}
        <div className="text-center lg:text-left lg:flex-1 lg:max-w-md">
          <div className="w-20 h-20 lg:w-24 lg:h-24 mx-auto lg:mx-0 mb-4 bg-[var(--color-primary)]/20 border border-[var(--color-primary)]/30 rounded-2xl flex items-center justify-center">
            <svg
              className="w-12 h-12 lg:w-14 lg:h-14 text-[var(--color-primary)]"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              aria-hidden="true"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={1.5}
                d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z"
              />
            </svg>
          </div>
          <h2 className="text-3xl lg:text-4xl font-bold text-[var(--color-text)]">
            FabSpace
          </h2>
          <p className="mt-2 text-base lg:text-lg text-[var(--color-text-secondary)]">
            工房予約システム
          </p>
          <p className="mt-4 text-sm text-[var(--color-text-secondary)] hidden lg:block max-w-sm">
            3Dプリンタやレーザーカッターなど、ものづくりに必要な機材を簡単に予約できます。
          </p>
        </div>

        {/* ログインカード */}
        <div className="w-full max-w-sm lg:max-w-md bg-[var(--color-card)] border border-[var(--color-border)] rounded-2xl p-6 sm:p-8">
          <h3 className="text-lg font-semibold text-[var(--color-text)] mb-6 text-center">
            ログイン
          </h3>

          {/* エラーメッセージ */}
          {error && (
            <div
              className="mb-4 p-4 bg-[var(--color-error)]/10 border border-[var(--color-error)]/30 rounded-xl text-sm text-[var(--color-error)]"
              role="alert"
              aria-live="polite"
            >
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-5">
            <Input
              label="学籍番号"
              name="studentId"
              type="text"
              value={studentId}
              onChange={(e) => setStudentId(e.target.value)}
              placeholder="例: 2024001"
              required
              autoComplete="username"
              disabled={isLoading}
            />

            <Input
              label="パスワード"
              name="password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="パスワードを入力"
              required
              autoComplete="current-password"
              disabled={isLoading}
            />

            <Button
              type="submit"
              variant="primary"
              size="lg"
              fullWidth
              loading={isLoading}
            >
              ログイン
            </Button>
          </form>

          {/* 区切り線 */}
          <div className="relative my-6">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-[var(--color-border)]"></div>
            </div>
          </div>

          {/* 新規ユーザー向けリンク */}
          <div className="text-center">
            <Link
              to="/guide"
              className="inline-flex items-center text-sm text-[var(--color-primary)] hover:text-[var(--color-primary-light)] transition-colors duration-200"
            >
              <svg
                className="w-4 h-4 mr-1.5"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                aria-hidden="true"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                />
              </svg>
              初めての方・講習会案内はこちら
            </Link>
          </div>
        </div>

        {/* ヘルプテキスト - モバイルのみ表示 */}
        <p className="mt-6 text-xs text-[var(--color-text-secondary)] text-center max-w-xs lg:hidden">
          ログインには講習会を受講し、アカウントが有効化されている必要があります
        </p>
      </div>
    </Layout>
  );
}
