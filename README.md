# NovaFlow: Кроки 🚀

Мобільний клієнт для платформи NovaFlow: інтервальне повторення слів (SM-2), фокус-таймер Pomodoro, трекер серій (streak), розклад та кабінет учня.
Стек: Expo SDK 58, React Native 0.88, React 19, Expo Router, TypeScript (strict), Zustand, TanStack Query, Supabase.

---

## 🚀 Запуск проєкту

### 1. Системні вимоги

- **Node.js**: `>= 22.13` (або `24.3+`, або `26`). Перевірка: `node -v`
- **Менеджер пакетів**: `pnpm` (версія 11+/12)
- **Expo Go**: додаток на телефоні або емуляторі має бути версії для **Expo SDK 58**.

### 2. Встановлення залежностей

```bash
pnpm install
```

### 3. Запуск застосунку

```bash
# Старт розробки (очищення кешу + запуск)
npx expo start -c

# Запуск одразу на підключеному Android-емуляторі
npx expo start -c --android
```

> **Важливо для Expo Go:** переконайтеся, що на вашому фізичному пристрої або в емуляторі встановлено Expo Go саме під SDK 58. Якщо версії різняться, Expo CLI запропонує автоматично оновити додаток.

### 4. Перевірка якості коду та тести

```bash
npx tsc --noEmit    # перевірка типів TypeScript
npx expo lint       # перевірка лінтером ESLint
npx jest            # запуск unit-тестів (SM-2, колоди, схеми)
```

---

## Get started (Expo Starter Reference)

1. Install dependencies

   ```bash
   npm install
   ```

2. Start the app

   ```bash
   npx expo start
   ```

In the output, you'll find options to open the app in a

- [development build](https://docs.expo.dev/develop/development-builds/introduction/)
- [Android emulator](https://docs.expo.dev/workflow/android-studio-emulator/)
- [iOS simulator](https://docs.expo.dev/workflow/ios-simulator/)
- [Expo Go](https://expo.dev/go), a limited sandbox for trying out app development with Expo

You can start developing by editing the files inside the **app** directory. This project uses [file-based routing](https://docs.expo.dev/router/introduction).

## Get a fresh project

When you're ready, run:

```bash
npm run reset-project
```

This command will move the starter code to the **app-example** directory and create a blank **app** directory where you can start developing.

### Other setup steps

- To set up ESLint for linting, run `npx expo lint`, or follow our guide on ["Using ESLint and Prettier"](https://docs.expo.dev/guides/using-eslint/)
- If you'd like to set up unit testing, follow our guide on ["Unit Testing with Jest"](https://docs.expo.dev/develop/unit-testing/)
- Learn more about the TypeScript setup in this template in our guide on ["Using TypeScript"](https://docs.expo.dev/guides/typescript/)

## Learn more

To learn more about developing your project with Expo, look at the following resources:

- [Expo documentation](https://docs.expo.dev/): Learn fundamentals, or go into advanced topics with our [guides](https://docs.expo.dev/guides).
- [Learn Expo tutorial](https://docs.expo.dev/tutorial/introduction/): Follow a step-by-step tutorial where you'll create a project that runs on Android, iOS, and the web.

## Join the community

Join our community of developers creating universal apps.

- [Expo on GitHub](https://github.com/expo/expo): View our open source platform and contribute.
- [Discord community](https://chat.expo.dev): Chat with Expo users and ask questions.
