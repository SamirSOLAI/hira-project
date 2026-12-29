import { Outlet } from "react-router";
import Header from "../assets/header/header";
import Footer from "../components/Footer";

export default function MainLayout() {
  return (
    <>
      <Header />
      <Outlet />
      <Footer />
    </>
  );
}
