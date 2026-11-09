import { useQuery } from '@tanstack/react-query'
import DateIcon from '../../assets/date.svg?react'
import { useAppSelector } from '../../state/hooks'
import './AdminHeader.css'
import { getAcademicYear } from '../../api/get'
import { queryClient } from '../../queryClient'

const AdminHeader = () => {
    const pageState = useAppSelector(state => state.adminPageState)
    const queryYear = useQuery({
        queryFn: getAcademicYear,
        queryKey: ['get-academicyear'],
    }, queryClient)
    return (
        <header className="admin-header">
            <div className="admin-header__left">
                <h2 className="admin-header__left-title">{pageState === 'review' ? 'Панель управления' : (pageState === 'points' ? 'Начисление баллов' : (pageState === 'class' ? 'Управление классами' : 'Управление учениками'))}</h2>
                <span className="admin-header__left-description">Гимназия №5 · Администрирование</span>
            </div>
            <div className="admin-header__right">
                <DateIcon className='admin-header__right-icon' />
                <span className="admin-header__right-year">{queryYear.data ? queryYear.data.data.title : 'Не обозначен'} год</span>
            </div>
        </header>
    )
}

export default AdminHeader