import { useState, useEffect, useMemo } from 'react';
import { createTheme, Theme } from '@mui/material';

const THEME_STORAGE_KEY = 'app-theme';

type ThemeMode = 'light' | 'dark';

const getStoredTheme = (): ThemeMode => {
  try {
    const stored = localStorage.getItem(THEME_STORAGE_KEY);
    if (stored === 'light' || stored === 'dark') {
      return stored;
    }
  } catch (error) {
    console.warn('Failed to read theme from localStorage:', error);
  }
  return 'light';
};

const saveTheme = (mode: ThemeMode): void => {
  try {
    localStorage.setItem(THEME_STORAGE_KEY, mode);
  } catch (error) {
    console.warn('Failed to save theme to localStorage:', error);
  }
};

export const useTheme = () => {
  const [mode, setMode] = useState<ThemeMode>(getStoredTheme);

  useEffect(() => {
    saveTheme(mode);
  }, [mode]);

  const theme = useMemo<Theme>(
    () =>
      createTheme({
        palette: {
          mode,
        },
      }),
    [mode]
  );

  const toggleTheme = () => {
    setMode((prevMode) => {
      const newMode = prevMode === 'light' ? 'dark' : 'light';
      return newMode;
    });
  };

  return {
    theme,
    mode,
    toggleTheme,
  };
};
