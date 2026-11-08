import type { UseFormRegisterReturn } from 'react-hook-form';
import './CustomTextarea.css'

type CustomTextareaProps = {
    label: string;
    register: UseFormRegisterReturn;
    id: string;
    height: number;
    placeholder: string;
    error: string | null;
}

const CustomTextarea = ({ label, id, register, height, placeholder, error }: CustomTextareaProps) => {
    return (
        <article className={`custom-textarea custom-textarea--${error ? 'error' : ''}`}>
            <label htmlFor={id} className="custom-textarea__label">{label}</label>
            <textarea id={id} className="custom-textarea__field" placeholder={placeholder} {...register} style={{ height: height }}></textarea>
            {error ? <span className='custom-textarea__error'>{error}</span> : null}
        </article>
    )
}

export default CustomTextarea