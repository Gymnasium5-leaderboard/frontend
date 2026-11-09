import "./IconInfo.css";

type IconInfoProps = {
  mode?: 'admin' | 'hero';
}

const IconInfo = ({ mode }: IconInfoProps) => {
  return (
    <article className={`icon-info icon-info--${mode && mode === 'admin' ? mode : ''}`}>
      <div className="icon-info__logo">
        <span className="icon-info__logo-icon">Г5</span>
      </div>
      <div className="icon-info__text">
        <span className="icon-info__text-name">Гимназия №5</span>
        <span className="icon-info__text-city">г. Минск</span>
      </div>
    </article>
  );
};

export default IconInfo;
