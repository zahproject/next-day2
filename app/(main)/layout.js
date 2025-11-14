import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";

export const metadata = {
  title: "Day2",
};

export default function MainLayout({ children }) {
  return (
    <div>
      <Navbar />
      <main className="min-h-screen px-6 py-10">{children}</main>
      <Footer />
    </div>
  );
}