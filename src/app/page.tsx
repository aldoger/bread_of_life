import Word from "@/components/word";
import Gospel from "@/components/gospel";
import { createClient } from "contentful";

export async function getContent() {

    const spaceId = process.env.SPACE_ID as string;
    const accessToken = process.env.ACCESS_TOKEN as string;

    try {
        const client = createClient({
            space: spaceId,
            accessToken: accessToken,
        });

        const res = await client.getEntries({ content_type: "renungan" });

        return {
            props: {
                renungan: res.items
            }
        }
    } catch (error) {
        console.error(error);
        return;
    }
}

export default async function Home() {

  const renungan = await getContent();

  const judgeReflection = `
Pada Injil Yohanes pasal 8 ayat 1 sampai 11 diceritakan ahli-ahli Taurat dan orang-orang Farisi membawa seorang perempuan yang tertangkap berbuat zinah. Mereka mencobai Yesus dengan mengatakan, "Rabi, perempuan ini tertangkap basah ketika ia sedang berbuat zinah. Musa dalam hukum Taurat memerintahkan kita untuk melempari perempuan-perempuan yang demikian. Apakah pendapat-Mu tentang hal itu?"
Mereka ingin menjebak Yesus untuk memperoleh sesuatu yang bisa menyalahkan-Nya. Namun Yesus menjawab, "Barangsiapa di antara kamu tidak berdosa, hendaklah ia yang pertama melemparkan batu kepada perempuan itu." Mendengar hal itu, satu per satu mereka pergi.
Lalu Yesus mendatangi perempuan tersebut dan berkata, "Akupun tidak menghukum engkau. Pergilah, dan jangan berbuat dosa lagi mulai dari sekarang." Firman ini menyatakan betapa besar kasih Yesus kepada seorang perempuan yang sebenarnya layak dihukum pada zaman itu.
Yesus mengampuni, bukan menghukum. Pernyataan-Nya mengingatkan kita bahwa manusia cenderung menghakimi sesama daripada diri sendiri. Kita terlalu fokus pada dosa orang lain, seakan-akan kita tidak berdosa.
Dalam kehidupan sehari-hari, kita sering melihat kasus seperti maling yang dibakar warga atau perempuan selingkuh yang dicaci maki. Banyak dari kita merasa mereka pantas dihukum, padahal tidak ada manusia yang benar atau suci selain Yesus.
Kita semua sebenarnya layak dihukum, sebaik apa pun kita. Karena itu, jika seseorang melakukan kesalahan, hakimilah secara adil dan bukan dengan kekerasan. Yesus sudah lebih dahulu mengasihi kita—bukankah kita juga harus menunjukkan kasih itu kepada sesama?
`.trim();

  const sufferReflection = `Injil Matius pasal 16 ayat 21 sampai 28 diberitahukan syarat mengikuti Yesus. Pada ayat 21 sampai 23, Petrus menegor Yesus. Petrus berkata "Tuhan, kiranya Allah menjauhkan hal itu! Hal itu sekali-kali takkan menimpa Engkau." dan Yesus menjawab
”Enyahlah Iblis. Engkau suatu batu sandungan bagi-Ku, sebab engkau bukan memikirkan apa yang dipikirkan Allah, melainkan apa yang dipikirkan manusia.”. Petrus mengakui Yesus sebagai Mesias namun kenapa Yesus malah menyebut dia iblis? Itu karena Petrus memiliki "perspektif" yang berbeda mengenai Mesias.
Pada waktu itu, Mesias dianggap sebagai seseorang yang memiliki kuasa (intinya orang yang dengan jiwa kepimpinan berkoar dan bisa melakukan apa aja termasuk membasmi musuh). Itu lah kenapa Petrus menyuruh Yesus untuk menjauhkan diri dari dari pihak tua-tua, imam-imam kepala dan ahli-ahli Taurat agar tidak menderita dan dibunuh.
Tapi,Yesus menegor Petrus atas pemikirannya yang salah. Disini, kita belajar bahwa apa yang dipikirkan Allah berbeda dengan apa yang dipikirkan manusia. Kemudian, Yesus melanjutkan dengan kata-kata yang sangat berat. 
”Setiap orang yang mau mengikut Aku, ia harus menyangkal dirinya, memikul salibnya dan mengikut Aku. Karena barangsiapa mau menyelamatkan nyawanya, ia akan kehilangan nyawanya; tetapi barangsiapa kehilangan nyawanya karena Aku, ia akan memperolehnya. Apa gunanya seorang memperoleh seluruh dunia tetapi kehilangan nyawanya? Dan apakah yang dapat diberikannya sebagai ganti nyawanya?”
Ini salah satu perintah Yesus yang belum tentu semua orang mau melakukan. Yesus memerintahkan kita untuk menahan dan menolak keinginan pribadi serta  taat memenuhi kehendakNya. Seberapa banyak dari kita yang sadar pada kehidupan sehari-hari, kita lebih memilih mengikuti keinginan sendiri atau taat kehendak Tuhan. Misal, di jalan gk sengaja ada orang tabrak kita, apakah kita meluapkan emosi kita
ke orang itu atau  menegur dan memaafkannya? atau jika ada orang di jalan memerlukan bantuan, apakah kita membantunya atau kita membiarkannya? Setiap keputusan mau itu keputusan yang kita anggap sepele atau krusial perlu dipertimbangkan dengan baik. Setiap hari kita harus mempertanyakan diri kita ”apa yang menjadi kehendak Tuhan”. Setiap kegiatan, kondisi, atau keputusan perlu dipertimbangkan dengan satu pertanyaan tersebut.
Berdoalah dan mintalah hikmat dan kebijaksanaan dari pada Tuhan agar kita lebih bijak dan taat dalam mengikuti Dia.
`.trim();

  return (
    <div className="font-sans">
      <main className="flex flex-col items-center gap-16 px-6 mt-32">


        {/* INTRO — Full Viewport */}
        <section className="flex flex-col items-center h-screen translate-y-40">
          <div className="flex flex-col w-full max-w-3xl space-y-10">

            <Word
              verse="Markus 16:15"
              text="Lalu Ia berkata kepada mereka: 'Pergilah ke seluruh dunia, beritakanlah Injil kepada segala makhluk.'"
            />

            <p className="text-2xl tracking-wide text-justify leading-relaxed">
              Ini adalah 
            </p>

          </div>
        </section>

        {/* SECTION RENUNGAN */}
        <section className="w-full max-w-3xl space-y-6 p-10">
          <Gospel
            title="Menanggung penderitaan"
            verse="Matius 16:21-28"
            word={
              {
                verse: "Matius 16:24",
                text: "Setiap orang yang mau mengikut Aku, ia harus menyangkal dirinya, memikul salibnya dan mengikut Aku."
              }
            }
            reflection={sufferReflection}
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
