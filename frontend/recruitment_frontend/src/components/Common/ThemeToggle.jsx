import React from 'react';
import { useTheme } from '../../context/ThemeContext';
import LightModeIcon from '@mui/icons-material/LightMode';
import DarkModeIcon from '@mui/icons-material/DarkMode';
import { IconButton } from '@mui/material';

const ThemeToggle = () => {
  const { theme, toggleTheme } = useTheme();

  return (
    <IconButton 
      onClick={toggleTheme} 
      color="inherit" 
      aria-label="Toggle theme"
      sx={{ 
        color: 'var(--dark-text)',
        backgroundColor: 'var(--bg-main)',
        '&:hover': {
          backgroundColor: 'var(--border-color)',
        }
      }}
    >
      {theme === 'dark' ? <LightModeIcon /> : <DarkModeIcon />}
    </IconButton>
  );
};

export default ThemeToggle;
