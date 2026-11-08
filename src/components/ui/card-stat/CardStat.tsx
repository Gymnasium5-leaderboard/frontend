import './CardStat.css'

type CardStat = {
    title: string;
    number: number;
    info: string;
    Icon: React.ReactNode;
    color: 'blue' | 'orange' | 'violet'
}

const CardStat = ({ number, title, info, Icon, color }: CardStat) => {
    return (
        <article className={`card-stat card-stat--${color}`}>
            <div className="card-stat__left">
                <h2 className="card-stat__left-title">{title}</h2>
                <span className="card-stat__left-number">{number.toLocaleString('ru-RU')}</span>
                <span className="card-stat__left-info">{info}</span>
            </div>
            <span className="card-stat__icon">
                {Icon}
            </span>
        </article>
    )
}

export default CardStat