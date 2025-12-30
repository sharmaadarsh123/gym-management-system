import React, { useState } from 'react';
import Loader from '../Loader/loader';
import axios from 'axios';
import { ToastContainer, toast } from 'react-toastify';

const ForgotPassword = () => {
  const [emailSubmit, setEmailSubmit] = useState(false);
  const [otpValidate, setOtpValidate] = useState(false);
  const [loading, setLoading] = useState(false);
  const [buttonText, setButtonText] = useState("Submit Your Email");

  const [inputField, setInputField] = useState({
    email: '',
    otp: '',
    newPassword: ''
  });

  // ================= Handle Submit =================
  const handleSubmit = () => {
    if (!emailSubmit) {
      sendOtp();
    } else if (emailSubmit && !otpValidate) {
      verifyOTP();
    } else {
      changePassword();
    }
  };

  // ================= Send OTP =================
  const sendOtp = async () => {
    try {
      setLoading(true);
      const res = await axios.post(
        'http://localhost:4000/auth/reset-password/sendOtp',
        { email: inputField.email }
      );

      setEmailSubmit(true);
      setButtonText("Submit OTP");
      toast.success(res.data.message);
    } catch (err) {
      toast.error("Failed to send OTP");
    } finally {
      setLoading(false);
    }
  };

  // ================= Verify OTP =================
  const verifyOTP = async () => {
    try {
      setLoading(true);
      const res = await axios.post(
        'http://localhost:4000/auth/reset-password/checkOtp',
        { email: inputField.email, otp: inputField.otp }
      );

      setOtpValidate(true);
      setButtonText("Change Password");
      toast.success(res.data.message);
    } catch (err) {
      toast.error("Invalid OTP");
    } finally {
      setLoading(false);
    }
  };

  // ================= Change Password =================
  const changePassword = async () => {
    try {
      setLoading(true);
      const res = await axios.post(
        'http://localhost:4000/auth/reset-password',
        { email: inputField.email, newPassword: inputField.newPassword }
      );

      toast.success("Password changed successfully");
    } catch (err) {
      toast.error("Failed to reset password");
    } finally {
      setLoading(false);
    }
  };

  // ================= Handle Input =================
  const handleOnChange = (event, name) => {
    setInputField({ ...inputField, [name]: event.target.value });
  };

  return (
    <div className="w-full p-5">
      {/* EMAIL */}
      <div className="mb-5">
        <div>Enter Your Email</div>
        <input
          type="email"
          value={inputField.email}
          onChange={(e) => handleOnChange(e, "email")}
          className="w-1/2 p-2 rounded-lg border-2"
          placeholder="Enter Email"
        />
      </div>

      {/* OTP */}
      {emailSubmit && (
        <div className="mb-5">
          <div>Enter OTP</div>
          <input
            type="text"
            value={inputField.otp}
            onChange={(e) => handleOnChange(e, "otp")}
            className="w-1/2 p-2 rounded-lg border-2"
            placeholder="Enter OTP"
          />
        </div>
      )}

      {/* NEW PASSWORD */}
      {otpValidate && (
        <div className="mb-5">
          <div>Enter New Password</div>
          <input
            type="password"
            value={inputField.newPassword}
            onChange={(e) => handleOnChange(e, "newPassword")}
            className="w-1/2 p-2 rounded-lg border-2"
            placeholder="Enter New Password"
          />
        </div>
      )}

      {/* BUTTON */}
      <div
        onClick={handleSubmit}
        className="bg-slate-800 text-white w-1/2 p-3 rounded-lg text-center font-semibold cursor-pointer hover:bg-slate-700"
      >
        {buttonText}
      </div>

      {loading && <Loader />}
      <ToastContainer />
    </div>
  );
};

export default ForgotPassword;
