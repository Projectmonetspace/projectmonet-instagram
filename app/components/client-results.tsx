import Link from "next/link";
import { ArrowRight } from "lucide-react";
import ClientReelRail from "./client-reel-rail";

export default function ClientResults() {
  return <section id="client-results" className="client-results-section dark-section" aria-labelledby="client-results-title">
    <ClientReelRail />
    <div className="page-shell client-results-cta"><p className="client-results-summary">Rune Gibril: <strong>3.15M organic account views</strong> in the early pilot, with zero ad spend.</p><Link className="button button-outline" href="/results/rune-gibril">View case study <ArrowRight aria-hidden="true" /></Link></div>
  </section>;
}
