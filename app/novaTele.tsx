import{Link} from"expo-router"
import{Text,View,Image,StyleSheet} from "react-native";
export default function index(){
    return (


    
 <View style={styles.container}>
     <Text style={StyleSheet.letra}></Text>
     
     <Text style={styles.titulo}>MUSICA POUPULAR BRASILEIRA</Text>
 <Text>
 A Música Popular Brasileira (MPB) é um gênero e movimento cultural 
 surgido em meados da década de 1960, sucedendo a bossa nova, que mistura 
 ritmos nacionais (samba, baião, maracatu) com influências internacionais e forte
  teor poético/social. Consolidou-se na ditadura, misturando resistência política, 
  MPB "engajada" e a Tropicália. 
 </Text>
 
 <Image source={require("../assets/images/images.png")}></Image>

 
 
 <Link href="/terceiratela">clique aqui</Link>
 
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
  