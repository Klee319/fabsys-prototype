import { createContext, useContext, useReducer } from 'react';
import type { ReactNode } from 'react';
import type { AppState, User, ReservationSelection, UIState } from '../types';

// 初期状態
const initialUser: User = {
  isLoggedIn: false,
  name: '',
  studentId: '',
  email: '',
  faculty: '',
};

const initialSelection: ReservationSelection = {
  type: null,
  date: null,
  timeSlot: null,
  memo: '',
};

const initialUI: UIState = {
  isTermsAgreed: false,
  isLoading: false,
  error: null,
};

const initialState: AppState = {
  user: initialUser,
  selection: initialSelection,
  ui: initialUI,
};

// アクションタイプ
type Action =
  | { type: 'LOGIN'; payload: Partial<User> }
  | { type: 'LOGOUT' }
  | { type: 'SET_RESERVATION_TYPE'; payload: 'space_only' | 'equipment' }
  | { type: 'SET_EQUIPMENT'; payload: { id: string; name: string; category: string } }
  | { type: 'SET_DATE'; payload: string }
  | { type: 'SET_TIMESLOT'; payload: ReservationSelection['timeSlot'] }
  | { type: 'SET_MEMO'; payload: string }
  | { type: 'SET_TERMS_AGREED'; payload: boolean }
  | { type: 'SET_LOADING'; payload: boolean }
  | { type: 'SET_ERROR'; payload: string | null }
  | { type: 'RESET_SELECTION' }
  | { type: 'RESET_ALL' };

// リデューサー
function appReducer(state: AppState, action: Action): AppState {
  switch (action.type) {
    case 'LOGIN':
      return {
        ...state,
        user: { ...state.user, ...action.payload, isLoggedIn: true },
      };
    case 'LOGOUT':
      return {
        ...state,
        user: initialUser,
        selection: initialSelection,
      };
    case 'SET_RESERVATION_TYPE':
      return {
        ...state,
        selection: {
          ...state.selection,
          type: action.payload,
          equipmentId: action.payload === 'space_only' ? undefined : state.selection.equipmentId,
          equipmentName: action.payload === 'space_only' ? undefined : state.selection.equipmentName,
        },
      };
    case 'SET_EQUIPMENT':
      return {
        ...state,
        selection: {
          ...state.selection,
          equipmentId: action.payload.id,
          equipmentName: action.payload.name,
          equipmentCategory: action.payload.category,
        },
      };
    case 'SET_DATE':
      return {
        ...state,
        selection: { ...state.selection, date: action.payload, timeSlot: null },
      };
    case 'SET_TIMESLOT':
      return {
        ...state,
        selection: { ...state.selection, timeSlot: action.payload },
      };
    case 'SET_MEMO':
      return {
        ...state,
        selection: { ...state.selection, memo: action.payload },
      };
    case 'SET_TERMS_AGREED':
      return {
        ...state,
        ui: { ...state.ui, isTermsAgreed: action.payload },
      };
    case 'SET_LOADING':
      return {
        ...state,
        ui: { ...state.ui, isLoading: action.payload },
      };
    case 'SET_ERROR':
      return {
        ...state,
        ui: { ...state.ui, error: action.payload },
      };
    case 'RESET_SELECTION':
      return {
        ...state,
        selection: initialSelection,
      };
    case 'RESET_ALL':
      return initialState;
    default:
      return state;
  }
}

// コンテキスト
interface AppContextType {
  state: AppState;
  dispatch: React.Dispatch<Action>;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

// プロバイダー
export function AppProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(appReducer, initialState);

  return (
    <AppContext.Provider value={{ state, dispatch }}>
      {children}
    </AppContext.Provider>
  );
}

// フック
export function useApp() {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
}
