import React from 'react';
import { Habit } from '../types/habit';
import { calculateStreak, isCompletedToday } from '../utils/dateUtils';
import { useHabitStore } from '../store/useHabitStore';

interface HabitCardProps {
  habit: Habit;
  onClick: (habit: Habit) => void;
}

const HabitCard: React.FC<HabitCardProps> = ({ habit, onClick }) => {
  const toggleComplete = useHabitStore((state) => state.toggleComplete);
  const isCompleted = isCompletedToday(habit.completedDates);
  const streak = calculateStreak(habit.completedDates);

  const handleToggle = (e: React.MouseEvent) => {
    e.stopPropagation();
    toggleComplete(habit.id);
  };

  return (
    <div 
      className={`habit-card ${isCompleted ? 'completed' : ''}`}
      onClick={() => onClick(habit)}
    >
      <div className="habit-info">
        <span className={`category-badge category-${habit.category}`}>
          {habit.category}
        </span>
        <h3 className="habit-title">{habit.title}</h3>
        <div className="habit-meta">
          <span>{habit.frequency}</span>
          <span>연속 <span className="streak-count">{streak}</span>일</span>
        </div>
      </div>
      
      <button 
        className={`complete-btn ${isCompleted ? 'active' : ''}`}
        onClick={handleToggle}
        title={isCompleted ? "완료 취소" : "오늘 완료"}
      >
        {isCompleted ? (
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
            <polyline points="20 6 9 17 4 12"></polyline>
          </svg>
        ) : (
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <polyline points="20 6 9 17 4 12"></polyline>
          </svg>
        )}
      </button>
    </div>
  );
};

export default HabitCard;
