import Word, { WordProps } from "./word";

interface GospelProps {
  title: string;
  verse: string;
  word: WordProps;
  reflection: string;
}

export default function Gospel({ title, verse, word, reflection }: GospelProps) {

  return (
    <section className="space-y-6">
      <h1 className="text-4xl font-semibold">{title}</h1>
      <h2 className="text-3xl text-white">{verse}</h2>

      <Word {...word} />

      <div className="space-y-4 text-lg leading-relaxed text-justify">
        {reflection.split('\n\n').map((para, idx) => (
          <p key={idx}>
            {para}
          </p>
        ))}
      </div>
    </section>
  );
}
