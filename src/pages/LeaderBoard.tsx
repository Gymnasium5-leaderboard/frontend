import CategoryFilter from "../components/category-filter/CategoryFilter";
import Hero from "../components/hero/Hero";
import TopThree from "../components/top-three/TopThree";
import Separation from "../components/ui/separation/Separation";
import Header from "../components/header/Header";
import Footer from "../components/footer/Footer";
import { useQuery } from "@tanstack/react-query";
import { getAcademicYear, getCategoryes, getClasses, getLeaderboard, getLeaderboardCategory } from "../api/get";
import { queryClient } from "../queryClient";
import LeaderboardList from "../components/leaderboard-list/LeaderboardList";
import { useAppSelector } from "../state/hooks";
import { useEffect } from "react";
import Loader from "../components/ui/loader/Loader";
const LeaderBoard = () => {

  const categoryId = useAppSelector(state => state.category)

  useEffect(() => {
    queryClient.invalidateQueries({ queryKey: ['get-leaderBoardF'] })
  }, [categoryId])

  const queryYear = useQuery({
    queryFn: getAcademicYear,
    queryKey: ['get-academicyear'],
  }, queryClient)

  const queryClass = useQuery({
    queryFn: getClasses,
    queryKey: ['get-classes'],
  }, queryClient)

  const queryLeaderboardCategory = useQuery({
    queryFn: () => getLeaderboardCategory(categoryId),
    queryKey: ['get-leaderBoard', categoryId],
  }, queryClient)

  const queryCategoryes = useQuery({
    queryFn: getCategoryes,
    queryKey: ['get-category'],
  }, queryClient)

  const queryLeaderboard = useQuery({
    queryFn: getLeaderboard,
    queryKey: ['get-leaderBoard'],
  }, queryClient)

  if (queryClass.isPending || queryClass.isError) {
    return (<Loader />)
  } else {
    return (
      <>
        <Header />
        <Hero classesLen={queryClass.data ? queryClass.data : null} points={queryLeaderboard.data ? queryLeaderboard.data : null} date={queryYear.data ? queryYear.data : null} />
        <Separation text={'Тройка лидеров'} />
        <TopThree leaderboard={queryLeaderboard.data ? queryLeaderboard.data : null} />
        <CategoryFilter categoryes={queryCategoryes.data ? queryCategoryes.data : null} />
        <Separation text={'Полный рейтинг'} />
        <LeaderboardList leaderboard={queryLeaderboardCategory.data ? queryLeaderboardCategory.data : null} />
        <Footer />
      </>
    )
  }
}


export default LeaderBoard;
