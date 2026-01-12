import { useMemo } from 'react';

import { createTheme } from '@mui/material/styles';
import { useSelector } from 'react-redux';;

import type { RootState } from '../redux/store';

export const useCreateTheme = () => {
  const { themeMode } = useSelector((state: RootState) => state.themeConfiguration);

  return useMemo(() => createTheme({
    palette: {
      mode: themeMode,
    },
    cssVariables: true
  }), [themeMode]);
}; 