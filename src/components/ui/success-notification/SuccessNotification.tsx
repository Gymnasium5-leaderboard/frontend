import SuccessIcon from '../../../assets/success.svg?react'
import CloseIcon from '../../../assets/close.svg?react'
import { useDispatch } from 'react-redux';
import { setSuccess } from '../../../state/Slices/SuccessNotificationSlice';
import './SuccessNotification.css'

type SuccessNotificationProps = {
    message: string;
}

const SuccessNotification = ({ message }: SuccessNotificationProps) => {

    const dispatch = useDispatch()

    setTimeout(() => {
        dispatch(setSuccess(''))
    }, 3000)

    if (message) {
        return (
            <article className="success-notification">
                <SuccessIcon className="success-notification__icon" />
                <span className="success-notification__text">{message}</span>
                <button className="success-notification__close" onClick={() => {
                    dispatch(setSuccess(''))
                }}>
                    <CloseIcon className='success-notification__close-icon' />
                </button>
            </article>
        )
    }
}

export default SuccessNotification