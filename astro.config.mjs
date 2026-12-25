// @ts-check
import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';

export default defineConfig({
  devToolbar: { enabled: false },
  integrations: [
    starlight({
      title: '星桥 AstraBridge',
      logo: { src: './src/assets/astrabridge-logo.png', alt: '星桥 AstraBridge' },
      favicon: '/astrabridge-icon.png',
      locales: { root: { label: '简体中文', lang: 'zh-CN' } },
      social: [{ icon: 'external', label: '返回控制台', href: 'https://astrabridgeapi.com/dashboard' }],
      customCss: ['./src/astrabridge.css'],
      components: { Footer: './src/IcpFooter.astro', Sidebar: './src/IcpSidebar.astro' },
      sidebar: [
        { label: '快速入门', items: [{ label: '第一次接入星桥 API', slug: 'guides/example' }] },
        { label: 'AI 最佳实践', items: [{ label: 'Waymark：让多个 AI 共用一个长期记忆库', slug: 'practice/ai-knowledge-workflow' }] },
      ],
    }),
  ],
});
