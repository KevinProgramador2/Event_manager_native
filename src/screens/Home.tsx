import AsyncStorage from '@react-native-async-storage/async-storage';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { useEffect, useState } from 'react';
import {
    ActivityIndicator,
    Alert,
    FlatList,
    StyleSheet,
    Text,
    TextInput,
    View,
} from 'react-native';
import { EventCard } from '../components/EventCard';
import { EventModal } from '../components/EventModal';
import { Header } from '../components/Header';
import { STORAGE_KEYS } from '../constants/storage';
import { RootStackParamList } from '../types/event';
import api from '../service/api';
import { Evento } from '../types/event';
import { CORES, RAIO } from '../constants/tema';

type Props = NativeStackScreenProps<RootStackParamList, 'Home'>;

export default function HomeScreen({ navigation }: Props) {
    const [eventos, setEventos] = useState<Evento[]>([]);
    const [carregando, setCarregando] = useState(false);
    const [modalVisivel, setModalVisivel] = useState(false);
    const [eventoEditando, setEventoEditando] = useState<Evento | null>(null);
    const [busca, setBusca] = useState('');

    useEffect(() => {
        carregarEventos();
    }, []);

    const carregarEventos = async () => {
        try {
            setCarregando(true);
            const adminId = await AsyncStorage.getItem(STORAGE_KEYS.ADMIN_ID);
            const response = await api.get('/v1/eventos', { params: { adminId } });
            setEventos(response.data);
        } catch (error) {
            Alert.alert('Erro', 'Não foi possível carregar a lista de eventos.');
        } finally {
            setCarregando(false);
        }
    };

    const handleSalvarEvento = async (payload: {
        nome: string;
        data: string;
        localizacao: string;
        imagem: string;
    }) => {
        const adminId = await AsyncStorage.getItem(STORAGE_KEYS.ADMIN_ID);
        const data = { ...payload, adminId: Number(adminId) };

        try {
            if (eventoEditando) {
                await api.patch(`/v1/eventos/${eventoEditando.id}`, data);
                Alert.alert('Sucesso', 'Evento atualizado!');
            } else {
                await api.post('/v1/eventos', data);
                Alert.alert('Sucesso', 'Evento cadastrado!');
            }

            setModalVisivel(false);
            setEventoEditando(null);
            carregarEventos();
        } catch (error) {
            Alert.alert('Erro', 'Falha ao salvar as informações do evento.');
        }
    };

    const handleExcluirEvento = async (id: string | number) => {
        try {
            await api.delete(`/v1/eventos/${id}`);
            carregarEventos();
        } catch (error) {
            Alert.alert('Erro', 'Não foi possível excluir o evento.');
        }
    };

    const handleLogout = async () => {
        await AsyncStorage.removeItem(STORAGE_KEYS.TOKEN);
        await AsyncStorage.removeItem(STORAGE_KEYS.ADMIN_ID);
        navigation.replace('Login');
    };

    const abrirModalAdicionar = () => {
        setEventoEditando(null);
        setModalVisivel(true);
    };

    const abrirModalEditar = (item: Evento) => {
        setEventoEditando(item);
        setModalVisivel(true);
    };

    const eventosFiltrados = busca.trim()
        ? eventos.filter((evento) =>
            evento.nome.toLowerCase().includes(busca.trim().toLowerCase())
        )
        : eventos;

    return (
        <View style={styles.container}>
            <Header onAdd={abrirModalAdicionar} onLogout={handleLogout} />

            <View style={styles.containerBusca}>
                <TextInput
                    style={styles.campoBusca}
                    placeholder="Buscar eventos"
                    placeholderTextColor={CORES.tealMedio}
                    value={busca}
                    onChangeText={setBusca}
                />
            </View>

            {carregando ? (
                <ActivityIndicator size="large" color={CORES.primaria} style={{ marginTop: 40 }} />
            ) : (
                <FlatList
                    data={eventosFiltrados}
                    keyExtractor={(item) => String(item.id)}
                    contentContainerStyle={styles.listaContainer}
                    ListEmptyComponent={
                        <Text style={styles.textoVazio}>Nenhum evento encontrado</Text>
                    }
                    renderItem={({ item }) => (
                        <EventCard
                            item={item}
                            onEdit={abrirModalEditar}
                            onDelete={handleExcluirEvento}
                        />
                    )}
                />
            )}

            <EventModal
                visible={modalVisivel}
                onClose={() => {
                    setModalVisivel(false);
                    setEventoEditando(null);
                }}
                onSave={handleSalvarEvento}
                evento={eventoEditando}
            />
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: CORES.fundo,
    },
    containerBusca: {
        paddingHorizontal: 16,
        paddingVertical: 12,
    },
    campoBusca: {
        backgroundColor: CORES.branco,
        paddingHorizontal: 16,
        paddingVertical: 10,
        borderRadius: RAIO.campo,
        borderWidth: 1,
        borderColor: CORES.azulClaro,
        fontSize: 15,
        color: CORES.textoPrimario,
    },
    listaContainer: {
        padding: 16,
        flexGrow: 1,
    },
    textoVazio: {
        textAlign: 'center',
        marginTop: 32,
        color: CORES.tealEscuro,
        fontSize: 15,
    },
});