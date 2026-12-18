import { Image, ScrollView, StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { MaterialIcons } from '@expo/vector-icons'
import { useFonts } from 'expo-font'

export default function App() {

  useFonts({
    "FeastFamily" : require("./assets/Feast.ttf")
  })

  return (
    <View style={{flex:1}}>
      <View style={styles.toolbar}>
        <View style={{flexDirection: "row", justifyContent: "space-between", alignItems: "center"}}>
          <MaterialIcons name='menu' size={24} color="white"/>
          <Text style={{fontFamily:"FeastFamily", fontSize:45, color:"white"}}>DEPORTES</Text>
          <MaterialIcons name='person' size={24} color="white"/>
        </View>
        <ScrollView horizontal={true}>
          <View style={{flexDirection: "row", gap: 10}}>
            <Text style={styles.botonRedondeado}>Fútbol</Text>
            <Text style={styles.botonRedondeado}>Baloncesto</Text>
            <Text style={styles.botonRedondeado}>Tenis</Text>
            <Text style={styles.botonRedondeado}>Fórmula 1</Text>
            <Text style={styles.botonRedondeado}>NBA</Text>
            <Text style={styles.botonRedondeado}>Otros deportes</Text>
          </View>
        </ScrollView>
      </View>
      <ScrollView>
        {/* NOTICIA 1 */}
        <View style={{flex:1}}>
          <View>
            <Image
              source={require("./assets/partido1.jpg")}
              style={{width: "100%", height: 230}}
            />
            <View style={{flexDirection:"row"}}>
              <View style={styles.grisEscudos}>
                <Image
                  source={require("./assets/granada.png")}
                  style={{width: 48, height: 48}}
                  resizeMode='contain'
                />
                <Text style={{color: "#adadad", fontWeight: "bold", fontSize: 14,}}>Granada CF</Text>
              </View>
              <View style={{flex: 1, backgroundColor: "#363434"}}>
                <View style={{ padding: 10, flexDirection: "row" }}>
                  <Text style={[styles.numeroMarcador, { borderRightWidth: 1, borderRightColor: "white" }]}>
                    2
                  </Text>
                  <Text style={styles.numeroMarcador}>0</Text>
                </View>
                <View style={{ padding: 5 }}>
                  <Text style={{ color: "white", fontWeight: "bold", textAlign: "center" }}>
                    FINALIZADO
                  </Text>
                </View>
              </View>
              <View style={styles.grisEscudos}>
                <Image
                  source={require("./assets/deportivo.png")}
                  style={{width: 48, height: 48}}
                  resizeMode='contain'
                />
                <Text style={{color: "#adadad", fontWeight: "bold", fontSize: 14,}}>Deportivo</Text>
              </View>
            </View>
            <Text style={{ fontWeight: "bold", fontSize: 25, padding: 10 }}>
              El Granada vuelve a los puestos de ascenso
            </Text>
          </View>
        </View>
        {/* NOTICIA 2 */}
        <View style={{flex:1}}>
          <View>
            <Image
              source={require("./assets/partido2.jpg")}
              style={{width: "100%", height: 230}}
            />
            <View style={{flexDirection:"row"}}>
              <View style={styles.grisEscudos}>
                <Image
                  source={require("./assets/sevilla.png")}
                  style={{width: 48, height: 48}}
                  resizeMode='contain'
                />
                <Text style={{color: "#adadad", fontWeight: "bold", fontSize: 14,}}>Sevilla</Text>
              </View>
              <View style={{flex: 1, backgroundColor: "#e21818"}}>
                <View style={{ padding: 10, flexDirection: "row" }}>
                  <Text style={[styles.numeroMarcador, { borderRightWidth: 1, borderRightColor: "white" }]}>
                    0
                  </Text>
                  <Text style={styles.numeroMarcador}>0</Text>
                </View>
                <View style={{ padding: 5, backgroundColor: "#ce0000" }}>
                  <Text style={{ color: "white", fontWeight: "bold", textAlign: "center"}}>
                    EN JUEGO
                  </Text>
                </View>
              </View>
              <View style={styles.grisEscudos}>
                <Image
                  source={require("./assets/betis.png")}
                  style={{width: 48, height: 48}}
                  resizeMode='contain'
                />
                <Text style={{color: "#adadad", fontWeight: "bold", fontSize: 14,}}>Betis</Text>
              </View>
            </View>
            <Text style={{ fontWeight: "bold", fontSize: 25, padding: 10 }}>
              Sin goles en el derby sevillano
            </Text>
          </View>
        </View>
        {/* NOTICIA 3 */}
        <View style={{flex:1}}>
          <View>
            <Image
              source={require("./assets/partido3.jpg")}
              style={{width: "100%", height: 230}}
            />
            <View style={{flexDirection:"row"}}>
              <View style={styles.grisEscudos}>
                <Image
                  source={require("./assets/valladolid.png")}
                  style={{width: 48, height: 48}}
                  resizeMode='contain'
                />
                <Text style={{color: "#adadad", fontWeight: "bold", fontSize: 14,}}>Valladolid</Text>
              </View>
              <View style={{flex: 1, backgroundColor: "#e21818"}}>
                <View style={{ padding: 10, flexDirection: "row" }}>
                  <Text style={[styles.numeroMarcador, { borderRightWidth: 1, borderRightColor: "white" }]}>
                    5
                  </Text>
                  <Text style={styles.numeroMarcador}>4</Text>
                </View>
                <View style={{ padding: 5, backgroundColor: "#ce0000" }}>
                  <Text style={{ color: "white", fontWeight: "bold", textAlign: "center" }}>
                    EN JUEGO
                  </Text>
                </View>
              </View>
              <View style={styles.grisEscudos}>
                <Image
                  source={require("./assets/getafe.png")}
                  style={{width: 48, height: 48}}
                  resizeMode='contain'
                />
                <Text style={{color: "#adadad", fontWeight: "bold", fontSize: 14,}}>Getafe</Text>
              </View>
            </View>
            <Text style={{ fontWeight: "bold", fontSize: 25, padding: 10 }}>
              Partidazo con muchos goles en Pucela
            </Text>
          </View>
        </View>
      </ScrollView>
    </View>
  )
}

const styles = StyleSheet.create({
  toolbar: {
    backgroundColor: "#e21818",
    paddingHorizontal: 20,
    paddingBottom: 10,
    paddingTop:40,
    gap: 10
  },
  botonRedondeado: {
    color: "white",
    borderWidth: 1,
    borderColor: "white",
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 20
  },
  grisEscudos: { 
    flex: 1, 
    backgroundColor: "#f2f2f2", 
    padding: 10, 
    justifyContent: "center", 
    alignItems: "center", 
  },
  numeroMarcador: { 
    color: "white", 
    fontWeight: "bold", 
    fontSize: 32, 
    width: "50%", 
    textAlign: "center", 
  },
})