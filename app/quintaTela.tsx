import{Link}from"expo-router";
import{Text,View,StyleSheet, Image} from "react-native";
export default function tela(){
  return(

    <View style={styles.container}>
      <Text style={styles.titulo}>MINHA NOVELA DE CONFORTO</Text>

      <Text>
     
        Chiquititas é uma novela focada no cotidiano de crianças órfãs{"\n"}
        no orfanato "Raio de Luz", que sonham com adoção, amor e família.{"\n"}
        A versão brasileira de 2013 (SBT), muito popular, foi protagonizada{"\n"}
        por Giovanna Grigio (Mili) e Manuela do Monte (Carol), focando em amizade, {"\n"}
        música e mistérios do passado.{"\n"}
        ammo essa novela assito ela sempre e um sentimento muito legall amo por{"\n"}
        isso que ela e minha novela de conforto
 </Text>
<Image style={styles.image} source={require("../assets/images/carol.jpg")}></Image>
<Image style={styles.image} source={require("../assets/images/chiquititas.jpg")}></Image>




     


      <Link href="/">clique aqui</Link>
 
    </View>
     
 
)}
  
const styles = StyleSheet.create({
  container: {
    fontSize:10,
    justifyContent:"center",
    alignItems:"center",
    backgroundColor:"#be7eaa",
    flex:1,
    width:'100%'

  },
  titulo:{
    fontSize:14,
    fontStyle:"italic",
    color:"purple",

  },
  image:{
    width:260,
    height: 260,
  }
})
 
 
  

