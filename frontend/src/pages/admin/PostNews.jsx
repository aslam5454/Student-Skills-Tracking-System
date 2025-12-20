import { useState } from "react";
import Toast from "react-hot-toast";

export default function PostNews() {

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");

  const handlePost = async () => {
    if (!title || !description) {
      Toast.error("Please fill all fields");
      return;
    }

    try {
      const res = await fetch("https://open-university-data-integration.onrender.com/admin/news", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ title, description })
      });

      const data = await res.json();
      Toast.success(data.message);

      setTitle("");
      setDescription("");

    } catch (err) {
      console.log(err);
      Toast.error("Something went wrong");
    }
  };

  return (
    <div className="min-h-screen flex justify-center items-start p-6 bg-gray-100 w-full">
      
      <div className="w-full max-w-xl bg-white rounded-2xl shadow-lg p-8 border border-gray-200">

        {/* Header */}
        <div className="mb-6">
          <h2 className="text-xl font-semibold text-gray-800">
            Publish Announcement
          </h2>
          <p className="text-sm text-gray-500 mt-1">
            Share updates with students
          </p>
        </div>

        {/* Title */}
        <div className="mb-5">
          <label className="block text-sm font-medium text-gray-600 mb-2">
            Headline
          </label>
          <input
            type="text"
            placeholder="Enter announcement title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="w-full p-3 bg-gray-50 border border-gray-300 rounded-xl
                     focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500
                     outline-none text-gray-700"
          />
        </div>

        {/* Description */}
        <div className="mb-5">
          <label className="block text-sm font-medium text-gray-600 mb-2">
            Details
          </label>
          <textarea
            rows="4"
            placeholder="Write announcement here..."
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            className="w-full p-3 bg-gray-50 border border-gray-300 rounded-xl
                     focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500
                     outline-none text-gray-700 resize-none"
          />
        </div>

        {/* Button */}
        <button
          onClick={handlePost}
          className="
            w-full mt-6 py-3 rounded-xl font-medium text-white 
            bg-gradient-to-r from-indigo-600 to-blue-500 
            hover:opacity-90 transition-all shadow-md
          "
        >
          Post Announcement
        </button>

      </div>
    </div>
  );
}
