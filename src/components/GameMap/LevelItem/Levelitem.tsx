import { Pressable, Text, View } from 'react-native';
import { styles } from './LevelItemStyles';
import { useTrivia} from '../../../Context/TriviaContext'

interface LevelItemProps {
  level: number;
  isLast: boolean;


  setGameStart: React.Dispatch<React.SetStateAction<boolean>>;
}

export function LevelItem({ level, isLast, setGameStart }: LevelItemProps) {

  const ctx = useTrivia();

  const isCompleted = ctx.level >= level;

  return (
    <View style={styles.levelContainer}>
      <Pressable
        onPress={() => {
          if(level>ctx.level)
            {
            
              return;
            }
          setGameStart(true);
          ctx.setLevel(level);
        }}
        style={[styles.circle, !isCompleted && styles.incomplete]}
      >
        <Text style={[styles.circleText, !isCompleted && styles.incompleteText]}>{level}</Text>
      </Pressable>

      {!isLast && <View style={styles.line} />}
    </View>
  );
}
