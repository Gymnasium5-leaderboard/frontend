import "./SocialList.css";
import WkLogo from "../../../assets/wk.svg?react";
import TgLogo from "../../../assets/tg.svg?react";
import InstLogo from "../../../assets/inst.svg?react";
import YouTubeLogo from "../../../assets/youtube.svg?react";

const SocialList = () => {
  return (
    <ul className="social-list">
      <li className="social-list__item">
        <a href="#" className="social-list__link">
          <WkLogo className="social-list__link-logo" />
        </a>
      </li>
      <li className="social-list__item">
        <a href="#" className="social-list__link">
          <TgLogo className="social-list__link-logo" />
        </a>
      </li>
      <li className="social-list__item">
        <a href="#" className="social-list__link">
          <InstLogo className="social-list__link-logo" />
        </a>
      </li>
      <li className="social-list__item">
        <a href="#" className="social-list__link">
          <YouTubeLogo className="social-list__link-logo" />
        </a>
      </li>
    </ul>
  );
};

export default SocialList;
