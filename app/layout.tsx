import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "台风来袭 生命至上｜防台防汛安全教育",
  description: "台风预警等级与登陆前、登陆时、过境后的科学避险指南。",
  icons: { icon: "/favicon.svg", shortcut: "/favicon.svg" },
  openGraph: { title: "台风来袭 生命至上", description: "防台防汛安全教育", images: ["/og.png"] },
  twitter: { card: "summary_large_image", title: "台风来袭 生命至上", description: "防台防汛安全教育", images: ["/og.png"] },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="zh-CN"><body>{children}</body></html>;
}
