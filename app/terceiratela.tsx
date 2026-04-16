
import {Link} from"expo-router"
import{Text,View,Image,StyleSheet}from "react-native"
export default function index(){
    return(


    
    <View style={styles.container}>
     <Text style={StyleSheet.letra}></Text>
     <Text style={styles.titulo}> TASCHA E TRAICE MELHORES MUSICAS: </Text>
 <Text>
 Amina (prod. Retroboy){"\n"}
Amarrou (com Veigh){"\n"}
Diretoria (com Pizzol, Mc Nick){"\n"}
Arruma-se Comigo (prod. Retroboy){"\n"}
Combate (com Mc Luanna, 808 Luke){"\n"}
Karisma{"\n"}
Tang (com Kyan, Mu540){"\n"}
Cachorraz Kamikaze{"\n"}
Sou Má (com Ludmilla, Ajaxx){"\n"}
Agouro (com Dj Billy Mandela){"\n"}
 </Text>

 <Image source={require("../assets/images/hq720.jpg")}></Image>
 <Link href="/quartaTela">clique aqui</Link>
 </View>)}

 

const styles = StyleSheet.create({
    container: {
      fontSize:14,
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
  
    }
  })
  