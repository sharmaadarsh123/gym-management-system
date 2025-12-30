import React, { useState, useEffect } from "react";
import axios from "axios";
import Stack from "@mui/material/Stack";
import LinearProgress from "@mui/material/LinearProgress";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const DEFAULT_IMAGE =
  "https://th.bing.com/th/id/OIP.gj6t3grz5no6UZ03uIluiwHaHa?rs=1&pid=ImgDetMain";

const Addmembers = () => {
  const [inputField, setInputField] = useState({
    name: "",
    mobileNo: "",
    address: "",
    membership: "",
    profilePic: DEFAULT_IMAGE,
    joiningDate: "",
  });

  const [membershipList, setMembershipList] = useState([]);
  const [selectedOption, setSelectedOption] = useState("");
  const [imageLoader, setImageLoader] = useState(false);

  // ================= IMAGE UPLOAD =================
  const uploadImage = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    setImageLoader(true);

    const data = new FormData();
    data.append("file", file);
    data.append("upload_preset", "gym-management");

    try {
      const res = await axios.post(
        "https://api.cloudinary.com/v1_1/dhahjffqx/image/upload",
        data
      );

      // ✅ IMPORTANT
      setInputField((prev) => ({
        ...prev,
        profilePic: res.data.secure_url,
      }));

      toast.success("Image uploaded");
    } catch (err) {
      console.log(err);
      toast.error("Image upload failed");
    } finally {
      setImageLoader(false);
    }
  };

  // ================= FETCH MEMBERSHIP =================
  const fetchMembership = async () => {
    try {
      const res = await axios.get(
        "http://localhost:4000/plans/get-membership",
        { withCredentials: true }
      );

      // ✅ FIXED KEY
      setMembershipList(res.data.memberships);

    } catch (err) {
      console.log(err);
      toast.error("Failed to load membership plans");
    }
  };

  useEffect(() => {
    fetchMembership();
  }, []);

  // ================= SELECT =================
  const handleOnChangeSelect = (e) => {
    const value = e.target.value;

    setSelectedOption(value);
    setInputField((prev) => ({
      ...prev,
      membership: value,
    }));
  };

  // ================= REGISTER =================
  const handleRegisterButton = async () => {
    if (
      !inputField.name ||
      !inputField.mobileNo ||
      !inputField.joiningDate ||
      !inputField.membership
    ) {
      toast.error("Please fill all required fields");
      return;
    }

    try {
      await axios.post(
        "http://localhost:4000/members/register-member",
        inputField,
        { withCredentials: true }
      );

      toast.success("Member added successfully");

      setInputField({
        name: "",
        mobileNo: "",
        address: "",
        membership: "",
        profilePic: DEFAULT_IMAGE,
        joiningDate: "",
      });

      setSelectedOption("");
    } catch (err) {
      console.log(err.response?.data);
      toast.error("Failed to register member");
    }
  };

  return (
    <div className="text-black">
      <div className="grid gap-5 grid-cols-2 text-lg">

        <input
          type="text"
          placeholder="Name"
          value={inputField.name}
          onChange={(e) =>
            setInputField({ ...inputField, name: e.target.value })
          }
          className="border-2 w-[90%] h-12 px-3 rounded-md"
        />

        <input
          type="text"
          placeholder="Mobile No"
          value={inputField.mobileNo}
          onChange={(e) =>
            setInputField({ ...inputField, mobileNo: e.target.value })
          }
          className="border-2 w-[90%] h-12 px-3 rounded-md"
        />

        <input
          type="text"
          placeholder="Address"
          value={inputField.address}
          onChange={(e) =>
            setInputField({ ...inputField, address: e.target.value })
          }
          className="border-2 w-[90%] h-12 px-3 rounded-md"
        />

        <input
          type="date"
          value={inputField.joiningDate}
          onChange={(e) =>
            setInputField({ ...inputField, joiningDate: e.target.value })
          }
          className="border-2 w-[90%] h-12 px-3 rounded-md"
        />

        {/* ✅ MEMBERSHIP DROPDOWN */}
        <select
          value={selectedOption}
          onChange={handleOnChangeSelect}
          className="border-2 w-[90%] h-12 px-3 rounded-md"
        >
          <option value="">Select Membership</option>
          {membershipList.map((item) => (
            <option key={item._id} value={item._id}>
              {item.months} Months - ₹{item.price}
            </option>
          ))}
        </select>

        <input type="file" onChange={uploadImage} />

        <img
          src={inputField.profilePic}
          alt="profile"
          className="w-32 h-32 rounded-full"
        />

        {imageLoader && (
          <Stack sx={{ width: "100%" }}>
            <LinearProgress color="secondary" />
          </Stack>
        )}

        <div
          onClick={handleRegisterButton}
          className="p-3 w-28 text-lg h-14 text-center bg-slate-900 text-white rounded-xl cursor-pointer hover:bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500"
        >
          Register
        </div>

        <ToastContainer />
      </div>
    </div>
  );
};

export default Addmembers;
