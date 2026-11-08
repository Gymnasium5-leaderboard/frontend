import './Points.css'

type PointsProps = {
    points: number;
    mode: 'top-three' | 'all';
    grade: number;
}

const Points = ({ points, mode, grade }: PointsProps) => {
    return (
        <article className={`points points--${grade === 1 ? 'gold' : (grade === 2 ? 'silver' : (grade === 3 ? 'bronze' : (grade > 3 ? '' : '')))}`}>
            <span className={`points__number points__number--${mode === 'top-three' ? 'top-three' : ''}`}>
                {points.toLocaleString('ru-RU')}
            </span>
            <span className="points__description">БАЛЛОВ</span>
        </article>
    )
}

export default Points