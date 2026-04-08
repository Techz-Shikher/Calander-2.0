'use client';

import React, { useState, useEffect } from 'react';
import styles from './WeeklyEvents.module.css';

interface Event {
  day: string;
  time: string;
  title: string;
  house: 'gryffindor' | 'slytherin' | 'ravenclaw' | 'hufflepuff';
  emoji: string;
}

const WEEKLY_EVENTS: Event[] = [
  { day: 'MON', time: '10AM', title: 'History of Magic', house: 'ravenclaw', emoji: '📚' },
  { day: 'TUE', time: '1PM', title: 'Defense Against Dark Arts', house: 'gryffindor', emoji: '⚡' },
  { day: 'WED', time: '11AM', title: 'Divination', house: 'ravenclaw', emoji: '🔮' },
  { day: 'THU', time: '2PM', title: 'Herbology', house: 'hufflepuff', emoji: '🌿' },
  { day: 'FRI', time: 'NOON', title: 'Transfiguration', house: 'slytherin', emoji: '✨' },
  { day: 'SAT', time: '3PM', title: 'Quidditch Match', house: 'gryffindor', emoji: '🏆' },
  { day: 'SUN', time: '8PM', title: 'House Feast Prep', house: 'hufflepuff', emoji: '🍖' },
];

export default function WeeklyEvents() {
  const [currentDayIndex, setCurrentDayIndex] = useState(0);

  useEffect(() => {
    const today = new Date().getDay();
    setCurrentDayIndex(today || 6);
  }, []);

  const days = ['SUN', 'MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT'];
  const sortedEvents = [...WEEKLY_EVENTS].sort((a, b) => {
    const aIndex = days.indexOf(a.day);
    const bIndex = days.indexOf(b.day);
    return aIndex - bIndex;
  });

  return (
    <div className={styles.eventsContainer}>
      <div className={styles.header}>
        <h3>📅 WEEKLY EVENTS</h3>
        <p className={styles.subtitle}>Week {Math.ceil(new Date().getDate() / 7)}</p>
      </div>

      <div className={styles.eventsList}>
        {sortedEvents.map((event, idx) => {
          const dayIndex = days.indexOf(event.day);
          const isToday = dayIndex === currentDayIndex;

          return (
            <div
              key={idx}
              className={`${styles.event} ${styles[event.house]} ${isToday ? styles.today : ''}`}
            >
              <div className={styles.dayBadge}>{event.day}</div>
              <div className={styles.eventContent}>
                <div className={styles.eventTitle}>
                  {event.emoji} {event.title}
                </div>
                <div className={styles.eventTime}>{event.time}</div>
              </div>
              {isToday && <span className={styles.todayIndicator}>●</span>}
            </div>
          );
        })}
      </div>

      <div className={styles.footer}>
        <div className={styles.newsHeader}>📰 HOGWARTS NEWSFEED</div>
        <div className={styles.newsList}>
          <div className={styles.newsItem}>
            👻 Ghost Tours rescheduled to Saturday evening
          </div>
          <div className={styles.newsItem}>
            🏆 Gryffindor wins Quidditch semi-finals!
          </div>
          <div className={styles.newsItem}>
            📚 New restricted sections opened for research
          </div>
          <div className={styles.newsItem}>
            ✨ Magical artifacts exhibition - View now
          </div>
        </div>
      </div>
    </div>
  );
}
