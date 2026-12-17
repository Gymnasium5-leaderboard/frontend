import { useMutation } from '@tanstack/react-query'
import type { Classes } from '../../types/ClassType'
import CustomInput from '../ui/custom-input/CustomInput'
import CustomSelect from '../ui/custom-select/CustomSelect'
import './StudentsAdmin.css'
import { queryClient } from '../../queryClient'
import { postStudent } from '../../api/post'
import { useForm } from 'react-hook-form'
import * as z from 'zod'
import { zodResolver } from '@hookform/resolvers/zod'
import { useAppSelector } from '../../state/hooks'
import type { Students } from '../../types/Student'
import StudentItemAdmin from '../ui/student-item-admin/StudentItemAdmin'
import { useDispatch } from 'react-redux'
import { setSuccess } from '../../state/Slices/SuccessNotificationSlice'
import { setError } from '../../state/Slices/ErrorNotificationSlice'

type StudentsAdminProps = {
    options: Classes | null;
    students: Students | null
}

const StudentsAdmin = ({ options, students }: StudentsAdminProps) => {

    const token = useAppSelector(state => state.token)

    const classId = useAppSelector(state => state.classId)

    const dispatch = useDispatch()

    const validationSchema = z.object({
        classId: z.string(),
        firstName: z.string().min(1, 'Это поле обязательное').max(50, 'Максимум 50 символов'),
        lastName: z.string().min(1, 'Это поле обязательное').max(50, 'Максимум 50 символов'),
    })

    const { register, formState: { errors }, handleSubmit, reset } = useForm({
        resolver: zodResolver(validationSchema)
    })

    const mutateStudent = useMutation({
        mutationFn: postStudent,
        mutationKey: ['post-student'],
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['get-students', classId] })
            reset()
            dispatch(setSuccess('Успешное добавление ученика!'))
        },
        onError: (error) => {
            dispatch(setError(error))
        }
    }, queryClient)

    type FormFields = z.infer<typeof validationSchema>;

    function submit(data: FormFields) {
        const fullData = {
            ...data,
            accessToken: token
        }

        mutateStudent.mutate(fullData)
    }

    return (
        <section className="students-admin">
            <form action="#" className="students-admin__form" onSubmit={handleSubmit(submit)}>
                <div>
                    <h2 className="students-admin__form-title">Добавить учеников</h2>
                    <p className="students-admin__form-description">Добавьте ученика в класс.</p>
                </div>
                <div className="students-admin__form-fields">
                    <CustomSelect options={options} label='Класс' register={register('classId')} id='class-select' type='class' />
                    <CustomInput label='Имя ученика' id='firstname' placeholder='Например Игорь' disabled={options?.data[classId].displayName ? false : true} register={register('firstName')} error={errors.firstName ? errors.firstName.message : null} />
                    <CustomInput label='Фамилия ученика' id='lastName' placeholder='Например Багратионов' disabled={options?.data[classId].displayName === '' ? true : false} register={register('lastName')} error={errors.lastName ? errors.lastName.message : null} />
                </div>
                <button className="students-admin__form-submit" type='submit'>Добавить Ученика</button>
            </form>
            <div className="students-admin__classes">
                <div className="students-admin__all">
                    <div className='students-admin__all-wrapper'>
                        <span className="students-admin__all-text">Состав</span>
                    </div>
                    <span className="students-admin__all-number">{students && students.data ? students.data.length : 0}</span>
                </div>
                <ul className="students-admin__classes-list">
                    {students?.data?.map(item => (
                        <li className="students-admin__classes-item" key={item.id}>
                            <StudentItemAdmin
                                firstName={item.firstName}
                                lastName={item.lastName}
                                className={item.className}
                            />
                        </li>
                    ))}
                </ul>
            </div>
        </section>
    )
}

export default StudentsAdmin