import { StyleSheet } from 'react-native';

const styles = StyleSheet.create({
  levelContainer: {
    alignItems: 'center',
  },

  circle: {
    width: 58,
    height: 58,
    borderRadius: 29,
   backgroundColor: '#2474bbf1',
    borderWidth: 2,
    borderColor: '#7dd3fc',
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#0b2239',
    shadowOpacity: 0.35,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 3 },
    elevation: 6,
  },

  incomplete: {
    backgroundColor: '#4b5c75',
    borderColor: '#64748b',
  },

  circleText: {
    color: '#e2e8f0',
    fontSize: 20,
    fontWeight: '800',
  },

  incompleteText: {
    color: '#e2e8f0',
  },

  line: {
    width: 4,
    height: 42,
    backgroundColor: 'rgb(54, 112, 179)',
    borderRadius: 999,
  },
});

export { styles };
