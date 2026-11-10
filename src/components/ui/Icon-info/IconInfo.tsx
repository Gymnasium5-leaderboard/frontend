import "./IconInfo.css";

type IconInfoProps = {
  mode?: 'admin' | 'hero' | 'footer';
}

const IconInfo = ({ mode }: IconInfoProps) => {
  return (
    <article className={`icon-info icon-info--${mode ? mode : ''}`}>
      <div className="icon-info__logo">
        <span className="icon-info__logo-icon">Г5</span>
      </div>
    </article>
  );
};

export default IconInfo;
