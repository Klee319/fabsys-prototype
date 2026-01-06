import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AppProvider, useApp } from './context/AppContext';
import { LoginPage } from './pages/LoginPage';
import { GuidePage } from './pages/GuidePage';
import { RegisterPage } from './pages/RegisterPage';
import { MyPage } from './pages/MyPage';
import { ReservationPage } from './pages/ReservationPage';
import { ConfirmPage } from './pages/ConfirmPage';
import { UsageGuidePage } from './pages/UsageGuidePage';
import { ReservationHistoryPage } from './pages/ReservationHistoryPage';
import { TrainingPage } from './pages/TrainingPage';
import { MaterialsPage } from './pages/MaterialsPage';
import { ContactPage } from './pages/ContactPage';
import { SettingsPage } from './pages/SettingsPage';

// 認証が必要なルートのラッパー
function ProtectedRoute({ children }: { children: React.ReactNode }) {
  const { state } = useApp();

  if (!state.user.isLoggedIn) {
    return <Navigate to="/" replace />;
  }

  return <>{children}</>;
}

function AppRoutes() {
  return (
    <Routes>
      {/* 認証フロー */}
      <Route path="/" element={<LoginPage />} />
      <Route path="/guide" element={<GuidePage />} />
      <Route path="/register" element={<RegisterPage />} />

      {/* 予約フロー（認証必須） */}
      <Route
        path="/mypage"
        element={
          <ProtectedRoute>
            <MyPage />
          </ProtectedRoute>
        }
      />
      <Route
        path="/reserve"
        element={
          <ProtectedRoute>
            <ReservationPage />
          </ProtectedRoute>
        }
      />
      <Route
        path="/confirm"
        element={
          <ProtectedRoute>
            <ConfirmPage />
          </ProtectedRoute>
        }
      />

      {/* 利用ガイド（認証必須） */}
      <Route
        path="/usage-guide"
        element={
          <ProtectedRoute>
            <UsageGuidePage />
          </ProtectedRoute>
        }
      />

      {/* 予約履歴（認証必須） */}
      <Route
        path="/reservations"
        element={
          <ProtectedRoute>
            <ReservationHistoryPage />
          </ProtectedRoute>
        }
      />

      {/* 講習会予約（認証必須） */}
      <Route
        path="/training"
        element={
          <ProtectedRoute>
            <TrainingPage />
          </ProtectedRoute>
        }
      />

      {/* 材料費申請（認証必須） */}
      <Route
        path="/materials"
        element={
          <ProtectedRoute>
            <MaterialsPage />
          </ProtectedRoute>
        }
      />

      {/* お問い合わせ（認証必須） */}
      <Route
        path="/contact"
        element={
          <ProtectedRoute>
            <ContactPage />
          </ProtectedRoute>
        }
      />

      {/* 設定（認証必須） */}
      <Route
        path="/settings"
        element={
          <ProtectedRoute>
            <SettingsPage />
          </ProtectedRoute>
        }
      />

      {/* 404 リダイレクト */}
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

function App() {
  return (
    <BrowserRouter>
      <AppProvider>
        <AppRoutes />
      </AppProvider>
    </BrowserRouter>
  );
}

export default App;
