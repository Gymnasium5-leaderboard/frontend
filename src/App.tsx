import { createBrowserRouter, RouterProvider } from "react-router";
import LeaderBoard from "./pages/LeaderBoard";
import AdminLogin from "./components/admin-login/AdminLogin";
import { useDispatch } from "react-redux";
import { setModal } from "./state/Slices/authModalSlice";
import AdminPanel from "./pages/AdminPanel";
import ErrorModal from "./components/ui/error-modal/ErrorModal";
import { useAppSelector } from "./state/hooks";
import SuccessNotification from "./components/ui/success-notification/SuccessNotification";
import ChangePassword from "./components/ui/change-password/ChangePassword";

const router = createBrowserRouter([
  {
    path: "/",
    element:
      <div className="container">
        <main>
          <div className="container__wrapper">
            <LeaderBoard />
            <AdminLogin />
          </div>
        </main>
      </div>
  },
  {
    path: "/admin",
    element: <AdminPanel />,
  }
]);

const App = () => {

  const dispatch = useDispatch();

  const errorMessage = useAppSelector(state => state.error)

  const successMessage = useAppSelector(state => state.success)

  const passwordModalState = useAppSelector(state => state.passwordModal)

  return (
    <>
      <div className="overlay" onClick={() => {
        dispatch(setModal(false));
      }}>
      </div>
      <ErrorModal message={errorMessage} />
      <ChangePassword state={passwordModalState} />
      <SuccessNotification message={successMessage} />
      <RouterProvider router={router} />
    </>
  );
};

export default App;
