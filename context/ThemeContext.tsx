import React, { createContext, useContext, useState, useEffect } from 'react';
import { ThemeContextType, ThemeColor } from '../types';

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export const ThemeProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [themeColor, setThemeColor] = useState<ThemeColor>('orange');

  // Colors mapping for Bootstrap CSS variables
  const colorMap: Record<ThemeColor, { hex: string, rgb: string }> = {
    orange: { hex: '#fd7e14', rgb: '253, 126, 20' },
    red:    { hex: '#dc3545', rgb: '220, 53, 69' },
    green:  { hex: '#198754', rgb: '25, 135, 84' },
    blue:   { hex: '#0d6efd', rgb: '13, 110, 253' },
    pink:   { hex: '#d63384', rgb: '214, 51, 132' },
  };

  useEffect(() => {
    // Check local storage
    const savedTheme = localStorage.getItem('darkMode');
    if (savedTheme === 'true') {
      setIsDarkMode(true);
      document.documentElement.setAttribute('data-bs-theme', 'dark');
    } else {
      document.documentElement.setAttribute('data-bs-theme', 'light');
    }
  }, []);

  useEffect(() => {
    // Inject Custom CSS Variables to override Bootstrap Primary Color
    const root = document.documentElement;
    const color = colorMap[themeColor];
    
    root.style.setProperty('--bs-primary', color.hex);
    root.style.setProperty('--bs-primary-rgb', color.rgb);
    
    // Also override button primary styles specifically if needed, 
    // but --bs-primary usually handles it in Bootstrap 5.3
    root.style.setProperty('--bs-btn-bg', color.hex);
    root.style.setProperty('--bs-btn-border-color', color.hex);
    root.style.setProperty('--bs-btn-hover-bg', color.hex); // Simplified hover
    root.style.setProperty('--bs-link-color', color.hex);
    root.style.setProperty('--bs-link-hover-color', color.hex);
  }, [themeColor]);

  const toggleDarkMode = () => {
    setIsDarkMode(prev => {
      const newVal = !prev;
      if (newVal) {
        document.documentElement.setAttribute('data-bs-theme', 'dark');
        localStorage.setItem('darkMode', 'true');
      } else {
        document.documentElement.setAttribute('data-bs-theme', 'light');
        localStorage.setItem('darkMode', 'false');
      }
      return newVal;
    });
  };

  // Helper is less useful now with Bootstrap classes, but kept for compatibility
  const getColorClass = (variant: string) => {
    // In Bootstrap, we rely on 'text-primary', 'bg-primary' which are now dynamically colored via CSS vars above.
    // So we return standard Bootstrap classes.
    if (variant === 'bg') return 'bg-primary';
    if (variant === 'text') return 'text-primary';
    if (variant === 'border') return 'border-primary';
    return '';
  };

  return (
    <ThemeContext.Provider value={{ isDarkMode, toggleDarkMode, themeColor, setThemeColor, getColorClass }}>
      {children}
    </ThemeContext.Provider>
  );
};

export const useTheme = () => {
  const context = useContext(ThemeContext);
  if (!context) throw new Error("useTheme must be used within a ThemeProvider");
  return context;
};