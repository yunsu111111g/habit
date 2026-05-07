export const getTodayString = (): string => {
  return new Date().toISOString().split('T')[0];
};

export const formatDate = (dateString: string): string => {
  const date = new Date(dateString);
  return `${date.getFullYear()}년 ${date.getMonth() + 1}월 ${date.getDate()}일`;
};

export const isCompletedToday = (completedDates: string[]): boolean => {
  const today = getTodayString();
  return completedDates.includes(today);
};

export const calculateStreak = (completedDates: string[]): number => {
  if (completedDates.length === 0) return 0;

  const sorted = [...completedDates].sort((a, b) => b.localeCompare(a));
  const today = getTodayString();
  const yesterday = new Date();
  yesterday.setDate(yesterday.getDate() - 1);
  const yesterdayStr = yesterday.toISOString().split('T')[0];

  // 오늘 또는 어제 완료하지 않았으면 0
  if (sorted[0] !== today && sorted[0] !== yesterdayStr) return 0;

  let streak = 1;
  for (let i = 1; i < sorted.length; i++) {
    const current = new Date(sorted[i - 1]);
    current.setDate(current.getDate() - 1);
    if (current.toISOString().split('T')[0] === sorted[i]) {
      streak++;
    } else {
      break;
    }
  }
  return streak;
};
