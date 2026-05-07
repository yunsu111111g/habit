import React from 'react';
import { Habit } from '../types/habit';
import { isCompletedToday } from '../utils/dateUtils';

interface SummaryCardProps {
  habits: Habit[];
}

const SummaryCard: React.FC<SummaryCardProps> = ({ habits }) => {
  const total = habits.length;
  const completed = habits.filter((h) => isCompletedToday(h.completedDates)).length;
  const percentage = total > 0 ? Math.round((completed / total) * 100) : 0;

  return (
    <div className="summary-card">
      <div className="summary-title">오늘의 달성 현황</div>
      <div className="progress-container">
        <div 
          className="progress-bar" 
          style={{ width: `${percentage}%` }}
        />
      </div>
      <div className="progress-text">
        {total > 0 
          ? `오늘 ${total}개 중 ${completed}개 완료, 달성률 ${percentage}%`
          : "등록된 습관이 없습니다. 새로운 습관을 만들어보세요!"
        }
      </div>
    </div>
  );
};

export default SummaryCard;
