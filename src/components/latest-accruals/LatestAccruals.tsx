import { useDispatch } from 'react-redux';
import type { ScoreGet } from '../../types/ScoreGet'
import HistoryItem from '../ui/history-item/HistoryItem'
import './LatestAccruals.css'
import { setPage } from '../../state/Slices/adminPageSlice';

type LatestAccrualsProps = {
    data: ScoreGet | null;
}

const LatestAccruals = ({ data }: LatestAccrualsProps) => {
    const dispatch = useDispatch()
    return (
        <section className="latest-accruals">
            <div className="latest-accruals__top">
                <div className="latest-accruals__wrapper">
                    <h2 className="latest-accruals__wrapper-title">Последние начисления</h2>
                    <p className="latest-accruals__wrapper-description">Недавняя активность учеников</p>
                </div>
                <button className="latest-accruals__top-button" onClick={() => {
                    dispatch(setPage('points'))
                }}>Начислить</button>
            </div>
            <ul className="latest-accruals__list">
                {data ? data.data.map(item => {
                    return (
                        <HistoryItem key={item.id} title={item.description} firstname={item.studentFirstName} lastname={item.studentLastName} points={item.delta} date={item.createdAt} displayName={item.studentClassDisplayName} />
                    )
                }) : null}
            </ul>
        </section>
    )
}

export default LatestAccruals