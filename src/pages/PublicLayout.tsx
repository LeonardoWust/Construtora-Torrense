import { Outlet } from "react-router-dom";
import Nav from "../components/Nav";
import Footer from "../components/Footer";
import WaFloat from "../components/WaFloat";
import ScrollProgress from "../components/ScrollProgress";
import GoldThread from "../components/GoldThread";
import PageTransition from "../components/PageTransition";

export default function PublicLayout() {
  return (
    <>
      <a href="#conteudo" className="skip-link">
        Pular para o conteúdo
      </a>
      <ScrollProgress />
      <Nav />
      <div id="conteudo" tabIndex={-1}>
        <GoldThread />
        <Outlet />
      </div>
      <Footer />
      <WaFloat />
      <PageTransition />
    </>
  );
}
