import React, { useRef, useState, useEffect } from "react";
import * as XLSX from "xlsx";
import { saveAs } from "file-saver";
import { FaArrowLeft } from "react-icons/fa";
import { useNavigate } from "react-router-dom";

const UploadVideo = () => {
  // --- States ---
  const [videofile, setVideofile] = useState(null);
  const [videoName, setVideoName] = useState("");
  const [tool, setTool] = useState("pen");
  const [color, setColor] = useState("#ff0000");
  const [drawMode, setDrawMode] = useState(false);
  const [drawings, setDrawings] = useState([]);
  const [tags, setTags] = useState([]);
  const [currentTag, setCurrentTag] = useState("");
  const [zoom, setZoom] = useState(1);
  const [offset, setOffset] = useState({ x: 0, y: 0 });
  const [isPanning, setIsPanning] = useState(false);
  const [playbackRate, setPlaybackRate] = useState(1);
  const navigate = useNavigate();

  // --- Refs ---
  const videoRef = useRef(null);
  const canvasRef = useRef(null);
  const isDrawingRef = useRef(false);
  const startRef = useRef({ x: 0, y: 0 });
   const startPanRef = useRef({ x: 0, y: 0 });

  // video speed
  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.playbackRate = playbackRate;
    }
  }, [playbackRate]);

  // --- Upload video ---
  const handleFileChange = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const url = URL.createObjectURL(file);
    if (file.type.startsWith("video/")) {
      setVideofile(url);
      setVideoName(file.name);
      setDrawings([]);
      setTags([]);
      setZoom(1);
      setOffset({ x: 0, y: 0 });
    }
    e.target.value = "";
  };

  // --- Zoom Controls ---
  const handleZoom = (dir) => {
    setZoom((prev) => {
      let next = dir === "in" ? prev * 1.25 : prev / 1.25;
      if (next > 4) next = 4;
      if (next < 0.5) next = 0.5;
      return next;
    });
  };

  // --- Panning Controls ---
  const handleMouseDown = (e) => {
    if (zoom === 1 || drawMode) return;
    setIsPanning(true);
    startPanRef.current = { x: e.clientX - offset.x, y: e.clientY - offset.y };
  };
  const handleMouseMove = (e) => {
    if (!isPanning) return;
    setOffset({
      x: e.clientX - startPanRef.current.x,
      y: e.clientY - startPanRef.current.y,
    });
  };
  const handleMouseUp = () => setIsPanning(false);

  // --- Resize canvas ---
  const resizeCanvasToVideo = () => {
    const video = videoRef.current;
    const canvas = canvasRef.current;
    if (!video || !canvas) return;
    canvas.width = video.clientWidth;
    canvas.height = video.clientHeight;
  };

  useEffect(() => {
    window.addEventListener("resize", resizeCanvasToVideo);
    return () => window.removeEventListener("resize", resizeCanvasToVideo);
  }, []);

  useEffect(() => {
    const v = videoRef.current;
    if (!v) return;
    const onMeta = () => setTimeout(resizeCanvasToVideo, 100);
    v.addEventListener("loadedmetadata", onMeta);
    return () => v.removeEventListener("loadedmetadata", onMeta);
  }, [videofile]);

  // --- Drawing logic ---
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d", { willReadFrequently: true });  // willReadFrequently: true is a hint for performance when reading pixels often

    const drawArrow = (fx, fy, tx, ty) => {
      const headlen = 12;  //headlen defines the length of the arrowhead
      const angle = Math.atan2(ty - fy, tx - fx);
      ctx.beginPath();  // starting a fresh shape.
      ctx.moveTo(fx, fy);  // moves the pen to the starting point
      ctx.lineTo(tx, ty);   // draws a straight line from the start point to the end point.
      ctx.lineTo(
        tx - headlen * Math.cos(angle - Math.PI / 6),
        ty - headlen * Math.sin(angle - Math.PI / 6)
      );
      ctx.moveTo(tx, ty);
      ctx.lineTo(
        tx - headlen * Math.cos(angle + Math.PI / 6),
        ty - headlen * Math.sin(angle + Math.PI / 6)
      );
      ctx.stroke();
    };

    const redrawCanvas = (time) => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      drawings.forEach((d) => {
        const elapsed = time - d.startTime;
        if (elapsed >= 0 && elapsed <= 2) {
          ctx.strokeStyle = d.color;
          ctx.lineWidth = 3;
          if (d.type === "rect") {
            const [x, y, w, h] = d.coords;
            ctx.strokeRect(x, y, w, h);
          } else if (d.type === "circle") {
            const [x, y, r] = d.coords;
            ctx.beginPath();
            ctx.arc(x, y, r, 0, Math.PI * 2);
            ctx.stroke();
          } else if (d.type === "arrow") {
            drawArrow(...d.coords);
          } else if (d.type === "pen") {
            ctx.beginPath();
            ctx.moveTo(d.points[0].x, d.points[0].y);
            for (let i = 1; i < d.points.length; i++) {
              ctx.lineTo(d.points[i].x, d.points[i].y);
            }
            ctx.stroke();
          }
        }
      });
    };

    const getPointer = (e) => {
      const rect = canvas.getBoundingClientRect();
      return {
        x: (e.clientX ?? e.touches[0].clientX) - rect.left,
        y: (e.clientY ?? e.touches[0].clientY) - rect.top,
      };
    };

    const onDown = (e) => {
      if (!drawMode) return;
      isDrawingRef.current = true;
      startRef.current = getPointer(e);
    };

    const onMove = (e) => {
      if (!isDrawingRef.current) return;
      const { x, y } = getPointer(e);
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      redrawCanvas(videoRef.current.currentTime);
      ctx.strokeStyle = color;
      ctx.lineWidth = 3;
      if (tool === "rect")
        ctx.strokeRect(
          startRef.current.x,
          startRef.current.y,
          x - startRef.current.x,
          y - startRef.current.y
        );
      else if (tool === "circle") {
        const dx = x - startRef.current.x,
          dy = y - startRef.current.y;
        const r = Math.sqrt(dx * dx + dy * dy);
        ctx.beginPath();
        ctx.arc(startRef.current.x, startRef.current.y, r, 0, Math.PI * 2);
        ctx.stroke();
      } else if (tool === "arrow") {
        drawArrow(startRef.current.x, startRef.current.y, x, y);
      } else if (tool === "pen") {
        ctx.beginPath();
        ctx.moveTo(startRef.current.x, startRef.current.y);
        ctx.lineTo(x, y);
        ctx.stroke();
      }
    };

    const onUp = (e) => {
      if (!isDrawingRef.current) return;
      isDrawingRef.current = false;
      const { x, y } = getPointer(e);
      const startTime = videoRef.current.currentTime;
      let d;
      if (tool === "rect")
        d = {
          type: "rect",
          coords: [
            startRef.current.x,
            startRef.current.y,
            x - startRef.current.x,
            y - startRef.current.y,
          ],
          color,
          startTime,
          duration: 2,
        };
      else if (tool === "circle") {
        const dx = x - startRef.current.x,
          dy = y - startRef.current.y;
        d = {
          type: "circle",
          coords: [
            startRef.current.x,
            startRef.current.y,
            Math.sqrt(dx * dx + dy * dy),
          ],
          color,
          startTime,
          duration: 2,
        };
      } else if (tool === "arrow")
        d = {
          type: "arrow",
          coords: [startRef.current.x, startRef.current.y, x, y],
          color,
          startTime,
          duration: 2,
        };
      else if (tool === "pen")
        d = {
          type: "pen",
          points: [
            { x: startRef.current.x, y: startRef.current.y },
            { x, y },
          ],
          color,
          startTime,
          duration: 2,
        };
      if (d) setDrawings((p) => [...p, d]);
    };

    const sync = () => redrawCanvas(videoRef.current.currentTime);
    canvas.addEventListener("pointerdown", onDown);
    window.addEventListener("pointermove", onMove);
    window.addEventListener("pointerup", onUp);
    videoRef.current.addEventListener("timeupdate", sync);
    return () => {
      canvas.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerup", onUp);
      videoRef.current.removeEventListener("timeupdate", sync);
    };
  }, [tool, color, drawMode, videofile, drawings]);

  // --- Tags ---
  const handleAddTag = () => {
    if (!videoRef.current || !currentTag.trim()) return;
    setTags((s) => [
      ...s,
      { label: currentTag.trim(), time: videoRef.current.currentTime },
    ]);
    setCurrentTag("");
  };
  const handleSeekTo = (t) => {
    if (videoRef.current) videoRef.current.currentTime = t;
  };
  const formatTime = (seconds) => {
    const m = Math.floor(seconds / 60);
    const s = Math.floor(seconds % 60)
      .toString()
      .padStart(2, "0");
    return `${m}:${s}`;
  };

  const handleExportToExcel = () => {
    if (!videofile) return alert("Upload a video first!");
    const data = [
      ["Video Name", videoName],
      [],
      ["Tag Label", "Time"],
      ...tags.map((t) => [t.label, formatTime(t.time)]),
    ];
    const ws = XLSX.utils.aoa_to_sheet(data);  // Converts data into a sheet ws
    const wb = XLSX.utils.book_new();    // Creates a workbook wb
    XLSX.utils.book_append_sheet(wb, ws, "Tagged Moments");
    const wbout = XLSX.write(wb, { bookType: "xlsx", type: "array" });
    const blob = new Blob([wbout], { type: "application/octet-stream" });
    saveAs(blob, `${videoName || "video"}-tags.xlsx`);
  };

  // --- Export video ---
  // const downloadAnnotatedVideo = async () => {
  //   const video = videoRef.current;
  //   const canvas = canvasRef.current;
  //   if (!video || !canvas) return alert("No video or canvas loaded to export!");

  //   const stream = new MediaStream([
  //     ...video.captureStream().getTracks(),
  //     ...canvas.captureStream().getTracks(),
  //   ]);
  //   const recorder = new MediaRecorder(stream, {
  //     mimeType: "video/webm; codecs=vp8",
  //   });
  //   const chunks = [];
  //   recorder.ondataavailable = (e) => e.data.size && chunks.push(e.data);
  //   recorder.onstop = () => {
  //     const blob = new Blob(chunks, { type: "video/webm" });
  //     const url = URL.createObjectURL(blob);
  //     const a = document.createElement("a");
  //     a.href = url;
  //     a.download = `${videoName || "exported_video"}.webm`;
  //     a.click();
  //     URL.revokeObjectURL(url);
  //   };
  //   recorder.start();
  //   await video.play();
  //   setTimeout(() => {
  //     recorder.stop();
  //     video.pause();
  //   }, video.duration * 1000);
  // };

