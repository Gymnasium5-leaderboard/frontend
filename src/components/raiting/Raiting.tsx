import Points from '../ui/points/Points';
import ClassLogo from '../ui/class-logo/ClassLogo';
import './Raiting.css'

type Category = {
    categoryId: number;
    categoryName: string;
    score: number;
}

type RaitingProps = {
    index: number;
    displayName: string;
    points: number;
    grade: number;
    categoryes: Category[]
}

const Raiting = ({ index, points, displayName, grade, categoryes }: RaitingProps) => {
    return (
        <article className={`raiting raiting--${grade === 1 ? 'gold' : (grade === 2 ? 'silver' : (grade === 3 ? 'bronze' : ''))}`}>
            <span className="raiting__number">{index}</span>
            <ClassLogo className={displayName} grade={grade} />
            <div className="raiting__info" >
                <div className="raiting__progress">
                    <span className="raiting__info-class">Класс {displayName}</span>
                    <ul className="raiting__list">
                        {categoryes ? categoryes.map(item => {
                            return (
                                <li className="raiting__category">
                                    <span className="raiting__category-name">{item.categoryName}: </span>
                                    <span className="raiting__category-score">{item.score}</span>
                                </li>
                            )
                        }) : null}
                    </ul>
                </div>
                <Points mode={'all'} grade={grade} points={points} />
            </div>
        </article>
    )
}

export default Raiting