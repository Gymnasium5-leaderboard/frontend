import { useNavigate } from "react-router"
import AdminAside from "../components/admin-aside/AdminAside"
import AdminHeader from "../components/admin-header/AdminHeader"
import AdminReview from "../components/admin-review/AdminReview"
import { isTokenValid } from "../utils/jwtValidation"
import { useAppSelector } from "../state/hooks"
import { useEffect } from "react"
import './AdminPanel.css'
import PointsAdmin from "../components/points-admin/PointsAdmin"
import ClassAdmin from "../components/class-admin/ClassAdmin"
import StudentsAdmin from "../components/students-admin/StudentsAdmin"
import { useQuery } from "@tanstack/react-query"
import { getAccruals, getCategoryes, getClasses, getStudents, getStudentsAll } from "../api/get"
import { queryClient } from "../queryClient"

const AdminPanel = () => {
    const nav = useNavigate()
    const token = useAppSelector(state => state.token)
    const pageState = useAppSelector(state => state.adminPageState)
    useEffect(() => {
        if (!isTokenValid(token)) {
            nav('/')
        }
    })

    useEffect(() => {
        queryClient.invalidateQueries({ queryKey: ['get-classes-select'] })
        queryClient.invalidateQueries({ queryKey: ['get-students'] })
        queryClient.invalidateQueries({ queryKey: ['get-categoryes'] })
        queryClient.invalidateQueries({ queryKey: ['get-accruals'] })
    }, [pageState])

    const queryClass = useQuery({
        queryFn: getClasses,
        queryKey: ['get-classes-select']
    }, queryClient)

    const classId = useAppSelector(state => state.classId)

    const queryStudents = useQuery({
        queryFn: () => getStudents(classId, token),
        queryKey: ['get-students', classId]
    }, queryClient)

    const queryStudentsAll = useQuery({
        queryFn: () => getStudentsAll(token),
        queryKey: ['get-students-all']
    }, queryClient)

    const queryCategoryes = useQuery({
        queryFn: getCategoryes,
        queryKey: ['get-categoryes']
    }, queryClient)

    const queryAccruals = useQuery({
        queryFn: () => getAccruals(token),
        queryKey: ['get-accruals']
    }, queryClient)

    useEffect(() => {
        queryClient.invalidateQueries({ queryKey: ['get-students'] })
    }, [classId])

    let titleText = ''
    let descriptionText = ''

    if (pageState) {
        switch (pageState) {
            case 'review':
                titleText = 'Обзор школы'
                descriptionText = 'Всё важное о рейтинге и активности учеников на сегодня.'
                break
            case 'points':
                titleText = 'Новое начисление'
                descriptionText = 'Выберите ученика и укажите, за что он получает баллы.'
                break
            case 'class':
                titleText = 'Классы'
                descriptionText = 'Добавляйте классы и следите за их текущими результатами.'
                break
            case 'students':
                titleText = 'Ученики'
                descriptionText = 'Добавляйте учеников в нужный класс и просматривайте его текущий состав.'
                break
        }
    }

    return (
        <div className="admin-panel">
            <AdminAside />
            <AdminHeader />
            <section className="admin-panel__main">
                <h1 className="admin-panel__main-title">{titleText}</h1>
                <p className="admin-panel__main-description">{descriptionText}</p>
                {pageState === 'review' ? <AdminReview classes={queryClass.data ? queryClass.data : null} students={queryStudentsAll.data ? queryStudentsAll.data : null} latestAccruals={queryAccruals.data ? queryAccruals.data : null} /> : (pageState === 'points' ? <PointsAdmin options={queryClass.data ? queryClass.data : null} students={queryStudents.data ? queryStudents.data : null} categoryes={queryCategoryes.data ? queryCategoryes.data : null} /> : (pageState === 'class' ? <ClassAdmin classes={queryClass.data ? queryClass.data : null} /> : <StudentsAdmin options={queryClass.data ? queryClass.data : null} students={queryStudents.data ? queryStudents.data : null} />))}
            </section>
        </div>
    )
}

export default AdminPanel