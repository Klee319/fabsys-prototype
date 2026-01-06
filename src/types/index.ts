// 予約フローの状態管理
export interface User {
  isLoggedIn: boolean;
  name: string;
  studentId: string;
  email: string;
  faculty: string;
}

export interface Equipment {
  id: string;
  name: string;
  category: string;
  available: boolean;
}

export interface TimeSlot {
  id: string;
  startTime: string;
  endTime: string;
  available: boolean;
}

export interface ReservationSelection {
  type: 'space_only' | 'equipment' | null;
  equipmentId?: string;
  equipmentName?: string;
  equipmentCategory?: string;
  date: string | null;
  timeSlot: TimeSlot | null;
  memo: string;
}

export interface UIState {
  isTermsAgreed: boolean;
  isLoading: boolean;
  error: string | null;
}

export interface AppState {
  user: User;
  selection: ReservationSelection;
  ui: UIState;
}

// 機材カテゴリ
export const EQUIPMENT_CATEGORIES = [
  { id: 'printer3d', name: '3Dプリンタ' },
  { id: 'laser', name: 'レーザーカッター' },
  { id: 'cnc', name: 'CNCフライス' },
  { id: 'sewing', name: 'ミシン・刺繍機' },
] as const;

// ダミー機材データ
export const EQUIPMENT_LIST: Equipment[] = [
  { id: 'p3d-001', name: 'Ultimaker S5', category: 'printer3d', available: true },
  { id: 'p3d-002', name: 'Prusa i3 MK3S+', category: 'printer3d', available: true },
  { id: 'p3d-003', name: 'Formlabs Form 3', category: 'printer3d', available: false },
  { id: 'laser-001', name: 'trotec Speedy 360', category: 'laser', available: true },
  { id: 'laser-002', name: 'Epilog Fusion Pro', category: 'laser', available: true },
  { id: 'cnc-001', name: 'Roland MDX-50', category: 'cnc', available: true },
  { id: 'sewing-001', name: 'Brother Innov-is', category: 'sewing', available: true },
];

// タイムスロット生成
export const generateTimeSlots = (): TimeSlot[] => {
  const slots: TimeSlot[] = [];
  const hours = [9, 10, 11, 13, 14, 15, 16, 17];

  hours.forEach((hour, index) => {
    const startTime = `${hour.toString().padStart(2, '0')}:00`;
    const endTime = `${(hour + 1).toString().padStart(2, '0')}:00`;
    slots.push({
      id: `slot-${index}`,
      startTime,
      endTime,
      available: Math.random() > 0.3, // ダミーの空き状況
    });
  });

  return slots;
};

// 機材の日別予約状況
export interface EquipmentBooking {
  equipmentId: string;
  date: string;
  status: 'available' | 'partial' | 'full';
  bookedSlots?: string[]; // 予約済み時間帯
  bookedBy?: string; // 予約者（表示用）
}

// ダミー予約データを生成（今日から30日分）
export const generateMockBookings = (): EquipmentBooking[] => {
  const bookings: EquipmentBooking[] = [];
  const today = new Date();

  // 各機材に対してランダムに予約を生成
  EQUIPMENT_LIST.forEach((equipment) => {
    for (let i = 0; i < 30; i++) {
      const date = new Date(today);
      date.setDate(today.getDate() + i);
      const dateStr = date.toISOString().split('T')[0];

      // ランダムに予約状況を設定
      const rand = Math.random();
      let status: 'available' | 'partial' | 'full';
      let bookedSlots: string[] | undefined;

      if (rand < 0.15) {
        // 15%の確率で全日予約済み
        status = 'full';
        bookedSlots = ['09:00-12:00', '13:00-21:00'];
      } else if (rand < 0.4) {
        // 25%の確率で一部予約済み
        status = 'partial';
        bookedSlots = rand < 0.25 ? ['09:00-12:00'] : ['13:00-18:00'];
      } else {
        // 60%の確率で空き
        status = 'available';
      }

      bookings.push({
        equipmentId: equipment.id,
        date: dateStr,
        status,
        bookedSlots,
      });
    }
  });

  return bookings;
};

// 機材の日別予約状況を取得
export const getEquipmentAvailability = (
  equipmentId: string,
  date: string,
  bookings: EquipmentBooking[]
): EquipmentBooking | null => {
  return bookings.find(
    (b) => b.equipmentId === equipmentId && b.date === date
  ) || null;
};
