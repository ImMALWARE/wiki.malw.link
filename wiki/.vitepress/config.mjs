import { defineConfig } from 'vitepress'
import { osKbd } from './kbd.mjs'

export default defineConfig({
  markdown: {
    codeCopyButton: {
      tooltipText: 'Скопировать код',
      copiedText: 'Скопировано'
    },
    container: {
      tipLabel: 'Совет',
      warningLabel: 'Внимание',
      dangerLabel: 'Опасно',
      infoLabel: 'Информация',
      detailsLabel: 'Подробнее'
    },
    config: md => md.use(osKbd)
  },
  title: "Malw.link Wiki",
  description: "(>⩊<)",
  lang: 'ru',
  theme: './theme',
  cleanUrls: true,
  lastUpdated: true,
  ignoreDeadLinks: true,
  sitemap: {
    hostname: 'https://wiki.malw.link'
  },
  locales: {
    root: {
      label: 'Русский',
      lang: 'ru',
    }
  },
  head: [
    [
      'script',
      { async: '', src: 'https://www.googletagmanager.com/gtag/js?id=G-KMJENJYYPP' }
    ],
    [
      'script',
      {},
      `window.dataLayer = window.dataLayer || [];
      function gtag(){dataLayer.push(arguments);}
      gtag('js', new Date());
      gtag('config', 'G-KMJENJYYPP');`
    ],
    [
      'link',
      { rel: 'icon', href: '/favicon.ico' }
    ],
    [
      'script',
      {},
      `(() => {
        const ua = navigator.userAgent;
        document.documentElement.dataset.os =
          /Android/i.test(ua) ? 'android' :
          /iPhone|iPad|iPod/i.test(ua) ? 'ios' :
          /Mac/i.test(ua) ? 'mac' :
          /Win/i.test(ua) ? 'windows' :
          /Linux/i.test(ua) ? 'linux' : '';
      })();`
    ]
  ],
  themeConfig: {
    logo: '/img/main_cat.png',
    siteTitle: 'Malw.link Wiki',
    sidebarMenuLabel: 'Меню',
    returnToTopLabel: 'Наверх',
    docFooter: {
      prev: 'Предыдущая страница',
      next: 'Следующая страница'
    },
    lastUpdated: {
      text: 'Последнее обновление'
    },
    darkModeSwitchLabel: 'Тема',
    lightModeSwitchTitle: 'Переключить на светлую тему',
    darkModeSwitchTitle: 'Переключить на тёмную тему',
    skipToContentLabel: 'Перейти к содержимому',
    outline: {
      label: 'На этой странице'
    },
    notFound: {
      title: 'Страница не найдена',
      quote: 'Вы перешли по неверной или устаревшей ссылке',
      linkText: 'Вернуться на главную'
    },
    search: {
      provider: 'local',
      options: {
        locales: {
          root: {
            translations: {
              button: {
                buttonText: 'Поиск',
                buttonAriaLabel: 'Поиск'
              },
              modal: {
                displayDetails: 'Показать детали',
                resetButtonTitle: 'Сбросить поиск',
                backButtonTitle: 'Закрыть поиск',
                noResultsText: 'Нет результатов',
                footer: {
                  selectText: 'Выбрать',
                  selectKeyAriaLabel: 'Выбрать',
                  navigateText: 'Навигация',
                  navigateUpKeyAriaLabel: 'Стрелка вверх',
                  navigateDownKeyAriaLabel: 'Стрелка вниз',
                  closeText: 'Закрыть',
                  closeKeyAriaLabel: 'esc'
                }
              }
            }
          }
        }
      }
    },
    editLink: {
      pattern: 'https://github.com/ImMALWARE/wiki.malw.link/edit/main/wiki/:path',
      text: 'Редактировать страницу на GitHub'
    },
    sidebar: [
      {
        text: 'Программы на ПК',
        items: [
          { text: 'AutoTotal', link: '/apps/autototal' },
          { text: 'Homebrew', link: '/apps/homebrew' },
          { text: 'MalwTool', link: '/apps/malwtool' },
          { text: 'OnlyOffice', link: '/apps/onlyoffice' },
          { text: 'Rufus', link: '/apps/rufus' },
          { text: 'Spicetify', link: '/apps/spicetify' },
          { text: 'Termius', link: '/apps/termius' },
          { text: 'uBlock Origin', link: '/apps/ubo' },
          { text: 'Vencord и Vesktop', link: '/apps/vencord' },
          { text: 'Ventoy', link: '/apps/ventoy' },
          { text: 'winget', link: '/apps/winget' },
          { text: 'scoop', link: '/apps/scoop' },
          { text: 'scrcpy', link: '/apps/scrcpy' },
          { text: 'Wireshark', link: '/apps/wireshark' },
          { text: 'yt-dlp', link: '/apps/yt-dlp' }
        ]
      },
      {
        text: 'Программы на Android',
        items: [
          { text: 'NFC Card Emulator (Эмулятор карт)', link: '/apps/nfc-card-emulator' },
          { text: 'PCAPdroid', link: '/apps/pcapdroid' },
          { text: 'ReVanced', link: '/apps/revanced' },
          { text: 'SmartTube', link: '/apps/smarttube' },
          { text: 'YTDLnis', link: '/apps/ytdlnis' }
        ]
      },
      {
        text: 'Сервисы',
        items: [
          { text: 'IPFS', link: '/services/ipfs' }
        ]
      },
      {
        text: 'Про сеть',
        items: [
          { text: 'Безопасный DNS-сервер', link: '/network/secure-dns' },
          { text: 'Отслеживание списка доменов, к которым обращаются приложения', link: '/network/get-domains' },
          { text: 'Ускорение устаревших серверов (недоступно в России)', link: '/network/vpns' }
        ]
      },
      {
        text: 'Windows',
        items: [
          { text: 'Выполнение команды в Windows', link: '/windows/run' },
          { text: 'Отображение расширений файлов в Windows', link: '/windows/file-ext' },
          { text: 'Очистка диска в Windows', link: '/windows/cleanmgr' },
          { text: 'Приложение Get Help в Windows', link: '/windows/get-help' },
          { text: 'Переустановка Windows без флешки', link: '/windows/install-without-usb' },
          { text: 'AppData', link: '/windows/appdata' },
          { text: 'HWID', link: '/windows/hwid' },
          { text: 'Windows Subsystem for Android', link: '/windows/wsa' }
        ]
      },
      {
        text: 'Android',
        items: [
          { text: 'Удаление системных приложений без root', link: '/android/uninstall-apps' },
          { text: 'Root-права', link: '/android/root' },
          { text: 'Xposed Framework', link: '/android/xposed' }
        ]
      },
      {
        'text': 'Другое',
        'items': [
          { text: 'Активация всех расширений в Google Chrome', link: '/other/chrome-ext' }
        ]
      }
    ],

    socialLinks: [
      { icon: 'github', link: 'https://github.com/ImMALWARE/wiki.malw.link' },
      { icon: 'discord', link: 'https://malw.link/discord' },
      { icon: 'telegram', link: 'https://t.me/immalware' }
    ]
  }
})
