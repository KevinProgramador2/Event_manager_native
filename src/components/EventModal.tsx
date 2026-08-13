import DateTimePicker from '@react-native-community/datetimepicker';
import * as ImagePicker from 'expo-image-picker';
import React, { useEffect, useState } from 'react';
import {
    Alert,
    Image,
    Modal,
    Platform,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from 'react-native';
import { Evento } from '../types/event';
import { CORES, RAIO } from '../constants/tema';

const formatarData = (date: Date): string => {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
};

const parseData = (dateStr: string): Date => {
    const [year, month, day] = dateStr.split('-').map(Number);
    return new Date(year, month - 1, day);
};

interface EventModalProps {
    visible: boolean;
    onClose: () => void;
    onSave: (payload: {
        nome: string;
        data: string;
        localizacao: string;
        imagem: string;
    }) => Promise<void>;
    evento?: Evento | null;
}

export function EventModal({ visible, onClose, onSave, evento }: EventModalProps) {
    const [nome, setNome] = useState('');
    const [data, setData] = useState('');
    const [localizacao, setLocalizacao] = useState('');
    const [imagemUrl, setImagemUrl] = useState('');
    const [imagemSelecionada, setImagemSelecionada] = useState<string | null>(null);
    const [showDatePicker, setShowDatePicker] = useState(false);
    const [dataDate, setDataDate] = useState<Date>(new Date());

    useEffect(() => {
        if (visible) {
            if (evento) {
                setNome(evento.nome);
                setData(evento.data);
                setDataDate(parseData(evento.data));
                setLocalizacao(evento.localizacao);
                setImagemUrl(evento.imagem || '');
            } else {
                setNome('');
                setData('');
                setDataDate(new Date());
                setLocalizacao('');
                setImagemUrl('');
            }
            setImagemSelecionada(null);
        }
    }, [visible, evento]);

    const escolherImagemDaGaleria = async () => {
        const permissao = await ImagePicker.requestMediaLibraryPermissionsAsync();

        if (!permissao.granted) {
            Alert.alert('Permissão Necessária', 'Permita o acesso à galeria para selecionar uma imagem.');
            return;
        }

        const resultado = await ImagePicker.launchImageLibraryAsync({
            mediaTypes: ['images'],
            allowsEditing: true,
            aspect: [4, 3],
            base64: true,
            quality: 0.4,
        });

        if (!resultado.canceled) {
            const imagem = resultado.assets[0];
            setImagemSelecionada(`data:image/jpeg;base64,${imagem.base64}`);
        }
    };

    const handleSave = async () => {
        if (!nome.trim() || !data.trim() || !localizacao.trim()) return;
        await onSave({ nome, data, localizacao, imagem: imagemSelecionada ?? imagemUrl });
    };

    return (
        <Modal visible={visible} animationType="slide" transparent>
            <View style={styles.overlay}>
                <View style={styles.containerModal}>
                    <Text style={styles.tituloModal}>
                        {evento ? 'Editar Evento' : 'Cadastro de Evento'}
                    </Text>

                    <Text style={styles.rotulo}>Título do Evento</Text>
                    <TextInput
                        style={styles.campo}
                        placeholder="Nome do evento"
                        placeholderTextColor={CORES.tealMedio}
                        value={nome}
                        onChangeText={setNome}
                        editable={!evento}
                    />

                    <Text style={styles.rotulo}>Data</Text>
                    <TouchableOpacity
                        style={styles.campo}
                        onPress={() => setShowDatePicker(true)}
                    >
                        <Text style={data ? styles.textoData : styles.textoPlaceholder}>
                            {data || 'Selecione a data'}
                        </Text>
                    </TouchableOpacity>

                    {showDatePicker && (
                        <DateTimePicker
                            value={dataDate}
                            mode="date"
                            display={Platform.OS === 'ios' ? 'spinner' : 'default'}
                            onChange={(event, selectedDate) => {
                                setShowDatePicker(Platform.OS === 'ios');
                                if (selectedDate) {
                                    setDataDate(selectedDate);
                                    setData(formatarData(selectedDate));
                                }
                            }}
                        />
                    )}

                    <Text style={styles.rotulo}>Local</Text>
                    <TextInput
                        style={styles.campo}
                        placeholder="Localização"
                        placeholderTextColor={CORES.tealMedio}
                        value={localizacao}
                        onChangeText={setLocalizacao}
                    />

                    <Text style={styles.rotulo}>Imagem do Evento (opcional)</Text>
                    {imagemSelecionada ? (
                        <View style={styles.containerImagemSelecionada}>
                            <Image
                                source={{ uri: imagemSelecionada }}
                                style={styles.imagemSelecionada}
                            />
                            <TouchableOpacity
                                style={styles.botaoRemoverImagem}
                                onPress={() => setImagemSelecionada(null)}
                            >
                                <Text style={styles.textoRemoverImagem}>Remover imagem</Text>
                            </TouchableOpacity>
                        </View>
                    ) : (
                        <>
                            <TextInput
                                style={styles.campo}
                                placeholder="URL da imagem"
                                placeholderTextColor={CORES.tealMedio}
                                value={imagemUrl}
                                onChangeText={setImagemUrl}
                            />
                            <TouchableOpacity
                                style={styles.botaoSelecionarImagem}
                                onPress={escolherImagemDaGaleria}
                            >
                                <Text style={styles.textoSelecionarImagem}>Selecionar imagem da galeria</Text>
                            </TouchableOpacity>
                        </>
                    )}

                    <TouchableOpacity
                        style={styles.botaoSalvar}
                        onPress={handleSave}
                    >
                        <Text style={styles.textoSalvar}>Salvar Evento</Text>
                    </TouchableOpacity>

                    <TouchableOpacity
                        style={styles.botaoCancelar}
                        onPress={onClose}
                    >
                        <Text style={styles.textoCancelar}>Cancelar</Text>
                    </TouchableOpacity>
                </View>
            </View>
        </Modal>
    );
}

const styles = StyleSheet.create({
    overlay: {
        flex: 1,
        backgroundColor: CORES.sobreposicao,
        justifyContent: 'center',
        padding: 20,
    },
    containerModal: {
        backgroundColor: CORES.quaseBranco,
        borderRadius: RAIO.card,
        padding: 24,
    },
    tituloModal: {
        fontSize: 20,
        fontWeight: 'bold',
        marginBottom: 16,
        textAlign: 'center',
        color: CORES.primaria,
    },
    rotulo: {
        fontSize: 13,
        fontWeight: '600',
        color: CORES.tealEscuro,
        marginBottom: 6,
    },
    campo: {
        backgroundColor: CORES.branco,
        paddingHorizontal: 14,
        paddingVertical: 12,
        borderRadius: RAIO.campo,
        marginBottom: 12,
        borderWidth: 1,
        borderColor: CORES.azulClaro,
        fontSize: 15,
        color: CORES.textoPrimario,
    },
    textoData: {
        fontSize: 15,
        color: CORES.textoPrimario,
    },
    textoPlaceholder: {
        fontSize: 15,
        color: CORES.tealMedio,
    },
    containerImagemSelecionada: {
        marginBottom: 12,
    },
    imagemSelecionada: {
        width: '100%',
        height: 140,
        borderRadius: RAIO.campo,
        marginBottom: 8,
    },
    botaoRemoverImagem: {
        alignSelf: 'center',
        padding: 6,
    },
    textoRemoverImagem: {
        color: CORES.tealEscuro,
        fontSize: 14,
        fontWeight: '600',
    },
    botaoSelecionarImagem: {
        backgroundColor: CORES.branco,
        paddingVertical: 12,
        borderRadius: RAIO.campo,
        borderWidth: 1,
        borderColor: CORES.azulClaro,
        alignItems: 'center',
        marginBottom: 12,
    },
    textoSelecionarImagem: {
        color: CORES.primaria,
        fontSize: 15,
        fontWeight: '600',
    },
    botaoSalvar: {
        backgroundColor: CORES.primaria,
        paddingVertical: 14,
        borderRadius: RAIO.botao,
        alignItems: 'center',
        marginTop: 8,
    },
    textoSalvar: {
        color: CORES.branco,
        fontSize: 16,
        fontWeight: 'bold',
    },
    botaoCancelar: {
        alignItems: 'center',
        padding: 12,
    },
    textoCancelar: {
        color: CORES.tealEscuro,
        fontSize: 15,
        fontWeight: '600',
    },
});