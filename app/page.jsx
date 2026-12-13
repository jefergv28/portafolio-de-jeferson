import Barra from "@/components/portfolio/Barra";
import Portada from "@/components/portfolio/Portada";
import SobreMi from "@/components/portfolio/SobreMi";
import Puente from "@/components/portfolio/Puente";
import ScrollSuave from "@/components/portfolio/ScrollSuave";
import Proyectos from "@/components/portfolio/Proyectos";
import Tecnologias from "@/components/portfolio/Tecnologias";
import Contacto from "@/components/portfolio/Contacto";
import Asistente from "@/components/portfolio/Asistente";

export default function Inicio() {
  return (
    <>
      <ScrollSuave />
      <Barra />
      <main>
        <Portada />
        <SobreMi />
        <Puente />
        <Proyectos />
        <Tecnologias />
        <Contacto />
      </main>
      <Asistente />
    </>
  );
}
