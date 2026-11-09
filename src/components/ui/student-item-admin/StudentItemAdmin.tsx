import StudentLogo from '../student-logo/StudentLogo'
import './StudentItemAdmin.css'

type StudentItemAdminProps = {
    firstName: string;
    lastName: string;
    className: string;
}

const StudentItemAdmin = ({ firstName, lastName, className }: StudentItemAdminProps) => {
    return (
        <article className="student-item-admin">
            <div className="student-item-admin__left">
                <StudentLogo firstName={firstName} lastName={lastName} />
                <div className="student-item-admin__info">
                    <span className="student-item-admin__info-class">{firstName} {lastName}</span>
                    <span className="student-item-admin__info-teacher">Ученик класса</span>
                </div>
            </div>
            <div className="student-item-admin__right">
                <span className="student-item-admin__right-points">{className}</span>
                <span className="student-item-admin__right-description">класс</span>
            </div>
        </article>
    )
}

export default StudentItemAdmin