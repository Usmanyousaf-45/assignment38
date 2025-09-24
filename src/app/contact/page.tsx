export default function ContactPage() {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center bg-gray-200 text-center">
      <h1 className="text-3xl font-bold text-green-600 mb-4">
        رابطہ کریں
      </h1>
      <p className="text-lg text-gray-700 mb-6">
        اگر آپ ہم سے رابطہ کرنا چاہتے ہیں تو نیچے دیا گیا فارم استعمال کریں۔
      </p>
      <form className="bg-white p-6 rounded shadow-md w-80">
        <input
          type="text"
          placeholder="نام"
          className="w-full mb-3 px-3 py-2 border rounded"
        />
        <input
          type="email"
          placeholder="ای میل"
          className="w-full mb-3 px-3 py-2 border rounded"
        />
        <textarea
          placeholder="پیغام"
          className="w-full mb-3 px-3 py-2 border rounded"
        ></textarea>
        <button className="w-full bg-green-500 text-white py-2 rounded hover:bg-green-600">
          بھیجیں
        </button>
      </form>
    </main>
  );
}
