import { View, Text, Pressable, GestureResponderEvent, PressableStateCallbackType } from "react-native";
import { styles } from "./ButtonHomeStyles";

interface ButtonHomeProps {
  title: string;
  onPress: (event: GestureResponderEvent) => void;
}

export default function ButtonHome({ title, onPress }: ButtonHomeProps) {
  return (
    <Pressable
      onPress={onPress}
     style={(state: PressableStateCallbackType) => [
  styles.boton,
  state.pressed && styles.botonPresionado,
]}
    >
      <Text style={styles.texto}>{title}</Text>
    </Pressable>
  );
}
