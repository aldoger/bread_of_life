import { Playwrite_AU_NSW } from "next/font/google";

const playWrite = Playwrite_AU_NSW(
  {
    weight: "400",   
    variable: "--font-playwrite",
  }
)


export default function Home() {
  return (
    <div className="font-sans">
      <main className="flex flex-col gap-[32px] items-center m-10 mt-[130px]">


        <div className="w-full max-w-3xl h-[300px]">
          <blockquote className={`${playWrite.className} w-full px-4 py-3 text-justify border-l-4 border-gray-400 
          text-2xl`}>
            <p className="mb-3">Mark 16:15</p>
            <p className="leading-12">And He said unto them, Go ye into all the world, and preach the gospel to every creature.</p>
          </blockquote>
        </div>

        <div className="text-lg tracking-wide w-svh text-justify leading-9">
          <p>Halo, saya Aldo. Mahasiswa Institut Teknologi Sepuluh Nopember jurusan Rekayasa Perangkat Lunak. Jadi, ini sebenarnya website
            simple saya buat sharing mengenai firman yang saya baca dari saat teduh saya. Seperti dari ayat di atas, pesan Yesus kepada murid-Nya itu
            yaitu untuk memberitakan firman Tuhan ke seluruh dunia. Baru-baru ini saya kepikiran untuk mungkin saya bisa memberitakan firman lewat 
            dari ilmu yang saya pelajari di jurusan saya, lalu jadi nya pakai website. Semoga dari firman lewat web ini bisa memberikan 
            hikmat kebijaksaan kepadamu.
          </p>
        </div>


        <div>
          <h1>Condemnation</h1>
        </div>
      </main>
    </div>
  );
}