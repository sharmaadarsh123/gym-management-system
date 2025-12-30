import React, { useState, useEffect } from 'react';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import { useNavigate, useParams } from 'react-router-dom';
import Switch from 'react-switch';
import axios from 'axios';
import { ToastContainer, toast } from 'react-toastify';

const MemberDetail = () => {
  const [status, setStatus] = useState("Pending");
  const [renew, setRenew] = useState(false);
  const [memberships, setMemberships] = useState([]);
  const [data, setData] = useState(null);
  const [planMember, setPlanMember] = useState("");

  const navigate = useNavigate();
  const { id } = useParams();

  useEffect(() => {
    fetchMember();
    fetchMemberships();
  }, []);

  // ================= Fetch Member =================
  const fetchMember = async () => {
    try {
      const res = await axios.get(
        `http://localhost:4000/members/get-member/${id}`,
        { withCredentials: true }
      );
      setData(res.data.member);
      setStatus(res.data.member.status);
    } catch (err) {
      toast.error("Failed to fetch member");
    }
  };

  // ================= Fetch Membership Plans =================
  const fetchMemberships = async () => {
    try {
      const res = await axios.get(
        "http://localhost:4000/plans/get-membership",
        { withCredentials: true }
      );
      setMemberships(res.data.memberships);
      if (res.data.memberships.length > 0) {
        setPlanMember(res.data.memberships[0]._id);
      }
    } catch (err) {
      toast.error("Failed to load memberships");
    }
  };

  // ================= Status Toggle =================
  const handleSwitchBtn = async () => {
    const newStatus = status === "Active" ? "Pending" : "Active";

    try {
      await axios.post(
        `http://localhost:4000/members/change-status/${id}`,
        { status: newStatus },
        { withCredentials: true }
      );
      setStatus(newStatus);
      toast.success("Status updated");
    } catch (err) {
      toast.error("Status update failed");
    }
  };

  // ================= Renew =================
  const handleRenewSaveBtn = async () => {
    try {
      const res = await axios.put(
        `http://localhost:4000/members/update-member-plan/${id}`,
        { membership: planMember },
        { withCredentials: true }
      );
      setData(res.data.member);
      toast.success("Membership renewed");
      setRenew(false);
    } catch (err) {
      toast.error("Renew failed");
    }
  };

  // ================= Date Check =================
  const isDateInPast = (date) => {
    return new Date(date) < new Date();
  };

  if (!data) return <div className="p-5">Loading...</div>;

  return (
    <div className="w-3/4 text-black p-5">
      <div
        onClick={() => navigate(-1)}
        className="border-2 w-fit text-xl text-white p-2 rounded-xl bg-slate-900 cursor-pointer"
      >
        <ArrowBackIcon /> Go Back
      </div>

      <div className="mt-10 flex gap-10">
        <div className="w-1/3">
          <img
            src={data.profilePic}
            alt="member"
            className="w-full rounded"
          />
        </div>

        <div className="w-2/3 text-xl space-y-3">
          <div><b>Name:</b> {data.name}</div>
          <div><b>Mobile:</b> {data.mobile}</div>
          <div><b>Address:</b> {data.address}</div>
          <div><b>Plan:</b> {data.membershipPlan}</div>
          <div><b>Joined:</b> {data.createdAt?.slice(0, 10)}</div>
          <div><b>Next Bill:</b> {data.nextBillDate?.slice(0, 10)}</div>

          <div className="flex items-center gap-4">
            <b>Status:</b>
            <Switch
              checked={status === "Active"}
              onChange={handleSwitchBtn}
              onColor="#6366F1"
            />
          </div>

          {isDateInPast(data.nextBillDate) && status === "Active" && (
            <>
              <button
                onClick={() => setRenew(!renew)}
                className="mt-4 p-3 border rounded bg-indigo-600 text-white"
              >
                Renew
              </button>

              {renew && (
                <div className="mt-4 bg-slate-100 p-4 rounded">
                  <select
                    className="w-full p-2 border rounded"
                    value={planMember}
                    onChange={(e) => setPlanMember(e.target.value)}
                  >
                    {memberships.map((m) => (
                      <option key={m._id} value={m._id}>
                        {m.name}
                      </option>
                    ))}
                  </select>

                  <button
                    onClick={handleRenewSaveBtn}
                    className="mt-3 w-full p-2 bg-green-600 text-white rounded"
                  >
                    Save
                  </button>
                </div>
              )}
            </>
          )}
        </div>
      </div>

      <ToastContainer />
    </div>
  );
};

export default MemberDetail;
