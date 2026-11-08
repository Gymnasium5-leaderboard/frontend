import type { UseFormRegisterReturn } from 'react-hook-form';
import './CustomNumber.css'

type CustomNumberProps = {
    id: string;
    label: string;
    register: UseFormRegisterReturn;
    error: string | null;
}

const CustomNumber = ({ id, label, register, error }: CustomNumberProps) => {
    return (
        <article className={`custom-number custom-number--${error ? 'error' : ''}`}>
            <label htmlFor={id} className='custom-number__label' >{label}</label>
            <input type="number" className='custom-number__field' {...register} max={100} min={-100} placeholder='0' />
            {error ? <span className="custom-number__error">{error}</span> : null}
        </article>
    )
}

export default CustomNumber