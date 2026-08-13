import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Alert,
  Switch,
  ActivityIndicator,
} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import api from '../service/api';
import { STORAGE_KEYS } from '../constants/storage';
import { RootStackParamList } from '../types/event';

type Props = NativeStackScreenProps<RootStackParamList, 'Login'>;

export default function LoginScreen({ navigation }: Props) {
  const [email, setEmail] = useState('');
  const [senha, setSenha] = useState('');
  const [gravarSenha, setGravarSenha] = useState(false);
  const [carregando, setCarregando] = useState(false);

  useEffect(() => {
    carregarCredenciaisSalvas();
  }, []);

  const carregarCredenciaisSalvas = async () => {
    try {
      const emailSalvo = await AsyncStorage.getItem(STORAGE_KEYS.SAVED_EMAIL);
      const senhaSalva = await AsyncStorage.getItem(STORAGE_KEYS.SAVED_PASSWORD);

      if (emailSalvo && senhaSalva) {
        setEmail(emailSalvo);
        setSenha(senhaSalva);
        setGravarSenha(true);
      }
    } catch (error) { }
  };

  const handleLogin = async () => {
    if (!email.trim() || !senha.trim()) {
      Alert.alert('Campos obrigatórios', 'Por favor, informe o e-mail e a senha.');
      return;
    }

    if (email.trim() || senha.trim()) {
      Alert.alert('Login feito com sucesso!')
    }

    try {
      setCarregando(true);

      const response = await api.post('/v1/auth/login', { email, senha });

      const { token, adminId } = response.data;

      await AsyncStorage.setItem(STORAGE_KEYS.TOKEN, token);
      await AsyncStorage.setItem(STORAGE_KEYS.ADMIN_ID, String(adminId));

      if (gravarSenha) {
        await AsyncStorage.setItem(STORAGE_KEYS.SAVED_EMAIL, email);
        await AsyncStorage.setItem(STORAGE_KEYS.SAVED_PASSWORD, senha);
      } else {
        await AsyncStorage.removeItem(STORAGE_KEYS.SAVED_EMAIL);
        await AsyncStorage.removeItem(STORAGE_KEYS.SAVED_PASSWORD);
      }

      navigation.replace('Home');
    } catch (error: any) {
      const mensagem =
        error.response?.data?.message ||
        'Não foi possível realizar o login. Verifique suas credenciais.';
      Alert.alert('Erro de Autenticação', mensagem);
    } finally {
      setCarregando(false);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Event Manager</Text>

      <TextInput
        style={styles.input}
        placeholder="E-mail do administrador"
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

      <View style={styles.switchContainer}>
        <Switch
          value={gravarSenha}
          onValueChange={setGravarSenha}
          trackColor={{ false: '#767577', true: '#81b0ff' }}
          thumbColor={gravarSenha ? '#007AFF' : '#f4f3f4'}
        />
        <Text style={styles.switchLabel}>Gravar Senha</Text>
      </View>

      <TouchableOpacity
        style={styles.button}
        onPress={handleLogin}
        disabled={carregando}
      >
        {carregando ? (
          <ActivityIndicator color="#FFF" />
        ) : (
          <Text style={styles.buttonText}>Entrar</Text>
        )}
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.linkButton}
        onPress={() => navigation.navigate('Cadastro')}
      >
        <Text style={styles.linkText}>Não tem conta? Cadastrar-se</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    padding: 24,
    backgroundColor: '#F5F5F5',
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 32,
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
  switchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 24,
  },
  switchLabel: {
    marginLeft: 8,
    fontSize: 16,
    color: '#444444',
  },
  button: {
    backgroundColor: '#007AFF',
    paddingVertical: 14,
    borderRadius: 8,
    alignItems: 'center',
    marginBottom: 16,
  },
  buttonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: 'bold',
  },
  linkButton: {
    alignItems: 'center',
    padding: 8,
  },
  linkText: {
    color: '#007AFF',
    fontSize: 15,
  },
});
