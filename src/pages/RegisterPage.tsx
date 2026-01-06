import { useState, useCallback } from 'react';
import type { FormEvent, ChangeEvent } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Layout } from '../components/Layout';
import { Button } from '../components/Button';
import { Input } from '../components/Input';
import { Card } from '../components/Card';

// 学部オプションの定義
const FACULTY_OPTIONS = [
  { value: '', label: '選択してください' },
  { value: '工学部', label: '工学部' },
  { value: '理学部', label: '理学部' },
  { value: '情報学部', label: '情報学部' },
  { value: 'デザイン学部', label: 'デザイン学部' },
  { value: 'その他', label: 'その他' },
] as const;

// バリデーションエラーの型定義
interface FormErrors {
  name?: string;
  studentId?: string;
  faculty?: string;
  email?: string;
  password?: string;
  confirmPassword?: string;
}

// フォームデータの型定義
interface FormData {
  name: string;
  studentId: string;
  faculty: string;
  email: string;
  password: string;
  confirmPassword: string;
}

// メールアドレスのバリデーション用正規表現
const EMAIL_REGEX = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;

// パスワードの最小文字数
const PASSWORD_MIN_LENGTH = 8;

/**
 * アカウント登録ページコンポーネント (S-03)
 * ユーザー情報を入力し、新規アカウントを登録する
 */
