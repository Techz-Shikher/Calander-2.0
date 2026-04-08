import React, { useState, useEffect } from 'react';
import styles from './Calendar.module.css';

interface NotesData {
  [key: string]: string;
}

interface DateRange {
  start: Date | null;
  end: Date | null;
}

export default function Calendar() {
  const [currentDate, setCurrentDate] = useState(new Date());
  const [dateRange, setDateRange] = useState<DateRange>({ start: null, end: null });
  const [notes, setNotes] = useState<NotesData>({});
  const [selectedDateNotes, setSelectedDateNotes] = useState('');
  const [theme, setTheme] = useState('default');
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth < 768);
    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  useEffect(() => {
    const saved = localStorage.getItem('calendarData');
    if (saved) {
      const data = JSON.parse(saved);
      setNotes(data.notes || {});
      setTheme(data.theme || 'default');
    }
  }, []);

  useEffect(() => {
    localStorage.setItem('calendarData', JSON.stringify({ notes, theme }));
  }, [notes, theme]);

  const getDaysInMonth = (date: Date) => new Date(date.getFullYear(), date.getMonth() + 1, 0).getDate();
  const getFirstDayOfMonth = (date: Date) => new Date(date.getFullYear(), date.getMonth(), 1).getDay();

  const monthNames = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
  const dayNames = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

  const isSameDay = (date1: Date | null, date2: Date) => {
    if (!date1) return false;
    return date1.toDateString() === date2.toDateString();
  };

  const isInRange = (date: Date) => {
    if (!dateRange.start || !dateRange.end) return false;
    const start = dateRange.start < dateRange.end ? dateRange.start : dateRange.end;
    const end = dateRange.start < dateRange.end ? dateRange.end : dateRange.start;
    return date >= start && date <= end && !isSameDay(dateRange.start, date) && !isSameDay(dateRange.end, date);
  };

  const handleDateClick = (day: number) => {
    const clickedDate = new Date(currentDate.getFullYear(), currentDate.getMonth(), day);
    
    if (!dateRange.start) {
      setDateRange({ start: clickedDate, end: null });
      setSelectedDateNotes(notes[clickedDate.toDateString()] || '');
    } else if (!dateRange.end) {
      if (isSameDay(dateRange.start, clickedDate)) {
        setDateRange({ start: null, end: null });
      } else {
        setDateRange({ ...dateRange, end: clickedDate });
        setSelectedDateNotes(notes[clickedDate.toDateString()] || '');
      }
    } else {
      setDateRange({ start: clickedDate, end: null });
      setSelectedDateNotes(notes[clickedDate.toDateString()] || '');
    }
  };

  const clearDateRange = () => {
    setDateRange({ start: null, end: null });
    setSelectedDateNotes('');
  };

  const handleNotesChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    const newNotes = e.target.value;
    setSelectedDateNotes(newNotes);
    
    const selectedDate = dateRange.end || dateRange.start;
    if (selectedDate) {
      setNotes({
        ...notes,
        [selectedDate.toDateString()]: newNotes
      });
    }
  };

  const navigateMonth = (direction: number) => {
    const newDate = new Date(currentDate);
    newDate.setMonth(newDate.getMonth() + direction);
    setCurrentDate(newDate);
    clearDateRange();
  };

  const getHeroImage = () => {
    const images = [
      'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)',
      'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)',
      'linear-gradient(135deg, #fa709a 0%, #fee140 100%)',
    ];
    return images[currentDate.getMonth() % images.length];
  };

  const days = [];
  const firstDay = getFirstDayOfMonth(currentDate);
  const daysInMonth = getDaysInMonth(currentDate);

  for (let i = 0; i < firstDay; i++) {
    days.push(null);
  }

  for (let i = 1; i <= daysInMonth; i++) {
    days.push(i);
  }

  const isSelectedDay = (day: number) => {
    const date = new Date(currentDate.getFullYear(), currentDate.getMonth(), day);
    return isSameDay(dateRange.start, date) || isSameDay(dateRange.end, date);
  };

  const getHolidays = () => {
    const month = currentDate.getMonth();
    const year = currentDate.getFullYear();
    
    const holidays: { [key: number]: string } = {};
    
    if (month === 0) holidays[1] = '🎉 New Year';
    if (month === 1 && year % 4 === 0) holidays[14] = '💕 Valentine';
    if (month === 2 && year === 2024) holidays[17] = '☘️ St. Patrick';
    if (month === 6) holidays[4] = '🇺🇸 Independence';
    if (month === 9) holidays[31] = '🎃 Halloween';
    if (month === 11) holidays[25] = '🎄 Christmas';
    
    return holidays;
  };

  const holidays = getHolidays();

  return (
    <div className={`${styles.container} ${styles[theme]}`}>
      <div className={styles.header}>
        <h1>Interactive Calendar</h1>
        <div className={styles.controls}>
          <button onClick={() => setTheme(theme === 'default' ? 'dark' : 'default')} className={styles.themeBtn}>
            {theme === 'default' ? '🌙' : '☀️'}
          </button>
        </div>
      </div>

      <div className={styles.layout}>
        {/* Hero Section */}
        <div className={styles.heroSection} style={{ background: getHeroImage() }}>
          <div className={styles.monthLabel}>
            <h2>{monthNames[currentDate.getMonth()]} {currentDate.getFullYear()}</h2>
          </div>
        </div>

        {/* Calendar & Notes Layout */}
        <div className={styles.mainContent}>
          {/* Calendar Section */}
          <div className={styles.calendarSection}>
            <div className={styles.controls}>
              <button onClick={() => navigateMonth(-1)} className={styles.navBtn}>← Prev</button>
              <span className={styles.monthName}>{monthNames[currentDate.getMonth()]} {currentDate.getFullYear()}</span>
              <button onClick={() => navigateMonth(1)} className={styles.navBtn}>Next →</button>
            </div>

            <div className={styles.dayLabels}>
              {dayNames.map(day => (
                <div key={day} className={styles.dayLabel}>{day}</div>
              ))}
            </div>

            <div className={styles.calendar}>
              {days.map((day, index) => (
                <div
                  key={index}
                  onClick={() => day && handleDateClick(day)}
                  className={`${styles.day} ${day ? styles.active : ''} ${
                    day && isSelectedDay(day) ? styles.selected : ''
                  } ${day && isInRange(new Date(currentDate.getFullYear(), currentDate.getMonth(), day)) ? styles.inRange : ''}`}
                >
                  {day && (
                    <>
                      <span className={styles.dayNumber}>{day}</span>
                      {day in holidays && <span className={styles.holiday}>{holidays[day as keyof typeof holidays]}</span>}
                    </>
                  )}
                </div>
              ))}
            </div>

            {(dateRange.start || dateRange.end) && (
              <div className={styles.selectedInfo}>
                <p>
                  {dateRange.start && `From: ${dateRange.start.toLocaleDateString()}`}
                  {dateRange.end && ` - To: ${dateRange.end.toLocaleDateString()}`}
                </p>
                <button onClick={clearDateRange} className={styles.clearBtn}>Clear Selection</button>
              </div>
            )}
          </div>

          {/* Notes Section */}
          <div className={styles.notesSection}>
            <div className={styles.notesHeader}>
              <h3>📝 Notes</h3>
              <span className={styles.selectedDate}>
                {dateRange.end || dateRange.start ? (dateRange.end || dateRange.start)?.toLocaleDateString() : 'Select a date'}
              </span>
            </div>
            <textarea
              value={selectedDateNotes}
              onChange={handleNotesChange}
              placeholder="Click a date and add your notes here..."
              className={styles.notesInput}
            />
            <div className={styles.notesHint}>
              {selectedDateNotes.length > 0 && <span>Saved automatically ✓</span>}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
