import LunchMenu from "@/components/menu/LunchMenu";

export default function LunchPage() {
  return (
    <main>
      <LunchMenu dates={[
          "2026-12-28",
          "2026-12-29",
          "2026-12-30",
          "2026-12-31",
          "2027-01-01",
        ]} initialDay={"maanantai"} />
    </main>
  );
}