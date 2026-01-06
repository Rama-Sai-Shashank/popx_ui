import { useNavigate } from "react-router-dom";
import Input from "../components/Input";
import Button from "../components/Button";

export default function Signup() {
  const navigate = useNavigate();

  return (
    <div className="container">
      <div className="card">
        <h2>Create your PopX account</h2>

        <Input placeholder="Full Name*" />
        <Input placeholder="Phone number*" />
        <Input placeholder="Email address*" />
        <Input type="password" placeholder="Password*" />
        <Input placeholder="Company name" />

        <p>Are you an Agency?</p>

<div className="agency-group">
  <div className="agency-options">
    <label>
      <input type="radio" name="agency" /> Yes
    </label>
    <label>
      <input type="radio" name="agency" /> No
    </label>
  </div>
</div>


        <br /><br />

        <Button text="Create Account" onClick={() => navigate("/profile")} />
      </div>
    </div>
  );
}
