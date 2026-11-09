import type { UseFormRegisterReturn } from 'react-hook-form';
import { useDispatch } from 'react-redux';
import { setClassId } from '../../../state/Slices/ClassIdSlice';
import './CustomSelect.css'

interface SelectItem {
    id: string | number;
    displayName?: string;
    firstName?: string;
    name?: string;
}

interface CustomSelectProps {
    // Если сервер возвращает объект, внутри которого лежит массив data:
    options: { data: SelectItem[] } | null | undefined;
    label: string;
    register?: UseFormRegisterReturn;
    id: string;
    type: string;
    error?: string;
}

const CustomSelect = ({ options, label, register, id, type, error }: CustomSelectProps) => {

    const dispatch = useDispatch()

    if (register) {
        const { onChange: formOnChange, ref, ...restRegister } = register;

        async function handleChange(event: React.ChangeEvent<HTMLSelectElement>) {
            const value = event.target.value;

            if (type === 'class') {
                dispatch(setClassId(value != '' ? value : null));
            }


            if (formOnChange) {
                await formOnChange(event);
            }
        }
        return (
            <article className="custom-select" id={id}>
                <label className="custom-select__label" htmlFor={id}>{label}</label>
                <select className='custom-select__field' onChange={(handleChange)} ref={ref} {...restRegister}>
                    <option value="">
                        Выберите значение...
                    </option>
                    {options && options.data.length > 0 && 'displayName' in options.data[0] ? (options.data.map(item => {
                        return <option value={String(item.id)} key={item.id}>{item.displayName}</option>
                    })) :
                        (options && options.data.length > 0 && 'firstName' in options.data[0] ? (options ? options.data.map(item => {
                            return <option value={String(item.id)} key={item.id}>{item.firstName}</option>
                        }) : <></>) :
                            (options ? options.data.map(item => {
                                return <option value={String(item.id)} key={item.id}>{item.name}</option>
                            }) : <></>)
                        )}
                </select>
                {error ? <span className="custom-select__error">{error}</span> : null}
            </article>
        )
    } else {
        return (
            <article className="custom-select" id={id}>
                <label className="custom-select__label" htmlFor={id}>{label}</label>
                <select className='custom-select__field' onChange={(event: React.ChangeEvent<HTMLSelectElement>) => {
                    const value = event.target.value;

                    if (type === 'class') {
                        dispatch(setClassId(value));
                    }
                }}>
                    <option value="">
                        Выберите значение...
                    </option>
                    {options && options.data.length > 0 && 'displayName' in options.data[0] ? (options.data.map(item => {
                        return <option value={String(item.id)} key={item.id}>{item.displayName}</option>
                    })) :
                        (options && options.data.length > 0 && 'firstName' in options.data[0] ? (options ? options.data.map(item => {
                            return <option value={String(item.id)} key={item.id}>{item.firstName}</option>
                        }) : <></>) :
                            (options ? options.data.map(item => {
                                return <option value={String(item.id)} key={item.id}>{item.name}</option>
                            }) : <></>)
                        )}
                </select>
            </article>
        )
    }
}

export default CustomSelect