import Login from "./Login";
import { Container, Row, Col } from "reactstrap"; //import the Reactstrap Components
import { useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { useEffect } from "react";
import user from "../Images/user.png";

const Profile = () => {
  const email = useSelector((state) => state.users.user.email);
  const name = useSelector((state) => state.users.user.name);

  const navigate = useNavigate();
  useEffect(() => {
    if (!email) {
      navigate("/login");
    }
  }, [email]);
  return (
    <div>
      <img src={user} className="userImage" />
      <p>
        name: {name}
        <br />
        <p>
          email: {email}
          <br />
        </p>
      </p>
    </div>
  );
};

export default Profile;
