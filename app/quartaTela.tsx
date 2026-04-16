import{Link}from"expo-router";
import{Text,View,StyleSheet, Image} from "react-native";
export default function tela(){
  return(

    <View style={styles.container}>
      <Text style={styles.titulo}> FRANK OCEAN</Text>

      <Text>
  
     
     (nascido Christopher Edwin Breaux){"\n"}
  é um aclamado cantor, compositor e produtor musical americano,{"\n"}
    fundamental na redefinição do RBN alternativo e pop. Conhecido pela sua {"\n"}
    escrita introspectiva e estilo inovador, ele ganhou destaque mundial com o {"\n"}
    álbum "Channel Orange" (2012) e a obra-prima "Blonde" (2016). JORGE BEN JOR
 </Text>
<Image style={styles.image} source={require("../assets/images/frank.jpg")}></Image>
<Image style={styles.image} source={require("../assets/images/ocean.jpg")}></Image>




     


      <Link href="/quintaTela">clique aqui</Link>
 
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
 
 
  

