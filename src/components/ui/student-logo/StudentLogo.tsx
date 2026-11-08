import './StudentLogo.css'

type StudentLogoType = {
    firstName: string;
    lastName: string;
}

const StudentLogo = ({ firstName, lastName }: StudentLogoType) => {
    return (
        <article className={`student-logo`}>
            <span className='student-logo__text'>{firstName[0].toUpperCase()}{lastName[0].toUpperCase()}</span>
        </article >
    )
}

export default StudentLogo