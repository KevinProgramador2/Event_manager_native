import React from 'react';
import { Alert, Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { Evento } from '../types/event';
import { CORES, RAIO } from '../constants/tema';

interface EventCardProps {
  item: Evento;
  onEdit: (item: Evento) => void;
  onDelete: (id: string | number) => void;
}

export function EventCard({ item, onEdit, onDelete }: EventCardProps) {
  const handleDelete = () => {
    Alert.alert('Confirmar Exclusão', 'Deseja realmente remover este evento?', [
      { text: 'Cancelar', style: 'cancel' },
      {
        text: 'Excluir',
        style: 'destructive',
        onPress: () => onDelete(item.id),
      },
    ]);
  };

  return (
    <View style={styles.card}>
      <Image
        source={{
          uri: item.imagem || 'https://via.placeholder.com/300x150?text=Sem+Imagem',
        }}
        style={styles.imagem}
      />
      <View style={styles.conteudo}>
        <Text style={styles.titulo}>{item.nome}</Text>
        <Text style={styles.info}>{item.data}</Text>
        <Text style={styles.info}>{item.localizacao}</Text>

        <View style={styles.acoes}>
          <TouchableOpacity
            style={[styles.botaoAcao, styles.botaoEditar]}
            onPress={() => onEdit(item)}
          >
            <Text style={[styles.textoBotao, styles.textoEditar]}>Editar</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.botaoAcao, styles.botaoExcluir]}
            onPress={handleDelete}
          >
            <Text style={styles.textoBotao}>Excluir</Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: CORES.branco,
    borderRadius: RAIO.card,
    marginBottom: 16,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: CORES.verdeAguaClaro,
  },
  imagem: {
    width: '100%',
    height: 160,
  },
  conteudo: {
    padding: 16,
  },
  titulo: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 8,
    color: CORES.textoPrimario,
  },
  info: {
    fontSize: 15,
    color: CORES.tealEscuro,
    marginBottom: 4,
  },
  acoes: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    marginTop: 12,
    gap: 8,
  },
  botaoAcao: {
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 8,
  },
  botaoEditar: {
    backgroundColor: CORES.azulClaro,
  },
  botaoExcluir: {
    backgroundColor: CORES.tealEscuro,
  },
  textoBotao: {
    color: CORES.branco,
    fontWeight: 'bold',
  },
  textoEditar: {
    color: CORES.textoEscuro,
  },
});