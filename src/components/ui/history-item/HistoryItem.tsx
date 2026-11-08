import './HistoryItem.css'

type HistoryItemProps = {
    title: string;
    points: number;
    date: string;
    firstname: string;
    lastname: string;
    displayName: string;
}

const HistoryItem = ({ title, points, date, firstname, lastname, displayName }: HistoryItemProps) => {
    const newDate = new Date(date)
    return (
        <article className="history-item">
            <div className="history-item__wrapper">
                <span className="history-item__plus">+</span>
                <div className="history-item__name">
                    <h3 className="history-item__name-title">{title}</h3>
                    <span className="history-item__name-description">{firstname} {lastname} · {displayName}</span>
                </div>
            </div>
            <div className="history-item__details">
                <span className="history-item__details-points">+{points}</span>
                <span className="history-item__details-date">{`${newDate.toLocaleDateString('ru-RU')}`}</span>
            </div>
        </article>
    )
}

export default HistoryItem