import Word from "@/components/word";
import Gospel from "@/components/gospel";

export default function Home() {

  const judgeReflection = `
Pada Injil Yohanes pasal 8 ayat 1 sampai 11 diceritakan ahli-ahli Taurat dan orang-orang Farisi membawa seorang perempuan yang tertangkap berbuat zinah. Mereka mencobai Yesus dengan mengatakan, "Rabi, perempuan ini tertangkap basah ketika ia sedang berbuat zinah. Musa dalam hukum Taurat memerintahkan kita untuk melempari perempuan-perempuan yang demikian. Apakah pendapat-Mu tentang hal itu?"

Mereka ingin menjebak Yesus untuk memperoleh sesuatu yang bisa menyalahkan-Nya. Namun Yesus menjawab, "Barangsiapa di antara kamu tidak berdosa, hendaklah ia yang pertama melemparkan batu kepada perempuan itu." Mendengar hal itu, satu per satu mereka pergi.

Lalu Yesus mendatangi perempuan tersebut dan berkata, "Akupun tidak menghukum engkau. Pergilah, dan jangan berbuat dosa lagi mulai dari sekarang." Firman ini menyatakan betapa besar kasih Yesus kepada seorang perempuan yang sebenarnya layak dihukum pada zaman itu.

Yesus mengampuni, bukan menghukum. Pernyataan-Nya mengingatkan kita bahwa manusia cenderung menghakimi sesama daripada diri sendiri. Kita terlalu fokus pada dosa orang lain, seakan-akan kita tidak berdosa.

Dalam kehidupan sehari-hari, kita sering melihat kasus seperti maling yang dibakar warga atau perempuan selingkuh yang dicaci maki. Banyak dari kita merasa mereka pantas dihukum, padahal tidak ada manusia yang benar atau suci selain Yesus.

Kita semua sebenarnya layak dihukum, sebaik apa pun kita. Karena itu, jika seseorang melakukan kesalahan, hakimilah secara adil dan bukan dengan kekerasan. Yesus sudah lebih dahulu mengasihi kita—bukankah kita juga harus menunjukkan kasih itu kepada sesama?
`.trim();

  const sufferReflection = `
`.trim();

  return (
    <div className="font-sans">
      <main className="flex flex-col items-center gap-16 px-6 mt-32">


        {/* INTRO — Full Viewport */}
        <section className="flex flex-col items-center h-screen translate-y-40">
          <div className="flex flex-col w-full max-w-3xl space-y-10">

            <Word
              verse="Mark 16:15"
              text="And He said unto them, Go ye into all the world, and preach the gospel to every creature."
            />

            <p className="text-2xl tracking-wide text-justify leading-relaxed">
              Halo, saya Aldo. Website ini berisi beberapa catatan dari renungan firman harian saya.
            </p>

          </div>
        </section>

        {/* SECTION RENUNGAN */}
        <section className="w-full max-w-3xl space-y-6 p-10">
          <Gospel
            title="Kristen harus Menderita?"
            verse="Matius 16:24-27"
            word={
              {
                verse: "Matius 16:24",
                text: "Setiap orang yang mau mengikut Aku, ia harus menyangkal dirinya, memikul salibnya dan mengikut Aku."
              }
            }
            reflection=""
          />

          <Gospel 
          title="Menghakimi" 
          verse="Yohanes 8:1-11" 
          word={
            {verse:"Yohanes 8:7", 
              text:'Dan ketika mereka terus-menerus bertanya kepada-Nya, Ia pun bangkit berdiri lalu berkata kepada mereka: "Barangsiapa di antara kamu tidak berdosa, hendaklah ia yang pertama melemparkan batu kepada perempuan itu.'
            }
          }
          reflection={judgeReflection}/> 
        </section>

      </main>
    </div>
  );
}
