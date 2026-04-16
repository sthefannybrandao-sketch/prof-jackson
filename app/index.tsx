import{Link} from "expo-router";
import { Text, View, StyleSheet,Image ,ScrollView } from "react-native";

export default function Index() {
  return (
    <ScrollView>
    <View style={styles.container}>
    <Text style={styles.titulo}>JORGE BEN JOR</Text>
     <Text style={StyleSheet.letra}>
     
       
    Meu anjo azul, minha luz{"\n"}
Meu mar de rosas (oh-oh-oh){"\n"} 
Domingas, minha companheira 
Domingas, minha namorada (oh-oh-oh){"\n"}
Você não é Ave Maria{"\n"}
Mas é cheia de graça, que maravilha{"\n"} 
Pois você é minha, hei, hei{"\n"}
Só minha, hei, hei{"\n"}
Domingas, hei, hei{"\n"}
Domingas, hei, hei{"\n"}
Meu doce amor (oh-oh-oh) 
Domingas, minha espera (oh-oh-oh) 
O meu caminho, minha inspiração 
A minha primavera 
Pois você é minha, hei, hei }
Só minha, hei, hei 
Só minha, hei, hei 
Domingas, hei, hei 
Domingas, Domingas, Domingas{"\n"}
(Domingas) eu te amo, eu te adoro, minha vida{"\n"}
(Domingas) meu viver{"\n"}
Eu dou a lua (Domingas), eu dou o sol{"\n"}
Eu dou a Terra (Domingas){"\n"}
Eu dou o mar, é só você querer (Domingas){"\n"}
Que maravilha (Domingas){"\n"}
Domingas, Domingas (Domingas){"\n"}
Domingas-mingas-mingas-mingas{"\n"}
Domingas, Domingas (Domingas){"\n"}
Domingas, Domingas (Domingas){"\n"}
Domingas, Domingas (Domingas){"\n"}
Domingas, Domingas (Domingas){"\n"}
Domingas, Domingas{"\n"}
Domingas, só minha (Domingas){"\n"}
Que maravilha{"\n"}
Domingas, Domingas (volta pra Domingas){"\n"}
Domingas, te amo, te adoro, minha vida, meu viver</Text>

<Image source={require("../assets/images/images.jpg")}></Image>
<Link href="novaTele">clique aqui</Link>
    </View>
    </ScrollView>
  )
}

const styles = StyleSheet.create({
  container: {
    fontSize:30,
    justifyContent:"center",
    alignItems:"center",
    backgroundColor:"#be7eaa",
    flex:1,
    width:'100%'

  },
  titulo:{
    fontSize:16,
    fontStyle:"italic",
    color:"purple",

  }
})
