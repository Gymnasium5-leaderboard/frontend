import { useDispatch } from "react-redux";
import './LoginButton.css'
import { setModal } from "../../../state/Slices/authModalSlice";

const Support = () => {

  const dispatch = useDispatch()
  return (
    <article className="login">
      <button className="login__button" onClick={() => {
        dispatch(setModal(true))
      }}>Админ</button>
    </article>
  );
};

export default Support;
