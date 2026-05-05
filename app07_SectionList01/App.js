import React from 'react';
import { View, Text, SectionList, SafeAreaView } from 'react-native';

import dados_Alunos from './src/dados/alunos.json';
import { estilos1 } from './src/styleSheet/estilos';

import ItemAluno from './src/components/Conteudo';
import CabecalhoCurso from './src/components/Cabecalho';

export default function App() {
  return (
    <SafeAreaView style={estilos1.fundo}>
      <Text style={estilos1.tituloPrincipal}>Alunos por curso </Text>

      <SectionList
        sections={dados_Alunos}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => <ItemAluno aluno={item} />}
        renderSectionHeader={({ section }) => (
          <CabecalhoCurso titulo={section.title} />
        )}
        stickySectionHeadersEnabled={true}
      />
    </SafeAreaView>
  );
}
