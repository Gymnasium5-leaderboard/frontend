import type { UseFormRegisterReturn } from 'react-hook-form';
import './CustomInput.css'

type CustomInputProps = {
    placeholder: string;
    id: string;
    register: UseFormRegisterReturn;
    error: string | null | undefined;
    label: string;
    disabled?: boolean;
}

const CustomInput = ({ placeholder, id, register, label, error, disabled }: CustomInputProps) => {
    return (
        <article className={`custom-input custom-input--${error ? 'error' : ''}`}>
            <label htmlFor={id} className="custom-input__label">{label}</label>
            <input type={id === 'password' ? 'password' : 'text'} className='custom-input__field' disabled={disabled} placeholder={placeholder} id={id} {...register}  />
            {error ? <span className="custom-input__error">{error}</span> : null}
        </article>
    )
}

export default CustomInput