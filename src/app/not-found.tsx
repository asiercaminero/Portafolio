import { Button, Frame, Label, TextLink } from "@/components/ui/primitives";

export default function NotFound() {
  return (
    <Frame className="pb-24 pt-[136px] md:pt-[178px]">
      <Label>Error 404</Label>
      <h1 className="t-display mt-8 max-w-[12ch]">Página no encontrada</h1>
      <p className="t-body mt-8 max-w-[30rem]">Puede que el enlace haya cambiado o que la sección todavía no esté publicada.</p>
      <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-4">
        <Button href="/">Volver al inicio</Button>
        <TextLink href="/proyectos">Ver proyectos</TextLink>
      </div>
    </Frame>
  );
}
