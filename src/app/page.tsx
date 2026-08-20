import Word from "@/components/word";
import Gospel from "@/components/gospel";
import { createClient } from "contentful";
import { RenunganCard } from "@/components/renungan-card";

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
  console.log(renungan);

  return (
    <div className="font-sans">
      <main className="flex flex-col items-center gap-16 px-6 mt-32">


        {/* INTRO — Full Viewport */}
        <section className="flex flex-col items-center h-svh translate-y-40">
          <div className="flex flex-col w-full max-w-3xl space-y-10">

            <Word
              verse="Markus 16:15"
              text="Lalu Ia berkata kepada mereka: 'Pergilah ke seluruh dunia, beritakanlah Injil kepada segala makhluk.'"
            />

            <p className="text-2xl tracking-wide text-justify leading-relaxed">
              Website ini berisi beberapa renungan harian ku yang menurutku lumayan mengenai hatiku dan melekat banget.
              Kuharap kamu yang membaca dapat memahami dan merenungi nya juga.  <br /> GOD BLESS
            </p>

          </div>
        </section>

        {/* SECTION RENUNGAN */}
        <section className="w-full max-w-5xl space-y-6 p-10">
        <div className="grid grid-cols-2 gap-6">
          {renungan?.props?.renungan?.map((item: any) => (
            <RenunganCard
              key={item.sys.id}
              Judul={item.fields.judul}
              Ayat={item.fields.ayat}
            />
          ))}
        </div>
      </section>

      </main>
    </div>
  );
}
