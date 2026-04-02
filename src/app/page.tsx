export default function Home() {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center bg-gray-50">
      <div className="text-center space-y-4">
        <h1 className="text-4xl font-bold text-gray-900">Next.js 15</h1>
        <p className="text-lg text-gray-500">AWS CI/CD 배포 테스트 프로젝트</p>
        <div className="mt-6 flex gap-4 justify-center">
          <span className="px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-sm font-medium">
            Next.js 15
          </span>
          <span className="px-3 py-1 bg-green-100 text-green-800 rounded-full text-sm font-medium">
            React 19
          </span>
          <span className="px-3 py-1 bg-purple-100 text-purple-800 rounded-full text-sm font-medium">
            TypeScript
          </span>
        </div>
        <p className="text-sm text-gray-400 mt-4">
          <code className="bg-gray-100 px-2 py-1 rounded">GET /api/health</code>
          {" "}— 헬스체크 엔드포인트
        </p>
      </div>
    </main>
  );
}
