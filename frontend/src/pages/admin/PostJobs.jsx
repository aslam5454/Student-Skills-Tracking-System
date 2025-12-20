import { useState } from "react";
import Toast from "react-hot-toast";

export default function PostJob() {
  const [jobTitle, setJobTitle] = useState("");
  const [companyName, setCompanyName] = useState("");
  const [jobDescription, setJobDescription] = useState("");
  const [skillRequire, setSkillRequire] = useState("");
  const [applyLink, setApplyLink] = useState("");
  const [lastDate, setLastDate] = useState("");

  const handlePostJob = async () => {
    if (
      !jobTitle ||
      !companyName ||
      !jobDescription ||
      !skillRequire ||
      !applyLink ||
      !lastDate
    ) {
      Toast.error("Please fill all fields");
      return;
    }

    try {
      const res = await fetch("https://open-university-data-integration.onrender.com/admin/jobs", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          jobTitle,
          companyName,
          jobDescription,
          skillRequire: skillRequire.split(","),
          applyLink,
          lastDate
        })
      });

      const data = await res.json();
      Toast.success(data.message);

      setJobTitle("");
      setCompanyName("");
      setJobDescription("");
      setSkillRequire("");
      setApplyLink("");
      setLastDate("");

    } catch (err) {
      console.log(err);
      Toast.error("Something went wrong");
    }
  };

  return (
    <div className="min-h-screen flex items-start justify-center p-6 bg-gray-100">

      <div className="w-full max-w-2xl bg-white rounded-2xl shadow-lg p-8 border border-gray-200">

        {/* Header */}
        <div className="mb-8">
          <h1 className="text-xl font-semibold text-gray-800">
            Create Career Opportunity
          </h1>
          <p className="text-gray-500 text-sm mt-1">
            Publish job or internship openings for students
          </p>
        </div>

        {/* FORM */}
        <div className="space-y-6">
          
          <Field label="Job Title">
            <Input
              placeholder="Frontend Developer"
              value={jobTitle}
              onChange={setJobTitle}
            />
          </Field>

          <Field label="Company Name">
            <Input
              placeholder="Google / Amazon / Infosys"
              value={companyName}
              onChange={setCompanyName}
            />
          </Field>

          <Field label="Job Description">
            <textarea
              rows="3"
              placeholder="Describe the job role, requirements and details..."
              value={jobDescription}
              onChange={(e) => setJobDescription(e.target.value)}
              className="w-full p-3 bg-gray-50 border border-gray-300 rounded-xl text-gray-700
                focus:border-indigo-500 focus:outline-none resize-none"
            />
          </Field>

          <Field label="Required Skills">
            <Input
              placeholder="React, Node, JavaScript"
              value={skillRequire}
              onChange={setSkillRequire}
            />
          </Field>

          <Field label="Apply Link">
            <Input
              placeholder="https://apply-now.com"
              value={applyLink}
              onChange={setApplyLink}
            />
          </Field>

          <Field label="Last Date">
            <input
              type="date"
              value={lastDate}
              onChange={(e) => setLastDate(e.target.value)}
              className="w-full p-3 bg-gray-50 border border-gray-300 rounded-xl text-gray-700
                focus:border-indigo-500 focus:outline-none"
            />
          </Field>

        </div>

        {/* Button */}
        <button
          onClick={handlePostJob}
          className="
            w-full mt-8 py-3 rounded-xl font-medium text-white
            bg-gradient-to-r from-indigo-600 to-blue-500
            hover:opacity-90 transition-all
            shadow-md
          "
        >
          Publish Job
        </button>

      </div>
    </div>
  );
}

/* Field Wrapper */
function Field({ label, children }) {
  return (
    <div className="space-y-1">
      <label className="text-sm font-medium text-gray-700">{label}</label>
      {children}
    </div>
  );
}

/* Reusable Input */
function Input({ placeholder, value, onChange }) {
  return (
    <input
      type="text"
      placeholder={placeholder}
      value={value}
      onChange={(e) => onChange(e.target.value)}
      className="
        w-full p-3 bg-gray-50
        border border-gray-300
        rounded-xl text-gray-700
        focus:border-indigo-500
        focus:outline-none
      "
    />
  );
}
