import React, { useState, useEffect } from 'react';
import { View, Text } from 'react-native';
import QuestionCard from '../components/QuestionCard';
import { questions } from '../data/questions';
import { logEvent, logScreenView } from '../analytics';
import { NativeStackScreenProps } from '@react-navigation/native-stack';

type RootStackParamList = {
  Home: undefined;
  Quiz: undefined;
  Result: { score: number };
};

type Props = NativeStackScreenProps<RootStackParamList, 'Quiz'>;

const QuizScreen: React.FC<Props> = ({ navigation }) => {
  const [current, setCurrent] = useState<number>(0);
  const [score, setScore] = useState<number>(0);

  useEffect(() => {
    logScreenView('QuizScreen');
  }, []);

  const handleSelect = (option: string) => {
    if (option === questions[current].answer) {
      setScore(score + 1);
      logEvent('correct_answer', { questionId: questions[current].id });
    } else {
      logEvent('wrong_answer', { questionId: questions[current].id });
    }

    if (current + 1 < questions.length) {
      setCurrent(current + 1);
    } else {
      navigation.navigate('Result', { score });
    }
  };

  return (
    <View style={{ flex: 1, justifyContent: 'center' }}>
      <QuestionCard question={questions[current]} onSelect={handleSelect} />
      <Text style={{ textAlign: 'center', marginTop: 20 }}>
        Question {current + 1} of {questions.length}
      </Text>
    </View>
  );
};

export default QuizScreen;
