import { Image, Pressable, StyleSheet, Text, TextInput, View } from "react-native";

export default function Index() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Basic Form</Text>
      <Text style={styles.description}>Run with Anima plugin for real inputs</Text>
        
      {/* form */}
      <View style= {styles.form}>
        <TextInput style={styles.input} placeholder="full name" />
        <TextInput style={styles.input} placeholder="full address" />
        <TextInput style={styles.input} keyboardType="email-address" placeholder="email" />
        <TextInput style={styles.input} secureTextEntry={true} placeholder="password (don't put a real one)" />

        {/* Button */}

        <Pressable style={styles.button}>

          <Text style={styles.buttonText}>submit</Text>
        </Pressable>
      </View>

      {/* Description */}
      <View style={styles.footer}>
        <Image style={styles.logo} source={require("../../assets/logo.png")} />
        <Text style={styles.footertitle}>Built with Anima + Figma</Text>
        <Text style={styles.footerdescription}>Anima converts design to code, automatically.</Text>
      </View>   
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "white",
    paddingHorizontal: 10,
    paddingTop: 36,
  },
  title: {
    fontSize:32,
    fontWeight:"bold",
    textAlign:"center",
    color:"#3B3B3B"
  },
  description: {
    fontSize: 14,
    textAlign: "center",
    marginTop: 24,
    marginBottom: 24,
  },
  form: {
    gap: 16,
  },
  input: {
    height: 50,
    borderWidth: 1,
    borderColor:"#C0C0C0",
    borderRadius: 10,
    paddingHorizontal: 15,
    fontSize: 14,
    color: "#3B3B3B",
  },
  button: {
    height: 50,
    backgroundColor: "#5780FA",
    borderRadius: 10,
    justifyContent: "center",
    alignItems: "center",
    marginTop: 16,
  },
  buttonText: {
    color: "white",
    fontSize: 14,
    fontWeight: "bold",
  },
  footer: {
    marginTop: 24,
    alignItems: "center",
  },

  logo: {
    width: 62,
    height: 62,
    borderRadius: 31,
    resizeMode: "contain",
    marginBottom: 21,
  },
  footertitle: {
    fontSize: 14,
    fontWeight: "bold",
    textAlign: "center",
  },
  footerdescription: {
    fontSize: 14,
    textAlign: "center",
  },

});
