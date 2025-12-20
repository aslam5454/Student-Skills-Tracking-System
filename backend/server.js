import express from "express";
import cors from "cors";
import fetch from "node-fetch";
import { connectDB } from "./db.js";
import { User } from "./models/User.js";
import Message from "./models/Message.js";
import Job from "./models/Job.js";
import Feedback from "./models/Feedback.js";

const app = express();
app.use(cors());
app.use(express.json());

// connect database
connectDB();

app.get("/",(req,res)=>{
  res.send("connection establish");
})

/* Sign up */
app.post("/signup", async (req, res) => {
  try {
    const { fullName, email, password, role, state, college } = req.body;

    // check if email exists
    const exists = await User.findOne({ email });
    if (exists) {
      return res.json({ message: "Email already exists" });
    }

    // create user
    const user = await User.create({
      fullName,
      email,
      password,
      role,
      state,
      college
    });

    res.json({ message: "Signup successful", user });

  } catch (err) {
    res.json({ message: "Signup failed", error: err.message });
  }
});

/* Login  */
app.post("/login", async (req, res) => {
  try {
    const { email, password, role } = req.body;

    const user = await User.findOne({ email, password, role });
    if (!user) {
      return res.json({ message: "Invalid login" });
    }

    res.json({ message: "Login successful", user });
  } catch (err) {
    res.json({ message: "Login failed", error: err.message });
  }
});

// UPDATE PROFILE
app.post("/update-profile", async (req, res) => {
  try {
    const { userId, updates } = req.body;

    if (!userId || !updates) {
      return res.json({ message: "Invalid request" });
    }

    const updatedUser = await User.findByIdAndUpdate(
      userId,
      { $set: updates },
      { new: true }
    );

    if (!updatedUser) {
      return res.json({ message: "User not found" });
    }

    res.json({
      message: "Profile updated successfully",
      user: updatedUser
    });

  } catch (err) {
    console.error("Update profile error:", err);
    res.status(500).json({
      message: "Profile update failed"
    });
  }
});


// leetcode
app.get("/leetcode/:username", async (req, res) => {
  try {
    const { username } = req.params;
    const user = await User.findOne({ leetcode: username });

    const query = {
      query: `
        query {
          matchedUser(username: "${username}") {
            submitStats {
              acSubmissionNum {
                difficulty
                count
              }
            }
            submissionCalendar
          }
        }
      `
    };

    const response = await fetch("https://leetcode.com/graphql", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(query)
    });

    const data = await response.json();
    const stats = data.data.matchedUser.submitStats.acSubmissionNum;

    const easy = stats.find(s => s.difficulty === "Easy")?.count || 0;
    const medium = stats.find(s => s.difficulty === "Medium")?.count || 0;
    const hard = stats.find(s => s.difficulty === "Hard")?.count || 0;
    const totalQuestions =
      stats.find(s => s.difficulty === "All")?.count || 0;

    const calendar = JSON.parse(
      data.data.matchedUser.submissionCalendar || "{}"
    );

    const totalActiveDays = Object.keys(calendar).length;
    const score = easy + medium * 2 + hard * 3 + totalActiveDays;

    if (user) {
      user.leetcodeSolved = totalQuestions;
      user.easy = easy;
      user.medium = medium;
      user.hard = hard;
      user.activeDays = totalActiveDays;
      user.score = score;
      await user.save();
    }

    res.json({
      totalQuestions,
      totalActiveDays,
      easy,
      medium,
      hard
    });
  } catch (err) {
    res.json({
      totalQuestions: 0,
      totalActiveDays: 0,
      easy: 0,
      medium: 0,
      hard: 0
    });
  }
});

