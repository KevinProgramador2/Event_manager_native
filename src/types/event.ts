export interface Evento {
  id: string | number;
  nome: string;
  data: string;
  localizacao: string;
  imagem?: string;
}

export interface EventPayload {
  nome: string;
  data: string;
  localizacao: string;
  imagem: string;
  adminId: number;
}

export type RootStackParamList = {
  Login: undefined;
  Cadastro: undefined;
  Home: undefined;
};