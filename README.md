# Привилегии патриархата

Пародийная аркада на React Native, TypeScript и Expo. Все реплики, графика, шрифты и звуки хранятся локально.

**[Скачать APK для Android](https://github.com/LegendaryAIDeveloper/Privileges-of-the-Patriarchy/releases/download/v1.0.0/Patriarch-1.0.apk)** · [Скачать автономную HTML-версию](https://github.com/LegendaryAIDeveloper/Privileges-of-the-Patriarchy/releases/download/v1.0.0/Patriarch.html) · [Все файлы релиза](https://github.com/LegendaryAIDeveloper/Privileges-of-the-Patriarchy/releases/tag/v1.0.0)

Для Android 7.0 и новее. Чтобы попробовать игру на компьютере, скачайте HTML-файл и откройте его в браузере. Обе версии работают без интернета.

<p align="center">
  <img src="docs/start.png" width="30%" alt="Проверка доступа">
  <img src="docs/perks.png" width="30%" alt="Переключатели привилегий">
  <img src="docs/warning.png" width="30%" alt="Шуточное предупреждение о бане">
</p>

## Как играть

- «Да, подтверждаю» открывает пять переключателей. Нажимать можно на всю строку.
- «Включить всё» открывает финальную реплику совета отцов. Повторное нажатие выключает весь набор.
- «Нет» вызывает шуточное предупреждение о бане в Real Life. Апелляция отменяет бан, но для входа снова нужно ответить на вопрос.
- Кнопка «Назад» закрывает справку или возвращает к проверке. При выходе из панели выбор сбрасывается.
- Динамик включает и выключает звуки. Приложение не проверяет личность, не записывает ответы на диск и не отправляет их на сервер.

## Запуск из исходников

Проект проверен с Node.js 24, npm 11, JDK 17 и Android SDK 36 на Windows. Для удобства выберите короткий путь к проекту, например `C:\dev\arcade`.

```sh
npm ci
npm run check
npm test
npm run web
```

Для установки на запущенный эмулятор или подключённый Android с включённой отладкой по USB задайте `ANDROID_HOME` и `JAVA_HOME`, затем выполните `npm run android`. Используется вариант release со встроенным JavaScript. В автономной конфигурации Android разрешение INTERNET исключено, поэтому сервер Metro на телефоне для этой сборки не нужен. Для интерактивной разработки можно пользоваться веб-версией или Expo Go для SDK 54 через `npm start`.

## Сборка APK без подключённого устройства

В PowerShell из корня проекта выполните следующие команды после `npm ci`.

```powershell
npx expo prebuild --platform android --no-install
Set-Location android
$env:NODE_ENV = "production"
.\gradlew.bat :app:assembleRelease "-PreactNativeArchitectures=arm64-v8a,armeabi-v7a,x86_64" "-Pexpo.useLegacyPackaging=true"
```

На macOS и Linux вместо `.\gradlew.bat` используйте `./gradlew` и задайте `export NODE_ENV=production`. Результат находится в `android/app/build/outputs/apk/release/app-release.apk` относительно корневой папки проекта. Для первой сборки нужен интернет для загрузки зависимостей. В сборочном окружении использовались Build Tools 36.0.0, NDK 27.1.12297006 и CMake 3.22.1. При ошибке о длинном пути в Windows помогут короткие пути проекта и кэша Gradle или Ninja с поддержкой длинных путей. Проверенная версия Ninja — 1.13.2.

Файл APK из комплекта подписан отдельным локальным ключом. Ключ не входит в архив. Шаблон Expo применяет тестовую подпись при самостоятельной сборке. Для установки APK с другой подписью сначала удалите предыдущую версию приложения с тем же именем пакета `dev.arcade.patriarch`. Для публикации настройте собственную подпись.

## Где менять шутки

- `src/session.ts` — список привилегий, реплики и правила переходов.
- `src/entry.tsx` — подтверждение, предупреждение, апелляция и справка.
- `src/panel.tsx` — панель привилегий.
- `src/app.tsx`, `src/arcade.tsx` и `src/sound.ts` — экран, графические компоненты и звук.
- `tests/session.test.mjs` — проверка входа, всех сочетаний привилегий и выхода.
- `assets/fonts` — лицензии шрифтов Golos Text, Russo One и Press Start 2P.

При добавлении привилегии сопоставьте её идентификатор со значком в `glyphs` и обновите текст справки.
