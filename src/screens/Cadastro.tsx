import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { useState } from 'react';
import {
    ActivityIndicator,
    Alert,
    ScrollView,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity
} from 'react-native';
import { RootStackParamList } from '../types/event';
import api from '../service/api';
import { CORES, RAIO } from '../constants/tema';

type Props = NativeStackScreenProps<RootStackParamList, 'Cadastro'>;

export default function CadastroScreen({ navigation }: Props) {
    const [nome, setNome] = useState('');
    const [email, setEmail] = useState('');
    const [senha, setSenha] = useState('');
    const [confirmarSenha, setConfirmarSenha] = useState('');
    const [carregando, setCarregando] = useState(false);

    const handleCadastrar = async () => {
        if (!nome.trim() || !email.trim() || !senha.trim() || !confirmarSenha.trim()) {
            Alert.alert('Campos Pendentes', 'Por favor, preencha todos os campos do formulário.');
            return;
        }

        if (senha.length < 6) {
            Alert.alert('Senha Curta', 'A senha precisa ter pelo menos 6 caracteres.');
            return;
        }

        if (senha !== confirmarSenha) {
            Alert.alert('Erro na Senha', 'A senha e a confirmação de senha não coincidem.');
            return;
        }

        try {
            setCarregando(true);

            await api.post('/v1/admin/', {
                nome: nome.trim(),
                email: email.trim().toLowerCase(),
                senha: senha.trim(),
                confirmarSenha: senha.trim(),
            });

            Alert.alert('Sucesso!', 'Administrador cadastrado com sucesso.', [
                {
                    text: 'OK',
                    onPress: () => navigation.goBack(),
                },
            ]);
        } catch (error: any) {
            let mensagem = 'Não foi possível realizar o cadastro.';

            if (error.response?.status === 401) {
                mensagem = 'Sessão expirada ou não autenticado. Faça login novamente.';
            } else if (error.response?.status === 403) {
                mensagem = 'Acesso negado. Apenas utilizadores com permissão ADMIN podem cadastrar.';
            } else if (error.response?.data?.message) {
                mensagem = error.response.data.message;
            }

            Alert.alert('Erro ao Cadastrar', mensagem);
        } finally {
            setCarregando(false);
        }
    };

    return (
        <ScrollView contentContainerStyle={styles.container}>
            <Text style={styles.titulo}>Novo Administrador</Text>

            <TextInput
                style={styles.campo}
                placeholder="Nome completo"
                placeholderTextColor={CORES.tealMedio}
                value={nome}
                onChangeText={setNome}
            />

            <TextInput
                style={styles.campo}
                placeholder="E-mail"
                placeholderTextColor={CORES.tealMedio}
                value={email}
                onChangeText={setEmail}
                keyboardType="email-address"
                autoCapitalize="none"
            />

            <TextInput
                style={styles.campo}
                placeholder="Senha"
                placeholderTextColor={CORES.tealMedio}
                value={senha}
                onChangeText={setSenha}
                secureTextEntry
            />

            <TextInput
                style={styles.campo}
                placeholder="Confirmar senha"
                placeholderTextColor={CORES.tealMedio}
                value={confirmarSenha}
                onChangeText={setConfirmarSenha}
                secureTextEntry
            />

            <TouchableOpacity
                style={styles.botao}
                onPress={handleCadastrar}
                disabled={carregando}
            >
                {carregando ? (
                    <ActivityIndicator color={CORES.branco} />
                ) : (
                    <Text style={styles.textoBotao}>Cadastrar</Text>
                )}
            </TouchableOpacity>
        </ScrollView>
    );
}

const styles = StyleSheet.create({
    container: {
        flexGrow: 1,
        justifyContent: 'center',
        padding: 24,
        backgroundColor: CORES.fundo,
    },
    titulo: {
        fontSize: 26,
        fontWeight: 'bold',
        textAlign: 'center',
        marginBottom: 28,
        color: CORES.primaria,
    },
    campo: {
        backgroundColor: CORES.branco,
        paddingHorizontal: 16,
        paddingVertical: 14,
        borderRadius: RAIO.campo,
        marginBottom: 16,
        borderWidth: 1,
        borderColor: CORES.azulClaro,
        fontSize: 16,
        color: CORES.textoPrimario,
    },
    botao: {
        backgroundColor: CORES.primaria,
        paddingVertical: 14,
        borderRadius: RAIO.botao,
        alignItems: 'center',
        marginTop: 8,
    },
    textoBotao: {
        color: CORES.branco,
        fontSize: 16,
        fontWeight: 'bold',
    },
});