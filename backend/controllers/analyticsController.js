import Exam from "../models/Exam.js";
import Result from "../models/Result.js";
import User from "../models/User.js";

// @desc Admin-level platform analytics
export const getAdminAnalytics = async (req, res, next) => {
  try {
    const totalStudents = await User.countDocuments({ role: "student" });
    const totalFaculty = await User.countDocuments({ role: "faculty" });
    const totalExams = await Exam.countDocuments();
    const results = await Result.find();

    const passCount = results.filter((r) => r.status === "pass").length;
    const passPercentage = results.length ? ((passCount / results.length) * 100).toFixed(1) : 0;
    const avgScore = results.length
      ? (results.reduce((sum, r) => sum + r.percentage, 0) / results.length).toFixed(1)
      : 0;

    // last 6 months exam volume
    const monthly = {};
    results.forEach((r) => {
      const key = new Date(r.createdAt).toLocaleString("default", { month: "short" });
      monthly[key] = (monthly[key] || 0) + 1;
    });

    res.status(200).json({
      success: true,
      data: {
        totalStudents,
        totalFaculty,
        totalExams,
        totalResults: results.length,
        passPercentage,
        avgScore,
        monthlyActivity: monthly,
      },
    });
  } catch (error) {
    next(error);
  }
};

// @desc Student-level personal analytics
export const getStudentAnalytics = async (req, res, next) => {
  try {
    const results = await Result.find({ student: req.user._id }).populate("exam", "title subject");
    const avgPercentage = results.length
      ? (results.reduce((sum, r) => sum + r.percentage, 0) / results.length).toFixed(1)
      : 0;
    const bestScore = results.length ? Math.max(...results.map((r) => r.percentage)).toFixed(1) : 0;
    const examsTaken = results.length;
    const passCount = results.filter((r) => r.status === "pass").length;

    const subjectWise = {};
    results.forEach((r) => {
      const subj = r.exam?.subject || "General";
      if (!subjectWise[subj]) subjectWise[subj] = [];
      subjectWise[subj].push(r.percentage);
    });
    const subjectAverages = Object.entries(subjectWise).map(([subject, scores]) => ({
      subject,
      average: (scores.reduce((a, b) => a + b, 0) / scores.length).toFixed(1),
    }));

    res.status(200).json({
      success: true,
      data: { avgPercentage, bestScore, examsTaken, passCount, subjectAverages, recentResults: results.slice(0, 5) },
    });
  } catch (error) {
    next(error);
  }
};
