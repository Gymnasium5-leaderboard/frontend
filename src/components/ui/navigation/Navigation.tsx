import './Navigation.css'

const Navigation = () => {
    return (
        <nav className="naviation">
            <ul className="navigation__list">
                <li className="navigation__item">
                    <a href="#" className="navigation__link">
                        Рейтинг классов
                    </a>
                </li>
                <li className="navigation__item">
                    <a href="#" className="navigation__link">
                        История достижений
                    </a>
                </li>
                <li className="navigation__item">
                    <a href="#" className="navigation__link">
                        Правила начисления
                    </a>
                </li>
                <li className="navigation__item">
                    <a href="#" className="navigation__link">
                        Расписание мероприятий
                    </a>
                </li>
                <li className="navigation__item">
                    <a href="#" className="navigation__link">
                        Контакты администрации
                    </a>
                </li>
            </ul>
        </nav>
    )
}

export default Navigation