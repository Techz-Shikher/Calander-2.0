'use client';

import React, { useState, useEffect } from 'react';
import MagicalTasks from './MagicalTasks';
import WeeklyEvents from './WeeklyEvents';
import HouseBanners from './HouseBanners';
import { getHouseForDay, HOUSE_COLORS, HOUSES } from '@/lib/houseConfig';
import styles from './Calendar.module.css';

interface NotesData {
  [key: string]: string;
}

interface DateRange {
  start: Date | null;
  end: Date | null;
}

interface DateHouse {
  [key: string]: 'gryffindor' | 'slytherin' | 'ravenclaw' | 'hufflepuff';
}

export default function Calendar() {
  const [currentDate, setCurrentDate] = useState(new Date());
  const [dateRange, setDateRange] = useState<DateRange>({ start: null, end: null });
  const [notes, setNotes] = useState<NotesData>({});
  const [selectedDateNotes, setSelectedDateNotes] = useState('');
  const [showSavedMessage, setShowSavedMessage] = useState(false);
  const [currentHouse, setCurrentHouse] = useState('gryffindor');
  const [isMobile, setIsMobile] = useState(false);
  const [mounted, setMounted] = useState(false);
  const [hoveredDay, setHoveredDay] = useState<number | null>(null);
  const [rotationX, setRotationX] = useState(0);
  const [rotationY, setRotationY] = useState(0);
  const [dateHouses, setDateHouses] = useState<DateHouse>({});
  const [showChatbot, setShowChatbot] = useState(false);
  const [chatMessages, setChatMessages] = useState<{ text: string; sender: 'user' | 'assistant' }[]>([]);
  const [chatInput, setChatInput] = useState('');

  useEffect(() => {
    setMounted(true);
    const house = getHouseForDay(new Date());
    setCurrentHouse(house);
    const handleResize = () => setIsMobile(window.innerWidth < 768);
    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  useEffect(() => {
    if (!mounted) return;
    const saved = localStorage.getItem('calendarData');
    if (saved) {
      try {
        const data = JSON.parse(saved);
        setNotes(data.notes || {});
      } catch (e) {
        console.error('Failed to load calendar data:', e);
      }
    }
  }, [mounted]);

  useEffect(() => {
    if (!mounted) return;
    localStorage.setItem('calendarData', JSON.stringify({ notes }));
  }, [notes, mounted]);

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
    const dateKey = clickedDate.toDateString();
    
    // Assign house to date
    if (!dateHouses[dateKey]) {
      const randomHouse = HOUSES[Math.floor(Math.random() * HOUSES.length)];
      setDateHouses(prev => ({
        ...prev,
        [dateKey]: randomHouse
      }));
    }
    
    if (!dateRange.start) {
      setDateRange({ start: clickedDate, end: null });
      setSelectedDateNotes(notes[dateKey] || '');
    } else if (!dateRange.end) {
      if (isSameDay(dateRange.start, clickedDate)) {
        setDateRange({ start: null, end: null });
      } else {
        setDateRange({ ...dateRange, end: clickedDate });
        setSelectedDateNotes(notes[dateKey] || '');
      }
    } else {
      setDateRange({ start: clickedDate, end: null });
      setSelectedDateNotes(notes[dateKey] || '');
    }
  };

  const clearDateRange = () => {
    setDateRange({ start: null, end: null });
    setSelectedDateNotes('');
  };

  const handleNotesChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    const newNotes = e.target.value;
    setSelectedDateNotes(newNotes);
  };

  const saveNotes = () => {
    const selectedDate = dateRange.end || dateRange.start;
    if (selectedDate) {
      setNotes({
        ...notes,
        [selectedDate.toDateString()]: selectedDateNotes
      });
      setShowSavedMessage(true);
      setTimeout(() => setShowSavedMessage(false), 2000);
    }
  };

  const handleSendMessage = () => {
    if (chatInput.trim() === '') return;

    // Add user message
    const userMsg = { text: chatInput, sender: 'user' as const };
    setChatMessages(prev => [...prev, userMsg]);
    setChatInput('');

    // Simulate assistant response
    setTimeout(() => {
      const responses = [
        'Great! I can help you with that. Let me check your schedule.',
        'That\'s a wonderful question! Your calendar is looking magical today.',
        'I\'ve noted that down for you. Is there anything else you need help with?',
        'Absolutely! Let me update your calendar with that information.',
        'Perfect! Your schedule has been updated with the new event.',
      ];
      const randomResponse = responses[Math.floor(Math.random() * responses.length)];
      setChatMessages(prev => [...prev, { text: randomResponse, sender: 'assistant' }]);
    }, 500);
  };

  const navigateMonth = (direction: number) => {
    const newDate = new Date(currentDate);
    newDate.setMonth(newDate.getMonth() + direction);
    setCurrentDate(newDate);
    clearDateRange();
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (isMobile) return;
    const element = e.currentTarget;
    const rect = element.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    
    const rotX = ((y - rect.height / 2) / rect.height) * 3;
    const rotY = ((x - rect.width / 2) / rect.width) * 3;
    
    setRotationX(rotX);
    setRotationY(rotY);
  };

  const handleMouseLeave = () => {
    setRotationX(0);
    setRotationY(0);
  };

  const getHeroImage = () => {
    const images = [
      'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)',
      'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)',
      'linear-gradient(135deg, #fa709a 0%, #fee140 100%)',
      'linear-gradient(135deg, #a8edea 0%, #fed6e3 100%)',
      'linear-gradient(135deg, #ff9a56 0%, #ff6a88 100%)',
      'linear-gradient(135deg, #ffa502 0%, #ffcd3b 100%)',
      'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      'linear-gradient(135deg, #eb3b5a 0%, #fc5c65 100%)',
      'linear-gradient(135deg, #48dbfb 0%, #0abde3 100%)',
      'linear-gradient(135deg, #ff6348 0%, #ffa502 100%)',
      'linear-gradient(135deg, #2ed573 0%, #26de81 100%)',
    ];
    return images[currentDate.getMonth()];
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
    return {};
  };

  const holidays = getHolidays();

  const houseConfig = HOUSE_COLORS[currentHouse];

  if (!mounted) {
    return <div className={styles.container} style={{ opacity: 0 }} />;
  }

  // Daily house color theme system
  return (
    <div 
      className={styles.container}
      style={{
        backgroundColor: houseConfig.backgroundColor,
        color: houseConfig.textColor,
      }}
    >
      {/* Wand Cursor Trail */}
      <div className={styles.wandTrail}></div>

      {/* Professional Hogwarts Banner with Star */}
      <div 
        className={styles.hogwartsBanner}
        style={{
          backgroundColor: houseConfig.color,
          borderColor: houseConfig.accentColor,
        }}
      >
        <div className={styles.bannerContent}>
          <img src="/images/hogwarts-logo.webp" alt="Hogwarts" className={styles.bannerLogo} />
          <h2 style={{ color: houseConfig.accentColor }}>HOGWARTS ACADEMIC CALENDAR</h2>
          <img src="/images/hogwarts-logo.webp" alt="Hogwarts" className={styles.bannerLogo} />
        </div>
        <div className={styles.bannerNav}>
          <button className={styles.navBtn} style={{ color: houseConfig.accentColor, fontWeight: 900 }}>OVERVIEW</button>
          <button className={styles.navBtn} style={{ color: houseConfig.accentColor, fontWeight: 900 }}>EVENTS</button>
          <button className={styles.navBtn} style={{ color: houseConfig.accentColor, fontWeight: 900 }}>MESSAGES</button>
        </div>
      </div>

      {/* Magical Star Below Hero Section */}
      <div className={styles.header}>
        <h1 style={{ color: houseConfig.accentColor }}>INTERACTIVE CALENDAR</h1>
      </div>

      {/* Rotating House Banners */}
      <div className={styles.houseBannersSection}>
        <HouseBanners />
      </div>

      <div className={styles.layout}>
        {/* Hero Section */}
        <div className={styles.heroSection} style={{ background: getHeroImage() }}>
          <div className={styles.monthLabel}>
            <h2>{monthNames[currentDate.getMonth()]} {currentDate.getFullYear()}</h2>
          </div>
        </div>

        {/* Full Layout with Sidebars */}
        <div className={styles.fullLayout}>
          {/* LEFT SIDEBAR - Magical Tasks */}
          <div className={styles.leftSidebar}>
            <MagicalTasks />
          </div>

          {/* CENTER - Calendar & Notes Layout */}
          <div className={styles.mainContent}>
          {/* Calendar Section */}
          <div 
            className={styles.calendarSection}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            style={{
              transform: `perspective(1200px) rotateX(${rotationX}deg) rotateY(${rotationY}deg)`,
            }}
          >
            <div className={styles.controls}>
              <button onClick={() => navigateMonth(-1)} className={styles.navBtn}>← Reducto</button>
              <span className={styles.monthName}>{monthNames[currentDate.getMonth()]} {currentDate.getFullYear()}</span>
              <button onClick={() => navigateMonth(1)} className={styles.navBtn}>Accio →</button>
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
                  onMouseEnter={() => day && setHoveredDay(day)}
                  onMouseLeave={() => setHoveredDay(null)}
                  className={`${styles.day} ${day ? styles.active : ''} ${
                    day && isSelectedDay(day) ? styles.selected : ''
                  } ${day && isInRange(new Date(currentDate.getFullYear(), currentDate.getMonth(), day)) ? styles.inRange : ''} ${day === hoveredDay ? styles.hovered : ''} ${day ? styles[dateHouses[new Date(currentDate.getFullYear(), currentDate.getMonth(), day).toDateString()] || ''] : ''}`}
                  style={{
                    transform: day === hoveredDay ? 'scale(1.15) translateZ(50px)' : 'scale(1)',
                  }}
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
                <button onClick={clearDateRange} className={styles.clearBtn} style={{ backgroundColor: houseConfig.accentColor, color: houseConfig.backgroundColor }}>Clear</button>
              </div>
            )}
          </div>

          {/* Notes Section */}
          <div className={styles.notesSection}>
            <div className={styles.notesHeader}>
              <h3 style={{ color: houseConfig.accentColor }}>NOTES</h3>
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
            <button 
              onClick={saveNotes} 
              className={styles.saveBtn}
              style={{ backgroundColor: houseConfig.accentColor, color: houseConfig.backgroundColor }}
            >
              Save Notes
            </button>
            <div className={styles.notesHint}>
              {showSavedMessage && <span className={styles.savedMessage}>✓ Saved successfully!</span>}
            </div>
          </div>
          </div>

          {/* RIGHT SIDEBAR - Weekly Events */}
          <div className={styles.rightSidebar}>
            <WeeklyEvents />
          </div>
        </div>
      </div>

      {/* Magical Chatbot Floating at Bottom of Page */}
      <div 
        className={styles.starBelowHero}
        onClick={() => setShowChatbot(!showChatbot)}
        title="Click to open chat"
      >
        <div className={styles.magicalStar}></div>
      </div>

      {/* Chat Modal */}
      {showChatbot && (
        <div className={styles.chatModal}>
          <div className={styles.chatHeader}>
            <h3>Hogwarts Assistant 🌟</h3>
            <button onClick={() => setShowChatbot(false)} className={styles.closeBtn}>×</button>
          </div>
          <div className={styles.chatMessages}>
            <div className={styles.message}>
              <p>Hello! I'm your Hogwarts Academic Calendar Assistant. How can I help you manage your schedule today?</p>
            </div>
            {chatMessages.map((msg, idx) => (
              <div key={idx} className={`${styles.message} ${styles[msg.sender]}`}>
                <p>{msg.text}</p>
              </div>
            ))}
          </div>
          <div className={styles.chatInput}>
            <input 
              type="text" 
              placeholder="Ask me anything..." 
              value={chatInput}
              onChange={(e) => setChatInput(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
            />
            <button onClick={handleSendMessage}>Send</button>
          </div>
        </div>
      )}
    </div>
  );
}
