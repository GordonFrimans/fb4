import React, { useState } from 'react';
import { useSnackbar } from '../components/NotificationSnackbar';
import CustomConfirm from '../components/CustomConfirm';
import './Settings.css';

function Settings() {
    const { showSnackbar } = useSnackbar();
    const [isConfirmOpen, setIsConfirmOpen] = useState(false);

    // Функция полного сброса
    const handleResetAll = () => {
        // Очищаем localStorage
        localStorage.removeItem('technologies');

        // Показываем уведомление
        showSnackbar('🗑️ Все данные успешно удалены', 'error');

        // Закрываем модалку
        setIsConfirmOpen(false);

        // Перезагружаем страницу через 1.5 сек для обновления состояния
        setTimeout(() => {
            window.location.reload();
        }, 1500);
    };

    return (
        <div className="settings-page">
        <div className="settings-container">
        <h1>⚙️ Настройки</h1>

        <div className="settings-section danger-zone">
        <h2>🚫 Опасная зона</h2>
        <p>Действия в этом разделе необратимы. Пожалуйста, будьте осторожны.</p>

        <div className="setting-item">
        <div className="setting-info">
        <h3>Сбросить все данные</h3>
        <p>Удаляет все добавленные технологии, прогресс и заметки.</p>
        </div>
        <button
        className="btn-danger-outline"
        onClick={() => setIsConfirmOpen(true)}
        >
        🗑️ Удалить всё
        </button>
        </div>
        </div>
        </div>

        {/* Кастомное модальное окно */}
        <CustomConfirm
        isOpen={isConfirmOpen}
        title="⚠️ Вы уверены?"
        message="Это действие полностью удалит все ваши технологии и прогресс. Это действие нельзя отменить!"
        onConfirm={handleResetAll}
        onCancel={() => setIsConfirmOpen(false)}
        type="danger"
        />
        </div>
    );
}

export default Settings;
