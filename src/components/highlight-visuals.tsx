import soldImg from "@/assets/sold.png.asset.json";
import machinesImg from "@/assets/machines.png.asset.json";
import serviceImg from "@/assets/service.png.asset.json";
import locationsImg from "@/assets/nationwide-network.png.asset.json";

function ImageVisual({ src, alt }: { src: string; alt: string }) {
  return (
    <img
      src={src}
      alt={alt}
      loading="lazy"
      className="h-full w-full object-cover"
    />
  );
}

export function DeliveriesVisual() {
  return <ImageVisual src={soldImg.url} alt="20,000+ machines sold" />;
}

export function MachinesVisual() {
  return <ImageVisual src={machinesImg.url} alt="30+ specialized products showroom" />;
}

export function ServiceVisual() {
  return <ImageVisual src={serviceImg.url} alt="Emtex Guardian Care team" />;
}

export function LocationsVisual() {
  return <ImageVisual src={locationsImg.url} alt="Nationwide support network across India" />;
}
