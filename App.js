import React, { useEffect, useState } from 'react';
import { StyleSheet, Text, View, Image, ActivityIndicator, ScrollView } from 'react-native';

export default function App() {
  const [perfil, setPerfil] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("https://mocki.io/v1/0cf465c9-8b46-43fe-ad27-1df4c7e43541")
      .then((res) => res.json())
      .then((json) => {
        setPerfil(json); // 👈 mantém tudo (perfil, endereco, escolaridade)
        setLoading(false);
      })
      .catch(() => {
        setLoading(false);
      });
  }, []);

  if (loading) {
    return (
      <View style={styles.container}>
        <ActivityIndicator size="large" color="#0000ff" />
        <Text>Carregando...</Text>
      </View>
    );
  }

  if (!perfil) {
    return (
      <View style={styles.container}>
        <Text>Erro ao carregar dados</Text>
      </View>
    );
  }

  console.log(perfil);
  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Image source={{ uri: perfil.perfil.imagem }} style={styles.imagem} />
      <Text style={styles.titulo}>Perfil</Text>
      <Text style={styles.texto}>Nome: {perfil.perfil.nome}</Text>
      <Text style={styles.texto}>Idade: {perfil.perfil.idade}</Text>

      <Text style={styles.titulo}>Endereço</Text>
      <Text style={styles.texto}>Rua: {perfil.endereço.rua}</Text>
      <Text style={styles.texto}>Bairro: {perfil.endereço.bairro}</Text>
      <Text style={styles.texto}>Cidade: {perfil.endereço.cidade}</Text>

      <Text style={styles.titulo}>Escolaridade</Text>
      <Text style={styles.texto}>Escola: {perfil.escolaridade.escola}</Text>
      <Text style={styles.texto}>Ano letivo: {perfil.escolaridade["ano letivo"]}</Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    backgroundColor: '#f5f5f5',
    padding: 20,
    alignItems: 'center',
    justifyContent: 'center',
  },
  imagem: {
    width: 120,
    height: 120,
    borderRadius: 60,
    marginBottom: 10,
  },
  titulo: {
    fontSize: 22,
    fontWeight: 'bold',
    marginTop: 20,
    marginBottom: 10,
    width: '70%',
  },
  texto: {
    fontSize: 18,
    marginBottom: 5,
    width: "70%",
  },
});