export function RegisterPage() {
  const navigate = useNavigate();

  // フォームデータの状態管理
  const [formData, setFormData] = useState<FormData>({
    name: '',
    studentId: '',
    faculty: '',
    email: '',
    password: '',
    confirmPassword: '',
  });

  // バリデーションエラーの状態管理
  const [errors, setErrors] = useState<FormErrors>({});

  // 送信中フラグ
  const [isSubmitting, setIsSubmitting] = useState(false);

  // 登録成功モーダルの表示フラグ
  const [showSuccessModal, setShowSuccessModal] = useState(false);

  /**
   * 入力値の変更ハンドラー
   * フィールドが変更されたら該当フィールドのエラーをクリア
   */
  const handleInputChange = useCallback(
    (event: ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
      const { name, value } = event.target;
      setFormData((prev) => ({ ...prev, [name]: value }));
      // 入力時に該当フィールドのエラーをクリア
      if (errors[name as keyof FormErrors]) {
        setErrors((prev) => ({ ...prev, [name]: undefined }));
      }
    },
    [errors]
  );

  /**
   * フォーム全体のバリデーション
   * 全フィールドをチェックし、エラーがあればFormErrorsオブジェクトを返す
   */
  const validateForm = useCallback((): FormErrors => {
    const newErrors: FormErrors = {};

    // 氏名のバリデーション
    if (!formData.name.trim()) {
      newErrors.name = '氏名を入力してください';
    }

    // 学籍番号のバリデーション
    if (!formData.studentId.trim()) {
      newErrors.studentId = '学籍番号を入力してください';
    }

    // 学部のバリデーション
    if (!formData.faculty) {
      newErrors.faculty = '学部を選択してください';
    }

    // メールアドレスのバリデーション
    if (!formData.email.trim()) {
      newErrors.email = 'メールアドレスを入力してください';
    } else if (!EMAIL_REGEX.test(formData.email)) {
      newErrors.email = '正しいメールアドレス形式で入力してください';
    }

    // パスワードのバリデーション
    if (!formData.password) {
      newErrors.password = 'パスワードを入力してください';
    } else if (formData.password.length < PASSWORD_MIN_LENGTH) {
      newErrors.password = `パスワードは${PASSWORD_MIN_LENGTH}文字以上で入力してください`;
    }

    // パスワード確認のバリデーション
    if (!formData.confirmPassword) {
      newErrors.confirmPassword = 'パスワード確認を入力してください';
    } else if (formData.password !== formData.confirmPassword) {
      newErrors.confirmPassword = 'パスワードが一致しません';
    }

    return newErrors;
  }, [formData]);

  /**
   * フォーム送信ハンドラー
   * バリデーションを行い、成功時は登録処理を実行
   */
  const handleSubmit = useCallback(
    async (event: FormEvent<HTMLFormElement>) => {
      event.preventDefault();

      // バリデーション実行
      const validationErrors = validateForm();
      if (Object.keys(validationErrors).length > 0) {
        setErrors(validationErrors);
        return;
      }

      setIsSubmitting(true);

      try {
        // TODO: 実際のAPI呼び出しに置き換える
        // 現在はダミーの遅延処理でシミュレーション
        await new Promise((resolve) => setTimeout(resolve, 1000));

        // 登録成功
        setShowSuccessModal(true);
      } catch {
        // エラー処理
        setErrors({
          email: '登録処理中にエラーが発生しました。もう一度お試しください。',
        });
      } finally {
        setIsSubmitting(false);
      }
    },
    [validateForm]
  );

  /**
   * 成功モーダルを閉じてログインページへ遷移
   */
  const handleSuccessModalClose = useCallback(() => {
    setShowSuccessModal(false);
    navigate('/');
  }, [navigate]);

  return (
    <Layout title="アカウント登録">
      <div className="space-y-6">
        {/* ヘッダーセクション */}
        <div className="text-center">
          <h2 className="text-xl font-bold text-[var(--color-text)]">
            FabSpaceアカウント登録
          </h2>
          <p className="mt-2 text-sm text-[var(--color-text-secondary)]">
            必要事項を入力してアカウントを作成してください
          </p>
        </div>

        {/* 登録フォーム */}
        <Card padding="lg">
          <form onSubmit={handleSubmit} className="space-y-5" noValidate>
            {/* 氏名 */}
            <Input
              label="氏名"
              name="name"
              type="text"
              placeholder="山田 太郎"
              value={formData.name}
              onChange={handleInputChange}
              error={errors.name}
              required
              autoComplete="name"
            />

            {/* 学籍番号 */}
            <Input
              label="学籍番号"
              name="studentId"
              type="text"
              placeholder="例: 2024001234"
              value={formData.studentId}
              onChange={handleInputChange}
              error={errors.studentId}
              required
              autoComplete="username"
            />

            {/* 学部 - セレクトボックス */}
            <div className="space-y-1.5">
              <label
                htmlFor="faculty"
                className="block text-sm font-medium text-[var(--color-text)]"
              >
                学部
                <span className="text-[var(--color-error)] ml-0.5">*</span>
              </label>
              <select
                id="faculty"
                name="faculty"
                value={formData.faculty}
                onChange={handleInputChange}
                className={`
                  w-full px-4 py-2.5 text-base
                  border rounded-lg
                  bg-white
                  transition-all duration-200
                  focus:outline-none focus:ring-2 focus:ring-[var(--color-accent)]/20 focus:border-[var(--color-accent)]
                  disabled:bg-gray-100 disabled:cursor-not-allowed
                  ${errors.faculty ? 'border-[var(--color-error)] focus:ring-[var(--color-error)]/20 focus:border-[var(--color-error)]' : 'border-gray-300'}
                `}
              >
                {FACULTY_OPTIONS.map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>
              {errors.faculty && (
                <p className="text-sm text-[var(--color-error)]">
                  {errors.faculty}
                </p>
              )}
            </div>

            {/* メールアドレス */}
            <Input
              label="メールアドレス"
              name="email"
              type="email"
              placeholder="example@university.ac.jp"
              value={formData.email}
              onChange={handleInputChange}
              error={errors.email}
              required
              autoComplete="email"
            />

            {/* パスワード */}
            <Input
              label="パスワード"
              name="password"
              type="password"
              placeholder="8文字以上で入力"
              value={formData.password}
              onChange={handleInputChange}
              error={errors.password}
              helpText="8文字以上のパスワードを設定してください"
              required
              autoComplete="new-password"
            />

            {/* パスワード確認 */}
            <Input
              label="パスワード確認"
              name="confirmPassword"
              type="password"
              placeholder="パスワードを再入力"
              value={formData.confirmPassword}
              onChange={handleInputChange}
              error={errors.confirmPassword}
              required
              autoComplete="new-password"
            />

            {/* 登録ボタン */}
            <div className="pt-2">
              <Button
                type="submit"
                variant="primary"
                size="lg"
                fullWidth
                loading={isSubmitting}
                disabled={isSubmitting}
              >
                登録
              </Button>
            </div>
          </form>
        </Card>

        {/* ログインページへのリンク */}
        <div className="text-center">
          <p className="text-sm text-[var(--color-text-secondary)]">
            既にアカウントをお持ちの方は
            <Link
              to="/"
              className="text-[var(--color-primary)] hover:underline ml-1"
            >
              ログイン
            </Link>
          </p>
        </div>
      </div>

      {/* 登録成功モーダル */}
      {showSuccessModal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50"
          role="dialog"
          aria-modal="true"
          aria-labelledby="success-modal-title"
        >
          <div className="bg-white rounded-xl shadow-xl max-w-sm w-full mx-4 p-6 animate-fade-in">
            {/* 成功アイコン */}
            <div className="flex justify-center mb-4">
              <div className="w-16 h-16 rounded-full bg-green-100 flex items-center justify-center">
                <svg
                  className="w-8 h-8 text-green-600"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M5 13l4 4L19 7"
                  />
                </svg>
              </div>
            </div>

            {/* メッセージ */}
            <h3
              id="success-modal-title"
              className="text-lg font-bold text-center text-[var(--color-text)] mb-2"
            >
              登録が完了しました
            </h3>
            <p className="text-sm text-center text-[var(--color-text-secondary)] mb-6">
              アカウントが正常に作成されました。
              <br />
              ログインページからログインしてください。
            </p>

            {/* ログインページへのボタン */}
            <Button
              variant="primary"
              size="md"
              fullWidth
              onClick={handleSuccessModalClose}
            >
              ログインページへ
            </Button>
          </div>
        </div>
      )}
    </Layout>
  );
}
