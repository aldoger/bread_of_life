import Gospel from "@/components/gospel";
import contentfulClient from "@/utils/contentful-client";
import { Document } from "@contentful/rich-text-types";

async function getContentDetail(slug: string) {
  try {
    const res = await contentfulClient.getEntries({
      content_type: "renungan",
      "fields.slug": slug,
      limit: 1,
    });

    return res.items[0] ?? null;
  } catch (error) {
    console.error(error);
    return null;
  }
}

export default async function Page({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  const content = await getContentDetail(slug);

  if (!content) {
    return <div>Renungan tidak ditemukan</div>;
  }

  return (
    <div className="font-sans">
      <main className="flex flex-col items-center gap-16 px-6 mt-32">
        <section className="w-full max-w-3xl space-y-6 p-10">
           <Gospel
            title={content.fields.judul as string}
            verse={content.fields.ayat as string}
            firman={content.fields.firman as Document}
            pesan={content.fields.pesan as Document}
          />
        </section>
      </main>
    </div>
  );
}