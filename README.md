# Event Manager — Mobile

Aplicativo mobile desenvolvido em **React Native** com **Expo** para gerenciamento de eventos, integrado à [Event Manager API](https://github.com/KevinProgramador2/Gerenciador_de_eventos).

![React Native](https://img.shields.io/badge/React%20Native-0.81-61DAFB?logo=react)
![Expo](https://img.shields.io/badge/Expo-54-000020?logo=expo)
![TypeScript](https://img.shields.io/badge/TypeScript-5.9-3178C6?logo=typescript)
![Axios](https://img.shields.io/badge/Axios-1.x-5A29E4)

## Funcionalidades

- Login com opção de **Gravar Senha** para acesso rápido
- Cadastro de novo administrador
- Navegação protegida — Home só acessível após login
- Listagem de eventos do administrador autenticado
- Criar, editar e excluir eventos
- Modal para cadastro de novos eventos com seletor de data
- Upload de imagem pela galeria (Base64) ou por URL
- Barra de busca para filtrar eventos na Home
- Tema centralizado em `src/constants/tema.ts`
- Token JWT salvo via `AsyncStorage`
- Injeção automática do token em todas as requisições

## Tecnologias

| Tecnologia | Uso |
|---|---|
| React Native 0.81 | Interface mobile |
| Expo 54 | Plataforma de desenvolvimento |
| TypeScript 5.9 | Tipagem estática |
| React Navigation (Native Stack) | Navegação entre telas |
| Axios | Comunicação com a API |
| AsyncStorage | Persistência local (token, credenciais) |
| DateTimePicker | Seletor de data nativo |
| Expo ImagePicker | Seleção de imagem da galeria |

## Estrutura do Projeto

| Pasta/Arquivo | Conteúdo |
|---|---|
| `src/screens/` | Login, Cadastro, Home |
| `src/components/` | EventCard, EventModal, Header |
| `src/navigation/` | AppNavigator — Stack (Login → Cadastro → Home) |
| `src/service/` | api.ts — axios com interceptor de token |
| `src/constants/` | Tema centralizado (cores e raios) e chaves do AsyncStorage |
| `src/types/` | Tipagens TypeScript (Evento, navegação) |

## Convenções

- Nomenclatura de variáveis, funções e estilos em português (ex.: `carregando`, `abrirModalAdicionar`, `botaoSalvar`)
- Cores e raios centralizados em `src/constants/tema.ts` — sem valores hexadecimais espalhados no código

## Imagens de eventos

O campo `imagem` aceita uma **URL** ou uma imagem em **Base64** vinda da galeria. Para armazenar Base64, a coluna `imagem` do banco precisa ser `TEXT` — em bancos criados antes dessa mudança, execute `ALTER TABLE eventos ALTER COLUMN imagem TYPE TEXT;`.

## Como executar

**Pré-requisitos:** Node.js, Expo CLI e Expo Go instalado no celular.

1. Instale as dependências:
```bash
npm install
```

2. Configure o `.env` na raiz do projeto:
```env
EXPO_PUBLIC_SEU_IP_LOCAL=192.168.x.x
EXPO_PUBLIC_PORTA_API=8080
```
> Use o IP local da máquina onde a API está rodando — não use `localhost`.

3. Inicie o projeto:
```bash
npx expo start
```

4. Escaneie o QR Code com o app **Expo Go** no celular.

## Arquitetura de autenticação

O token JWT é salvo no `AsyncStorage` após o login e injetado automaticamente em todas as requisições via interceptor do Axios. Se a opção "Gravar Senha" estiver ativa, o e-mail e senha também são persistidos localmente para preenchimento automático no próximo acesso.
