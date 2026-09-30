import "./ContactList.css";
import GeoIcon from "../../../assets/geo.svg?react";
import PhoneIcon from "../../../assets/phone.svg?react";
import MailIcon from "../../../assets/mail.svg?react";

const ContactList = () => {
  return (
    <ul className="contact-list">
      <li className="contact-list__item">
        <GeoIcon className="contact-list__item-icon"/>
        <div className="contact-list__text">
          <span className="contact-list__text-title">
            ул. Мендзелеева, 25, Минск
          </span>
          <span className="contact-list__text-description">
            Партизанский район
          </span>
        </div>
      </li>
      <li className="contact-list__item">
        <PhoneIcon className="contact-list__item-icon"/>
        <div className="contact-list__text">
          <span className="contact-list__text-title">8 (017) 243-38-12</span>
          <span className="contact-list__text-description">
            Пн–Пт, 8:00–20:00
          </span>
        </div>
      </li>
      <li className="contact-list__item">
        <MailIcon className="contact-list__item-icon"/>
        <div className="contact-list__text">
          <span className="contact-list__text-title">
            gymn5@minskedu.gov.by
          </span>
          <span className="contact-list__text-description">
            Электронная почта
          </span>
        </div>
      </li>
    </ul>
  );
};

export default ContactList;
