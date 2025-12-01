import Image from "next/image";

export default function Home() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen py-2">
      <div className="border rounded-lg p-6 bg-gray-100 border-black/10 shadow-lg text-black">
        <h1 className="text-4xl font-bold text-center">
          SZOSP
        </h1>
        <p className="mt-4 text-center text-lg">
          Zaloguj się aby kontynuować
        </p>
        <form className="mt-6 flex flex-col space-y-4">
          <input
            type="text"
            placeholder="Nazwa użytkownika"
            className="px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          <input
            type="password"
            placeholder="Hasło"
            className="px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          <button
            type="submit"
            className="bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-700 transition"
          >
            Zaloguj się
          </button>
        </form>
      </div>
    </div>
  );
}
