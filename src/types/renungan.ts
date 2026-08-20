import type { EntryFieldTypes, EntrySkeletonType } from "contentful";

type RenunganSkeleton = EntrySkeletonType<
  {
    judul: EntryFieldTypes.Symbol;
    slug: EntryFieldTypes.Symbol;
    ayat: EntryFieldTypes.Symbol;
    firman: EntryFieldTypes.RichText;
    pesan: EntryFieldTypes.RichText;
  },
  "renungan"
>;

export { type RenunganSkeleton };