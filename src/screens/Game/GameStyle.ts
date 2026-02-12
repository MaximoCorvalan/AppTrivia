import { StyleSheet } from 'react-native';

const styles = StyleSheet.create({
 sectionText: {
  textAlign: 'center',
  marginVertical: 20,
  fontWeight: 'bold',
  color: '#666',
}
,conteinerView: {
  flex: 1,
  backgroundColor: '#596bb9',
  flexDirection: 'column', // en realidad es el default
  alignItems: 'center'  ,
  justifyContent:'space-between'
     
  
},
AnswersStyle: {
  minWidth: '90%',
  backgroundColor: '#ffffff',
  padding: 15,
  borderRadius: 12,
  textAlign: 'center',
  fontSize:15,
  fontWeight: '500'  , // 400
  shadowOpacity: 0.2,
  shadowRadius: 6,

  // Android
  elevation: 6,
},
conteinerAnswers:
{
   
    marginBottom:10,
    height:'40%',
    justifyContent:'space-around',
    backgroundColor:'#c5b6b618',
    borderRadius:30
}
,conteinerQuestion: {
  
  width: '90%',
  marginTop: 30,
  height: '35%',
  justifyContent: 'center',
  alignItems: 'center',
  backgroundColor: '#fff',
  borderRadius: 20,
 

shadowOpacity: 0.25,
shadowRadius: 12,

// Android
elevation: 12
},
label: {
  fontSize: 24,        // tamaño grande
  fontWeight: 'bold',  // más fuerte
  color: '#222', textAlign:'center'       // gris oscuro moderno
}

});
export { styles };
