import React, { createContext, useContext, useState, useEffect } from 'react';

const LanguageContext = createContext();

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};

export const LanguageProvider = ({ children }) => {
  const [language, setLanguage] = useState(() => {
    const saved = localStorage.getItem('classroom-language');
    return saved || 'ru';
  });

  useEffect(() => {
    localStorage.setItem('classroom-language', language);
  }, [language]);

  const changeLanguage = (newLanguage) => {
    setLanguage(newLanguage);
  };

  const t = (key) => {
    const translations = {
      ru: {
        // Навигация
        'overview': 'Обзор',
        'my_courses': 'Мои курсы',
        'recent': 'Недавнее',
        'settings': 'Настройки',
        'back_to_courses': 'Назад к курсам',
        'assignments': 'Задания',
        'stream': 'Лента',
        'people': 'Участники',
        'grades': 'Оценки',
        'archived': 'Архив',
        
        // Чат и видеоконференции
        'chat': 'Чат',
        'meet': 'Встречи',
        'select_chat': 'Выберите чат',
        'select_chat_message': 'Выберите чат из списка чтобы начать общение',
        'video_meet': 'Видеоконференции',
        'meet_description': 'Присоединяйтесь к видеовстречам с однокурсниками и преподавателями',
        'join_meet': 'Присоединиться к встрече',
        'new_meet': 'Новая встреча',
        'search_chats': 'Поиск чатов...',
        'group_chat': 'Групповой чат',
        'private_chat': 'Личный чат',
        'type_message': 'Введите сообщение...',
        'send': 'Отправить',
        'participants': 'участников',
        'chat_not_found': 'Чат не найден',
        
        // Действия
        'create_course': 'Создать курс',
        'create_assignment': 'Создать задание',
        'edit_assignment': 'Редактировать задание',
        'delete_course': 'Удалить курс',
        'attach_work': 'Прикрепить работу',
        'view_details': 'Подробнее',
        
        // Статусы
        'active': 'Активен',
        'completed': 'Завершено',
        'overdue': 'Просрочено',
        'due_today': 'Сдать сегодня',
        'due_tomorrow': 'Сдать завтра',
        'days_left': 'дней осталось',
        
        // Общие
        'teacher': 'Преподаватель',
        'student': 'Студент',
        'progress': 'Прогресс',
        'grade': 'Оценка',
        'due_date': 'Срок сдачи',
        'last_modified': 'Изменено',
        'attachments': 'Вложения',
        'no_attachments': 'Нет вложений',
        
        // Модальные окна
        'cancel': 'Отмена',
        'save': 'Сохранить',
        'close': 'Закрыть',
        'confirm': 'Подтвердить',
        
        // Уведомления
        'success': 'Успешно',
        'error': 'Ошибка',
        'warning': 'Предупреждение',
        'info': 'Информация',

        // Настройки
        'manage_your_preferences': 'Управление вашими настройками',
        'appearance': 'Внешний вид',
        'dark_mode': 'Темная тема',
        'dark_mode_desc': 'Включите темную тему для комфортной работы в вечернее время',
        'language': 'Язык',
        'language_desc': 'Выберите предпочитаемый язык интерфейса',
        'notifications': 'Уведомления',
        'push_notifications': 'Push-уведомления',
        'push_notifications_desc': 'Получайте уведомления о новых сообщениях и событиях',
        'email_updates': 'Email-уведомления',
        'email_updates_desc': 'Получайте важные обновления по электронной почте'
      },
      en: {
        // Navigation
        'overview': 'Overview',
        'my_courses': 'My Courses',
        'recent': 'Recent',
        'settings': 'Settings',
        'back_to_courses': 'Back to Courses',
        'assignments': 'Assignments',
        'stream': 'Stream',
        'people': 'People',
        'grades': 'Grades',
        'archived': 'Archived',
        
        // Chat and video meetings
        'chat': 'Chat',
        'meet': 'Meetings',
        'select_chat': 'Select a chat',
        'select_chat_message': 'Select a chat from the list to start conversation',
        'video_meet': 'Video Meetings',
        'meet_description': 'Join video meetings with classmates and teachers',
        'join_meet': 'Join meeting',
        'new_meet': 'New meeting',
        'search_chats': 'Search chats...',
        'group_chat': 'Group chat',
        'private_chat': 'Private chat',
        'type_message': 'Type a message...',
        'send': 'Send',
        'participants': 'participants',
        'chat_not_found': 'Chat not found',
        
        // Actions
        'create_course': 'Create Course',
        'create_assignment': 'Create Assignment',
        'edit_assignment': 'Edit Assignment',
        'delete_course': 'Delete Course',
        'attach_work': 'Attach Work',
        'view_details': 'View Details',
        
        // Statuses
        'active': 'Active',
        'completed': 'Completed',
        'overdue': 'Overdue',
        'due_today': 'Due Today',
        'due_tomorrow': 'Due Tomorrow',
        'days_left': 'days left',
        
        // General
        'teacher': 'Teacher',
        'student': 'Student',
        'progress': 'Progress',
        'grade': 'Grade',
        'due_date': 'Due Date',
        'last_modified': 'Last Modified',
        'attachments': 'Attachments',
        'no_attachments': 'No attachments',
        
        // Modals
        'cancel': 'Cancel',
        'save': 'Save',
        'close': 'Close',
        'confirm': 'Confirm',
        
        // Notifications
        'success': 'Success',
        'error': 'Error',
        'warning': 'Warning',
        'info': 'Information',

        // Settings
        'manage_your_preferences': 'Manage your preferences',
        'appearance': 'Appearance',
        'dark_mode': 'Dark Mode',
        'dark_mode_desc': 'Enable dark theme for comfortable work in the evening',
        'language': 'Language',
        'language_desc': 'Choose your preferred interface language',
        'notifications': 'Notifications',
        'push_notifications': 'Push Notifications',
        'push_notifications_desc': 'Receive notifications about new messages and events',
        'email_updates': 'Email Updates',
        'email_updates_desc': 'Receive important updates via email'
      },
      ger: {
        // Navigation
        'overview': 'Überblick',
        'my_courses': 'Meine Kurse',
        'recent': 'Kürzlich',
        'settings': 'Einstellungen',
        'back_to_courses': 'Zurück zu den Kursen',
        'assignments': 'Aufgaben',
        'stream': 'Stream',
        'people': 'Personen',
        'grades': 'Bewertungen',
        'archived': 'Archiviert',
        
        // Chat und Videomeetings
        'chat': 'Chat',
        'meet': 'Meetings',
        'select_chat': 'Chat auswählen',
        'select_chat_message': 'Wählen Sie einen Chat aus der Liste aus, um eine Unterhaltung zu beginnen',
        'video_meet': 'Video-Meetings',
        'meet_description': 'Nehmen Sie an Video-Meetings mit Klassenkameraden und Lehrern teil',
        'join_meet': 'Meeting beitreten',
        'new_meet': 'Neues Meeting',
        'search_chats': 'Chats durchsuchen...',
        'group_chat': 'Gruppenchat',
        'private_chat': 'Privater Chat',
        'type_message': 'Nachricht eingeben...',
        'send': 'Senden',
        'participants': 'Teilnehmer',
        'chat_not_found': 'Chat nicht gefunden',
        
        // Aktionen
        'create_course': 'Kurs erstellen',
        'create_assignment': 'Aufgabe erstellen',
        'edit_assignment': 'Aufgabe bearbeiten',
        'delete_course': 'Kurs löschen',
        'attach_work': 'Arbeit anhängen',
        'view_details': 'Details anzeigen',
        
        // Status
        'active': 'Aktiv',
        'completed': 'Abgeschlossen',
        'overdue': 'Überfällig',
        'due_today': 'Fällig heute',
        'due_tomorrow': 'Fällig morgen',
        'days_left': 'Tage verbleibend',
        
        // Allgemein
        'teacher': 'Lehrer',
        'student': 'Schüler/Student',
        'progress': 'Fortschritt',
        'grade': 'Note',
        'due_date': 'Fälligkeitsdatum',
        'last_modified': 'Zuletzt geändert',
        'attachments': 'Anhänge',
        'no_attachments': 'Keine Anhänge',
        
        // Modale Fenster
        'cancel': 'Abbrechen',
        'save': 'Speichern',
        'close': 'Schließen',
        'confirm': 'Bestätigen',
        
        // Benachrichtigungen
        'success': 'Erfolg',
        'error': 'Fehler',
        'warning': 'Warnung',
        'info': 'Information',

        // Einstellungen
        'manage_your_preferences': 'Verwalten Sie Ihre Einstellungen',
        'appearance': 'Erscheinungsbild',
        'dark_mode': 'Dunkler Modus',
        'dark_mode_desc': 'Aktivieren Sie das dunkle Thema für komfortables Arbeiten am Abend',
        'language': 'Sprache',
        'language_desc': 'Wählen Sie Ihre bevorzugte Schnittstellensprache',
        'notifications': 'Benachrichtigungen',
        'push_notifications': 'Push-Benachrichtigungen',
        'push_notifications_desc': 'Erhalten Sie Benachrichtigungen über neue Nachrichten und Ereignisse',
        'email_updates': 'E-Mail-Updates',
        'email_updates_desc': 'Erhalten Sie wichtige Updates per E-Mail'
      },
      fr: {
        // Navigation
        'overview': 'Aperçu',
        'my_courses': 'Mes cours',
        'recent': 'Récent',
        'settings': 'Paramètres',
        'back_to_courses': 'Retour aux cours',
        'assignments': 'Devoirs',
        'stream': 'Flux',
        'people': 'Personnes',
        'grades': 'Notes',
        'archived': 'Archivé',
        
        // Chat et réunions vidéo
        'chat': 'Chat',
        'meet': 'Réunions',
        'select_chat': 'Sélectionner un chat',
        'select_chat_message': 'Sélectionnez un chat dans la liste pour commencer une conversation',
        'video_meet': 'Réunions vidéo',
        'meet_description': 'Rejoignez les réunions vidéo avec vos camarades de classe et enseignants',
        'join_meet': 'Rejoindre la réunion',
        'new_meet': 'Nouvelle réunion',
        'search_chats': 'Rechercher des chats...',
        'group_chat': 'Chat de groupe',
        'private_chat': 'Chat privé',
        'type_message': 'Tapez un message...',
        'send': 'Envoyer',
        'participants': 'participants',
        'chat_not_found': 'Chat non trouvé',
        
        // Actions
        'create_course': 'Créer un cours',
        'create_assignment': 'Créer un devoir',
        'edit_assignment': 'Modifier le devoir',
        'delete_course': 'Supprimer le cours',
        'attach_work': 'Joindre le travail',
        'view_details': 'Voir les détails',
        
        // Statuts
        'active': 'Actif',
        'completed': 'Terminé',
        'overdue': 'En retard',
        'due_today': 'À remettre aujourd\'hui',
        'due_tomorrow': 'À remettre demain',
        'days_left': 'jours restants',
        
        // Général
        'teacher': 'Professeur',
        'student': 'Élève/Étudiant',
        'progress': 'Progrès',
        'grade': 'Note',
        'due_date': 'Date d\'échéance',
        'last_modified': 'Modifié le',
        'attachments': 'Pièces jointes',
        'no_attachments': 'Aucune pièce jointe',
        
        // Fenêtres modales
        'cancel': 'Annuler',
        'save': 'Enregistrer',
        'close': 'Fermer',
        'confirm': 'Confirmer',
        
        // Notifications
        'success': 'Succès',
        'error': 'Erreur',
        'warning': 'Avertissement',
        'info': 'Information',

        // Paramètres
        'manage_your_preferences': 'Gérez vos préférences',
        'appearance': 'Apparence',
        'dark_mode': 'Mode sombre',
        'dark_mode_desc': 'Activez le thème sombre pour un travail confortable le soir',
        'language': 'Langue',
        'language_desc': 'Choisissez votre langue d\'interface préférée',
        'notifications': 'Notifications',
        'push_notifications': 'Notifications push',
        'push_notifications_desc': 'Recevez des notifications sur les nouveaux messages et événements',
        'email_updates': 'Mises à jour par e-mail',
        'email_updates_desc': 'Recevez des mises à jour importantes par e-mail'
      }
    };

    return translations[language]?.[key] || key;
  };

  return (
    <LanguageContext.Provider value={{ language, changeLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
};