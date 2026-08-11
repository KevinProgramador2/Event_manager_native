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
            <Text style={styles.title}>Novo Administrador</Text>

            <TextInput
                style={styles.input}
                placeholder="Nome completo"
                value={nome}
                onChangeText={setNome}
            />

            <TextInput
                style={styles.input}
                placeholder="E-mail"
                value={email}
                onChangeText={setEmail}
                keyboardType="email-address"
                autoCapitalize="none"
            />

            <TextInput
                style={styles.input}
                placeholder="Senha"
                value={senha}
                onChangeText={setSenha}
                secureTextEntry
            />

            <TextInput
                style={styles.input}
                placeholder="Confirmar senha"
                value={confirmarSenha}
                onChangeText={setConfirmarSenha}
                secureTextEntry
            />

            <TouchableOpacity
                style={styles.button}
                onPress={handleCadastrar}
                disabled={carregando}
            >
                {carregando ? (
                    <ActivityIndicator color="#FFF" />
                ) : (
                    <Text style={styles.buttonText}>Cadastrar</Text>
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
        backgroundColor: '#F5F5F5',
    },
    title: {
        fontSize: 26,
        fontWeight: 'bold',
        textAlign: 'center',
        marginBottom: 28,
        color: '#1A1A1A',
    },
    input: {
        backgroundColor: '#FFFFFF',
        paddingHorizontal: 16,
        paddingVertical: 12,
        borderRadius: 8,
        marginBottom: 16,
        borderWidth: 1,
        borderColor: '#E0E0E0',
        fontSize: 16,
    },
    button: {
        backgroundColor: '#28A745',
        paddingVertical: 14,
        borderRadius: 8,
        alignItems: 'center',
        marginTop: 8,
    },
    buttonText: {
        color: '#FFFFFF',
        fontSize: 16,
        fontWeight: 'bold',
    },
});
