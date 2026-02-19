import { StyleSheet } from 'react-native';

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: '#ffffff',
  },

  clouds: {
    opacity: 1,
  },

  scrollContent: {
    paddingTop: 20,
    paddingBottom: 32,
  },

  mapTitle: {
    textAlign: 'center',
    fontSize: 26,
    fontWeight: '800',
    color: '#1e4f82',
    marginBottom: 8,
  },

  sectionContainer: {
    paddingVertical: 6,
  },

  sectionText: {
    alignSelf: 'center',
    textAlign: 'center',
    width:'100%',
  
    marginVertical: 14,
    padding:10,
    fontWeight: '800',
    fontSize: 20,
    color: '#eaf4ff',
    backgroundColor: '#2474bbf1',

    overflow: 'hidden',
  },

  startText: {
    alignSelf: 'center',
    marginTop: 14,
    fontSize: 14,
    color: '#1e4f82',
    fontWeight: '700',
  },
});

export { styles };
