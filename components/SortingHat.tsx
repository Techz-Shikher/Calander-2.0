'use client';

import React, { useState, useEffect } from 'react';
import styles from './SortingHat.module.css';

interface Message {
  text: string;
  house: 'gryffindor' | 'slytherin' | 'ravenclaw' | 'hufflepuff';
  timestamp: Date;
}

const HOUSES = ['gryffindor', 'slytherin', 'ravenclaw', 'hufflepuff'] as const;

const PROPHECIES = {
  gryffindor: [
    "⚡ The Brave shall find their destiny in the days ahead...",
    "🔴 A lion's heart leads to golden opportunities...",
    "🏰 Courage in your calendar shall be rewarded...",
    "🗡️ Great deeds await those who mark them...",
    "🔥 Your spirit burns bright as the phoenix flame..."
  ],
  slytherin: [
    "🐍 Cunning minds shall navigate the mysteries of time...",
    "💚 Ambition etched in your calendar shall flourish...",
    "✨ Ambition and cunning lead to power...",
    "🌙 The serpent sees what others miss...",
    "👑 Your strength lies in strategic silence..."
  ],
  ravenclaw: [
    "🦅 Knowledge awaits those who seek wisdom...",
    "📚 Your mind opens doors to ancient truths...",
    "🌟 The eagle soars toward enlightenment...",
    "🔮 Wisdom flows through your choices...",
    "✍️ Your intellect shall guide you true..."
  ],
  hufflepuff: [
    "🦡 Loyalty and hard work shall bear sweet fruit...",
    "💛 Kindness returns tenfold upon your calendar...",
    "🌻 True friendship strengthens all bonds...",
    "❤️ Your heart guides you to happiness...",
    "🌈 Dedication blooms into beautiful moments..."
  ]
};

const SPELLS = {
  next: { name: 'Accio', desc: 'Summon next month' },
  prev: { name: 'Reducto', desc: 'Return to past' },
  clear: { name: 'Diffindo', desc: 'Clear selection' },
  save: { name: 'Protego', desc: 'Protect your notes' },
  theme: { name: 'Lumos', desc: 'Light up the darkness' }
};

export default function SortingHat() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [currentHouse, setCurrentHouse] = useState<typeof HOUSES[number]>('gryffindor');
  const [isOpen, setIsOpen] = useState(false);
  const [animating, setAnimating] = useState(false);

  useEffect(() => {
    const welcomeHouses = [
      { text: "🎩 Welcome to Hogwarts Calendar! I am the Sorting Hat...", house: 'gryffindor' as const },
      { text: "You shall be sorted into a house each day to organize your destiny.", house: 'slytherin' as const },
      { text: "Together, we shall master the calendar of magic.", house: 'ravenclaw' as const },
      { text: "May your notes be ever true and your dates well-kept. ✨", house: 'hufflepuff' as const }
    ];

    welcomeHouses.forEach((msg, idx) => {
      setTimeout(() => {
        setMessages(prev => [...prev, { ...msg, timestamp: new Date() }]);
      }, idx * 1500);
    });
  }, []);

  const addProphecy = () => {
    setAnimating(true);
    const nextHouse = HOUSES[Math.floor(Math.random() * HOUSES.length)];
    setCurrentHouse(nextHouse);

    const prophecy = PROPHECIES[nextHouse][Math.floor(Math.random() * PROPHECIES[nextHouse].length)];

    setTimeout(() => {
      setMessages(prev => [...prev, {
        text: prophecy,
        house: nextHouse,
        timestamp: new Date()
      }]);
      setAnimating(false);
    }, 600);
  };

  const toggleChat = () => {
    setIsOpen(!isOpen);
    if (!isOpen) addProphecy();
  };

  return (
    <div className={styles.hatContainer}>
      {/* Large Visible Sorting Hat with Emoji */}
      <div 
        className={`${styles.hat} ${styles[currentHouse]} ${animating ? styles.animating : ''}`}
        onClick={toggleChat}
        title="Click to open the Sorting Hat!"
      >
        <div className={styles.hatVisual}>
          <span className={styles.hatEmoji}>🎩</span>
        </div>
        <div className={styles.hatGlow}></div>
      </div>

      {/* Magical Particles */}
      <div className={styles.particlesContainer}>
        {[...Array(10)].map((_, i) => (
          <div key={i} className={styles.particle} style={{
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
            animationDelay: `${Math.random() * 2}s`
          }}></div>
        ))}
      </div>

      {/* Chat Bubble */}
      <div className={`${styles.chatContainer} ${isOpen ? styles.open : ''}`}>
        <div className={`${styles.chatBox} ${styles[currentHouse]}`}>
          <div className={styles.chatMessages}>
            {messages.map((msg, idx) => (
              <div key={idx} className={`${styles.message} ${styles[msg.house]}`}>
                <p>{msg.text}</p>
              </div>
            ))}
          </div>

          {isOpen && (
            <div className={styles.chatActions}>
              <button onClick={addProphecy} className={styles.prophexyBtn}>
                🔮 Seek Prophecy
              </button>
              <div className={styles.spellGuide}>
                <h4>📜 Spell Guide</h4>
                {Object.entries(SPELLS).map(([key, spell]) => (
                  <div key={key} className={styles.spell}>
                    <strong>{spell.name}</strong>: {spell.desc}
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* House Crests */}
        <div className={styles.houseCrests}>
          {HOUSES.map(house => (
            <div
              key={house}
              className={`${styles.crest} ${styles[house]} ${currentHouse === house ? styles.active : ''}`}
              onClick={() => setCurrentHouse(house)}
              title={house.charAt(0).toUpperCase() + house.slice(1)}
            >
              {house === 'gryffindor' && '🦁'}
              {house === 'slytherin' && '🐍'}
              {house === 'ravenclaw' && '🦅'}
              {house === 'hufflepuff' && '🦡'}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
