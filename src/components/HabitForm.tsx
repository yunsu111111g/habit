import React, { useState } from 'react';
import { Category, Frequency, HabitFormData } from '../types/habit';
import { getTodayString } from '../utils/dateUtils';

interface HabitFormProps {
  initialData?: HabitFormData;
  onSubmit: (data: HabitFormData) => void;
  onCancel: () => void;
  title: string;
}

const HabitForm: React.FC<HabitFormProps> = ({ initialData, onSubmit, onCancel, title }) => {
  const [formData, setFormData] = useState<HabitFormData>(
    initialData || {
      title: '',
      category: '공부',
      frequency: '매일',
      memo: '',
      startDate: getTodayString(),
    }
  );

  const [errors, setErrors] = useState<Partial<Record<keyof HabitFormData, string>>>({});

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name as keyof HabitFormData]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const newErrors: Partial<Record<keyof HabitFormData, string>> = {};
    
    if (!formData.title.trim()) {
      newErrors.title = '습관명을 입력해주세요.';
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    onSubmit(formData);
  };

  return (
    <div className="modal-overlay" onClick={onCancel}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h2 className="modal-title">{title}</h2>
          <button className="btn btn-ghost" onClick={onCancel}>
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <line x1="18" y1="6" x2="6" y2="18"></line>
              <line x1="6" y1="6" x2="18" y2="18"></line>
            </svg>
          </button>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label className="form-label">습관명</label>
            <input
              type="text"
              name="title"
              className="form-input"
              placeholder="예: 전공 공부 2시간"
              value={formData.title}
              onChange={handleChange}
            />
            {errors.title && <p style={{ color: 'var(--danger)', fontSize: '0.8rem', marginTop: '0.25rem' }}>{errors.title}</p>}
          </div>

          <div className="form-group">
            <label className="form-label">카테고리</label>
            <select name="category" className="form-select" value={formData.category} onChange={handleChange}>
              <option value="공부">공부</option>
              <option value="건강">건강</option>
              <option value="생활">생활</option>
              <option value="자기계발">자기계발</option>
              <option value="기타">기타</option>
            </select>
          </div>

          <div className="form-group">
            <label className="form-label">목표 주기</label>
            <select name="frequency" className="form-select" value={formData.frequency} onChange={handleChange}>
              <option value="매일">매일</option>
              <option value="주 3회">주 3회</option>
              <option value="주 5회">주 5회</option>
            </select>
          </div>

          <div className="form-group">
            <label className="form-label">시작일</label>
            <input
              type="date"
              name="startDate"
              className="form-input"
              value={formData.startDate}
              onChange={handleChange}
            />
          </div>

          <div className="form-group">
            <label className="form-label">메모 (선택)</label>
            <textarea
              name="memo"
              className="form-textarea"
              placeholder="습관에 대한 메모를 입력하세요"
              value={formData.memo}
              onChange={handleChange}
            />
          </div>

          <div className="modal-actions">
            <button type="button" className="btn btn-ghost" onClick={onCancel}>
              취소
            </button>
            <button type="submit" className="btn btn-primary">
              저장
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default HabitForm;
