import { useForm } from 'react-hook-form'
import CustomSelect from '../ui/custom-select/CustomSelect'
import CustomNumber from '../ui/custom-number/CustomNumber'
import CustomTextarea from '../ui/custom-textarea/CustomTextarea'
import type { Classes } from '../../types/ClassType'
import type { Students } from '../../types/Student'
import type { Category } from '../../types/Category'
import { useMutation } from '@tanstack/react-query'
import { postPoints } from '../../api/post'
import { queryClient } from '../../queryClient'
import * as z from 'zod'
import './PointsAdmin.css'
import { zodResolver } from '@hookform/resolvers/zod'
import { useAppSelector } from '../../state/hooks'
import { useDispatch } from 'react-redux'
import { setError } from '../../state/Slices/ErrorNotificationSlice'
import { setSuccess } from '../../state/Slices/SuccessNotificationSlice'

type PointsProps = {
    options: Classes | null;
    students: Students | null;
    categoryes: Category | null;
}

const Points = ({ options, students, categoryes }: PointsProps) => {

    const token = useAppSelector(state => state.token)

    const dispatch = useDispatch()

    const validateSchema = z.object({
        studentId: z.string().min(1, 'Это поле обязательное'),
        categoryId: z.string().min(1, 'Это поле обязательное'),
        delta: z.coerce.number({ message: 'Тут должно быть число' }).min(-100, 'Миннимум 100 баллов').max(100, 'Максимум 100 баллов'),
        description: z.string().min(1, 'Это поле обязательное').max(500, 'Максимум 500 символов'),
    })

    const { register, handleSubmit, formState: { errors }, reset } = useForm({
        resolver: zodResolver(validateSchema)
    })

    const mutatePoints = useMutation({
        mutationFn: postPoints,
        mutationKey: ['post-points'],
        onSuccess: () => {
            reset()
            dispatch(setSuccess('Успешное начисление баллов!'))
        },
        onError: (error) => {
            dispatch(setError(error))
        }
    }, queryClient)

    type FormType = z.infer<typeof validateSchema>

    function submit(data: FormType) {
        const fullData = {
            ...data,
            accessToken: token,
            class: ''
        }

        mutatePoints.mutate(fullData)
    }

    return (
        <form className="points-admin" onSubmit={handleSubmit(submit)}>
            <div className="points-admin__fields">
                <CustomSelect options={options ? options : null} label='Класс' id='class' type='class' />
                <CustomSelect options={students ? students : null} label='Ученик' id='student' register={register('studentId')} type='student' error={errors.studentId?.message} />
                <CustomSelect options={categoryes ? categoryes : null} label='Категория' id='category' register={register('categoryId')} type='category' error={errors.categoryId?.message} />
                <CustomNumber id='points' label='Количество баллов' register={register('delta')} error={errors.delta?.message as string} />
            </div>
            <CustomTextarea id='description' label='Причина начисления' register={register('description')} height={150} placeholder='Например: победа на городской олимпиаде по математике' error={errors.description?.message as string} />
            <button className="points-admin__submit" type='submit' >Начислить баллы</button>
        </form>
    )
}

export default Points
