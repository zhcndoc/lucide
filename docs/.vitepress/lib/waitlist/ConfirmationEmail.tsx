import React from 'react';
import {
  Body,
  Button,
  Container,
  Head,
  Heading,
  Hr,
  Html,
  Link,
  Preview,
  Text,
} from '@react-email/components';

interface ConfirmationEmailProps {
  productName: string;
  confirmUrl: string;
}

const colors = {
  text: '#1f2328',
  muted: '#59636e',
  border: '#e5e7eb',
  accent: '#f56565',
};

const styles = {
  body: {
    margin: 0,
    padding: '32px 0',
    backgroundColor: '#ffffff',
    fontFamily:
      '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif',
    color: colors.text,
  },
  container: { maxWidth: '480px', margin: '0 auto', padding: '0 24px' },
  heading: { fontSize: '22px', lineHeight: '30px', fontWeight: 600, margin: '0 0 16px' },
  text: { fontSize: '15px', lineHeight: '24px', margin: '0 0 16px' },
  button: {
    display: 'inline-block',
    padding: '12px 20px',
    borderRadius: '8px',
    backgroundColor: colors.accent,
    color: '#ffffff',
    fontSize: '15px',
    fontWeight: 600,
    textDecoration: 'none',
  },
  link: { color: colors.muted, wordBreak: 'break-all' as const },
  hr: { borderColor: colors.border, margin: '32px 0 16px' },
  footer: { fontSize: '12px', lineHeight: '18px', color: colors.muted, margin: 0 },
};

export default function ConfirmationEmail({ productName, confirmUrl }: ConfirmationEmailProps) {
  return (
    <Html lang="zh-CN">
      <Head />
      <Preview>确认你的电子邮件地址即可加入 {productName} 的等候名单。</Preview>
      <Body style={styles.body}>
        <Container style={styles.container}>
          <Heading style={styles.heading}>确认加入等候名单</Heading>
          <Text style={styles.text}>
            感谢你关注 {productName}。点击下方按钮确认你的电子邮件地址，我们只会向你发送{' '}
            {productName} 的上线动态。
          </Text>
          <Button
            href={confirmUrl}
            style={styles.button}
          >
            确认电子邮件地址
          </Button>
          <Text style={{ ...styles.text, marginTop: '24px', color: colors.muted }}>
            你也可以将此链接粘贴到浏览器中：{' '}
            <Link
              href={confirmUrl}
              style={styles.link}
            >
              {confirmUrl}
            </Link>
          </Text>
          <Hr style={styles.hr} />
          <Text style={styles.footer}>
            该链接将在 7 天后过期。如果你没有报名，可以忽略这封邮件，我们之后也不会再联系你。{' '}
            <Link
              href="https://lucide.dev/privacy"
              style={{ color: colors.muted }}
            >
              隐私声明
            </Link>
          </Text>
        </Container>
      </Body>
    </Html>
  );
}
