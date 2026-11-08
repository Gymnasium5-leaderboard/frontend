import IconInfo from "../ui/Icon-info/IconInfo";
import LoginButtons from "../ui/login-button/LoginButton";
import './Header.css'

const Header = () => {

  return (
    <header className="header">
      <div className="header__left">
        <IconInfo />
      </div>
      <div className="header__right">
        <LoginButtons />
      </div>
    </header>
  );
};

export default Header;
