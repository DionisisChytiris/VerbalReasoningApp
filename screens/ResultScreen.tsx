import React, { useEffect } from 'react';
import { View, Text, Button } from 'react-native';
import { logScreenView, logEvent } from '../analytics';
import { NativeStackScreenProps } from '@react-navigation/native-stack';

type RootStackParamList = {
  Home: undefined;
  Quiz: undefined;
  Result: { score: number };
};

type Props = NativeStackScreenProps<RootStackParamList, 'Result'>;

const ResultScreen = ({ route, navigation }: Props) => {
  const { score } = route.params;

  useEffect(() => {
    logScreenView('ResultScreen');
    logEvent('quiz_completed', { score });
  }, []);

  return (
    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
      <Text style={{ fontSize: 24, marginBottom: 20 }}>Your Score: {score}</Text>
      <Button title="Try Again" onPress={() => navigation.navigate('Quiz')} />
      <Button title="Home" onPress={() => navigation.navigate('Home')} />
    </View>
  );
}

export default ResultScreen
