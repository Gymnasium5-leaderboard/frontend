import { createBrowserRouter, RouterProvider } from "react-router";
import LeaderBoard from "./pages/LeaderBoard";
import Header from "./components/header/Header";
const router = createBrowserRouter([
  {
    path: "/",
    element: <LeaderBoard />,
  },
]);

const App = () => {
  return (
    <>
      <Header />
      <RouterProvider router={router}></RouterProvider>
    </>
  );
};

export default App;
