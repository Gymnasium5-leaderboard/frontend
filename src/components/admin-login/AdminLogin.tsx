import { useAppSelector } from '../../state/hooks'
import CloseIcon from '../../assets/close.svg?react'
import './AdminLogin.css'
import { useDispatch } from 'react-redux'
import { setModal } from '../../state/Slices/authModalSlice'
import { useMutation } from '@tanstack/react-query'
import { login } from '../../api/post'
import { queryClient } from '../../queryClient'
import { useForm } from 'react-hook-form'
import type { LoginData } from '../../types/Login'
import * as z from 'zod'
import { zodResolver } from '@hookform/resolvers/zod'
import Succsses from '../ui/succsses/Succsses'
import { useState } from 'react'
import { setToken } from '../../state/Slices/tokenSlice'
import { useNavigate } from 'react-router'
import CustomInput from '../ui/custom-input/CustomInput'
import { setError } from '../../state/Slices/ErrorNotificationSlice'

const zodSchema = z.object({
    login: z.string().min(3, 'Миннимум 3 символа'),
    password: z.string().min(4, 'Миниимум 4 символа')
})

const AdminLogin = () => {

    const [succsessState, setSuccsessState] = useState(false);

    const state = useAppSelector((state) => state.authModal)

    const dispatch = useDispatch();

    const nav = useNavigate()

    const { formState: { errors }, register, handleSubmit, reset } = useForm<LoginData>({
        resolver: zodResolver(zodSchema)
    })

    const mutate = useMutation({
        mutationFn: login,
        mutationKey: ['login'],
        onSuccess: (responseData) => {
            dispatch(setToken(responseData))
            setSuccsessState(true)

            setTimeout(() => {
                setSuccsessState(false)
                dispatch(setModal(false))
                reset()
                nav('/admin')
            }, 2000)
        },
        onError: (error) => {
            dispatch(setError(error))
        }
    }, queryClient)

    const submit = (data: LoginData) => {
        mutate.mutate(data)
    }

    return (
        <div className={`admin-login admin-login--${state ? 'active' : ''}`}>
            <div className="admin-login__wrapper">
                <button className='admin-login__close' onClick={() => {
                    dispatch(setModal(false))
                }}><CloseIcon className='admin-login__close-icon' /></button>
                <h2 className="admin-login__title">
                    Авторизация
                </h2>
                <form action="#" className="admin-login__form" onSubmit={handleSubmit(submit)}>
                    <CustomInput placeholder={'Введите логин'} id={'login'} register={register('login')} label='Логин' error={errors.login?.message ? errors.login?.message : null} />
                    <CustomInput placeholder={'Введите пароль'} id={'password'} register={register('password')} label='Пароль' error={errors.password?.message ? errors.password?.message : null} />
                    <button className="admin-login__form-submit" type='submit' disabled={mutate.isPending ? true : false}>Войти</button>
                </form>
                {succsessState ? <Succsses /> : null}
            </div>
        </div>
    )
}

export default AdminLogin