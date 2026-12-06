import LunchMenu from "@/components/menu/LunchMenu";

export default function LunchPage() {
  return (
    <main>
      <LunchMenu dates={[
          "2026-11-07",
          "2026-12-08",
          "2026-12-09",
          "2026-12-10",
          "2026-12-11",
        ]} initialDay={"maanantai"} />
    </main>
  );
}