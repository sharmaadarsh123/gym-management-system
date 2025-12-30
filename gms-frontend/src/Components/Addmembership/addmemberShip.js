import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { toast, ToastContainer } from 'react-toastify';

const AddmemberShip = ({ handleClose }) => {

  const [inputField, setInputField] = useState({
    months: "",
    price: ""
  });

  const [membership, setMembership] = useState([]);

  // ================= INPUT CHANGE =================
  const handleOnChange = (event, name) => {
    setInputField({
      ...inputField,
      [name]: event.target.value
    });
  };

  // ================= FETCH MEMBERSHIP =================
  const fetchMembership = async () => {
    try {
      const res = await axios.get(
        'http://localhost:4000/plans/get-membership',
        { withCredentials: true }
      );

      setMembership(res.data.membership || []);
    } catch (err) {
      console.log(err);
      toast.error("Failed to load membership plans");
    }
  };

  useEffect(() => {
    fetchMembership();
  }, []);

  // ================= ADD MEMBERSHIP =================
  const handleAddmembership = async () => {

    if (!inputField.months || !inputField.price) {
      toast.error("Please enter months and price");
      return;
    }

    try {
      const res = await axios.post(
        'http://localhost:4000/plans/add-membership', // ✅ spelling fixed
        inputField,
        { withCredentials: true } // ✅ spelling fixed
      );

      toast.success(res.data.message || "Membership Added");

      setInputField({ months: "", price: "" });
      fetchMembership();

      if (handleClose) handleClose();

    } catch (err) {
      console.log(err);
      toast.error("Something went wrong while adding membership");
    }
  };

  // ================= UI =================
  return (
    <div className="text-black">

      {/* EXISTING MEMBERSHIP LIST */}
      <div className="flex flex-wrap gap-5 mb-5">
        {membership.map((item) => (
          <div
            key={item._id}
            className="text-lg bg-slate-900 text-white border-2 p-3 rounded-lg"
          >
            <div>{item.months} Month Membership</div>
            <div>Rs {item.price}</div>
          </div>
        ))}
      </div>

      <hr className="mt-5 mb-5" />

      {/* ADD MEMBERSHIP */}
      <div className="flex gap-5 items-center">

        <input
          value={inputField.months}
          onChange={(e) => handleOnChange(e, "months")}
          className="border-2 rounded-lg text-lg w-1/3 p-2"
          type="number"
          placeholder="Add No. of Months"
        />

        <input
          value={inputField.price}
          onChange={(e) => handleOnChange(e, "price")}
          className="border-2 rounded-lg text-lg w-1/3 p-2"
          type="number"
          placeholder="Add Price"
        />

        <div
          onClick={handleAddmembership}
          className="text-lg border-2 px-4 py-2 rounded-xl cursor-pointer hover:bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500"
        >
          Add +
        </div>

      </div>

      <ToastContainer />
    </div>
  );
};

export default AddmemberShip;
