import "./SocialList.css";
import TgLogo from "../../../assets/tg.svg?react";

const SocialList = () => {
  return (
    <ul className="social-list">
      <li className="social-list__item">
        <a href="https://t.me/ELBAMEDIA" target="_blank" aria-label="Перейти в телеграм" className="social-list__link">
          <TgLogo className="social-list__link-logo" />
        </a>
      </li>
    </ul>
  );
};

export default SocialList;
