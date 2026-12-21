import LunchMenu from "@/components/menu/LunchMenu";

export default function LunchPage() {
  return (
    <main>
      <LunchMenu dates={[
          "2026-12-21",
          "2026-12-22",
          "2026-12-23",
          "2026-12-24",
          "2026-12-25",
        ]} initialDay={"maanantai"} />
    </main>
  );
}