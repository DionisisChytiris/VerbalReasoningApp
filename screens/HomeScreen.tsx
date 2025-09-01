import React from 'react';
import { View, Text, Button } from 'react-native';
import { logScreenView } from '../analytics';
import { NativeStackScreenProps } from '@react-navigation/native-stack';

type RootStackParamList = {
  Home: undefined;
  Quiz: undefined;
  Result: { score: number };
};

type Props = NativeStackScreenProps<RootStackParamList, 'Home'>;

const HomeScreen: React.FC<Props> =({ navigation }) =>{
  React.useEffect(() => {
    logScreenView('HomeScreen');
  }, []); 

  return (
    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
      <Text style={{ fontSize: 24, marginBottom: 20 }}>Verbal Reasoning Quiz</Text>
      <Button title="Start Quiz" onPress={() => navigation.navigate('Quiz')} />
    </View>
  );
}

export default HomeScreen
