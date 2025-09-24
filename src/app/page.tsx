export default function HomePage() {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center bg-gray-50 text-center">
      <h1 className="text-4xl font-bold text-blue-600 mb-4">
        خوش آمدید
      </h1>
      <p className="text-lg text-gray-700 mb-6">
        یہ ایک سادہ ہوم پیج ہے جو Next.js اور Tailwind CSS کے ساتھ بنایا گیا ہے۔
      </p>
      <div className="flex gap-4">
        <a href="/about" className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600">
          ہمارے بارے میں
        </a>
        <a href="/contact" className="px-4 py-2 bg-green-500 text-white rounded hover:bg-green-600">
          رابطہ کریں
        </a>
      </div>
    </main>
  );
}
