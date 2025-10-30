import React from "react";
import four from "../assets/four.mp4";
import { IoLocationOutline } from "react-icons/io5";
import { FiMessageSquare } from "react-icons/fi";
import { FiFileText } from "react-icons/fi";
import { LuEye } from "react-icons/lu";

function Four() {
  return (
    <div className="h-screen   relative flex items-center">
      <div className="flex justify-center items-center w-full pb-2 ">
        <video
          src={four}
          type="video/mp4"
          controls
          autoPlay
          loop
          muted
          className=" h-[740px]"
        />
      </div>
      <div className="absolute left-7 bottom-28 ">
        <div className="font-bold text-2xl text-white">Kamil Kuzmiak</div>
        <div className="text-gray-300">@kamilkuzmaiakvideography</div>
        <div className="text-gray-300 pt-1">No description available</div>
        <div className="flex text-white items-center gap-2 font-normal pt-2">
          <IoLocationOutline />
          <span className="">London</span>
        </div>
        <div className="flex gap-2 pt-2">
          <div className="">
            <button className="text-white bg-stone-600 font-medium px-3 py-1 rounded-2xl border border-stone-300 hover:bg-gray-300">
              Product
            </button>
          </div>
          <div className="">
            <button className="text-white bg-stone-600 font-medium px-3 py-1 rounded-2xl border border-stone-300 hover:bg-gray-300">
              Fashion
            </button>
          </div>
          <div className="">
            <button className="text-white bg-stone-600 font-medium px-3 py-1 rounded-2xl border border-stone-300 hover:bg-gray-300">
              Music Video
            </button>
          </div>
        </div>
        <div className="text-white pt-4">
          Starting from <span className="text-lg font-medium">$500</span>
        </div>
        <div className="flex gap-2 pt-3">
          <div>
            <button className="text-black bg-yellow-400 flex items-center gap-2 px-5 py-2 rounded-md">
              <FiMessageSquare />
              <span className="font-medium">Message</span>
            </button>
          </div>
          <div>
            <button className="text-white bg-blue-700 flex items-center gap-2 px-5 py-2 rounded-md">
              <FiFileText />
              <span className="font-medium">Send Brief</span>
            </button>
          </div>
          <div>
            <button className="text-black bg-white flex items-center gap-2 px-5 py-2 rounded-md">
              <LuEye />
              <span className="font-medium">View Profile</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Four;
