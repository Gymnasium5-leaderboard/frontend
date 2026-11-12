import { useDispatch } from 'react-redux';
import CloseIcon from '../../../assets/close.svg?react'
import ErrorIcon from '../../../assets/error.svg?react'
import { setError } from '../../../state/Slices/ErrorNotificationSlice';
import './ErrorModal.css'
import { useEffect } from 'react';

type ErrorModalProps = {
    message: string | null;
}

const ErrorModal = ({ message }: ErrorModalProps) => {
    const dispatch = useDispatch()
    
    setTimeout(() => {
        dispatch(setError(''))
    }, 3000)

    useEffect(() => {
        if (!message) return;

        const timerId = setTimeout(() => {
            dispatch(setError(''));
        }, 3000);

        return () => clearTimeout(timerId);
    }, [message, dispatch]);

    if (!message) {
        return null
    }
    return message ? (
        <article className='error-modal' >
            <ErrorIcon className="error-modal__icon" />
            <span className="error-modal__text">{message}</span>
            <button className="error-modal__close" onClick={() => {
                dispatch(setError(''))
            }}>
                <CloseIcon className='error-modal__close-icon' />
            </button>
        </article >) : null
}

export default ErrorModal