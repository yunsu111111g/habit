import React, { useState } from 'react';
import { Habit, HabitFormData } from '../types/habit';
import { calculateStreak, formatDate, isCompletedToday } from '../utils/dateUtils';
import { useHabitStore } from '../store/useHabitStore';
import HabitForm from './HabitForm';

interface HabitDetailProps {
  habit: Habit;
  onClose: () => void;
}

const HabitDetail: React.FC<HabitDetailProps> = ({ habit, onClose }) => {
  const [isEditing, setIsEditing] = useState(false);
  const { updateHabit, deleteHabit, toggleComplete } = useHabitStore();
  
  const isCompleted = isCompletedToday(habit.completedDates);
  const streak = calculateStreak(habit.completedDates);

  const handleDelete = () => {
    if (window.confirm('이 습관을 정말 삭제하시겠습니까?')) {
      deleteHabit(habit.id);
      onClose();
    }
  };

  const handleUpdate = (data: HabitFormData) => {
    updateHabit(habit.id, data);
    setIsEditing(false);
  };

  if (isEditing) {
    return (
      <HabitForm 
        title="습관 수정"
        initialData={{
          title: habit.title,
          category: habit.category,
          frequency: habit.frequency,
          memo: habit.memo,
          startDate: habit.startDate
        }}
        onSubmit={handleUpdate}
        onCancel={() => setIsEditing(false)}
      />
    );
  }

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <span className={`category-badge category-${habit.category}`}>
            {habit.category}
          </span>
          <button className="btn btn-ghost" onClick={onClose}>
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <line x1="18" y1="6" x2="6" y2="18"></line>
              <line x1="6" y1="6" x2="18" y2="18"></line>
            </svg>
          </button>
        </div>

        <div style={{ marginBottom: '2rem' }}>
          <h2 className="modal-title" style={{ marginBottom: '0.5rem' }}>{habit.title}</h2>
          <div className="habit-meta" style={{ fontSize: '1rem' }}>
            <span>목표: {habit.frequency}</span>
            <span>현재 <span className="streak-count">{streak}</span>일 연속 달성 중!</span>
          </div>
        </div>

        <div className="form-group">
          <label className="form-label">시작일</label>
          <p style={{ fontSize: '1.1rem', fontWeight: 500 }}>{formatDate(habit.startDate)}</p>
        </div>

        {habit.memo && (
          <div className="form-group">
            <label className="form-label">메모</label>
            <p style={{ whiteSpace: 'pre-wrap', color: 'var(--text-main)' }}>{habit.memo}</p>
          </div>
        )}

        <div className="form-group">
          <label className="form-label">상태</label>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <div 
              className={`complete-btn ${isCompleted ? 'active' : ''}`}
              onClick={() => toggleComplete(habit.id)}
              style={{ width: '2.5rem', height: '2.5rem' }}
            >
               <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                <polyline points="20 6 9 17 4 12"></polyline>
              </svg>
            </div>
            <span style={{ fontWeight: 600, color: isCompleted ? 'var(--success)' : 'var(--text-muted)' }}>
              {isCompleted ? '오늘 완료함' : '오늘 아직 완료하지 않음'}
            </span>
          </div>
        </div>

        <div className="modal-actions" style={{ justifyContent: 'space-between', marginTop: '3rem' }}>
          <button className="btn" style={{ color: 'var(--danger)', background: 'rgba(239, 68, 68, 0.1)' }} onClick={handleDelete}>
            삭제하기
          </button>
          <div style={{ display: 'flex', gap: '0.75rem' }}>
            <button className="btn btn-ghost" onClick={onClose}>닫기</button>
            <button className="btn btn-primary" onClick={() => setIsEditing(true)}>수정하기</button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HabitDetail;
