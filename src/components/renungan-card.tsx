export type RenunganCardProps = {
  Judul: string;
  Ayat: string;
};

export function RenunganCard({ Judul, Ayat }: RenunganCardProps) {
  return (
    <div className="h-64 rounded-2xl border border-gray-200 bg-white p-6 shadow-md transition hover:-translate-y-1 hover:shadow-lg">
      <div className="flex h-full flex-col justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">
            {Judul}
          </h1>

          <p className="mt-3 text-lg text-gray-600">
            {Ayat}
          </p>
        </div>

        <p className="text-sm text-gray-400">
          Renungan
        </p>
      </div>
    </div>
  );
}