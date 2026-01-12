import HomeIcon from '@mui/icons-material/Home';
import InfoIcon from '@mui/icons-material/Info';
import SettingsIcon from '@mui/icons-material/Settings';

const navItems = [
  { label: "Home", icon: <HomeIcon />, path: "/" },
  { label: "Expenses", icon: <InfoIcon />, path: "/expenses" },
  { label: "Settings", icon: <SettingsIcon />, path: "/settings" },
];

export default navItems;