import { useMemo } from 'react';
import { createTheme } from '@mui/material/styles';
import { useSelector } from 'react-redux';

import type { RootState } from '../redux/store';


export const useCreateTheme = () => {
  const { themeMode } = useSelector((state: RootState) => state.settings);

  return useMemo(() => createTheme({
    palette: {
      mode: themeMode,
      background: {
        default: themeMode === 'light' ? '#FAFAFA' : '#121212'
      },
    },
    cssVariables: true
  }), [themeMode]);
}; 