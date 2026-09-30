import Status from '../ui/status/Status'
import './Hero.css'

const Hero = () => {
    const year = '2026-2027'
    const update = '24 сентября'
    const score = 38650

    return (
        <section className="hero">
            <div className="hero__left">
                <div className="hero__year">
                    <Status />
                    <span className="hero__year-date">
                        {year}
                    </span>
                    <span className="hero__year-name">
                        Учебный год
                    </span>
                </div>
                <h1 className="hero__left-title">Рейтинг классов</h1>
                <div className="hero__info">
                    <span className="hero__info-name">
                        Гимназия №5, г. Минск
                    </span>
                    <span className="hero__info-dot">
                        ·
                    </span>
                    <span className="hero__info-update">
                        Обновленно {update}
                    </span>
                </div>
            </div>
            <div className="hero__right">
                <div className="hero__right-wrapper">
                    <span className="hero__right-data">{score.toLocaleString('ru-RU')}</span>
                    <span className="hero__right-description">всего баллов</span>
                </div>
                <div className="hero__right-wrapper">
                    <span className="hero__right-data">11</span>
                    <span className="hero__right-description">классов</span>
                </div>
            </div>
        </section>
    )
}

export default Hero