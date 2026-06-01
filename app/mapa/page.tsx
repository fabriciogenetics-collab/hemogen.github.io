import dynamic from "next/dynamic";
import { PageHeader } from "@/components/page-header";
import { Card } from "@/components/ui/card";

const EpidemiologyMap = dynamic(() => import("@/components/epidemiology-map"), { ssr: false });

export default function MapaPage() {
  return (
    <>
      <PageHeader eyebrow="Georreferenciamento" title="Mapa epidemiológico" description="Mapa interativo com OpenStreetMap para distribuição de amostras por bairro, camadas de heatmap e frequência ABO/Rh por região." />
      <Card><EpidemiologyMap /></Card>
    </>
  );
}
