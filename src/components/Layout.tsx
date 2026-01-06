import type { ReactNode } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useApp } from '../context/AppContext';

interface LayoutProps {
  children: ReactNode;
  showHeader?: boolean;
  showBackButton?: boolean;
  title?: string;
  /** PC版で広いレイアウトを使用 */
  wide?: boolean;
}

export function Layout({
  children,
  showHeader = true,
  showBackButton = false,
  title,
  wide = false
}: LayoutProps) {
  const navigate = useNavigate();
  const location = useLocation();
  const { state, dispatch } = useApp();

  const handleLogout = () => {
    dispatch({ type: 'LOGOUT' });
    navigate('/');
  };

  const isAuthPage = ['/', '/guide', '/register'].includes(location.pathname);

  // コンテンツ幅のクラス
  const contentWidthClass = wide
    ? 'max-w-5xl'
    : 'max-w-lg lg:max-w-2xl';

  return (
    <div className="page-container min-h-screen bg-[var(--color-surface)]">
      {showHeader && (
        <header className="sticky top-0 z-50 bg-[var(--color-surface-dark)] border-b border-[var(--color-border)]">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-14 sm:h-16 flex items-center justify-between">
            <div className="flex items-center gap-3">
              {showBackButton && (
                <button
                  onClick={() => navigate(-1)}
                  className="p-2 -ml-2 hover:bg-[var(--color-surface-light)] rounded-lg transition-colors text-[var(--color-text-secondary)] hover:text-[var(--color-text)]"
                  aria-label="戻る"
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                  </svg>
                </button>
              )}
              <div className="flex items-center gap-2">
                {/* ロゴアイコン */}
                <div className="w-8 h-8 bg-[var(--color-primary)]/20 rounded-lg flex items-center justify-center">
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
                      strokeWidth={1.5}
                      d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z"
                    />
                  </svg>
                </div>
                {title ? (
                  <h1 className="text-base sm:text-lg font-semibold text-[var(--color-text)]">{title}</h1>
                ) : (
                  <h1 className="text-base sm:text-lg font-semibold text-[var(--color-text)]">FabSpace</h1>
                )}
              </div>
            </div>

            {state.user.isLoggedIn && !isAuthPage && (
              <div className="flex items-center gap-4">
                <span className="text-sm text-[var(--color-text-secondary)] hidden sm:inline">
                  {state.user.name}
                </span>
                <button
                  onClick={handleLogout}
                  className="text-sm px-4 py-2 bg-[var(--color-surface-light)] hover:bg-[var(--color-card-hover)] text-[var(--color-text-secondary)] hover:text-[var(--color-text)] rounded-lg transition-colors border border-[var(--color-border)]"
                >
                  ログアウト
                </button>
              </div>
            )}
          </div>
        </header>
      )}

      <main className={`flex-1 ${contentWidthClass} mx-auto w-full px-4 sm:px-6 lg:px-8 py-6 sm:py-8`}>
        {children}
      </main>

      <footer className="text-center py-6 text-sm text-[var(--color-text-muted)] border-t border-[var(--color-border)] bg-[var(--color-surface-dark)]">
        <p>&copy; 2025 FabSpace - Campus Fabrication Laboratory</p>
      </footer>
    </div>
  );
}
