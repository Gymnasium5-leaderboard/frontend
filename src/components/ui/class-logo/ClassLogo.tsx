import './ClassLogo.css'

type ClassLogoType = {
    letter?: string;
    grade?: number;
    type?: string;
    className?: string;
}

const ClassLogo = ({ letter, grade, className }: ClassLogoType) => {
    return (
        <article className={`class-logo class-logo--${grade === 1 ? 'gold' : (grade === 2 ? 'silver' : (grade === 3 ? 'bronze' : ''))}`}>
            <span className='class-logo__text'>{className ? className : (`${grade}${letter}`)}</span>
        </article >
    )
}

export default ClassLogo