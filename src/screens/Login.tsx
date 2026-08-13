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
import { CORES, RAIO } from '../constants/tema';

type Props = NativeStackScreenProps<RootStackParamList, 'Login'>;

export default function LoginScreen({ navigation }: Props) {
  const [email, setEmail] = useState('');
  const [senha, setSenha] = useState('');
  const [gravarSenha, setGravarSenha] = useState(false);
  const [carregando, setCarregando] = useState(false);
  const [verSenha, setVerSenha] = useState(false);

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

    try {
      setCarregando(true);

      const response = await api.post('/v1/auth/login', { email, senha });

      if (email.trim() || senha.trim()) {
        Alert.alert('Login feito com sucesso!')
      }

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
      <View style={styles.circuloLogo}>
        <View style={styles.calendario}>
          <View style={styles.topoCalendario} />
          <View style={styles.corpoCalendario}>
            <View style={styles.seloVerificacao}>
              <Text style={styles.textoSelo}>✓</Text>
            </View>
            <View style={styles.pinoCalendario} />
          </View>
        </View>
      </View>

      <Text style={styles.titulo}>EventManager</Text>
      <Text style={styles.subtitulo}>Gerencie seus eventos de forma simples e rápida</Text>

      <TextInput
        style={styles.campo}
        placeholder="E-mail do administrador"
        placeholderTextColor={CORES.tealMedio}
        value={email}
        onChangeText={setEmail}
        keyboardType="email-address"
        autoCapitalize="none"
      />

      <View style={styles.containerCampoSenha}>
        <TextInput
          style={styles.campoSenha}
          placeholder="Senha"
          placeholderTextColor={CORES.tealMedio}
          value={senha}
          onChangeText={setSenha}
          secureTextEntry={!verSenha}
        />
        <TouchableOpacity
          style={styles.botaoOlho}
          onPress={() => setVerSenha(!verSenha)}
        >
          <Text style={styles.textoOlho}>{verSenha ? 'Ocultar' : 'Mostrar'}</Text>
        </TouchableOpacity>
      </View>

      <TouchableOpacity
        style={styles.linkRecuperar}
        onPress={() => { }}
        disabled
      >
        <Text style={styles.textoRecuperar}>Esqueceu sua senha?</Text>
      </TouchableOpacity>

      <View style={styles.containerSwitch}>
        <Switch
          value={gravarSenha}
          onValueChange={setGravarSenha}
          trackColor={{ false: CORES.azulClaro, true: CORES.primaria }}
          thumbColor={gravarSenha ? CORES.quaseBranco : CORES.branco}
        />
        <Text style={styles.rotuloSwitch}>Gravar Senha</Text>
      </View>

      <TouchableOpacity
        style={styles.botaoEntrar}
        onPress={handleLogin}
        disabled={carregando}
      >
        {carregando ? (
          <ActivityIndicator color={CORES.branco} />
        ) : (
          <Text style={styles.textoBotaoEntrar}>Entrar</Text>
        )}
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.botaoLink}
        onPress={() => navigation.navigate('Cadastro')}
      >
        <Text style={styles.textoLink}>Não tem conta? Cadastrar-se</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    padding: 24,
    backgroundColor: CORES.fundo,
  },
  circuloLogo: {
    width: 96,
    height: 96,
    borderRadius: RAIO.circular,
    backgroundColor: CORES.verdeAguaClaro,
    alignSelf: 'center',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 20,
  },
  calendario: {
    width: 48,
    height: 48,
    borderRadius: 10,
    backgroundColor: CORES.branco,
    overflow: 'hidden',
  },
  topoCalendario: {
    height: 14,
    backgroundColor: CORES.primaria,
  },
  corpoCalendario: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  seloVerificacao: {
    width: 18,
    height: 18,
    borderRadius: RAIO.circular,
    backgroundColor: CORES.cianoVivo,
    alignItems: 'center',
    justifyContent: 'center',
  },
  textoSelo: {
    color: CORES.textoEscuro,
    fontSize: 11,
    fontWeight: 'bold',
  },
  pinoCalendario: {
    position: 'absolute',
    top: 4,
    left: 6,
    width: 4,
    height: 4,
    borderRadius: RAIO.circular,
    backgroundColor: CORES.primaria,
  },
  titulo: {
    fontSize: 28,
    fontWeight: 'bold',
    textAlign: 'center',
    color: CORES.primaria,
  },
  subtitulo: {
    fontSize: 14,
    textAlign: 'center',
    color: CORES.tealEscuro,
    marginTop: 6,
    marginBottom: 32,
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
  containerCampoSenha: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: CORES.branco,
    borderRadius: RAIO.campo,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: CORES.azulClaro,
  },
  campoSenha: {
    flex: 1,
    paddingHorizontal: 16,
    paddingVertical: 14,
    fontSize: 16,
    color: CORES.textoPrimario,
  },
  botaoOlho: {
    paddingHorizontal: 14,
    paddingVertical: 14,
  },
  textoOlho: {
    color: CORES.primaria,
    fontSize: 14,
    fontWeight: '600',
  },
  linkRecuperar: {
    alignSelf: 'flex-end',
    marginBottom: 8,
  },
  textoRecuperar: {
    color: CORES.tealEscuro,
    fontSize: 14,
  },
  containerSwitch: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 24,
  },
  rotuloSwitch: {
    marginLeft: 8,
    fontSize: 16,
    color: CORES.textoEscuro,
  },
  botaoEntrar: {
    backgroundColor: CORES.primaria,
    paddingVertical: 14,
    borderRadius: RAIO.botao,
    alignItems: 'center',
    marginBottom: 16,
  },
  textoBotaoEntrar: {
    color: CORES.branco,
    fontSize: 16,
    fontWeight: 'bold',
  },
  botaoLink: {
    alignItems: 'center',
    padding: 8,
  },
  textoLink: {
    color: CORES.primaria,
    fontSize: 15,
    fontWeight: '600',
  },
});