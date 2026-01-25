import HomeIcon from '@mui/icons-material/Home';
import SettingsIcon from '@mui/icons-material/Settings';
import CurrencyExchangeIcon from '@mui/icons-material/CurrencyExchange';

const navItems = [
  { label: "Home", icon: <HomeIcon />, path: "/" },
  { label: "Expenses", icon: <CurrencyExchangeIcon />, path: "/expenses" },
  { label: "Settings", icon: <SettingsIcon />, path: "/settings" },
];

export default navItems;