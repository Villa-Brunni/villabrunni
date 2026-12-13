import LunchMenu from "@/components/menu/LunchMenu";

export default function LunchPage() {
  return (
    <main>
      <LunchMenu dates={[
          "2026-11-14",
          "2026-12-15",
          "2026-12-16",
          "2026-12-17",
          "2026-12-18",
        ]} initialDay={"maanantai"} />
    </main>
  );
}