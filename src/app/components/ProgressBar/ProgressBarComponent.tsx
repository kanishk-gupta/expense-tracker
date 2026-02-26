import { useSelector } from 'react-redux';

import Box from '@mui/material/Box';
import LinearProgress from '@mui/material/LinearProgress';

import type { RootState } from '../../redux/store';

const ProgressBarComponent: React.FC = () => {
  const { progressLoading } = useSelector((state: RootState) => state.uiConfig);

  if (!progressLoading) { return null; }

  return  (
    <Box sx={(theme) => ({
      width: '100%',
      position: 'absolute',
      display: 'block',
      top: theme.spacing(8),
      left: 0,
      zIndex: theme.zIndex.appBar,
      [theme.breakpoints.down('sm')]: {
        top: theme.spacing(6),
      }
    })}>
      <LinearProgress />
    </Box>
  );
};

export default ProgressBarComponent;