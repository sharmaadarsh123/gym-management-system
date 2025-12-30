import React, { useState, useEffect } from 'react';
import FitnessCenterIcon from '@mui/icons-material/FitnessCenter';
import AddIcon from '@mui/icons-material/Add';
import { Link } from 'react-router-dom';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import SearchIcon from '@mui/icons-material/Search';
import ChevronLeftIcon from '@mui/icons-material/ChevronLeft';
import ChevronRightIcon from '@mui/icons-material/ChevronRight';

import Modal from '../../Components/Modal/modal';
import MemberCard from '../../Components/MemberCard/memberCard';
import AddmemberShip from '../../Components/Addmembership/addmemberShip';
import Addmembers from '../../Components/Addmembers/addmembers';

import axios from 'axios';
import { ToastContainer, toast } from 'react-toastify';

const LIMIT = 9;

const Member = () => {
  const [addMembership, setAddmemberShip] = useState(false);
  const [addMember, setAddmember] = useState(false);
  const [members, setMembers] = useState([]);

  const [currentPage, setCurrentPage] = useState(1);
  const [totalMembers, setTotalMembers] = useState(0);
  const [totalPages, setTotalPages] = useState(0);

  const [search, setSearch] = useState('');
  const [isSearchModeOn, setIsSearchModeOn] = useState(false);

  useEffect(() => {
    fetchMembers(0);
  }, []);

  // ================= FETCH MEMBERS =================
  const fetchMembers = async (skip) => {
    try {
      const res = await axios.get(
        `http://localhost:4000/members/all-member?skip=${skip}&limit=${LIMIT}`,
        { withCredentials: true }
      );


      console.log('The response value is:', res?.data)
      setMembers(res.data.members);
      setTotalMembers(res.data.totalMembers);

      const total = Number(res.data.totalMember) || 0;

      const pages =
        total === 0
          ? 1
          : Math.ceil(total / LIMIT);

      setTotalPages(pages > 5 ? 5 : pages);

    } catch (err) {
      toast.error('Failed to load members');
    }
  };

  // ================= PAGINATION =================
  const handlePrev = () => {
    if (currentPage > 1) {
      const page = currentPage - 1;
      setCurrentPage(page);
      fetchMembers((page - 1) * LIMIT);
    }
  };

  const handleNext = () => {
    if (currentPage < totalPages) {
      const page = currentPage + 1;
      setCurrentPage(page);
      fetchMembers((page - 1) * LIMIT);
    }
  };

  // ================= SEARCH =================
  const handleSearchData = async () => {
    if (!search.trim()) {
      toast.error('Please enter search value');
      return;
    }

    try {
      setIsSearchModeOn(true);
      const res = await axios.get(
        `http://localhost:4000/members/search-member?search=${search}`,
        { withCredentials: true }
      );

      setMembers(res.data.members);
      setTotalMembers(res.data.totalMembers);
    } catch (err) {
      toast.error('Search failed');
    }
  };

  const resetSearch = () => {
    setSearch('');
    setIsSearchModeOn(false);
    setCurrentPage(1);
    fetchMembers(0);
  };

  return (
    <div className="text-black p-5 w-3/4 h-screen">
      {/* HEADER */}
      <div className="bg-slate-900 flex justify-between text-white rounded-lg p-3">
        <div
          className="border-2 px-3 py-1 rounded-2xl cursor-pointer hover:bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500"
          onClick={() => setAddmember(true)}
        >
          Add Member <FitnessCenterIcon />
        </div>

        <div
          className="border-2 px-3 py-1 rounded-2xl cursor-pointer hover:bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500"
          onClick={() => setAddmemberShip(true)}
        >
          Membership <AddIcon />
        </div>
      </div>

      <Link to="/dashboard" className="block mt-2">
        <ArrowBackIcon /> Back to Dashboard
      </Link>

      {/* SEARCH */}
      <div className="mt-5 w-1/2 flex gap-2">
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="border-2 w-full p-2 rounded-lg"
          placeholder="Search by Name or Mobile"
        />
        <div
          onClick={handleSearchData}
          className="bg-slate-900 p-3 text-white rounded-lg cursor-pointer"
        >
          <SearchIcon />
        </div>

        {isSearchModeOn && (
          <button onClick={resetSearch} className="border-2 px-3 rounded">
            Reset
          </button>
        )}
      </div>

      {/* INFO + PAGINATION */}
      <div className="mt-5 flex justify-between text-lg">
        <div>Total Members: {totalMembers}</div>

        {!isSearchModeOn && (
          <div className="flex gap-3">
            <button
              disabled={currentPage === 1}
              onClick={handlePrev}
              className="border-2 p-1"
            >
              <ChevronLeftIcon />
            </button>
            <span>
              Page {currentPage} / {totalPages}
            </span>
            <button
              disabled={currentPage === totalPages}
              onClick={handleNext}
              className="border-2 p-1"
            >
              <ChevronRightIcon />
            </button>
          </div>
        )}
      </div>

      {/* MEMBER LIST */}
      <div className="bg-slate-100 p-5 mt-5 rounded-lg grid grid-cols-3 gap-3 h-[65%] overflow-y-auto">
        {members?.map((member) => (
          <MemberCard key={member._id} member={member} />
        ))}
      </div>

      {/* MODALS */}
      {addMembership && (
        <Modal
          header="Add Membership"
          handleClose={() => setAddmemberShip(false)}
          content={<AddmemberShip />}
        />
      )}

      {addMember && (
        <Modal
          header="Add New Member"
          handleClose={() => setAddmember(false)}
          content={<Addmembers />}
        />
      )}

      <ToastContainer />
    </div>
  );
};

export default Member;
