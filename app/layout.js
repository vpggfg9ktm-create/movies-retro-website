import "./globals.css";

export const metadata = {
  title: "午夜胶片馆",
  description: "复古风格经典电影浏览与搜索网站",
};

export default function RootLayout({ children }) {
  return (
    <html lang="zh-CN">
      <body>{children}</body>
    </html>
  );
}
