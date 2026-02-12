import { View, Text, Pressable } from 'react-native';
import {styles} from '../LevelItem/LevelItemStyles'
interface LevelItemProps {
  level: number;
  isLast: boolean;
   setSelectedLevel: React.Dispatch<React.SetStateAction<number| null>>;
   setGameStart: React.Dispatch<React.SetStateAction<boolean >>;
}
export function LevelItem({  level,  isLast,setSelectedLevel, 
  setGameStart  }:LevelItemProps) {
  return (
    <View style={styles.levelContainer}>

      {/* CÍRCULO */}
      <Pressable onPress={()=>{setGameStart(true); setSelectedLevel(level)}} style={[styles.circle,
 level < 12 && styles.incomplete   // si level < 12 se agrega, si no, nada
]}>
        <Text style={styles.circleText}>{level}</Text>
      </Pressable>

      {/* LÍNEA */}
      {!isLast && <View style={styles.line} />}

    </View>
  );
}
