import React, { useEffect, useRef } from 'react';
import { ScrollView, Text, View, StyleSheet } from 'react-native';
import {styles} from '../Game/GameStyle'
import { SafeAreaView } from 'react-native-safe-area-context';

interface GameProps {
  lavel: number|null;
}
export default function Game({lavel}:GameProps) {


  return (
    <SafeAreaView  style={styles.conteinerView} >

        <View style={styles.conteinerQuestion}>
            <Text style={styles.label}>¿En que año se dio la primera junta eterna de 1993 ?</Text>
        </View>

        <Text>SEGUNDOS RESTANTES</Text>


        <View style={styles.conteinerAnswers} >
         <Text style={styles.AnswersStyle}>dasdsa</Text>
         <Text style={styles.AnswersStyle}>dasdsa</Text>
        <Text style={styles.AnswersStyle}>dasdsa</Text>
        </View>

  

     
   
     
    </SafeAreaView>
  );
}

