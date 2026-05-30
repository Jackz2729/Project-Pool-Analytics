import { useState } from "react";
import toast from "react-hot-toast";
import "./VerifyPage.css";
import { useNavigate } from "react-router-dom";

function VerifyPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [step, setStep] = useState(1);
  const [otp, setOtp] = useState("");
  const navigate = useNavigate();

  const sendOTP = async () => {

    if (!name.trim()) {
      toast.error(
        "Please enter your name"
      );
      return;
    }

    const emailRegex =
      /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (
      !emailRegex.test(email)
    ) {
      toast.error(
        "Please enter a valid email address"
      );
      return;
    }

    try {

      const res = await fetch(
        "http://localhost:5000/api/otp/send",
        {
          method: "POST",
          headers: {
            "Content-Type":
              "application/json"
          },
          body: JSON.stringify({
            name,
            email
          })
        }
      );

      const data =
        await res.json();

      if (data.success) {

        toast.success(
          "OTP Sent"
        );

        setStep(2);

      } else {

        toast.error(
          data.message
        );

      }

    } catch {

      toast.error(
        "Server Error"
      );

    }

  };

  const verifyOTP = async () => {
    try {
      const res = await fetch(
        "http://localhost:5000/api/otp/verify",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify({
            email,
            otp
          })
        }
      );

      const data = await res.json();

      if (data.success) {
        toast.success("OTP Verified");

        localStorage.setItem(
          "verified_email",
          email
        );

        localStorage.setItem(
          "verified_name",
          name
        );

        navigate("/submit");
      } else {
        toast.error(data.message);
      }
    } catch {
      toast.error("Server Error");
    }
  };

  return (
    <div className="verify-page">
      <div className="verify-card">
        <h1>Verify Student Email</h1>

        {step === 1 && (
          <>
            <input
              type="text"
              placeholder="Student Name"
              value={name}
              onChange={(e) =>
                setName(e.target.value)
              }
            />

            {/* <input
      type="email"
      placeholder="Email"
      value={email}
      onChange={(e) =>
        setEmail(e.target.value)
      }
    /> */}
            <input
              type="email"
              value={email}
              onChange={(e) =>
                setEmail(
                  e.target.value
                )
              }
              placeholder="Email"
            />

            <button onClick={sendOTP}>
              Send OTP
            </button>
          </>
        )}

        {step === 2 && (
          <>
            <input
              type="text"
              placeholder="Enter OTP"
              value={otp}
              onChange={(e) =>
                setOtp(e.target.value)
              }
            />

            <button onClick={verifyOTP}>
              Verify OTP
            </button>
          </>
        )}
      </div>
    </div>
  );
}

export default VerifyPage;