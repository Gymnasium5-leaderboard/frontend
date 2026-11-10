import "./SocialList.css";
import WkLogo from "../../../assets/wk.svg?react";
import TgLogo from "../../../assets/tg.svg?react";

const SocialList = () => {
  return (
    <ul className="social-list">
      <li className="social-list__item">
        <a href="https://vk.com/share.php?url=https%3A%2F%2Fgymn5.minsk.edu.by%2Fmain.aspx%3Fguid%3D1081&title=%D0%9A%D0%BE%D0%BD%D1%82%D0%B0%D0%BA%D1%82%D0%BD%D0%B0%D1%8F%20%D0%B8%D0%BD%D1%84%D0%BE%D1%80%D0%BC%D0%B0%D1%86%D0%B8%D1%8F%20-%20%D0%93%D0%B8%D0%BC%D0%BD%D0%B0%D0%B7%D0%B8%D1%8F%20%E2%84%965%20%D0%B3.%20%D0%9C%D0%B8%D0%BD%D1%81%D0%BA%D0%B0&utm_source=share2" target="_blank" aria-label="Перейти в вконтакте" className="social-list__link">
          <WkLogo className="social-list__link-logo" />
        </a>
      </li>
      <li className="social-list__item">
        <a href="https://t.me/share/url?url=https%3A%2F%2Fgymn5.minsk.edu.by%2Fmain.aspx%3Fguid%3D1081&text=%D0%9A%D0%BE%D0%BD%D1%82%D0%B0%D0%BA%D1%82%D0%BD%D0%B0%D1%8F%20%D0%B8%D0%BD%D1%84%D0%BE%D1%80%D0%BC%D0%B0%D1%86%D0%B8%D1%8F%20-%20%D0%93%D0%B8%D0%BC%D0%BD%D0%B0%D0%B7%D0%B8%D1%8F%20%E2%84%965%20%D0%B3.%20%D0%9C%D0%B8%D0%BD%D1%81%D0%BA%D0%B0&utm_source=share2" target="_blank" aria-label="Перейти в телеграм" className="social-list__link">
          <TgLogo className="social-list__link-logo" />
        </a>
      </li>
    </ul>
  );
};

export default SocialList;
