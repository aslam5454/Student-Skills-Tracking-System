import Toast from "react-hot-toast";

export default function BasicInfo() {

  const user = JSON.parse(localStorage.getItem("user"));

  const handleImageChange = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();

    reader.onloadend = async () => {
      const base64Image = reader.result;

      const res = await fetch("https://open-university-data-integration.onrender.com/update-profile", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          userId: user._id,
          updates: { profileImage: base64Image }
        })
      });

      const data = await res.json();
      Toast.success("Profile photo updated");

      localStorage.setItem("user", JSON.stringify(data.user));
      window.location.reload();
    };

    reader.readAsDataURL(file);
  };

  const handleRemoveImage = async () => {
    const res = await fetch("https://open-university-data-integration.onrender.com/update-profile", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        userId: user._id,
        updates: { profileImage: "" }
      })
    });

    const data = await res.json();
    Toast.success("Profile photo removed");

    localStorage.setItem("user", JSON.stringify(data.user));
    window.location.reload();
  };

  const handleSave = async () => {
    const updates = {
      firstName: document.getElementById("fname").value,
      lastName: document.getElementById("lname").value,
      email: document.getElementById("email").value,
      bio: document.getElementById("bio").value,
      country: document.getElementById("country").value
    };

    const res = await fetch("https://open-university-data-integration.onrender.com/update-profile", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        userId: user._id,
        updates
      })
    });

    const data = await res.json();
    Toast.success(data.message);

    localStorage.setItem("user", JSON.stringify(data.user));
  };

  return (
    <div
      className="
      backdrop-blur-2xl bg-white/5 border border-white/10
      rounded-2xl p-6 shadow-xl text-slate-100
      "
    >

      <h1 className="text-2xl font-semibold tracking-wide mb-1">
        Basic Info
      </h1>
      <p className="text-slate-400 text-sm mb-8">
        You can manage your details here.
      </p>

      {/* Profile Image */}
      <div className="flex items-center gap-5 mb-8">

        <img
          src={user.profileImage || "https://i.pravatar.cc/100"}
          className="w-24 h-24 rounded-full object-cover border border-white/10 shadow"
        />

        <input
          type="file"
          id="profileUpload"
          className="hidden"
          accept="image/*"
          onChange={handleImageChange}
        />

        <div className="flex gap-3">
          <button
            className="
            bg-blue-500/20 border border-blue-400/30
            hover:bg-blue-500/30
            text-blue-200
            px-4 py-2 rounded-lg text-sm
            transition
            "
            onClick={() => document.getElementById("profileUpload").click()}
          >
            Change
          </button>

          <button
            className="
            bg-red-500/20 border border-red-400/30
            hover:bg-red-500/30
            text-red-200
            px-4 py-2 rounded-lg text-sm
            transition
            "
            onClick={handleRemoveImage}
          >
            Remove
          </button>
        </div>

      </div>

      {/* Name */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
        <div>
          <label className="text-sm">First Name</label>
          <input
            id="fname"
            defaultValue={user.firstName || ""}
            className="
            w-full mt-1 px-4 py-3 rounded-xl
            bg-white/10 border border-white/10
            text-slate-100 placeholder-slate-400
            focus:border-blue-400/40 focus:bg-blue-500/5
            outline-none transition
            "
          />
        </div>

        <div>
          <label className="text-sm">Last Name</label>
          <input
            id="lname"
            defaultValue={user.lastName || ""}
            className="
            w-full mt-1 px-4 py-3 rounded-xl
            bg-white/10 border border-white/10
            text-slate-100 placeholder-slate-400
            focus:border-blue-400/40 focus:bg-blue-500/5
            outline-none transition
            "
          />
        </div>
      </div>

      {/* Email */}
      <div className="mb-6">
        <label className="text-sm">Email</label>
        <input
          id="email"
          defaultValue={user.email || ""}
          className="
          w-full mt-1 px-4 py-3 rounded-xl
          bg-white/10 border border-white/10
          text-slate-100
          focus:border-blue-400/40 focus:bg-blue-500/5
          outline-none transition
          "
        />
      </div>

      {/* Bio */}
      <div className="mb-6">
        <label className="text-sm">Bio (Max 200 Characters)</label>
        <textarea
          id="bio"
          defaultValue={user.bio || ""}
          className="
          w-full mt-1 px-4 py-3 rounded-xl resize-none
          bg-white/10 border border-white/10
          text-slate-100
          focus:border-blue-400/40 focus:bg-blue-500/5
          outline-none transition
          "
          rows="3"
        />
      </div>

      {/* Country */}
      <div className="mb-6">
        <label className="text-sm">Country</label>
        <select
          id="country"
          defaultValue={user.country || "India"}
          className="
          w-full mt-1 px-4 py-3 rounded-xl
          bg-white/10 border border-white/10 text-slate-100
          focus:border-blue-400/40 focus:bg-blue-500/5
          outline-none transition
          "
        >
          <option className="text-black">India</option>
          <option className="text-black">USA</option>
          <option className="text-black">UK</option>
        </select>
      </div>

      {/* Save button */}
      <button
        className="
        mt-4 bg-gradient-to-r from-blue-500 to-blue-600
        hover:from-blue-400 hover:to-blue-500
        px-6 py-3 rounded-xl font-semibold
        shadow-md hover:shadow-blue-500/20
        transition
        "
        onClick={handleSave}
      >
        Save Changes
      </button>

    </div>
  );
}
