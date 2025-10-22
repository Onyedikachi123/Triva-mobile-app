import { View, Text, TouchableOpacity } from "react-native";
import { useRouter } from "expo-router";
import { useQuizStore } from "../../store/quizStore";

export default function QuizResult() {
  const { score, questions } = useQuizStore();
  const router = useRouter();

  return (
    <View className="flex-1 items-center justify-center bg-white p-6">
      <Text className="text-3xl font-bold text-blue-600 mb-4">Quiz Finished!</Text>
      <Text className="text-lg mb-6 text-gray-700">
        Your Score: {score} / {questions.length}
      </Text>

      <TouchableOpacity
        className="bg-blue-600 px-6 py-3 rounded-2xl mb-3"
        onPress={() => router.push("/quiz/review")} // ✅ ensure path matches
      >
        <Text className="text-white font-semibold text-lg">Review Answers</Text>
      </TouchableOpacity>

      <TouchableOpacity
        className="border border-blue-600 px-6 py-3 rounded-2xl"
        onPress={() => router.push("/")}
      >
        <Text className="text-blue-600 font-semibold text-lg">Back to Home</Text>
      </TouchableOpacity>
    </View>
  );
}
