import { Playwrite_AU_NSW } from "next/font/google";

const playWrite = Playwrite_AU_NSW({
  weight: "400",
  variable: "--font-playwrite",
});

export interface WordProps {
  verse: string;
  text: string;
}

export default function Word({ verse, text }: WordProps) {
  return (
    <div className="w-full max-w-3xl">
      <blockquote
        className={`${playWrite.className} w-full px-6 py-4 border-l-4 border-gray-400 text-xl leading-relaxed`}
      >
        <p className="mb-2 font-semibold">{verse}</p>
        <p className="text-white">{text}</p>
      </blockquote>
    </div>
  );
}
