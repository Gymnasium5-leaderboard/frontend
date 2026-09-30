import { createBrowserRouter, RouterProvider } from "react-router";
import LeaderBoard from "./pages/LeaderBoard";
import Header from "./components/header/Header";
import Footer from "./components/footer/Footer";
const router = createBrowserRouter([
  {
    path: "/",
    element: <LeaderBoard />,
  },
]);

const App = () => {
  return (
    <div className="container">
      <Header />
      <main>
        <RouterProvider router={router}></RouterProvider>
      </main>
      <Footer />
    </div>
  );
};

export default App;
