import type { AcademicYear, Classes } from '../../types/ClassType'
import type { LeaderBoardArray } from '../../types/LeaderboardType';
import Status from '../ui/status/Status'
import './Hero.css'

type HeroProps = {
    classesLen: Classes | null;
    points: LeaderBoardArray | null;
    date: AcademicYear | null;
}

const Hero = ({ classesLen, points, date }: HeroProps) => {
    const update = new Date().toLocaleDateString('ru-RU')

    let scoreState = 0;

    if (points) {
        points.data.forEach((item) => {
            scoreState = scoreState + item.score
        })
    }

    return (
        <section className="hero">
            <div className="hero__left">
                <div className="hero__year">
                    <Status />
                    <span className="hero__year-date">
                        {date ? date.data.title : 'Не известен'}
                    </span>
                    <span className="hero__year-name">
                        Учебный год
                    </span>
                </div>
                <h1 className="hero__left-title">Рейтинг классов</h1>
                <div className="hero__info">
                    <span className="hero__info-name">
                        Гимназия №5 г. Минска имени героев встречи на Эльбе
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
                    <span className="hero__right-data">{points ? Number(scoreState).toLocaleString('ru-RU') : 0}</span>
                    <span className="hero__right-description">всего баллов</span>
                </div>
                <div className="hero__right-wrapper">
                    <span className="hero__right-data">{classesLen ? classesLen.data.length : 0}</span>
                    <span className="hero__right-description">классов</span>
                </div>
            </div>
        </section>
    )
}

export default Hero