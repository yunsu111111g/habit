import { useState, useMemo } from 'react';
import { useHabitStore } from './store/useHabitStore';
import { Category, Habit, HabitFormData } from './types/habit';
import { isCompletedToday } from './utils/dateUtils';
import SummaryCard from './components/SummaryCard';
import HabitCard from './components/HabitCard';
import HabitForm from './components/HabitForm';
import HabitDetail from './components/HabitDetail';

function App() {
  const { habits, addHabit } = useHabitStore();
  
  // State for filters
  const [categoryFilter, setCategoryFilter] = useState<Category | '전체'>('전체');
  const [statusFilter, setStatusFilter] = useState<'전체' | '완료' | '미완료'>('전체');
  
  // State for modals
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [selectedHabit, setSelectedHabit] = useState<Habit | null>(null);

  // Filtered habits
  const filteredHabits = useMemo(() => {
    return habits.filter((habit) => {
      const categoryMatch = categoryFilter === '전체' || habit.category === categoryFilter;
      const isCompleted = isCompletedToday(habit.completedDates);
      const statusMatch = 
        statusFilter === '전체' || 
        (statusFilter === '완료' && isCompleted) || 
        (statusFilter === '미완료' && !isCompleted);
      
      return categoryMatch && statusMatch;
    });
  }, [habits, categoryFilter, statusFilter]);

  const handleAddHabit = (data: HabitFormData) => {
    addHabit(data);
    setIsAddModalOpen(false);
  };

  return (
    <div className="container">
      <header>
        <h1 className="app-title">HabitLog</h1>
        <p className="app-desc">더 나은 나를 위한 오늘의 습관 기록</p>
      </header>

      <SummaryCard habits={habits} />

      <div className="controls">
        <div className="filter-group">
          <select 
            className="select-input" 
            value={categoryFilter}
            onChange={(e) => setCategoryFilter(e.target.value as any)}
          >
            <option value="전체">모든 카테고리</option>
            <option value="공부">공부</option>
            <option value="건강">건강</option>
            <option value="생활">생활</option>
            <option value="자기계발">자기계발</option>
            <option value="기타">기타</option>
          </select>

          <select 
            className="select-input" 
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value as any)}
          >
            <option value="전체">모든 상태</option>
            <option value="완료">오늘 완료</option>
            <option value="미완료">오늘 미완료</option>
          </select>
        </div>

        <button className="btn btn-primary" onClick={() => setIsAddModalOpen(true)}>
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <line x1="12" y1="5" x2="12" y2="19"></line>
            <line x1="5" y1="12" x2="19" y2="12"></line>
          </svg>
          새 습관 추가
        </button>
      </div>

      <div className="habit-list">
        {filteredHabits.length > 0 ? (
          filteredHabits.map((habit) => (
            <HabitCard 
              key={habit.id} 
              habit={habit} 
              onClick={(h) => setSelectedHabit(h)}
            />
          ))
        ) : (
          <div className="empty-state">
            <div className="empty-icon">📝</div>
            <h3>아직 등록된 습관이 없습니다.</h3>
            <p>새로운 습관을 추가하고 목표를 달성해보세요!</p>
          </div>
        )}
      </div>

      {isAddModalOpen && (
        <HabitForm 
          title="새 습관 추가"
          onSubmit={handleAddHabit}
          onCancel={() => setIsAddModalOpen(false)}
        />
      )}

      {selectedHabit && (
        <HabitDetail 
          habit={habits.find(h => h.id === selectedHabit.id) || selectedHabit}
          onClose={() => setSelectedHabit(null)}
        />
      )}
    </div>
  );
}

export default App;
