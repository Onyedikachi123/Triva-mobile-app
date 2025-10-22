import { View, Text, TouchableOpacity } from "react-native";
import { useRouter } from "expo-router";
import { useQuizStore } from "../store/quizStore";

export default function HomeScreen() {
  const router = useRouter();
  const resetQuiz = useQuizStore((s) => s.resetQuiz);

  const startQuiz = () => {
    resetQuiz();
    router.push("/quiz/1");
  };

  return (
    <View className="flex-1 items-center justify-center bg-white">
      <Text className="text-3xl font-extrabold text-blue-600 mb-6">
        Tech Trivia
      </Text>

      <TouchableOpacity
        className="bg-blue-600 px-6 py-3 rounded-2xl"
        onPress={startQuiz}
      >
        <Text className="text-white text-lg font-semibold">Start Quiz</Text>
      </TouchableOpacity>
    </View>
  );
}
