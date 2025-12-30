import React from 'react';
import CircleIcon from '@mui/icons-material/Circle';
import { Link } from 'react-router-dom';

const MemberCard = ({ member }) => {
  return (
    <Link
      to={`/member/${member?._id}`}
      className="bg-white rounded-lg p-3 hover:bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 hover:text-white cursor-pointer"
    >
      <div className="w-28 h-28 flex justify-center relative items-center border-2 p-1 mx-auto rounded-full">
        <img
          className="w-full h-full rounded-full object-cover"
          src={member?.profilePic || "/default-avatar.png"}
          alt="Profile"
        />

        <CircleIcon
          className="absolute top-0 left-0"
          sx={{ color: member?.status === "Active" ? "greenyellow" : "red" }}
        />
      </div>

      <div className="mx-auto mt-2 text-center font-mono">
        <div className="text-xl font-bold">{member?.name}</div>

        <div className="text-sm">{member?.mobileNo}</div>

        <div className="text-sm mt-1">
          Next Bill Date :
          {member?.nextBillDate
            ? member.nextBillDate.slice(0, 10).split('-').reverse().join('-')
            : " N/A"}
        </div>
      </div>
    </Link>
  );
};

export default MemberCard;