//     const downloadAnnotatedVideo = async () => {
//   const video = videoRef.current;
//   const canvas = canvasRef.current;
//   if (!video || !canvas) {
//     alert("No video or canvas loaded!");
//     return;
//   }

//   try {
//     // Wait for metadata (video dimensions and duration)
//     if (video.readyState < 2) {
//       await new Promise((res) => {
//         video.onloadedmetadata = () => {
//           video.onloadedmetadata = null;
//           res();
//         };
//       });
//     }

//     // Create an offscreen render canvas same size as video
//     const renderCanvas = document.createElement("canvas");
//     const ctx = renderCanvas.getContext("2d");
//     renderCanvas.width = video.videoWidth;
//     renderCanvas.height = video.videoHeight;

//     // Select supported mimeType
//     const mimeType =
//       MediaRecorder.isTypeSupported("video/webm;codecs=vp9")
//         ? "video/webm;codecs=vp9"
//         : "video/webm;codecs=vp8";

//     const stream = renderCanvas.captureStream(30); // 30 FPS
//     const recorder = new MediaRecorder(stream, { mimeType });
//     const chunks = [];

//     recorder.ondataavailable = (e) => e.data.size && chunks.push(e.data);
//     recorder.onstop = () => {
//       const blob = new Blob(chunks, { type: "video/webm" });
//       const url = URL.createObjectURL(blob);
//       const a = document.createElement("a");
//       a.href = url;
//       a.download = `${videoName.replace(/\.[^/.]+$/, "") || "annotated_video"}.webm`;
//       a.click();
//       URL.revokeObjectURL(url);
//       alert("✅ Export complete!");
//     };

