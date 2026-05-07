import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { Habit, HabitFormData } from '../types/habit';
import { getTodayString } from '../utils/dateUtils';

interface HabitState {
  habits: Habit[];
  addHabit: (data: HabitFormData) => void;
  updateHabit: (id: string, data: Partial<HabitFormData>) => void;
  deleteHabit: (id: string) => void;
  toggleComplete: (id: string) => void;
}

const initialData: Habit[] = [
  {
    id: '1',
    title: '전공 공부 2시간',
    category: '공부',
    frequency: '매일',
    memo: '중간고사 준비 집중하기',
    startDate: getTodayString(),
    completedDates: [],
    createdAt: new Date().toISOString(),
  },
  {
    id: '2',
    title: '물 2L 마시기',
    category: '건강',
    frequency: '매일',
    memo: '피부 건강과 수분 보충',
    startDate: getTodayString(),
    completedDates: [],
    createdAt: new Date().toISOString(),
  },
  {
    id: '3',
    title: '30분 걷기',
    category: '건강',
    frequency: '주 5회',
    memo: '점심 식사 후 가볍게 산책',
    startDate: getTodayString(),
    completedDates: [],
    createdAt: new Date().toISOString(),
  },
];

export const useHabitStore = create<HabitState>()(
  persist(
    (set) => ({
      habits: initialData,
      addHabit: (data) =>
        set((state) => ({
          habits: [
            ...state.habits,
            {
              ...data,
              id: crypto.randomUUID(),
              completedDates: [],
              createdAt: new Date().toISOString(),
            },
          ],
        })),
      updateHabit: (id, data) =>
        set((state) => ({
          habits: state.habits.map((h) => (h.id === id ? { ...h, ...data } : h)),
        })),
      deleteHabit: (id) =>
        set((state) => ({
          habits: state.habits.filter((h) => h.id !== id),
        })),
      toggleComplete: (id) =>
        set((state) => {
          const today = getTodayString();
          return {
            habits: state.habits.map((h) => {
              if (h.id === id) {
                const isCompleted = h.completedDates.includes(today);
                return {
                  ...h,
                  completedDates: isCompleted
                    ? h.completedDates.filter((d) => d !== today)
                    : [...h.completedDates, today],
                };
              }
              return h;
            }),
          };
        }),
    }),
    {
      name: 'habit-log-storage',
    }
  )
);
