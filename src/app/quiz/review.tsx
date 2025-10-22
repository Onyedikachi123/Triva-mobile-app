import { ScrollView, View, Text, TouchableOpacity } from "react-native";
import { useQuizStore } from "../../store/quizStore";
import { useRouter } from "expo-router";

export default function ReviewPage() {
  const { questions, answers } = useQuizStore();
  const router = useRouter();

  return (
    // ✅ Use contentContainerStyle instead of className for ScrollView
    <ScrollView
      contentContainerStyle={{
        flexGrow: 1,          // 🧠 allows scroll when content is short or long
        paddingHorizontal: 20,
        paddingTop: 60,
        paddingBottom: 120,   // ✅ EXTRA bottom padding so Retake button is fully visible
        backgroundColor: "#F6F3FF",
      }}
      showsVerticalScrollIndicator={false}
    >
      <Text className="text-3xl font-bold text-[#2D1EFC] mb-6">
        Review Answers
      </Text>

      {questions.map((q) => {
        const userAnswer = answers[q.id];
        const correct = userAnswer === q.correctAnswer;

        return (
          <View
            key={q.id}
            className="mb-6 p-5 bg-white rounded-2xl shadow-sm border border-gray-200"
          >
            <Text className="text-lg font-semibold text-gray-900 mb-3">
              {q.id}. {q.question}
            </Text>

            {q.options.map((option, i) => {
              const isUserAnswer = userAnswer === i;
              const isCorrect = q.correctAnswer === i;

              let style = "border border-gray-300 bg-white";
              if (isUserAnswer && isCorrect)
                style = "border-green-600 bg-green-50";
              else if (isUserAnswer && !isCorrect)
                style = "border-red-600 bg-red-50";
              else if (isCorrect)
                style = "border-green-300 bg-green-50";

              return (
                <View key={i} className={`p-3 mb-2 rounded-xl ${style}`}>
                  <Text className="text-gray-800">{option}</Text>
                </View>
              );
            })}
          </View>
        );
      })}

      {/* ✅ Move button INSIDE the ScrollView and add marginTop for spacing */}
      <TouchableOpacity
        onPress={() => router.push("/")}
        className="bg-[#2D1EFC] py-4 rounded-xl mt-10"
      >
        <Text className="text-white text-center text-lg font-semibold">
          Retake Quiz
        </Text>
      </TouchableOpacity>
    </ScrollView>
  );
}
