import React from "react";
import one from "../assets/one.mp4";
import { IoLocationOutline } from "react-icons/io5";
import { FiMessageSquare } from "react-icons/fi";
import { FiFileText } from "react-icons/fi";
import { LuEye } from "react-icons/lu";
function One() {
  return (
    <div className="h-screen relative flex items-center ">
      <div className="flex justify-center items-center w-full ">
        <video
          src={one}
          type="video/mp4"
          controls
          autoPlay
          loop
          muted
          className="w-[1200px] h-[750px]"
        />
      </div>
      <div className="absolute left-7 bottom-28 ">
        <div className="font-bold text-2xl text-white">Kamil Kuzmiak</div>
        <div className="text-gray-300">@kamilkuzmaiakvideography</div>
        <div className="text-gray-300 pt-1">No description available</div>
        <div className="flex text-white items-center gap-2 font-normal pt-2">
          <IoLocationOutline /> <span className="">London</span>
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
export default One;

// import React, { useRef, useState } from "react";
// import one from "../assets/one.mp4";
// import { IoLocationOutline } from "react-icons/io5";
// import { FiMessageSquare, FiFileText } from "react-icons/fi";
// import { LuEye } from "react-icons/lu";
// import { BsPlayFill, BsPauseFill, BsFillSkipStartFill, BsFillSkipEndFill } from "react-icons/bs";

// function One() {
//   const videoRef = useRef(null);
//   const [isPlaying, setIsPlaying] = useState(false);
//   const [hovered, setHovered] = useState(false);

//   const togglePlay = () => {
//     if (!videoRef.current) return;
//     if (videoRef.current.paused) {
//       videoRef.current.play();
//       setIsPlaying(true);
//     } else {
//       videoRef.current.pause();
//       setIsPlaying(false);
//     }
//   };

//   return (
//     <div
//       className="relative h-screen w-full bg-black flex justify-center items-center overflow-hidden"
//       onMouseEnter={() => setHovered(true)}
//       onMouseLeave={() => setHovered(false)}
//     >
//       {/* Video Container with side padding */}
//       <div className="relative h-full flex justify-center">
//         <video
//           ref={videoRef}
//           src={one}
//           type="video/mp4"
//           className="w-full h-full object-cover"
//         />

//         {/* Overlay Gradient */}
//         <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent"></div>

//         {/* Bottom Info Section */}
//         <div className="absolute left-10 bottom-24 text-white font-Arimo z-10">
//           <h1 className="text-3xl font-bold">Kamil Kuzmiak</h1>
//           <p className="text-gray-300">@kamilkuzmaiakvideography</p>
//           <p className="text-gray-400 mt-1">No description available</p>

//           <div className="flex items-center gap-2 text-sm text-gray-200 mt-2">
//             <IoLocationOutline className="text-lg" />
//             <span>London</span>
//           </div>

//           <div className="flex gap-2 mt-3">
//             {["Product", "Fashion", "Music Video"].map((tag) => (
//               <button
//                 key={tag}
//                 className="text-sm px-3 py-1 rounded-full bg-white/10 border border-white/30 hover:bg-white/20 transition"
//               >
//                 {tag}
//               </button>
//             ))}
//           </div>

//           <div className="mt-5 text-gray-200">
//             Starting from{" "}
//             <span className="text-lg text-white font-semibold">$500</span>
//           </div>

//           <div className="flex gap-3 mt-5">
//             <button className="flex items-center gap-2 px-5 py-2 bg-yellow-400 text-black font-medium rounded-md hover:bg-yellow-300 transition">
//               <FiMessageSquare />
//               Message
//             </button>
//             <button className="flex items-center gap-2 px-5 py-2 bg-blue-700 text-white font-medium rounded-md hover:bg-blue-600 transition">
//               <FiFileText />
//               Send Brief
//             </button>
//             <button className="flex items-center gap-2 px-5 py-2 bg-white text-black font-medium rounded-md hover:bg-gray-200 transition">
//               <LuEye />
//               View Profile
//             </button>
//           </div>
//         </div>

//         {/* Custom Bottom Controller */}
//       </div>
//               <div
//           className={`absolute bottom-0 left-0 w-full p-4 bg-black/60 backdrop-blur-md flex justify-center gap-6 items-center transition-opacity duration-300 ${
//             hovered ? "opacity-100" : "opacity-0"
//           }`}
//         >
//           <button
//             onClick={() => {
//               if (videoRef.current) videoRef.current.currentTime = 0;
//             }}
//             className="text-white text-2xl hover:text-gray-300 transition"
//           >
//             <BsFillSkipStartFill />
//           </button>

//           <button
//             onClick={togglePlay}
//             className="text-white text-3xl hover:text-gray-300 transition"
//           >
//             {isPlaying ? <BsPauseFill /> : <BsPlayFill />}
//           </button>

//           <button
//             onClick={() => {
//               if (videoRef.current) videoRef.current.currentTime = videoRef.current.duration;
//             }}
//             className="text-white text-2xl hover:text-gray-300 transition"
//           >
//             <BsFillSkipEndFill />
//           </button>

//           {/* Optional: Progress bar */}
//           <input
//             type="range"
//             min="0"
//             max={videoRef.current?.duration || 0}
//             value={videoRef.current?.currentTime || 0}
//             onChange={(e) => {
//               if (videoRef.current) videoRef.current.currentTime = e.target.value;
//             }}
//             className="w-full h-1 rounded-full accent-yellow-400"
//           />
//         </div>
//     </div>
//   );
// }

// export default One;
