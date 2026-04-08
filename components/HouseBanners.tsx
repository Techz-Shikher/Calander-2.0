'use client';

import React, { useEffect, useState } from 'react';
import { getHouseForDay, HOUSE_COLORS, HOUSES } from '@/lib/houseConfig';
import styles from './HouseBanners.module.css';

export default function HouseBanners() {
  const [currentHouse, setCurrentHouse] = useState('gryffindor');
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const house = getHouseForDay(new Date());
    setCurrentHouse(house);
  }, []);

  if (!mounted) return null;

  const houseConfig = HOUSE_COLORS[currentHouse];
  const imagePath = `/images/${currentHouse}.png`;

  return (
    <div 
      className={styles.houseBannersContainer}
      style={{
        backgroundColor: houseConfig.backgroundColor,
      }}
    >
      {/* Left Banner */}
      <div className={styles.banner}>
        <img 
          src={imagePath} 
          alt={`${houseConfig.name} Left`}
          className={styles.bannerImage}
          onError={(e) => {
            e.currentTarget.style.display = 'none';
          }}
        />
      </div>

      {/* Middle Banner */}
      <div className={styles.bannerCenter}>
        <img 
          src={imagePath} 
          alt={`${houseConfig.name} Center`}
          className={styles.bannerImageCenter}
          onError={(e) => {
            e.currentTarget.style.display = 'none';
          }}
        />
        <h3 
          className={styles.houseName}
          style={{ color: houseConfig.accentColor }}
        >
          {houseConfig.name}
        </h3>
      </div>

      {/* Right Banner */}
      <div className={styles.banner}>
        <img 
          src={imagePath} 
          alt={`${houseConfig.name} Right`}
          className={styles.bannerImage}
          onError={(e) => {
            e.currentTarget.style.display = 'none';
          }}
        />
      </div>
    </div>
  );
}
