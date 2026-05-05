import React from 'react';
import { Text, TouchableOpacity, Alert, Platform } from 'react-native';
import { estilos1 } from '../styleSheet/estilos';

const ItemAluno = ({ aluno }) => {

  const mostrarDetalhes = () => {
    const mensagem =
      `CPF: ${aluno.CPF}\n` +
      `Nascimento: ${aluno.Nascimento}\n` +
      `Ano: ${aluno.Ano}`;

    if (Platform.OS === 'web') {
      alert(`${aluno.Nome}\n\n${mensagem}`);
    } else {
      Alert.alert(aluno.Nome, mensagem);
    }
  };

  return (
    <TouchableOpacity
      style={estilos1.itemContainer}
      onPress={mostrarDetalhes}
      activeOpacity={0.6}
    >
      <Text style={estilos1.nomeAluno}>{aluno.Nome}</Text>
    </TouchableOpacity>
  );
};

export default ItemAluno;
