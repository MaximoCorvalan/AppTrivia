import { StyleSheet } from 'react-native';

const styles = StyleSheet.create({
  container: {
    flex: 1,
    
  },

  conteinerImg: {
    flex:2,
    alignItems:'center',
    marginTop:30,
    backgroundColor:'#a09797'

           // parte superior
  },

  image: {
    height: 210,
    width: '95%',
    
  },

  bottom: {
    flex: 3, 
    flexDirection:'column' ,        // parte inferior
    justifyContent: 'space-evenly',
    alignItems: 'center',
   backgroundColor: '#2474bbf1',
  },

  contBotos:
  {

    flex:1,
    justifyContent: 'space-evenly',
  },

  profileCard: {
   
    top:0,
   
  backgroundColor: '#318bda',
  padding: 10,
  width:'100%',
  alignItems: 'center',

  shadowColor: '#1043cf',
  shadowOpacity: 0.3,
  elevation: 10,
},

level: {
  color: '#f5c84b', // dorado gamer
  fontSize: 22,
  fontWeight: 'bold',
},

role: {
  color: '#e8ebf1',
  fontSize: 20,
  marginTop: 4,
},

shareCard: {

  width:'100%',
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
