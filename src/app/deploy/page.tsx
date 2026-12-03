import type { Metadata } from "next";
import { TopNav } from "@/components/TopNav";
import { PageLabel } from "@/components/PageLabel";
import { EquipmentGrid } from "@/components/EquipmentGrid";
import { equipment } from "@/data/equipment";

export const metadata: Metadata = {
  title: "Deploy",
  description: "Sound, lighting, video and DJ kit for hire from Psion Systems, London.",
  alternates: { canonical: "/deploy" },
};

export default function DeployPage() {
  return (
    <div className="flex flex-1 flex-col">
      <TopNav />
      <main className="flex-1">
        <div className="px-6 py-14 lg:px-12">
          <PageLabel>Deploy</PageLabel>
          <h1 className="mt-4 max-w-xl text-2xl text-foreground sm:text-3xl">
            Sound, light and video. For hire.
          </h1>
          <p className="mt-4 max-w-md text-base leading-relaxed text-muted">
            The kit we run on our own shows. A pair of decks for the weekend or a full system for a
            stage. Delivery, set-up and crew if you need them.
          </p>
          <p className="mt-4 max-w-md text-base leading-relaxed text-muted">
            This list isn&apos;t everything. If you need something that&apos;s not on it, we source it
            through partners we trust.
          </p>
          <a
            href="mailto:tekh@psion.systems?subject=Kit%20hire"
            className="mt-6 inline-block font-mono text-[11px] uppercase tracking-[0.15em] text-accent hover:underline"
          >
            Ask about hire →
          </a>
        </div>
        <EquipmentGrid items={equipment} />
      </main>
    </div>
  );
}
