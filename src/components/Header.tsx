import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { CORES } from '../constants/tema';

interface HeaderProps {
  onAdd: () => void;
  onLogout: () => void;
}

export function Header({ onAdd, onLogout }: HeaderProps) {
  return (
    <View style={styles.cabecalho}>
      <Text style={styles.titulo}>Meus Eventos</Text>
      <View style={styles.acoes}>
        <TouchableOpacity style={styles.botaoAdicionar} onPress={onAdd}>
          <Text style={styles.textoAdicionar}>+</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.botaoSair} onPress={onLogout}>
          <Text style={styles.textoSair}>Sair</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  cabecalho: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 14,
    backgroundColor: CORES.primaria,
  },
  titulo: {
    color: CORES.branco,
    fontSize: 20,
    fontWeight: 'bold',
  },
  acoes: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  botaoAdicionar: {
    width: 34,
    height: 34,
    borderRadius: 999,
    backgroundColor: CORES.brancoTranslucido,
    alignItems: 'center',
    justifyContent: 'center',
  },
  textoAdicionar: {
    color: CORES.primaria,
    fontSize: 24,
    fontWeight: 'bold',
    lineHeight: 28,
  },
  botaoSair: {
    paddingHorizontal: 8,
    paddingVertical: 6,
  },
  textoSair: {
    color: CORES.branco,
    fontWeight: 'bold',
  },
});