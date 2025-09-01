import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { Question } from '../types/QuestionTypes';

interface Props {
  question: Question;
  onSelect: (option: string) => void;
}

const QuestionCard: React.FC<Props> = ({ question, onSelect }) => {
  return (
    <View style={{ padding: 20, margin: 10, borderWidth: 1, borderRadius: 8 }}>
      <Text style={{ fontSize: 18, marginBottom: 10 }}>{question.question}</Text>
      {question.options.map((option) => (
        <TouchableOpacity
          key={option}
          style={{ padding: 10, marginVertical: 5, backgroundColor: '#eee', borderRadius: 5 }}
          onPress={() => onSelect(option)}
        >
          <Text>{option}</Text>
        </TouchableOpacity>
      ))}
    </View>
  );
};

export default QuestionCard;