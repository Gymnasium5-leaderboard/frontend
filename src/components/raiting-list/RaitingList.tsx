import Raiting from '../raiting/Raiting'
import './RaitingList.css'

const RaitingList = () => {
    return (
        <ul className="raiting-list">
            <li className="raiting-list__item">
                <Raiting />
            </li>
        </ul>
    )
}

export default RaitingList 