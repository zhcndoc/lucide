export interface WaitlistProduct {
  /** Sent to the API as `product` and to analytics. */
  id: string;
  path: string;
  name: string;
  titlePrefix: string;
  titleAccent: string;
  badge: string;
  subtitle: string;
  cardDescription: string;
  useCaseLabel: string;
  useCasePlaceholder: string;
  survey: {
    title: string;
    embedSrc: string;
  };
}

export const waitlistProducts: Record<string, WaitlistProduct> = {
  mcp: {
    id: 'mcp',
    path: '/mcp',
    name: 'Lucide MCP',
    titlePrefix: 'Lucide',
    titleAccent: 'MCP',
    badge: '即将推出',
    subtitle:
      '这款 MCP 服务器让你的编程智能体搜索所有 Lucide 图标，并为你正在使用的框架编写代码。',
    cardDescription: '你会收到一封确认邮件，之后只会收到 Lucide MCP 的上线动态。',
    useCaseLabel: '你会搭配哪款 AI 工具使用？',
    useCasePlaceholder: '例如 Claude Code、Cursor、Copilot',
    survey: {
      title: '帮助我们完善 Lucide MCP',
      embedSrc:
        'https://tally.so/embed/4aJ4xr?alignLeft=1&transparentBackground=1&dynamicHeight=1&formEventsForwarding=1',
    },
  },
};
