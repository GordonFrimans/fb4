import React from 'react';
import './TechnologyCard.css';

function TechnologyCard({ id, title, description, status, notes, deadline, onStatusChange, onNotesChange }) {

  // Функция для форматирования даты
  const formatDate = (dateString) => {
    if (!dateString) return null;
    const date = new Date(dateString);
    return new Intl.DateTimeFormat('ru-RU', {
      day: 'numeric',
      month: 'long',
      year: 'numeric'
    }).format(date);
  };

  // Проверка на просрочку
  const isOverdue = deadline && new Date(deadline) < new Date() && status !== 'completed';

  return (
    <div className={`technology-card ${status}`}>
    <div className="card-header">
    <h3>{title}</h3>
    <span className={`card-status-badge ${status}`}>
    {status === 'completed' ? 'Завершено' :
      status === 'in-progress' ? 'В процессе' : 'Не начато'}
      </span>
      </div>

      <p>{description}</p>

      {/* Отображение дедлайна */}
      {deadline && (
        <div className={`deadline-badge ${isOverdue ? 'overdue' : ''}`}>
        <span className="deadline-icon">📅</span>
        <span className="deadline-text">
        {isOverdue ? 'Просрочено: ' : 'Дедлайн: '}
        {formatDate(deadline)}
        </span>
        </div>
      )}

      <div className="card-controls">
      <select
      value={status}
      onChange={(e) => onStatusChange(id, e.target.value)}
      className="status-select"
      >
      <option value="not-started">Не начато</option>
      <option value="in-progress">В процессе</option>
      <option value="completed">Завершено</option>
      </select>
      </div>

      <textarea
      className="card-notes"
      value={notes || ''}
      onChange={(e) => onNotesChange(id, e.target.value)}
      placeholder="Мои заметки..."
      rows="3"
      />
      </div>
  );
}

export default TechnologyCard;
