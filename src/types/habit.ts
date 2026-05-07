export type Category = '공부' | '건강' | '생활' | '자기계발' | '기타';
export type Frequency = '매일' | '주 3회' | '주 5회';

export interface Habit {
  id: string;
  title: string;
  category: Category;
  frequency: Frequency;
  memo: string;
  startDate: string;
  completedDates: string[];
  createdAt: string;
}

export interface HabitFormData {
  title: string;
  category: Category;
  frequency: Frequency;
  memo: string;
  startDate: string;
}
