import React, { useState } from 'react';
import styles from './SearchBox.module.css';

const SearchBox: React.FC = () => {
  const [isFocused, setIsFocused] = useState(false);

  return (
    <div className={`${styles.searchContainer} ${isFocused ? styles.isFocused : ''}`}>
      
      {/* Intro animation එකට අදාළ SVG එක විතරක් දැන් තියෙන්නේ */}
      <svg className={styles.searchSvg} viewBox="0 0 420 60" xmlns="http://www.w3.org/2000/svg">
        <rect className={styles.bar}/>
        
        <g className={styles.magnifier}>
          <circle className={styles.glass}/>
          <line className={styles.handle} x1="32" y1="32" x2="44" y2="44"></line>
        </g>

        <g className={styles.sparks}>
          <circle className={styles.spark}/>
          <circle className={styles.spark}/>
          <circle className={styles.spark}/>
        </g>

        <g className={`${styles.burst} ${styles.patternOne}`}>
          <circle className={`${styles.particle} ${styles.circle}`}/>
          <path className={`${styles.particle} ${styles.triangle}`}/>
          <circle className={`${styles.particle} ${styles.circle}`}/>
          <path className={`${styles.particle} ${styles.plus}`}/>
          <rect className={`${styles.particle} ${styles.rect}`}/>
          <path className={`${styles.particle} ${styles.triangle}`}/>
        </g>
        <g className={`${styles.burst} ${styles.patternTwo}`}>
          <path className={`${styles.particle} ${styles.plus}`}/>
          <circle className={`${styles.particle} ${styles.circle}`}/>
          <path className={`${styles.particle} ${styles.triangle}`}/>
          <rect className={`${styles.particle} ${styles.rect}`}/>
          <circle className={`${styles.particle} ${styles.circle}`}/>
          <path className={`${styles.particle} ${styles.plus}`}/>
        </g>
        <g className={`${styles.burst} ${styles.patternThree}`}>
          <circle className={`${styles.particle} ${styles.circle}`}/>
          <rect className={`${styles.particle} ${styles.rect}`}/>
          <path className={`${styles.particle} ${styles.plus}`}/>
          <path className={`${styles.particle} ${styles.triangle}`}/>
          <rect className={`${styles.particle} ${styles.rect}`}/>
          <path className={`${styles.particle} ${styles.plus}`}/>
        </g>
      </svg>
      
      <input 
        className={styles.searchInput} 
        type="search" 
        name="q" 
        aria-label="Search for books or authors"
        placeholder="නිර්මාණ හෝ නිර්මාණකරුවන් සොයන්න..."
        onFocus={() => setIsFocused(true)}
        onBlur={() => setIsFocused(false)}
      />
    </div>
  );
};

export default SearchBox;