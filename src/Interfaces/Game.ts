export type Questions =
{
    _id:Number,
    _question:string
}

 export type Answers =
{
    _IdQuestions:Number
    _Answers:string[],
    _True:Number
}
export type RootStackParamList = {
  Home: undefined;
  Game: undefined;
  Settings: undefined;
  Donate: undefined;
};


 export type preg_Res =
  {
    RESP: string,
    CORRECTA: number

  }