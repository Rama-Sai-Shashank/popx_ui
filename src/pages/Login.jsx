import { useNavigate } from "react-router-dom";
import Input from "../components/Input";
import Button from "../components/Button";

export default function Login() {
  const navigate = useNavigate();

  return (
    <div className="container">
      <div className="card">
        <h2>Signin to your PopX account</h2>
        <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit.</p>

        <Input type="email" placeholder="Email address" />
        <Input type="password" placeholder="Password" />

        <Button text="Login" onClick={() => navigate("/profile")} />
      </div>
    </div>
  );
}
