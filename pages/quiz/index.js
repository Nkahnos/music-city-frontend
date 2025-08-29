import QuizHome from "../../components/quiz/QuizHome";
import { useSelector } from "react-redux";

function Index() {
  const user = useSelector((state) => state.user.user);
  if (!user) return;
  return <QuizHome />;
}

export default Index;