import SiteHeader from "./common/SiteHeader";
import SiteFooter from "./common/SiteFooter";
import Home from "./sections/Home";
import Themes from "./sections/Themes";
import Features from "./sections/Features";
import Updates from "./sections/Updates";

export default function HomePage() {
  return (
    <div className="min-h-screen bg-canvas text-fg">
      <SiteHeader activeItemId="home" />
      <main>
        <Home />
        <Themes />
        <Features />
        <Updates />
      </main>
      <SiteFooter />
    </div>
  );
}
