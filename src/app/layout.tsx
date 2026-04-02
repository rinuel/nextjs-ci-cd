import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Next.js CI/CD Test",
  description: "AWS CI/CD 배포 테스트 프로젝트",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ko">
      <body>{children}</body>
    </html>
  );
}
