import Exam from "../models/Exam.js";
import Question from "../models/Question.js";
import Result from "../models/Result.js";

// @desc Create exam (admin/faculty)
export const createExam = async (req, res, next) => {
  try {
    const exam = await Exam.create({ ...req.body, createdBy: req.user._id });
    res.status(201).json({ success: true, data: exam });
  } catch (error) {
    next(error);
  }
};

// @desc Get all exams (filtered by role)
export const getExams = async (req, res, next) => {
  try {
    let filter = {};
    if (req.user.role === "student") {
      filter = { assignedStudents: req.user._id };
    } else if (req.user.role === "faculty") {
      filter = { createdBy: req.user._id };
    }
    const exams = await Exam.find(filter).populate("createdBy", "name email").sort({ startTime: -1 });
    res.status(200).json({ success: true, count: exams.length, data: exams });
  } catch (error) {
    next(error);
  }
};

// @desc Get single exam with questions (for taking exam, answers stripped)
export const getExamById = async (req, res, next) => {
  try {
    const exam = await Exam.findById(req.params.id).populate("questions");
    if (!exam) return res.status(404).json({ success: false, message: "Exam not found" });

    if (req.user.role === "student") {
      const sanitized = exam.toObject();
      sanitized.questions = sanitized.questions.map((q) => ({
        _id: q._id,
        questionText: q.questionText,
        options: q.options,
        type: q.type,
        marks: q.marks,
      }));
      return res.status(200).json({ success: true, data: sanitized });
    }

    res.status(200).json({ success: true, data: exam });
  } catch (error) {
    next(error);
  }
};

export const updateExam = async (req, res, next) => {
  try {
    const exam = await Exam.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });
    if (!exam) return res.status(404).json({ success: false, message: "Exam not found" });
    res.status(200).json({ success: true, data: exam });
  } catch (error) {
    next(error);
  }
};

export const deleteExam = async (req, res, next) => {
  try {
    const exam = await Exam.findByIdAndDelete(req.params.id);
    if (!exam) return res.status(404).json({ success: false, message: "Exam not found" });
    res.status(200).json({ success: true, message: "Exam deleted" });
  } catch (error) {
    next(error);
  }
};

// @desc Submit exam answers -> auto grade -> create Result
export const submitExam = async (req, res, next) => {
  try {
    const { answers } = req.body; // [{ questionId, selectedAnswer }]
    const exam = await Exam.findById(req.params.id).populate("questions");
    if (!exam) return res.status(404).json({ success: false, message: "Exam not found" });

    let marksObtained = 0;
    const gradedAnswers = answers.map((ans) => {
      const question = exam.questions.find((q) => q._id.toString() === ans.questionId);
      if (!question) return null;
      const isCorrect = question.correctAnswer === ans.selectedAnswer;
      const marksAwarded = isCorrect ? question.marks : -(question.negativeMarks || 0);
      marksObtained += marksAwarded;
      return {
        question: question._id,
        selectedAnswer: ans.selectedAnswer,
        isCorrect,
        marksAwarded,
      };
    }).filter(Boolean);

    const totalMarks = exam.totalMarks;
    const percentage = Math.max(0, (marksObtained / totalMarks) * 100);
    const status = marksObtained >= exam.passingMarks ? "pass" : "fail";
    const grade =
      percentage >= 90 ? "A+" : percentage >= 80 ? "A" : percentage >= 70 ? "B" :
      percentage >= 60 ? "C" : percentage >= 50 ? "D" : "F";

    const result = await Result.create({
      exam: exam._id,
      student: req.user._id,
      answers: gradedAnswers,
      marksObtained,
      totalMarks,
      percentage,
      grade,
      status,
    });

    res.status(201).json({ success: true, message: "Exam submitted successfully", data: result });
  } catch (error) {
    next(error);
  }
};
