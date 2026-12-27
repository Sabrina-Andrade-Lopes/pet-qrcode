import { useState } from "react";

import {
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

import { useAppTheme } from "@/contexts/ThemeContext";

// ----####---- BIBLIOTECA --> Tranformar texto em QRCODE ----####----
import QRCode from "react-native-qrcode-svg";

export default function HomeScreen() {

// ----####---- INICIO: Configuração do contexto de tema ----####----
  const { theme, setTheme } = useAppTheme();

  const escuro = theme === "dark";
  const cores = escuro ? coresEscuras : coresClaras;
  const styles = criarEstilos(cores);
// ----####---- FIM: Configuração do contexto de tema ----####----

  const [animal, setAnimal] = useState("Cachorro");

  const [nomePet, setNomePet] = useState("");
  const [idadePet, setIdadePet] = useState("");
  const [vacina, setVacina] = useState("");
  const [raca, setRaca] = useState("");

  const [nomeTutor, setNomeTutor] = useState("");
  const [idadeTutor, setIdadeTutor] = useState("");
  const [telefone, setTelefone] = useState("");
  const [endereco, setEndereco] = useState("");

  const [qrValue, setQrValue] = useState("");

  function removerAcentos(texto: string) {
    return texto.normalize("NFD").replace(/[\u0300-\u036f]/g, "");
  }

// ----####---- INICIO: FUNCAO GERAR QRCODE ----####----
  function gerarQRCode() {
    const idPet = Date.now();

    const dados = `
ID: ${idPet}

PET
Animal: ${removerAcentos(animal)}
Nome: ${removerAcentos(nomePet)}
Idade: ${idadePet}
Vacina: ${removerAcentos(vacina)}
Raca: ${removerAcentos(raca)}

TUTOR
Nome: ${removerAcentos(nomeTutor)}
Idade: ${idadeTutor}
Telefone: ${telefone}
Endereco: ${removerAcentos(endereco)}
`.trim();

    setQrValue(dados);
  }
// ----####---- FIM: FUNCAO GERAR QRCODE ----####----

  return (
    <KeyboardAvoidingView
      style={styles.tela}
      behavior={Platform.OS === "ios" ? "padding" : "height"}
    >
      <ScrollView
        style={styles.container}
        keyboardShouldPersistTaps="handled"
        contentContainerStyle={{ paddingBottom: 120 }}
      >
        <Text style={styles.titulo}>Cadastro do Pet</Text>

        {/* ----####---- INICIO: Configuração do contexto de tema ----####---- */}
        {/* BOTÃO DE ALTERAÇÃO DO TEMA */}
        <TouchableOpacity
          style={styles.botaoTema}
          onPress={() => setTheme(escuro ? "light" : "dark")}
        >
          <Text style={styles.textoBotaoTema}>
            {escuro ? "☀️ Tema claro" : "🌙 Tema escuro"}
          </Text>
        </TouchableOpacity>
        {/* ----####---- FIM: Configuração do contexto de tema ----####---- */}

        {/* ----####---- INICIO: Configuração do animal ----####---- */}
        <Text style={styles.label}>Animal</Text>

        <View style={styles.animaisContainer}>
          {["Cachorro", "Gato", "Coelho", "Pássaro", "Hamster", "Outro"].map(
            (item) => (
              <TouchableOpacity
                key={item}
                style={[
                  styles.animalBotao,
                  animal === item && styles.animalSelecionado,
                ]}
                onPress={() => setAnimal(item)}
              >
                <Text
                  style={[
                    styles.animalTexto,
                    animal === item && styles.animalTextoSelecionado,
                  ]}
                >
                  {item}
                </Text>
              </TouchableOpacity>
            ),
          )}
        </View>
        {/* ----####---- FIM: Configuração do animal ----####---- */}

        <Text style={styles.label}>Nome do Pet</Text>

        <TextInput
          style={styles.input}
          value={nomePet}
          onChangeText={setNomePet}
          placeholder="Digite o nome do pet"
          placeholderTextColor={cores.placeholder}
        />

        <Text style={styles.label}>Idade</Text>

        <TextInput
          style={styles.input}
          value={idadePet}
          onChangeText={setIdadePet}
          keyboardType="numeric"
          placeholder="Digite a idade"
          placeholderTextColor={cores.placeholder}
        />

        <Text style={styles.label}>Vacina</Text>

        <TextInput
          style={styles.input}
          value={vacina}
          onChangeText={setVacina}
          placeholder="Informe as vacinas"
          placeholderTextColor={cores.placeholder}
        />

        <Text style={styles.label}>Raça</Text>

        <TextInput
          style={styles.input}
          value={raca}
          onChangeText={setRaca}
          placeholder="Digite a raça"
          placeholderTextColor={cores.placeholder}
        />

        <Text style={styles.titulo}>Tutor</Text>

        <Text style={styles.label}>Nome</Text>

        <TextInput
          style={styles.input}
          value={nomeTutor}
          onChangeText={setNomeTutor}
          placeholder="Nome do tutor"
          placeholderTextColor={cores.placeholder}
        />

        <Text style={styles.label}>Idade</Text>

        <TextInput
          style={styles.input}
          value={idadeTutor}
          onChangeText={setIdadeTutor}
          keyboardType="numeric"
          placeholder="Idade do tutor"
          placeholderTextColor={cores.placeholder}
        />

        <Text style={styles.label}>Telefone</Text>

        <TextInput
          style={styles.input}
          value={telefone}
          onChangeText={setTelefone}
          keyboardType="phone-pad"
          placeholder="Telefone"
          placeholderTextColor={cores.placeholder}
        />

        <Text style={styles.label}>Endereço</Text>

        <TextInput
          style={styles.input}
          value={endereco}
          onChangeText={setEndereco}
          placeholder="Endereço completo"
          placeholderTextColor={cores.placeholder}
        />
        {/* ----####---- INICIO: Botao gerar QRCODE ----####---- */}
        <TouchableOpacity style={styles.botao} onPress={gerarQRCode}>
          <Text style={styles.textoBotao}>Gerar QR Code</Text>
        </TouchableOpacity>
        {/* ----####---- FIM: Botao gerar QRCODE ----####---- */}

        {qrValue !== "" && (
          <View style={styles.qrContainer}>
            <QRCode
              value={qrValue}
              size={280}
              ecl="H"
              color="#000000"
              backgroundColor="#FFFFFF"
            />

            <Text style={styles.info}>QR Code gerado com sucesso</Text>
          </View>
        )}
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

// ----####---- INICIO: Configuração do contexto de tema ----####----

// CORES DO TEMA CLARO
const coresClaras = {
  fundo: "#FFFFFF",
  texto: "#222222",
  superficie: "#FFFFFF",
  borda: "#CCCCCC",
  placeholder: "#888888",
  azul: "#2196F3",
  branco: "#FFFFFF",
};

// CORES DO TEMA ESCURO
const coresEscuras = {
  fundo: "#151718",
  texto: "#F2F2F2",
  superficie: "#24282A",
  borda: "#555B5E",
  placeholder: "#A7ADB0",
  azul: "#64B5F6",
  branco: "#FFFFFF",
};
// ----####---- FIM: Configuração do contexto de tema ----####----

// ESTILOS DA TELA
function criarEstilos(cores: typeof coresClaras | typeof coresEscuras) {
  return StyleSheet.create({
    tela: {
      flex: 1,
      backgroundColor: cores.fundo,
    },

    container: {
      flex: 1,
      backgroundColor: cores.fundo,
      padding: 20,
    },

    titulo: {
      color: cores.texto,
      fontSize: 30,
      fontWeight: "bold",
      textAlign: "center",
      marginVertical: 20,
    },

    botaoTema: {
      backgroundColor: cores.superficie,
      borderWidth: 1,
      borderColor: cores.azul,
      borderRadius: 20,
      paddingHorizontal: 18,
      paddingVertical: 10,
      alignSelf: "center",
      marginBottom: 10,
    },

    textoBotaoTema: {
      color: cores.azul,
      fontSize: 15,
      fontWeight: "bold",
    },

    label: {
      color: cores.texto,
      fontSize: 16,
      fontWeight: "600",
      marginTop: 12,
      marginBottom: 5,
    },

    input: {
      color: cores.texto,
      borderWidth: 1,
      borderColor: cores.borda,
      borderRadius: 10,
      padding: 12,
      backgroundColor: cores.superficie,
    },

    animaisContainer: {
      flexDirection: "row",
      flexWrap: "wrap",
      gap: 8,
      marginBottom: 10,
    },

    // ----####---- INICIO: Estilos dos botões do animal ----####----
    animalBotao: {
      borderWidth: 1,
      borderColor: cores.azul,
      borderRadius: 20,
      paddingHorizontal: 15,
      paddingVertical: 10,
    },
    animalSelecionado: {
      backgroundColor: cores.azul,
    },

    animalTexto: {
      color: cores.azul,
      fontWeight: "600",
    },

    animalTextoSelecionado: {
      color: cores.branco,
    },
    // ----####---- FIM: Estilos dos botões do animal ----####----

    botao: {
      backgroundColor: cores.azul,
      padding: 15,
      borderRadius: 10,
      alignItems: "center",
      marginTop: 25,
    },

    textoBotao: {
      color: cores.branco,
      fontSize: 18,
      fontWeight: "bold",
    },

    qrContainer: {
      marginTop: 35,
      alignItems: "center",
      justifyContent: "center",
      marginBottom: 80,
      padding: 20,
      backgroundColor: "#FFFFFF",
      borderRadius: 12,
    },

    info: {
      color: "#222222",
      marginTop: 15,
      fontSize: 16,
      fontWeight: "bold",
    },
  });
}
