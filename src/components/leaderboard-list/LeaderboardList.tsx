import { memo } from 'react';
import type { LeaderBoardArray } from '../../types/LeaderboardType';
import Raiting from '../raiting/Raiting';
import Loader from '../ui/loader/Loader';
import './LeaderboardList.css'

type LeaderBoardProps = {
    leaderboard: LeaderBoardArray | null;
}

const LeaderboardList = ({ leaderboard }: LeaderBoardProps) => {
    return (
        <ul className="leaderboard-list">
            {leaderboard ? leaderboard.data.map((item, index) => {
                return (
                    <li className="leaderboard-list__item">
                        <Raiting index={index + 1} displayName={item.className} grade={item.rank} points={item.score} categoryes={item.categoryScores} />
                    </li>
                )
            }) : <Loader />}
        </ul>
    )
}

export default memo(LeaderboardList) 