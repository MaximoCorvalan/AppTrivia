import { StyleSheet } from 'react-native';

const styles = StyleSheet.create({
 levelContainer: {
  alignItems: 'center',
},

circle: {
  width: 56,
  height: 56,
  borderRadius: 28,
  backgroundColor: '#4a83ce',
  alignItems: 'center',
  justifyContent: 'center',
  elevation: 6,
},
incomplete:
{
  backgroundColor: '#6b7992',
},
circleText: {
  color: 'white',
  fontSize: 20,
  fontWeight: 'bold',
},

line: {
  width: 3,
  height: 40,
  backgroundColor: '#22508b',
}

});
export { styles };
