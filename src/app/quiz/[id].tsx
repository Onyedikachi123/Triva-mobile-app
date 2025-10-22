import { useEffect, useState } from "react";
import { View, Text, TouchableOpacity } from "react-native";
import { useLocalSearchParams, useRouter } from "expo-router";
import { useQuizStore } from "../../store/quizStore";
import { ChevronLeft } from "lucide-react-native";

export default function QuestionPage() {
  const router = useRouter();
  const { id } = useLocalSearchParams();
  const questionIndex = Number(id) - 1;

  const {
    questions,
    answers,
    setAnswer,
    nextQuestion,
    prevQuestion,
    calculateScore,
  } = useQuizStore();

  const question = questions[questionIndex];
  const totalQuestions = questions.length;

  const storedAnswer = answers[question.id] ?? null;
  const [selectedOption, setSelectedOption] = useState<number | null>(storedAnswer);
  const [isAnswered, setIsAnswered] = useState(storedAnswer !== null);
  const [timeLeft, setTimeLeft] = useState(15);
  const [isNavigating, setIsNavigating] = useState(false); // 🆕 Prevent duplicate navigation

  // ⏱️ Timer countdown
  useEffect(() => {
    if (timeLeft === 0) {
      handleNext(true); // 🆕 Trigger next only when timer runs out
      return;
    }
    const timer = setTimeout(() => setTimeLeft((t) => t - 1), 1000);
    return () => clearTimeout(timer);
  }, [timeLeft]);

  // 🔁 Reset timer when question changes
  useEffect(() => {
    setTimeLeft(15);
    setSelectedOption(storedAnswer);
    setIsAnswered(storedAnswer !== null);
    setIsNavigating(false);
  }, [id]);

  // 🧠 Select answer (can change before moving to next)
  const handleSelect = (optionIndex: number) => {
    setSelectedOption(optionIndex);
    setAnswer(question.id, optionIndex);
    setIsAnswered(true);
  };

  // ⏭️ Handle next question or finish
  const handleNext = (fromTimer = false) => {
    if (isNavigating) return; // 🧱 Prevent double push
    if (!fromTimer && timeLeft > 0 && !isAnswered) return; // ⛔ Can't skip unanswered question

    setIsNavigating(true);

    if (questionIndex + 1 < totalQuestions) {
      nextQuestion();
      router.push(`/quiz/${questionIndex + 2}`); // ✅ Move forward
    } else {
      calculateScore();
      router.push("/quiz/result"); // ✅ Go to result page
    }
  };

  // ⬅️ Handle previous question
  const handlePrev = () => {
    if (questionIndex > 0) {
      prevQuestion();
      router.push(`/quiz/${questionIndex}`); // ✅ Move back properly
    }
  };

  const isLast = questionIndex + 1 === totalQuestions;
  const nextLabel = isLast ? "Finish Quiz" : "Next";

  return (
    <View className="flex-1 bg-[#F6F3FF] px-5 pt-16 pb-10">
      {/* Back button */}
      <TouchableOpacity
        onPress={handlePrev}
        disabled={questionIndex === 0}
        className="flex-row items-center mb-5"
      >
        <ChevronLeft
          color={questionIndex === 0 ? "#aaa" : "#2D1EFC"}
          size={20}
        />
        <Text
          className={`ml-1 text-base font-medium ${
            questionIndex === 0 ? "text-gray-400" : "text-[#2D1EFC]"
          }`}
        >
          Back
        </Text>
      </TouchableOpacity>

      {/* Progress + Timer */}
      <View className="flex-row justify-between mb-6">
        <Text className="text-[#2D1EFC] text-lg font-semibold">
          Question {questionIndex + 1} / {totalQuestions}
        </Text>
        <Text className="text-[#2D1EFC] text-lg font-semibold">{timeLeft}s</Text>
      </View>

      {/* Question */}
      <Text className="text-2xl font-bold text-[#2D1EFC] mb-6 leading-snug bg-[#fcdef9] border border-[#2D1EFC] rounded-lg p-5">
        {question.question}
      </Text>

      {/* Options */}
      {question.options.map((option, i) => {
        const isSelected = selectedOption === i;
        const isCorrect = question.correctAnswer === i;
        const isWrong = isSelected && selectedOption !== question.correctAnswer;

        let optionStyle = "border border-gray-300 bg-white";
        if (isSelected) optionStyle = "border border-[#4b39a4] bg-[#e3e0f3]";
        if (isWrong) optionStyle = "border border-red-600 bg-red-50";

        return (
          <TouchableOpacity
            key={i}
            onPress={() => handleSelect(i)} // ✅ can reselect/change before next
            className={`p-4 mb-4 rounded-xl ${optionStyle}`}
          >
            <Text className="text-lg text-gray-800">{option}</Text>
          </TouchableOpacity>
        );
      })}

      {/* Next / Finish Button */}
      <TouchableOpacity
        onPress={() => handleNext(false)}
        className={`py-4 rounded-xl mt-10 ${
          isAnswered ? "bg-[#2200a6]" : "bg-gray-400"
        }`}
        disabled={!isAnswered}
      >
        <Text className="text-white text-center text-lg font-semibold">
          {nextLabel}
        </Text>
      </TouchableOpacity>
    </View>
  );
}
