import { useMutation } from '@tanstack/react-query'
import CustomInput from '../custom-input/CustomInput'
import { changePassword } from '../../../api/put'
import { useAppSelector } from '../../../state/hooks'
import { useForm } from 'react-hook-form'
import * as z from 'zod'
import { zodResolver } from '@hookform/resolvers/zod'
import './ChangePassword.css'
import { queryClient } from '../../../queryClient'
import CloseIcon from '../../../assets/close.svg?react'
import { useDispatch } from 'react-redux'
import { setModal } from '../../../state/Slices/changePasswordSlice'

type ChangePasswordProps = {
    state: boolean;
}

const ChangePassword = ({ state }: ChangePasswordProps) => {
    const validationSchema = z.object({
        currentPassword: z.string().min(4, 'Минимальное количество символов'),
        password: z.string().min(4, 'Минимальное количество символов'),
    })
    const token = useAppSelector(state => state.token)
    const mutatePassword = useMutation({
        mutationFn: changePassword,
        mutationKey: ['change-password']
    }, queryClient)
    type FormType = z.infer<typeof validationSchema>

    const dispatch = useDispatch()

    const { formState: { errors }, register, handleSubmit } = useForm({
        resolver: zodResolver(validationSchema)
    })

    function submit(data: FormType) {
        const fullData = {
            ...data,
            accessToken: token
        }

        mutatePassword.mutate(fullData)
    }

    return (
        <article className={`change-password change-password--${state ? 'active' : ''}`}>
            <h2 className="change-password__title">Сменить пароль</h2>
            <button className="change-password__close" onClick={() => {
                dispatch(setModal(false))
            }}><CloseIcon className='change-password__close-icon' /></button>
            <form action="#" className="change-password__form" onSubmit={handleSubmit(submit)}>
                <CustomInput placeholder='Введите пароль' id='password' error={errors.currentPassword ? errors.currentPassword?.message : null} register={register('currentPassword')} label='Текущий пароль' />
                <CustomInput placeholder='Введите пароль' id='p' error={errors.password ? errors.password?.message : null} register={register('password')} label='Новый пароль' />
                <button className="change-password__submit" type='submit'>Сменить пароль</button>
            </form>
        </article>
    )
}

export default ChangePassword