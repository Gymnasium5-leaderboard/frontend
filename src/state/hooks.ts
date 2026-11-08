import { useDispatch, useSelector } from 'react-redux';
import type { RootState, AppDispatch } from './store';

// Используйте эти хуки во всем приложении вместо стандартных useDispatch и useSelector
export const useAppDispatch = useDispatch.withTypes<AppDispatch>();
export const useAppSelector = useSelector.withTypes<RootState>();