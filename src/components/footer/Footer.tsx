import ContactList from "../ui/contact-list/ContactList";
import IconInfo from "../ui/Icon-info/IconInfo";
import Navigation from "../ui/navigation/Navigation";
import SocialList from "../ui/social-list/SocialList";
import "./Footer.css";

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer__left">
        <IconInfo />
        <span className="footer__left-info">
          Система рейтинга классов — инструмент мотивации и признания достижений
          учеников в учёбе, спорте и творчестве.
        </span>
        <SocialList />
      </div>
      <div className="footer__center">
        <h2 className="footer__title">КОНТАКТЫ</h2>
        <ContactList />
      </div>
      <div className="footer_right">
        <h2 className="footer__title">НАВИГАЦИЯ</h2>
        <Navigation />
      </div>
    </footer>
  );
};

export default Footer;
