import type { LeaderBoardArray } from '../../types/LeaderboardType'
import Categories from '../ui/categories/Categories';
import ClassLogo from '../ui/class-logo/ClassLogo';
import Points from '../ui/points/Points';
import 'swiper/css';
import './TopThree.css'

type TopThreeProps = {
    leaderboard: LeaderBoardArray | null;
}

const TopThree = ({ leaderboard }: TopThreeProps) => {
    if (leaderboard && leaderboard.data) {
        const gold = leaderboard.data.filter(item => item.rank === 1)
        const silver = leaderboard.data.filter(item => item.rank === 2)
        const bronze = leaderboard.data.filter(item => item.rank === 3)
        return (
            <article className="top-three" >
                <div className="top-three__card top-three__card--silver">
                    <ClassLogo className={silver[0] ? silver[0].className : '0'} grade={silver[0] ? silver[0].rank : 2} />
                    <span className="top-three__text">Серебро</span>
                    <Points points={silver[0] ? silver[0].score : 0} mode={'top-three'} grade={silver[0] ? silver[0].rank : 0} />
                    <Categories study={silver[0] ? silver[0].categoryScores[0].score : 0} sport={silver[0] ? silver[0].categoryScores[1].score : 0} creation={silver[0] ? silver[0].categoryScores[2].score : 0} socials={silver[0] ? silver[0].categoryScores[3].score : 0} patriotic={silver[0] ? silver[0].categoryScores[4].score : 0} />
                </div>
                <div className="top-three__card top-three__card--gold">
                    <ClassLogo className={gold[0] ? gold[0].className : '0'} grade={gold[0] ? gold[0].rank : 1} />
                    <span className="top-three__text">Золото</span>
                    <Points points={gold[0] ? gold[0].score : 0} mode={'top-three'} grade={gold[0] ? gold[0].rank : 0} />
                    <Categories study={gold[0] ? gold[0].categoryScores[0].score : 0} sport={gold[0] ? gold[0].categoryScores[1].score : 0} creation={gold[0] ? gold[0].categoryScores[2].score : 0} socials={gold[0] ? gold[0].categoryScores[3].score : 0} patriotic={gold[0] ? gold[0].categoryScores[4].score : 0} />
                </div>
                <div className="top-three__card top-three__card--bronze">
                    <ClassLogo className={bronze[0] ? bronze[0].className : '0'} grade={bronze[0] ? bronze[0].rank : 3} />
                    <span className="top-three__text">Бронза</span>
                    <Points points={bronze[0] ? bronze[0].score : 0} mode={'top-three'} grade={bronze[0] ? bronze[0].rank : 0} />
                    <Categories study={bronze[0] ? bronze[0].categoryScores[0].score : 0} sport={bronze[0] ? bronze[0].categoryScores[1].score : 0} creation={bronze[0] ? bronze[0].categoryScores[2].score : 0} socials={bronze[0] ? bronze[0].categoryScores[3].score : 0} patriotic={bronze[0] ? bronze[0].categoryScores[4].score : 0} />
                </div>
            </article >
        )
    } else {
        return (
            <></>
        )
    }
}

export default TopThree