import { BossArena } from "@/components/boss/BossArena";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Boss Battle | Repovive Ascent",
  description: "Face legendary constructs in high-stakes algorithmic combat. Test your competitive programming skills in the Cyberpunk Colosseum.",
};

export default function BossBattlePage() {
  return <BossArena />;
}
