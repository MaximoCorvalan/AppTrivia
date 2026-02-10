import { View, Text, Pressable } from 'react-native';
import {styles} from '../LevelItem/LevelItemStyles'
interface LevelItemProps {
  level: number;
  isLast: boolean; // ⚠️ debe ser boolean
}
export function LevelItem({ level, isLast }:LevelItemProps) {
  return (
    <View style={styles.levelContainer}>

      {/* CÍRCULO */}
      <Pressable style={styles.circle}>
        <Text style={styles.circleText}>{level}</Text>
      </Pressable>

      {/* LÍNEA */}
      {!isLast && <View style={styles.line} />}

    </View>
  );
}
