"use client";
import { BASE_URL } from "@/api/base-url";
import {
  CISA_DOMAINS,
  CISA_PRACTICE_QUESTIONS,
} from "@/data/cisaFreeResources";
import { useQuery } from "@tanstack/react-query";
import axios from "axios";
import { useEffect, useMemo, useState } from "react";

const DOMAIN_TITLES: Record<string, string> = {
  "CISA-1": "DOMAIN-I: Information System Auditing Process",
  "CISA-2": "DOMAIN-II: Governance & Management of IT",
  "CISA-3": "DOMAIN-III: IS Acquisition, Development & Implementation",
  "CISA-4": "DOMAIN-IV: IS Operations & Business Resilience",
  "CISA-5": "DOMAIN-V: Protection of Information Assets",
};

const toStaticShape = (q: any) => ({
  id: q.id,
  questions_module: q.questions_module,
  questions: q.questions,
  optionA: q.optionA,
  optionB: q.optionB,
  optionC: q.optionC,
  optionD: q.optionD,
  // Static file stores the correct letter directly (A/B/C/D)
  answerLetter: q.answer,
  optionCorrect: q.optionCorrect,
  explanation: q.explanation,
});

const toApiShape = (q: any) => ({
  id: q.id,
  questions_module: q.questions_module,
  questions: q.questions,
  optionA: q.optionA,
  optionB: q.optionB,
  optionC: q.optionC,
  optionD: q.optionD,
  // API stores the full answer text; resolve to a letter at render time
  answerText: q.answer,
  optionCorrect: q.optionCorrect,
  explanation: q.explanation,
});

