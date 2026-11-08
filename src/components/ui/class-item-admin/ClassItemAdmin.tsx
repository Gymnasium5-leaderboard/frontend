import ClassLogo from '../class-logo/ClassLogo'
import './ClassItemAdmin.css'

type ClassItemAdminProps = {
    letter: string;
    grade: number;
    teacherName: string;
    score: number;
    studentsCount: number;
}

const ClassItemAdmin = ({ letter, grade, teacherName, score, studentsCount }: ClassItemAdminProps) => {
    return (
        <article className="class-item-admin">
            <div className="class-item-admin__left">
                <ClassLogo letter={letter} grade={grade} />
                <div className="class-item-admin__info">
                    <span className="class-item-admin__info-class">Класс {grade}{letter}</span>
                    <span className="class-item-admin__info-teacher">{teacherName} · {studentsCount} учеников</span>
                </div>
            </div>
            <div className="class-item-admin__right">
                <span className="class-item-admin__right-points">{score}</span>
                <span className="class-item-admin__right-description">баллов</span>
            </div>
        </article>
    )
}

export default ClassItemAdmin