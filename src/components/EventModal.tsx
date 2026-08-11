import DateTimePicker from '@react-native-community/datetimepicker';
import React, { useEffect, useState } from 'react';
import {
    Modal,
    Platform,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from 'react-native';
import { Evento } from '../types/event';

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
        }
    }, [visible, evento]);

    const handleSave = async () => {
        if (!nome.trim() || !data.trim() || !localizacao.trim()) return;
        await onSave({ nome, data, localizacao, imagem: imagemUrl });
    };

    return (
        <Modal visible={visible} animationType="slide" transparent>
            <View style={styles.modalOverlay}>
                <View style={styles.modalContainer}>
                    <Text style={styles.modalTitle}>
                        {evento ? 'Editar Evento' : 'Novo Evento'}
                    </Text>

                    <TextInput
                        style={styles.input}
                        placeholder="Nome do evento"
                        value={nome}
                        onChangeText={setNome}
                        editable={!evento}
                    />

                    <TouchableOpacity
                        style={styles.input}
                        onPress={() => setShowDatePicker(true)}
                    >
                        <Text style={{ fontSize: 16, color: data ? '#1A1A1A' : '#999' }}>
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

                    <TextInput
                        style={styles.input}
                        placeholder="Localização"
                        value={localizacao}
                        onChangeText={setLocalizacao}
                    />

                    <TextInput
                        style={styles.input}
                        placeholder="URL da imagem (opcional)"
                        value={imagemUrl}
                        onChangeText={setImagemUrl}
                    />

                    <View style={styles.modalButtons}>
                        <TouchableOpacity
                            style={[styles.modalButton, styles.cancelModalButton]}
                            onPress={onClose}
                        >
                            <Text style={styles.cancelModalText}>Cancelar</Text>
                        </TouchableOpacity>

                        <TouchableOpacity
                            style={[styles.modalButton, styles.saveModalButton]}
                            onPress={handleSave}
                        >
                            <Text style={styles.saveModalText}>Salvar</Text>
                        </TouchableOpacity>
                    </View>
                </View>
            </View>
        </Modal>
    );
}

const styles = StyleSheet.create({
    modalOverlay: {
        flex: 1,
        backgroundColor: 'rgba(0,0,0,0.5)',
        justifyContent: 'center',
        padding: 20,
    },
    modalContainer: {
        backgroundColor: '#FFF',
        borderRadius: 12,
        padding: 24,
    },
    modalTitle: {
        fontSize: 20,
        fontWeight: 'bold',
        marginBottom: 16,
        textAlign: 'center',
    },
    input: {
        backgroundColor: '#F9F9F9',
        paddingHorizontal: 14,
        paddingVertical: 10,
        borderRadius: 8,
        marginBottom: 12,
        borderWidth: 1,
        borderColor: '#DDD',
    },
    modalButtons: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginTop: 12,
    },
    modalButton: {
        flex: 1,
        paddingVertical: 12,
        borderRadius: 8,
        alignItems: 'center',
        marginHorizontal: 4,
    },
    cancelModalButton: {
        backgroundColor: '#E0E0E0',
    },
    saveModalButton: {
        backgroundColor: '#007AFF',
    },
    cancelModalText: {
        color: '#333',
        fontWeight: 'bold',
    },
    saveModalText: {
        color: '#FFF',
        fontWeight: 'bold',
    },
});