const CISAPracticeQuestion = () => {
  const [activeModule, setActiveModule] = useState(1);
  const [selectedAnswers, setSelectedAnswers] = useState<any>({});
  const [showAnswerFor, setShowAnswerFor] = useState<any>(null);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);

  const {
    data: practiceData,
    isLoading,
    isError,
  } = useQuery({
    queryKey: ["practice-question-cisa"],
    queryFn: async () => {
      const response = await axios.get(
        `${BASE_URL}/api/getQuestionAnswerByCourse/CISA`,
      );
      return response.data;
    },
    retry: 1,
    staleTime: 1000 * 60 * 10,
  });

  const apiQuestions = useMemo(() => {
    const rows = practiceData?.data;
    if (!Array.isArray(rows) || rows.length === 0) return [];
    return rows.map(toApiShape);
  }, [practiceData]);

  const useStatic = apiQuestions.length === 0;
  const questionsData = useStatic
    ? CISA_PRACTICE_QUESTIONS.map(toStaticShape)
    : apiQuestions;

  const getModuleData = (moduleCode: string, id: number) => ({
    id,
    title:
      DOMAIN_TITLES[moduleCode] ||
      CISA_DOMAINS.find((d: any) => d.moduleCode === moduleCode)?.title ||
      moduleCode,
    questions: questionsData.filter((q: any) => q.questions_module === moduleCode),
  });

  const modules = [
    getModuleData("CISA-1", 1),
    getModuleData("CISA-2", 2),
    getModuleData("CISA-3", 3),
    getModuleData("CISA-4", 4),
    getModuleData("CISA-5", 5),
  ];

  const currentModule =
    modules.find((m: any) => m.id === activeModule) || modules[0];
  const currentQuestion = currentModule.questions[currentQuestionIndex] || null;

  const formatOptions = (question: any) => {
    if (!question) return [];
    const options: any[] = [];
    if (question.optionA) options.push({ id: "A", text: question.optionA });
    if (question.optionB) options.push({ id: "B", text: question.optionB });
    if (question.optionC) options.push({ id: "C", text: question.optionC });
    if (question.optionD) options.push({ id: "D", text: question.optionD });
    return options;
  };

  const getCorrectAnswerLetter = (question: any) => {
    if (!question) return "A";
    if (question.answerLetter && ["A", "B", "C", "D"].includes(question.answerLetter))
      return question.answerLetter;
    if (question.answerText) {
      const options = formatOptions(question);
      const correctOption = options.find((opt: any) => opt.text === question.answerText);
      if (correctOption) return correctOption.id;
    }
    return "A";
  };

  const handleShowAnswer = (questionId: any) => {
    setShowAnswerFor(showAnswerFor === questionId ? null : questionId);
  };

  useEffect(() => {
    setCurrentQuestionIndex(0);
    setShowAnswerFor(null);
  }, [activeModule, useStatic, practiceData]);

  const handleOptionSelect = (questionId: any, optionId: any) => {
    setSelectedAnswers((prev: any) => ({
      ...prev,
      [questionId]: optionId,
    }));
  };

  const isLastQuestion =
    currentModule.questions.length > 0 &&
    currentQuestionIndex === currentModule.questions.length - 1;

  const handleNextQuestion = () => {
    if (!isLastQuestion) {
      setCurrentQuestionIndex((prev: any) => prev + 1);
      setShowAnswerFor(null);
    }
  };

  const handlePreviousQuestion = () => {
    if (currentQuestionIndex > 0) {
      setCurrentQuestionIndex((prev: any) => prev - 1);
      setShowAnswerFor(null);
    }
  };

  if (isLoading) {
    return (
      <div className="py-6 px-4 sm:px-6 lg:px-8">
        <div className="max-w-340 mx-auto">
          <div className="flex justify-center items-center h-64">
            <div className="text-[#0F3652]">Loading questions...</div>
          </div>
        </div>
      </div>
    );
  }

  // API failed AND static fallback empty (should never happen) -> error state.
  // If API failed but static data exists, we render static silently.
  if (!currentQuestion && (isError || questionsData.length === 0)) {
    return (
      <div className="py-6 px-4 sm:px-6 lg:px-8">
        <div className="max-w-340 mx-auto">
          <div className="flex justify-center items-center h-64">
            <div className="text-red-500">Failed to load questions</div>
          </div>
        </div>
      </div>
    );
  }

  if (!currentQuestion) return null;

  const options = formatOptions(currentQuestion);
  const correctAnswerLetter = getCorrectAnswerLetter(currentQuestion);

  const renderOptions = (question: any, opts: any, correctLetter: any) => {
    return opts.map((option: any) => {
      const isSelected = selectedAnswers[question.id] === option.id;
      const isCorrect = option.id === correctLetter;
      const showCorrect = showAnswerFor === question.id;

      return (
        <div key={option.id} className="relative pl-8">
          <label className="flex items-start cursor-pointer">
            <div className="absolute left-0 top-0.5">
              <input
                type="radio"
                name={`question-${question.id}`}
                checked={isSelected}
                onChange={() => handleOptionSelect(question.id, option.id)}
                className="sr-only"
              />
              <div
                className={`
                  w-5 h-5 rounded-full border-2 flex items-center justify-center
                  transition-colors duration-200
                  ${
                    showCorrect
                      ? isCorrect
                        ? "border-[#21bf73] bg-[#21bf73]"
                        : isSelected
                          ? "border-red-500 bg-red-500"
                          : "border-gray-300 bg-white"
                      : isSelected
                        ? "border-[#0F3652] bg-white"
                        : "border-gray-300 bg-white"
                  }
                `}
              >
                {showCorrect && (isCorrect || isSelected) && (
                  <div className="w-2 h-2 bg-white rounded-full"></div>
                )}
                {!showCorrect && isSelected && (
                  <div className="w-2 h-2 bg-[#0F3652] rounded-full"></div>
                )}
              </div>
            </div>
            <span
              className={`
                text-[#0F3652] text-sm transition-colors duration-200
                ${
                  showCorrect && isCorrect
                    ? "text-[#21bf73] font-medium"
                    : showCorrect && isSelected && !isCorrect
                      ? "text-red-500 font-medium"
                      : ""
                }
              `}
            >
              {option.text}
            </span>
          </label>
        </div>
      );
    });
  };

  const renderExplanation = (question: any) => {
    if (showAnswerFor !== question.id) return null;
    return (
      <div className="bg-[#0F3652]/5 p-4 rounded-lg mt-2">
        <div className="flex items-center gap-2 mb-2">
          <div className="w-4 h-4 bg-[#21bf73] rounded-full flex items-center justify-center">
            <svg
              className="w-3 h-3 text-white"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="3"
                d="M5 13l4 4L19 7"
              ></path>
            </svg>
          </div>
          <h5 className="text-sm font-bold text-[#0F3652]">Explanation:</h5>
        </div>
        <p className="text-[#0F3652] text-xs leading-relaxed">
          <span className="font-semibold">{question.optionCorrect}</span>
          <br />
          {question.explanation}
        </p>
      </div>
    );
  };

  const renderNavButtons = (question: any, isLast: any, isFirst: any) => (
    <div className="flex flex-col sm:flex-row gap-2 justify-center mt-6">
      <button
        onClick={() => handleShowAnswer(question.id)}
        className="px-4 py-2 bg-[#F3831C] text-white text-xs font-semibold rounded-lg hover:bg-[#e57610] transition-colors duration-200 flex items-center justify-center gap-1"
      >
        <span>
          {showAnswerFor === question.id ? "Hide Answer" : "Show Answer"}
        </span>
        <svg
          className="w-4 h-4"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="2"
            d={
              showAnswerFor === question.id ? "M19 9l-7 7-7-7" : "M9 5l7 7-7 7"
            }
          />
        </svg>
      </button>
      {!isFirst && (
        <button
          onClick={handlePreviousQuestion}
          className="px-4 py-2 bg-gray-300 text-[#0F3652] text-xs font-semibold rounded-lg hover:bg-gray-400 transition-colors duration-200 flex items-center justify-center gap-1"
        >
          <svg
            className="w-4 h-4 rotate-180"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              d="M9 5l7 7-7 7"
            />
          </svg>
          <span>Previous Question</span>
        </button>
      )}
      {!isLast && (
        <button
          onClick={handleNextQuestion}
          className="px-4 py-2 bg-[#0F3652] text-white text-xs font-semibold rounded-lg hover:bg-[#0d2d44] transition-colors duration-200 flex items-center justify-center gap-1"
        >
          <span>Next Question</span>
          <svg
            className="w-4 h-4"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              d="M9 5l7 7-7 7"
            />
          </svg>
        </button>
      )}
    </div>
  );

  return (
    <div className="py-6 px-4 sm:px-6 lg:px-8">
      <div className="max-w-340 mx-auto">
        <div className="mb-8">
          <div className="bg-[#0F3652] text-white text-center py-3 px-4 rounded-lg">
            <h1 className="text-lg sm:text-xl font-bold">
              Free CISA Practice Questions
            </h1>
          </div>
        </div>

        <div className="md:hidden space-y-4">
          {modules.map((module: any) => {
            const isOpen = activeModule === module.id;
            const mq = module.questions[currentQuestionIndex] || null;
            const mOpts = mq ? formatOptions(mq) : [];
            const mCorrect = mq ? getCorrectAnswerLetter(mq) : "A";
            const mIsLast =
              module.questions.length > 0 &&
              currentQuestionIndex === module.questions.length - 1;
            const mIsFirst = currentQuestionIndex === 0;

            return (
              <div
                key={module.id}
                className="bg-white border border-[#F3831C]/20 rounded-tr-3xl rounded-bl-3xl shadow-sm overflow-hidden"
              >
                <button
                  className={`w-full text-left flex items-center justify-between p-3 transition-all duration-200 ${
                    isOpen
                      ? "bg-[#F3831C] text-white"
                      : "bg-white text-[#0F3652]"
                  }`}
                  onClick={() => {
                    setActiveModule(isOpen ? null : module.id);
                    setCurrentQuestionIndex(0);
                    setShowAnswerFor(null);
                  }}
                >
                  <div className="flex items-center gap-2">
                    <div
                      className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0 ${
                        isOpen
                          ? "bg-white text-[#F3831C]"
                          : "bg-[#F3831C] text-white"
                      }`}
                    >
                      {module.id}
                    </div>
                    <span className="font-semibold text-sm">
                      {module.title}
                    </span>
                  </div>
                  <svg
                    className={`w-5 h-5 flex-shrink-0 transition-transform duration-200 ${
                      isOpen ? "rotate-180" : ""
                    }`}
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="M19 9l-7 7-7-7"
                    />
                  </svg>
                </button>

                {isOpen && (
                  <div className="p-4">
                    {mq ? (
                      <>
                        <p className="text-[#0F3652] text-sm mb-4 font-medium">
                          {mq.questions}
                        </p>
                        <div className="space-y-2 mb-4">
                          {renderOptions(mq, mOpts, mCorrect)}
                        </div>
                        {renderNavButtons(mq, mIsLast, mIsFirst)}
                        <div
                          className={`transition-all duration-300 ${
                            showAnswerFor === mq.id
                              ? "opacity-100 mt-4"
                              : "opacity-0 h-0 overflow-hidden"
                          }`}
                        >
                          {renderExplanation(mq)}
                        </div>
                      </>
                    ) : (
                      <p className="text-sm text-gray-400 text-center py-4">
                        No questions available for this module.
                      </p>
                    )}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        <div className="hidden md:flex flex-row gap-4">
          <div className="w-2/5 space-y-2">
            {modules.map((module: any) => (
              <button
                key={module.id}
                onMouseEnter={() => {
                  setActiveModule(module.id);
                  setCurrentQuestionIndex(0);
                  setShowAnswerFor(null);
                }}
                className={`
                  w-full text-left p-3 rounded-tr-3xl rounded-bl-3xl transition-all duration-200
                  border
                  ${
                    activeModule === module.id
                      ? "bg-[#F3831C] text-white border-[#F3831C]"
                      : "bg-white text-[#0F3652] border-gray-200 hover:bg-[#0F3652]/5"
                  }
                `}
              >
                <div className="flex items-center">
                  <div
                    className={`
                      w-8 h-8 rounded-full flex items-center justify-center mr-3 font-bold text-xs
                      ${
                        activeModule === module.id
                          ? "bg-white text-[#F3831C]"
                          : "bg-[#F3831C] text-white"
                      }
                    `}
                  >
                    {module.id}
                  </div>
                  <span className="font-medium text-sm leading-tight">
                    {module.title}
                  </span>
                </div>
              </button>
            ))}
          </div>

          {/* Question Panel */}
          <div className="w-3/5">
            <div className="bg-white rounded-tr-3xl rounded-bl-3xl p-4 border border-[#F3831C]/20">
              <div className="mb-4">
                <div className="flex items-center gap-2 mb-2">
                  <div className="w-6 h-6 bg-[#F3831C] text-white rounded-full flex items-center justify-center text-xs font-bold">
                    {currentModule.id}
                  </div>
                  <h3 className="text-lg font-bold text-[#0F3652]">
                    {currentModule.title}
                  </h3>
                </div>
                <div className="w-12 h-0.5 bg-[#0F3652] rounded-full mb-4" />
              </div>

              <div className="pr-2">
                <p className="text-[#0F3652] text-sm mb-4 font-medium">
                  {currentQuestion.questions}
                </p>

                <div className="space-y-2 mb-6">
                  {renderOptions(currentQuestion, options, correctAnswerLetter)}
                </div>

                <div
                  className={`transition-all duration-300 ${
                    showAnswerFor === currentQuestion.id
                      ? "opacity-100"
                      : "opacity-0 h-0 overflow-hidden"
                  }`}
                >
                  {renderExplanation(currentQuestion)}
                </div>

                {renderNavButtons(
                  currentQuestion,
                  isLastQuestion,
                  currentQuestionIndex === 0,
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CISAPracticeQuestion;
