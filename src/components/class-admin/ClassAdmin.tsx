import { useMutation } from '@tanstack/react-query'
import ClassItemAdmin from '../ui/class-item-admin/ClassItemAdmin'
import CustomInput from '../ui/custom-input/CustomInput'
import './ClassAdmin.css'
import { postClass } from '../../api/post'
import { queryClient } from '../../queryClient'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import * as z from 'zod'
import type { ClassData, Classes } from '../../types/ClassType'
import { useAppSelector } from '../../state/hooks'
import { setError } from '../../state/Slices/ErrorNotificationSlice'
import { useDispatch } from 'react-redux'
import { setSuccess } from '../../state/Slices/SuccessNotificationSlice'

type ClassAdminProps = {
    classes: Classes | null
}

const ClassAdmin = ({ classes }: ClassAdminProps) => {

    const token = useAppSelector(state => state.token)

    const dispatch = useDispatch()

    const classSchema = z.object({
        grade: z.coerce.number({ message: 'Введите пожалуйста число' }),
        letter: z.string().max(1, 'Введите одну букву'),
        classTeacherName: z.string(),
    })

    const queryMutate = useMutation({
        mutationFn: postClass,
        mutationKey: ['class-add'],
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['get-classes-select'] })
            reset()
            dispatch(setSuccess('Успешное добавление класса!'))
        },
        onError: (error) => {
            dispatch(setError(error))
        }
    }, queryClient)

    const { register, formState: { errors }, handleSubmit, reset } = useForm({
        resolver: zodResolver(classSchema)
    })

    type FormFields = z.infer<typeof classSchema>;

    function submit(data: FormFields) {
        const fullData: ClassData = {
            ...data,
            accessToken: token,
        }

        queryMutate.mutate(fullData)
    }

    return (
        <section className="class-admin">
            <form action="#" className="class-admin__form" onSubmit={handleSubmit(submit)}>
                <>
                    <h2 className="class-admin__form-title">Добавить класс</h2>
                    <p className="class-admin__form-description">Создайте класс и сразу добавьте список учеников.</p>
                </>
                <div className="class-admin__form-fields">
                    <CustomInput label='Цифра класса' id='class' placeholder='11' register={register('grade')} error={errors.grade ? errors.grade.message : null} />
                    <CustomInput label='Буква класса' id='class' placeholder='В' register={register('letter')} error={errors.letter ? errors.letter.message : null} />
                    <CustomInput label='Классный руководитель' id='classAdmin' placeholder='Например Багратионов Д.С.' register={register('classTeacherName')} error={errors.classTeacherName ? errors.classTeacherName.message : null} />
                </div>
                <button className="class-admin__form-submit" type='submit'>Добавить класс</button>
            </form>
            <div className="class-admin__classes">
                <div className="class-admin__all">
                    <span className="class-admin__all-text">Все классы</span>
                    <span className="class-admin__all-number">{classes?.data.length}</span>
                </div>
                <ul className="class-admin__classes-list">
                    {classes?.data?.map(item => {
                        return (<li className="class-admin__classes-item"><ClassItemAdmin letter={item.letter} grade={item.grade} studentsCount={item.studentCount} score={item.score} teacherName={item.classTeacherName} /></li>)
                    })}
                </ul>
            </div>
        </section>

    )
}

export default ClassAdmin