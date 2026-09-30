import IconInfo from "../ui/Icon-info/IconInfo";
import LoginButtons from "../ui/support/Support";
import './Header.css'

const Header = () => {
  return (
    <header className="header">
      <div className="header_left">
        <IconInfo />
      </div>
      <div className="header_right">
        <LoginButtons />
      </div>
    </header>
  );
};

export default Header;
