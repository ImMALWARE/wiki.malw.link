# Throne

<img src="/img/logo/throne.png" class="right" width="200px">

**[Throne](https://github.com/throneproj/Throne)** — клиент для подключения к [прокси-серверам](/network/vpns/proxy) на Windows, macOS и Linux. Он поддерживает гибкую настройку маршрутизации, [ссылок-подписок](/network/vpns/sublinks) и профилей. Для Android доступно отдельное приложение [Throne for Android](https://github.com/throneproj/ThroneForAndroid).

## История

Throne развился из форка [Nekoray](https://github.com/MatsuriDayo/nekoray), созданного разработчиком Mahdi-zarei. Оригинальный репозиторий Nekoray был архивирован в 2025 году. В Throne обновили интерфейс и добавили новые функции. Интерфейс приложения написан на C++ с использованием [Qt](https://ru.wikipedia.org/wiki/Qt).

<img src="/img/network/vpns/throne/interface.png">

## Особенности

Throne доступен в виде установщика, пакетов и портативных сборок. Он использует ThroneCore на базе sing-box и Xray для профилей, которым требуется это ядро. Среди поддерживаемых протоколов — VLESS, Shadowsocks, Hysteria2, WireGuard и [AmneziaWG](/network/vpns/amneziawg). Приложение поддерживает подписки, правила маршрутизации, автоматический выбор сервера и пользовательские конфигурации.

Настройка Throne может занять время. Ниже приведён пример настройки настольной версии со скриншотами. Для Android см. [официальное руководство](https://throneproj.github.io/android/).

## Скачать приложение

* Windows: https://github.com/throneproj/Throne/releases/download/1.4.6/Throne-1.4.6-windows-universal-installer.exe
* macOS 14.4+ (ARM64): https://github.com/throneproj/Throne/releases/download/1.4.6/Throne-1.4.6-macos-arm64.zip
* Linux deb (x64): https://github.com/throneproj/Throne/releases/download/1.4.6/Throne-1.4.6-debian-amd64.deb
* Linux deb (ARM64): https://github.com/throneproj/Throne/releases/download/1.4.6/Throne-1.4.6-debian-arm64.deb
* Linux x64: https://github.com/throneproj/Throne/releases/download/1.4.6/Throne-1.4.6-linux-amd64.zip
* Linux ARM64: https://github.com/throneproj/Throne/releases/download/1.4.6/Throne-1.4.6-linux-arm64.zip
* Android: https://github.com/throneproj/ThroneForAndroid/releases/download/v2.1.1/Throne-2.1.1-arm64-v8a.apk

Другие сборки, включая версии для старых Windows и macOS, доступны на страницах [релизов Throne](https://github.com/throneproj/Throne/releases/latest) и [релизов Throne for Android](https://github.com/throneproj/ThroneForAndroid/releases/latest). Для macOS также доступен Homebrew, а для Linux — репозитории пакетов и AUR. Подробнее см. [официальную инструкцию по установке](https://throneproj.github.io/get_started/installation/).

## Настройка

1. Выберите тему и язык интерфейса.
2. При желании включите запуск приложения свёрнутым в системный трей.
   <img src="/img/network/vpns/throne/interface-settings.png" class="centered">
3. Включите автоматическое обновление подписок.
4. При необходимости включите очистку списка профилей перед обновлением подписки. При этом результаты их тестирования будут потеряны.
5. Включайте отправку HWID только если этого требует поставщик подписки. При включении Throne передаёт ему идентификатор устройства, модель и версию ОС ([подробнее о передаваемых данных](https://throneproj.github.io/reference/privacy/#hwid)). На скриншоте настройка включена для примера.
   <img src="/img/network/vpns/throne/subscription-settings.png" class="centered">
6. Включите запоминание последнего профиля, чтобы приложение подключалось к нему при запуске.
   <img src="/img/network/vpns/throne/remember-profile.png" class="centered">
7. Если требуется IPv6, включите его в настройках TUN.
   <img src="/img/network/vpns/throne/tun-ipv6.png" class="centered">
8. Выберите режим подключения:
   * **Системный прокси** направляет через Throne приложения, которые используют системные настройки прокси. Права администратора не нужны. Приложения, игнорирующие эти настройки, могут подключаться напрямую; в том числе QUIC-трафик браузера может обходить прокси.
   * **TUN** направляет трафик компьютера через виртуальный сетевой адаптер и требует повышенных прав для ядра. Правила маршрутизации определяют, пойдёт ли перехваченный трафик через прокси, напрямую или будет заблокирован. Проверьте подключение и отсутствие утечек после настройки.

   Если ни один режим не включён, приложения всё равно могут использовать запущенный профиль через вручную настроенный локальный SOCKS- или HTTP-прокси. Подробнее о режимах — в [документации Throne](https://throneproj.github.io/guides/proxy_modes/).
   <img src="/img/network/vpns/throne/connection-modes.png" class="centered">
9. Скопируйте ссылку-подписку и нажмите `Ctrl+V` (на macOS — `Cmd+V`). Выберите создание новой группы подписки: при простом добавлении профилей адрес подписки не сохраняется и автоматически обновлять её не получится.
   <img src="/img/network/vpns/throne/import-subscription.png" class="centered">
10. Отдельные конфигурации, не являющиеся подпиской, можно добавить в обычную группу. Throne также поддерживает [Cloudflare WARP](https://throneproj.github.io/advanced/warp/). Чтобы проверить задержку или скорость, нажмите правой кнопкой мыши на профиль и выберите нужный тест.
    <img src="/img/network/vpns/throne/profile-test.png" class="centered">
11. При необходимости настройте маршрутизацию. Откройте настройки маршрутизации, создайте структурированный профиль, задайте ему имя и добавьте нужные приложения в список «Напрямую». Затем сохраните и выберите профиль. Имя процесса должно совпадать точно; в Linux и macOS для имени без `.exe` используется префикс `processName:`. Правила по имени процесса применяются только к трафику, который поступает в Throne.

    <img src="/img/network/vpns/throne/routing-profile.png" class="centered">

    Подробнее — в [документации по маршрутизации](https://throneproj.github.io/guides/routing/).
12. Проверить наличие обновлений можно через меню программы.
13. Выберите профиль и запустите его кнопкой рядом с меню «Утилиты».
    <img src="/img/network/vpns/throne/updates-and-start.png" class="centered">
14. Чтобы включить автоматический выбор рабочего сервера, создайте новый профиль типа «Автовыбор», укажите его название и выберите группы профилей. Затем запустите созданный профиль.
    <img src="/img/network/vpns/throne/auto-select.png" class="centered">
