import type { Document } from "@contentful/rich-text-types";

interface RenunganFields {
  judul: string;
  slug: string;
  ayat: string;
  firman: Document;
  pesan: Document;
}

export { type RenunganFields }