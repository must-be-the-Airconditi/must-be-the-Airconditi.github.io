export type Lang = 'zh' | 'en';

const zh = {
  'nav.projects': '项目', 'nav.about': '关于', 'nav.contact': '联系',
  'hero.hello': '你好，我是',
  'hero.tagline': '折腾 Minecraft 小工具和 Linux 桌面的普通人',
  'hero.sub': '喜欢把东西做成零依赖、开箱即用；用 Arch，写 Python / Shell / JS，命令行、网页、桌面端都碰过。',
  'hero.github': 'GitHub', 'hero.projects': '看项目', 'hero.motd': 'mc-motd 主页',
  'about.title': '关于我',
  'about.1': '正在折腾 Minecraft 相关的小工具，以及 Linux 桌面环境',
  'about.2': '常用 Arch Linux，喜欢把东西做成零依赖、开箱即用',
  'about.3': '写过 Python、Shell、JavaScript，命令行 / 网页 / 桌面端都碰',
  'about.4': '游戏里也听歌',
  'stack.title': '技术栈',
  'projects.title': '项目',
  'projects.motd.d': 'Minecraft 服务器 MOTD 查看器：CLI、本地网页、JavaFX 桌面、Android 四种形态，零运行时依赖。',
  'projects.ftm.d': '在终端里直接启动 Minecraft（Fabric / vanilla）实例，不需要启动器 GUI。',
  'projects.dotfiles.d': 'Arch Linux 桌面配置：Niri + MangoWM + Waybar + Kitty + Zsh。',
  'projects.awesome.d': 'Minecraft 相关的框架、库与软件清单。',
  'projects.link': '仓库',
  'projects.site': '主页',
  'contact.title': '联系',
  'contact.text': '有问题、想提建议，或者只是打个招呼，开 issue 或到 GitHub 找我都行。',
  'contact.mail': '点一下发邮件（地址做了防抓取处理）',
  'footer.built': '用 Astro 构建 · 托管在 GitHub Pages',
};

const en: typeof zh = {
  'nav.projects': 'Projects', 'nav.about': 'About', 'nav.contact': 'Contact',
  'hero.hello': "Hi, I'm",
  'hero.tagline': 'A human tinkering with Minecraft tools and Linux desktops',
  'hero.sub': 'I like things with zero dependencies that just work. Arch user, writing Python / Shell / JS — CLI, web and desktop.',
  'hero.github': 'GitHub', 'hero.projects': 'Projects', 'hero.motd': 'mc-motd site',
  'about.title': 'About',
  'about.1': 'Building small Minecraft tools and tinkering with my Linux desktop',
  'about.2': 'Arch Linux daily driver; zero-dependency, works-out-of-the-box is the goal',
  'about.3': 'Python, Shell and JavaScript — CLI, web and desktop UIs',
  'about.4': 'Also listens to music while gaming',
  'stack.title': 'Stack',
  'projects.title': 'Projects',
  'projects.motd.d': 'Minecraft server MOTD viewer: CLI, local web UI, JavaFX desktop and Android — zero runtime dependencies.',
  'projects.ftm.d': 'Launch Minecraft (Fabric / vanilla) straight from the terminal, no launcher GUI.',
  'projects.dotfiles.d': 'Arch Linux desktop config: Niri + MangoWM + Waybar + Kitty + Zsh.',
  'projects.awesome.d': 'Curated list of Minecraft frameworks, libraries and software.',
  'projects.link': 'repo',
  'projects.site': 'site',
  'contact.title': 'Contact',
  'contact.text': 'Questions, suggestions or just say hi — open an issue or find me on GitHub.',
  'contact.mail': 'Click to write an email (address is obfuscated)',
  'footer.built': 'Built with Astro · hosted on GitHub Pages',
};

export const dict = { zh, en } as const;
export const t = (lang: Lang) => (key: keyof typeof zh) => dict[lang][key];
