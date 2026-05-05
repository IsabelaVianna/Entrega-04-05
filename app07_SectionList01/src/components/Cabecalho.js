import React from 'react';
import { View, Text } from 'react-native';
import { estilos1 } from '../styleSheet/estilos';

const CabecalhoCurso = ({ titulo }) => {
  return (
    <View style={estilos1.cabecalhoContainer}>
      <Text style={estilos1.cabTexto}>{titulo}</Text>
    </View>
  );
};

export default CabecalhoCurso;
