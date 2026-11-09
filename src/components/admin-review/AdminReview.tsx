import CardStat from '../ui/card-stat/CardStat'
import SocialyIcon from '../../assets/socialy.svg?react'
import SchoolIcon from '../../assets/school.svg?react'
import DiagramaIcon from '../../assets/diagrama.svg?react'
import LatestAccruals from '../latest-accruals/LatestAccruals'
import './AdminReview.css'
import type { Classes } from '../../types/ClassType'
import type { Students } from '../../types/Student'
import type { ScoreGet } from '../../types/ScoreGet'

type AdminReviewProps = {
    classes: Classes | null;
    students: Students | null;
    latestAccruals: ScoreGet | null;
}

const AdminReview = ({ classes, students, latestAccruals }: AdminReviewProps) => {
    return (
        <section className="admin-review">
            <div className="admin-review__cards">
                <CardStat title='Всего учеников' number={students ? students.data.length : 0} info={`в ${String(classes ? classes.data.length : 0)} классах`} Icon={<SocialyIcon />} color='blue' />
                <CardStat title='Всего классов' number={classes ? classes.data.length : 0} info='c 4 по 11 классы' Icon={<SchoolIcon />} color='violet' />
                <CardStat title='Всего начислений' number={latestAccruals ? latestAccruals?.data.length : 0} info='Количество начислений' Icon={<DiagramaIcon />} color='orange' />
            </div>
            <LatestAccruals data={latestAccruals ? latestAccruals : null} />
        </section>
    )
}

export default AdminReview