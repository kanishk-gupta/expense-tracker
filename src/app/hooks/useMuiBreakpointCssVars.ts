import { useEffect } from 'react';
import { useTheme } from '@mui/material/styles';

const useMuiBreakpointCssVars = () => {
  const theme = useTheme();

  useEffect(() => {
    const root = document.documentElement;
    
    // Using .values gives you the numeric px values (e.g. { xs:0, sm:600, ... })
    const { values } = theme.breakpoints;

    root.style.setProperty('--mui-breakpoint-xs', `${values.xs}px`);
    root.style.setProperty('--mui-breakpoint-sm', `${values.sm}px`);
    root.style.setProperty('--mui-breakpoint-md', `${values.md}px`);
    root.style.setProperty('--mui-breakpoint-lg', `${values.lg}px`);
    root.style.setProperty('--mui-breakpoint-xl', `${values.xl}px`);
  }, [theme]);
};

export default useMuiBreakpointCssVars;