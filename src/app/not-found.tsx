import { Button, Container } from "@/components/ui/primitives";

export default function NotFound() {
  return (
    <Container className="pt-40 md:pt-52">
      <p className="label text-spark">Error 404</p>
      <h1 className="display mt-6 text-[clamp(3rem,9vw,8rem)]">
        Esta página
        <br />
        <span className="text-fg-3">no existe.</span>
      </h1>
      <p className="mt-8 max-w-xl text-lg text-fg-2">Puede que el enlace haya cambiado o que la sección todavía no esté publicada.</p>
      <div className="mt-10 flex flex-wrap gap-3">
        <Button href="/">Volver al inicio</Button>
        <Button href="/proyectos" variant="ghost">
          Ver proyectos
        </Button>
      </div>
    </Container>
  );
}
