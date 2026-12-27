# 🐾 Pet QR Code

Aplicativo para cadastrar os dados de um pet e do seu tutor e gerar um QR Code com essas informações, para ajudar a identificar o animal caso ele se perca.

Projeto desenvolvido como trabalho da faculdade por **Sabrina Andrade Lopes**.

## Funcionalidades

- Tema claro e escuro
- Seleção do tipo de animal: cachorro, gato, coelho, pássaro, hamster ou outro
- Cadastro do pet: nome, idade, vacinas e raça
- Cadastro do tutor: nome, idade, telefone e endereço
- Geração do QR Code com os dados preenchidos

## Tecnologias

- React Native
- Expo (SDK 58)
- Expo Router
- TypeScript
- react-native-qrcode-svg

## Como executar

É necessário ter o [Node.js](https://nodejs.org) (versão LTS) e o [Git](https://git-scm.com) instalados.

```bash
git clone https://github.com/Sabrina-Andrade-Lopes/pet-qrcode.git
cd pet-qrcode
npm install
npx expo start
```

Depois, escaneie o código exibido no terminal com o aplicativo **Expo Go** no celular (versão compatível com o SDK 58). Para abrir no navegador, pressione `w`.

## Como usar

1. Escolha o tema claro ou escuro.
2. Selecione o tipo de animal.
3. Preencha os dados do pet e do tutor.
4. Toque em **Gerar QR Code**.
5. Leia o código com a câmera de um celular para ver as informações.

## Estrutura principal

| Arquivo | O que faz |
|---|---|
| `app/(tabs)/index.tsx` | Tela de cadastro, seleção do animal e geração do QR Code |
| `app/(tabs)/explore.tsx` | Tela do leitor de QR Code (em desenvolvimento) |
| `app/(tabs)/_layout.tsx` | Menu de abas |
| `app/_layout.tsx` | Estrutura geral e aplicação do tema |
| `contexts/ThemeContext.tsx` | Controle do tema claro e escuro |

## Limitações atuais

- Os dados não são salvos: ao fechar o aplicativo, o formulário é apagado.
- A leitura de QR Code dentro do aplicativo ainda não foi implementada.
- Os campos não têm validação.
- Qualquer pessoa que ler o QR Code verá os dados do tutor, como telefone e endereço.

## Melhorias futuras

- Leitor de QR Code no próprio aplicativo
- Armazenamento dos cadastros
- Validação dos campos
- Proteção dos dados pessoais