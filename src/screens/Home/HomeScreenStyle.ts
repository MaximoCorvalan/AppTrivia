import { StyleSheet } from 'react-native';

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor:'white'
  },

  contImgBack: {
    flex: 3,
    justifyContent: 'center',
    alignItems: 'center',
  },

  bgImage: {
    opacity: 0.6,
  },

  conteinerImg: {
    width: '100%',
    height: '100%',
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 2,
    elevation: 2,
  },

  image: {
    height: 240,
    width: '100%',
  },

  bottom: {
    flex: 3,
    flexDirection: 'column',
    justifyContent: 'space-evenly',
    alignItems: 'center',
    backgroundColor: '#2474bbf1',
  },

  contBotos: {
    flex: 1,
    justifyContent: 'space-evenly',
  },

  profileCard: {
    top: 0,
    backgroundColor: '#318bda',
    padding: 10,
    width: '100%',
    alignItems: 'center',
    shadowColor: '#1043cf',
    shadowOpacity: 0.3,
    elevation: 10,
  },

  level: {
    color: '#f5c84b',
    fontSize: 22,
    fontWeight: 'bold',
  },

  role: {
    color: '#e8ebf1',
    fontSize: 20,
    marginTop: 4,
  },

  shareCard: {
    width: '100%',
    backgroundColor: '#111827',
    padding: 3,
    alignItems: 'center',
  },

  shareTitle: {
    color: '#38bdf8',
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 6,
  },

  shareText: {
    color: '#d1d5db',
    fontSize: 14,
    textAlign: 'center',
    marginBottom: 12,
  },
});

export { styles };
