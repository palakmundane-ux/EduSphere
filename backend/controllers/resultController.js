import Result from "../models/Result.js";

export const getMyResults = async (req, res, next) => {
  try {
    const results = await Result.find({ student: req.user._id })
      .populate("exam", "title subject totalMarks")
      .sort({ createdAt: -1 });
    res.status(200).json({ success: true, count: results.length, data: results });
  } catch (error) {
    next(error);
  }
};

export const getExamResults = async (req, res, next) => {
  try {
    const results = await Result.find({ exam: req.params.examId })
      .populate("student", "name email rollNumber")
      .sort({ marksObtained: -1 });

    // assign ranks
    results.forEach((r, idx) => {
      r.rank = idx + 1;
    });
    await Promise.all(results.map((r) => r.save()));

    res.status(200).json({ success: true, count: results.length, data: results });
  } catch (error) {
    next(error);
  }
};

export const getResultById = async (req, res, next) => {
  try {
    const result = await Result.findById(req.params.id)
      .populate("exam")
      .populate("student", "name email rollNumber")
      .populate("answers.question");
    if (!result) return res.status(404).json({ success: false, message: "Result not found" });
    res.status(200).json({ success: true, data: result });
  } catch (error) {
    next(error);
  }
};
