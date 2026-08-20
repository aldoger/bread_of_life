import { documentToReactComponents } from "@contentful/rich-text-react-renderer";
import { Document } from "@contentful/rich-text-types";

interface GospelProps {
  title: string;
  verse: string;
  firman: Document;
  pesan: Document;
}

export default function Gospel({
  title,
  verse,
  firman,
  pesan,
}: GospelProps) {
  return (
    <section className="space-y-6">

      <h1 className="text-4xl font-semibold">
        {title}
      </h1>

      <h2 className="text-3xl text-white">
        {verse}
      </h2>

      {/* Firman */}
      <div className="space-y-4 text-lg leading-relaxed text-justify">
        {documentToReactComponents(firman)}
      </div>

      {/* Pesan */}
      <div className="space-y-4 text-lg leading-relaxed text-justify">
        {documentToReactComponents(pesan)}
      </div>

    </section>
  );
}