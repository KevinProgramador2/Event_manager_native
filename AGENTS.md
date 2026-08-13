# Expo HAS CHANGED

Read the exact versioned docs at https://docs.expo.dev/versions/v54.0.0/ before writing any code.

# Reversão de visual ("voltarTudo")

- Quando o usuário digitar **"voltarTudo"**, reverter todas as alterações para o estado original do projeto:
  `git reset --hard estado-original` (tag criada no commit `7f1c924`, antes do redesenho visual).
- Depois de reverter, limpar a tag: `git tag -d estado-original` e recriá-la no HEAD se um novo baseline for desejado.