//     recorder.start(100);

//     // Reset video to start and mute it for smooth export
//     video.currentTime = 0;
//     video.muted = true;
//     video.play();

//     const fps = 30;
//     const frameDuration = 1000 / fps;

//     // Start drawing video + canvas frames
//     const drawFrame = () => {
//       if (video.ended || video.currentTime >= video.duration) {
//         recorder.stop();
//         return;
//       }

//       ctx.drawImage(video, 0, 0, renderCanvas.width, renderCanvas.height);
//       ctx.drawImage(canvas, 0, 0, renderCanvas.width, renderCanvas.height);

//       setTimeout(drawFrame, frameDuration);
//     };

//     drawFrame();
//   } catch (err) {
//     console.error("Export error:", err);
//     alert("Export failed: " + err.message);
//   }
// };

  const downloadAnnotatedVideo = async () => {
    const video = videoRef.current;
    const canvas = canvasRef.current;
    if (!video || !canvas) {
      alert("No video or canvas loaded!");
      return;
    }

    try {
      // Wait for metadata
      if (video.readyState < 2) {
        await new Promise((res) => {
          video.onloadedmetadata = () => {
            video.onloadedmetadata = null;
            res();
          };
        });
      }

      // Create render canvas (same as video source size)
      const renderCanvas = document.createElement("canvas");
      const ctx = renderCanvas.getContext("2d");
      renderCanvas.width = video.videoWidth;
      renderCanvas.height = video.videoHeight;

      // Get supported codec
      const mimeTypes = ["video/webm;codecs=vp9", "video/webm;codecs=vp8", "video/webm"];
      let mimeType = mimeTypes.find((t) => MediaRecorder.isTypeSupported(t));
      if (!mimeType) {
        alert("No supported video codec found in this browser.");
        return;
      }

      const outputStream = renderCanvas.captureStream(30); // 30 Fps
      const recorder = new MediaRecorder(outputStream, { mimeType });

      const chunks = [];
      recorder.ondataavailable = (e) => e.data.size && chunks.push(e.data);
      recorder.onstop = () => {
        const blob = new Blob(chunks, { type: "video/webm" });
        const url = URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = url;
        a.download = `${videoName.replace(/\.[^/.]+$/, "") || "annotated_video"}.webm`;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
      };

      recorder.onerror = () => alert("Recording failed. Try Chrome or Firefox.");

      recorder.start(100);

      // Reset and play
      video.currentTime = 0;
      await video.play();

      let animationId;
      const drawFrame = () => {
        if (video.paused || video.ended) {
          recorder.stop();
          cancelAnimationFrame(animationId);
          return;
        }

        ctx.drawImage(video, 0, 0, renderCanvas.width, renderCanvas.height);
        ctx.drawImage(canvas, 0, 0, renderCanvas.width, renderCanvas.height);

        animationId = requestAnimationFrame(drawFrame);
      };

      drawFrame();

      const onEnd = () => {
        video.removeEventListener("ended", onEnd);
        recorder.stop();
        video.pause();
      };
      video.addEventListener("ended", onEnd);
    } catch (err) {
      console.error("Export error:", err);
      alert("Error: " + err.message);
    }
  };



  // --- UI ---
  return (
    <div className="min-h-screen bg-gray-900 flex flex-col">
      <button 
      onClick={()=> {navigate("/");  setTimeout(() => window.location.reload(), 100); }}
      className="text-white pt-7 px-10"><FaArrowLeft />
      </button>
    <div
      className=" flex flex-col items-center justify-center p-4 space-y-5 select-none"
      onMouseMove={handleMouseMove}
      onMouseUp={handleMouseUp}
    >

      <div className="bg-white px-7 py-4 rounded-md">
        <h2 className="text-2xl mb-2 font-medium">Upload Video</h2>
        <input type="file" accept="video/*" onChange={handleFileChange} />
      </div>


      {videofile && (
        <div className="w-full max-w-5xl">
          {/* Toolbar */}
          <div className="flex items-center gap-2 mb-3 flex-wrap">
            <div className="bg-white p-2 rounded shadow flex gap-2">
              {["pen", "rect", "circle", "arrow"].map((t) => (
                <button
                  key={t}
                  onClick={() => setTool(t)}
                  className={`px-3 py-1 rounded ${
                    tool === t ? "bg-yellow-300" : "bg-gray-100"
                  }`}
                >
                  {t === "pen" && "🖊️ Pen"}
                  {t === "rect" && "⬛ Rect"}
                  {t === "circle" && "⚪ Circle"}
                  {t === "arrow" && "➡️ Arrow"}
                </button>
              ))}
              <input
                type="color"
                value={color}
                onChange={(e) => setColor(e.target.value)}
                className="w-10 h-8"
              />
            </div>

            {/* Zoom */}
            <div className="flex items-center gap-2 bg-white p-2 rounded shadow">
              <button
                onClick={() => handleZoom("in")}
                className="px-3 py-1 bg-blue-500 text-white rounded"
              >
                🔍 Zoom In
              </button>
              <button
                onClick={() => handleZoom("out")}
                className="px-3 py-1 bg-blue-500 text-white rounded"
              >
                🔎 Zoom Out
              </button>
              <span className=" ml-2">Zoom: {zoom.toFixed(2)}x</span>
            </div>

             {/* ✅ Playback Speed Dropdown */}
            <div className="flex items-center bg-white p-2 rounded shadow ">
              <label className="mr-2 font-medium">Speed:</label>
              <select
                value={playbackRate}
                onChange={(e) => setPlaybackRate(parseFloat(e.target.value))}
                className="border border-gray-300 rounded px-2 py-1"
              >
                <option value={0.25}>0.25x</option>
                <option value={0.5}>0.5x</option>
                <option value={0.75}>0.75x</option>
                <option value={1}>1x (Normal)</option>
                <option value={1.25}>1.25x</option>
                <option value={1.5}>1.5x</option>
                <option value={2}>2x</option>
              </select>
            </div>

            <button
              onClick={() => setDrawMode((s) => !s)}
              className={`px-3 py-1 rounded ${
                drawMode ? "bg-green-600 text-white" : "bg-gray-200"
              }`}
            >
              {drawMode ? "Drawing: ON" : "Drawing: OFF"}
            </button>

            <button
              onClick={downloadAnnotatedVideo}
              className=" px-3 py-1 rounded bg-blue-600 text-white"
            >
              Export Video
            </button>

           
          </div>

          {/* Video + Canvas */}
          <div
            className="relative bg-black overflow-hidden rounded-md"
            onMouseDown={handleMouseDown}
            style={{
              cursor: zoom > 1 && !drawMode ? "grab" : "default",
            }}
          >
            <div
              style={{
                transform: `translate(${offset.x}px, ${offset.y}px) scale(${zoom})`,
                transformOrigin: "center center",
                transition: isPanning ? "none" : "transform 0.1s ease-out",
              }}
            >
              <video
                ref={videoRef}
                src={videofile}
                controls
                className="w-full h-auto block"
              />
              <canvas
                ref={canvasRef}
                className="absolute top-0 left-0"
                style={{ pointerEvents: drawMode ? "auto" : "none" }}
              />
            </div>
          </div>

          {/* Tags */}
          <div className="flex gap-2 mt-4">
            <input
              type="text"
              placeholder="Enter tag"
              value={currentTag}
              onChange={(e) => setCurrentTag(e.target.value)}
              className="px-3 py-2 rounded w-64"
            />
            <button
              onClick={handleAddTag}
              className="px-3 py-2 bg-yellow-400 rounded"
            >
              + Add Tag
            </button>
            <button
              onClick={handleExportToExcel}
              className="px-3 py-2 bg-green-600 text-white rounded"
            >
              Export Tags
            </button>
          </div>

          {tags.length > 0 && (
            <div className="bg-white rounded p-3 mt-3">
              <h3 className="text-lg font-semibold mb-2">Tagged Moments</h3>
              {tags.map((t, i) => (
                <div
                  key={i}
                  className="flex justify-between bg-gray-100 p-2 rounded mb-1"
                >
                  <span>
                    {t.label} — {formatTime(t.time)}
                  </span>
                  <button
                    onClick={() => handleSeekTo(t.time)}
                    className="bg-yellow-300 px-2 py-1 rounded"
                  >
                    Go To
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
    </div>
  );
};

export default UploadVideo;















// install 
// npm install @ffmpeg/ffmpeg @ffmpeg/util   mp4 fill