import "./SocialList.css";
import TgLogo from "../../../assets/tg.svg?react";
import ElbaMediaLogo from "../../../assets/elba-media.svg?react"
import GymnasiumLogo from "../../../assets/gymnasium.svg?react"

const SocialList = () => {
  return (
    <ul className="social-list">
      <li className="social-list__item">
        <a href="https://t.me/gumn_5" target="_blank" aria-label="Перейти в телеграм канал гимназии" title="Перейти в телеграм канал гимназии" className="social-list__link">
          <TgLogo className="social-list__link-logo" />
        </a>
      </li>
      <li className="social-list__item">
        <a href="https://t.me/ELBAMEDIA" target="_blank" aria-label="Перейти в телеграм канал Эльба медии" title="Перейти в телеграм канал Эльба медии" className="social-list__link">
          <ElbaMediaLogo className="social-list__link-logo" />
        </a>
      </li>
      <li className="social-list__item">
        <a href="https://gymn5.minsk.edu.by/" target="_blank" aria-label="Перейти в телеграм канал Эльба медии" title="Перейти в телеграм канал Эльба медии" className="social-list__link">
          <GymnasiumLogo className="social-list__link-logo" />
        </a>
      </li>
    </ul>
  );
};

export default SocialList;
