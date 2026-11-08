import './Categories.css'

type CategoriesType = {
    study: number;
    sport: number;
    creation: number;
    socials: number;
}

const Categories = ({ study, sport, creation, socials }: CategoriesType) => {
    return (
        <ul className="categories">
            <li className="categories__item">
                <span className="categories__item-text">Учёба: {study}</span>
            </li>
            <li className="categories__item">
                <span className="categories__item-text">Спорт: {sport}</span>
            </li>
            <li className="categories__item">
                <span className="categories__item-text">Творчество: {creation}</span>
            </li>
            <li className="categories__item">
                <span className="categories__item-text">Общество: {socials}</span>
            </li>
        </ul>
    )
}

export default Categories