/* ================= DASHBOARD ================= */
app.get("/api/dashboard", async (req, res) => {
  try {
    const currentEmail = req.query.email?.toLowerCase();

    const users = await User.find({ role: "Student" });

    const sortedByScore = [...users].sort(
      (a, b) => (b.score || 0) - (a.score || 0)
    );

    const totalStudents = users.length;
    const colleges = new Set(users.map(u => u.college)).size;
    const topScore = sortedByScore[0]?.score || 0;

    let currentStudent = null;

    if (currentEmail) {
      const index = sortedByScore.findIndex(
        u => u.email?.toLowerCase() === currentEmail
      );

      if (index !== -1) {
        currentStudent = {
          rank: index + 1,
          score: sortedByScore[index].score || 0
        };
      }
    }

    res.json({
      stats: {
        totalStudents,
        colleges,
        topScore
      },

      currentStudent,

      leaderboard: {
        global: sortedByScore.slice(0, 5),

        leetcode: [...users]
          .sort(
            (a, b) =>
              (b.leetcodeSolved || 0) - (a.leetcodeSolved || 0)
          )
          .slice(0, 5),

        activedays: [...users]
          .sort(
            (a, b) => (b.activeDays || 0) - (a.activeDays || 0)
          )
          .slice(0, 5),

        certification: [...users]
          .sort(
            (a, b) =>
              (b.certifications?.length || 0) -
              (a.certifications?.length || 0)
          )
          .slice(0, 5)
      }
    });
  } catch (err) {
    res.status(500).json({ error: "Server Error" });
  }
});

//api post news

app.post("/admin/news",async (req,res)=>{
  try {
    const {title,description} = req.body;

    await Message.create({title: title, message: description});  

    res.json({
      sucess:true,
      message: "message send sucessfully" 
    });

  } catch (err) {
    res.status(500).json({
      success: false,
      message: "Server error"
    });
  }
});



app.get("/admin/news", async (req, res) => {
  try {
    const data = await Message.find({});

    res.json({
      success: true,
      news: data
    });

  } catch (err) {
    console.log(err);
    res.status(500).json({
      success: false,
      message: "Server error"
    });
  }
});


app.post("/admin/jobs", async (req, res) => {
  const {
    jobTitle,
    companyName,
    jobDescription,
    skillRequire,
    applyLink,
    lastDate
  } = req.body;

  await Job.create({
    jobTitle,
    companyName,
    jobDescription,
    skillRequire,
    applyLink,
    lastDate
  });

  res.json({ success: true, message: "Job posted successfully" });
});

//get

app.get("/jobs", async (req, res) => {
  const jobs = await Job.find().sort({ createdAt: -1 });
  res.json({ success: true, jobs });
});


app.post("/feedback", async (req,res)=>{
  try {
    const {name,email,message} = req.body;

    await Feedback.create({name,email,message});

    res.json({success: true, msg: "Sucessfully feedback sumbit"});

  }catch(err) {
    console.log(err);
  }
});

// ---------------- API: GET STUDENTS ----------------
app.get("/admin/students", async (req, res) => {
  try {
    const { college, minQuestions, minActiveDays } = req.query;

    let query = { role: "Student" };

    if (college && college !== "All") {
      query.college = college;
    }

    if (Number(minQuestions) > 0) {
      query.leetcodeSolved = { $gte: Number(minQuestions) };
    }

    if (Number(minActiveDays) > 0) {
      query.activeDays = { $gte: Number(minActiveDays) };
    }

    const students = await User.find(query)
      .select("fullName college leetcodeSolved activeDays score")
      .sort({ score: -1 });

    res.json({ success: true, students });

  } catch (err) {
    res.status(500).json({ success: false, message: "Server error" });
  }
});

// ---------------- API: GET UNIQUE COLLEGES ----------------
app.get("/admin/colleges", async (req, res) => {
  try {
    const colleges = await User.distinct("college", {
      role: "Student",
      college: { $ne: "" }
    });

    res.json({ success: true, colleges });

  } catch (err) {
    res.status(500).json({ success: false });
  }
});

//feedback post
app.post("/feedback", async (req, res) => {
  try {
    const { name, email, message } = req.body;

    await Feedback.create({
      name,
      email,
      feedback: message
    });

    res.json({
      success: true,
      msg: "Successfully feedback submit"
    });

  } catch (err) {
    console.log(err);
  }
});


//feedback get
app.get("/feedback", async (req, res) => {
  try {
    const feedback = await Feedback.find().sort({ _id: -1 });

    res.json({
      success: true,
      feedback
    });

  } catch (err) {
    console.log(err);
  }
});


/* ================= SERVER ================= */
app.listen(5000, () => {
  console.log("Server running on port 5000");
});
