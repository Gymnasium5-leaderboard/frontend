import CategoryIcon from '../../assets/category.svg?react'
import type { Category } from '../../types/Category'
import './CategoryFilter.css'
import { useDispatch } from 'react-redux'
import { setCategory } from '../../state/Slices/categoryFilterSlice'
import { useAppSelector } from '../../state/hooks'

type CategoryFilterProps = {
    categoryes: Category | null
}

const CategoryFilter = ({ categoryes }: CategoryFilterProps) => {

    const category = useAppSelector(state => state.category)

    const dispatch = useDispatch()

    return (
        <ul className="category-filter">
            <li className="category-filter__item">
                <button className={`category-filter__button category-filter__button--${category === 0 ? 'active' : ''}`} onClick={() => dispatch(setCategory(0))}>
                    <CategoryIcon className="category-filter__button-icon" />
                    <span className="category-filter__button-text">Все категории</span>
                </button>
            </li>
            {categoryes ? categoryes.data.map(item => {
                return (
                    <li className="category-filter__item" key={item.id}>
                        <button className={`category-filter__button category-filter__button--${category === item.id ? 'active' : ''}`} onClick={() => dispatch(setCategory(item.id))}>
                            <span className="category-filter__button-text">{item.name}</span>
                        </button>
                    </li>
                )
            }) : null}
        </ul>
    )
}

export default CategoryFilter