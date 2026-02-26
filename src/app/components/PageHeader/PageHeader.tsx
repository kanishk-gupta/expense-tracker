import Button from '@mui/material/Button';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';

type TPageHeader = {
  title: string;
  hasButton?: boolean;
  onButtonClick?: (event: React.MouseEvent<HTMLButtonElement>) => void;
  buttonTitle?: string,
};

const PageHeader: React.FC<TPageHeader> = ({
  hasButton = false,
  title = '',
  onButtonClick,
  buttonTitle
  }) => {

  return (
    <Box sx={(theme) => ({
      display: 'flex',
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      paddingBottom: 2,
      [theme.breakpoints.down('sm')]: {
        flexDirection: 'column',
        alignItems: 'center',
        gap: 2

      }
    })}>
      <Typography variant='h4' textAlign="left">{title}</Typography>
      {hasButton && <Button variant="contained" onClick={onButtonClick}>{buttonTitle}</Button>}
    </Box>
  );
};
export default PageHeader;