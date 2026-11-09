import IconInfo from '../ui/Icon-info/IconInfo'
import CategoryIcon from '../../assets/category.svg?react'
import PointsIcon from '../../assets/points.svg?react'
import SchoolIcon from '../../assets/school.svg?react'
import ArrowLeftIcon from '../../assets/arrow-left.svg?react'
import StudentIcon from '../../assets/student.svg?react'
import { Link } from 'react-router'
import './AdminAside.css'
import { useDispatch } from 'react-redux'
import { setPage } from '../../state/Slices/adminPageSlice'
import { useAppSelector } from '../../state/hooks'

const AdminAside = () => {
    const dispatch = useDispatch();
    const pageState = useAppSelector(state => state.adminPageState)
    return (
        <aside className="admin-aside">
            <IconInfo mode='admin' />
            <ul className="admin-aside__list">
                <li className="admin-aside__item">
                    <button className={`admin-aside__button admin-aside__button--${pageState === 'review' ? 'active' : ''}`} onClick={() => dispatch(setPage('review'))}>
                        <CategoryIcon className="admin-aside__button-icon" />
                        <span className="admin-aside__button-description">Обзор</span>
                    </button>
                </li>
                <li className="admin-aside__item">
                    <button className={`admin-aside__button admin-aside__button--${pageState === 'points' ? 'active' : ''}`} onClick={() => dispatch(setPage('points'))}>
                        <PointsIcon className="admin-aside__button-icon" />
                        <span className="admin-aside__button-description">Баллы</span>
                    </button>
                </li>
                <li className="admin-aside__item">
                    <button className={`admin-aside__button admin-aside__button--${pageState === 'class' ? 'active' : ''}`} onClick={() => dispatch(setPage('class'))}>
                        <SchoolIcon className="admin-aside__button-icon" />
                        <span className="admin-aside__button-description">Классы</span>
                    </button>
                </li>
                <li className="admin-aside__item">
                    <button className={`admin-aside__button admin-aside__button--${pageState === 'students' ? 'active' : ''}`} onClick={() => dispatch(setPage('students'))}>
                        <StudentIcon className="admin-aside__button-icon" />
                        <span className="admin-aside__button-description">Ученики</span>
                    </button>
                </li>
            </ul>
            <Link to={'/'} className='admin-aside__back'>
                <ArrowLeftIcon className='admin-aside__back-icon' />
                <span className='admin-aside__back-description'>Вернуться к рейтингу</span>
            </Link>
        </aside>
    )
}

export default AdminAside