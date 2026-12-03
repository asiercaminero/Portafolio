import { Button, Frame, GhostLink, Label } from "@/components/ui/primitives";

export default function NotFound() {
  return (
    <Frame className="flex min-h-[80svh] flex-col justify-end pb-24 pt-36">
      <Label>Error 404</Label>
      <h1 className="t-display mt-8 max-w-[12ch]">Página no encontrada.</h1>
      <p className="t-body mt-8 max-w-[30rem] text-mist">Puede que el enlace haya cambiado o que la sección todavía no esté publicada.</p>
      <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-4">
        <Button href="/">Volver al inicio</Button>
        <GhostLink href="/#proyectos">Ver proyectos</GhostLink>
      </div>
    </Frame>
  );
}
