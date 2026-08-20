import Word from "@/components/word";
import { RenunganCard } from "@/components/renungan-card";
import contentfulClient from "@/utils/contentful-client";
import type { RenunganFields } from "@/types/renungan";

export async function getContent() {

    try {
        const res = await contentfulClient.getEntries({ content_type: "renungan" });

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
          {renungan?.props?.renungan?.map((item) => (
            <RenunganCard
              key={item.sys.id}
              Judul={item.fields.judul as string}
              Ayat={item.fields.ayat as string}
              Slug={item.fields.slug as string}
            />
          ))}
        </div>
      </section>

      </main>
    </div>
  );
}
