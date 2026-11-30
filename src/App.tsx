import { BrowserRouter, Route, Routes } from "react-router-dom";
import { ScrollToTop } from "@/components/scroll-to-top";
import { SitePage } from "./pages/site";

const App = () => (
  <BrowserRouter>
    <ScrollToTop />
    <div className="themed-type min-h-screen bg-background text-foreground">
      <Routes>
        <Route path="/" element={ <SitePage /> } />
        <Route path="/:page" element={ <SitePage /> } />
        <Route path="*" element={ <SitePage notFound /> } />
      </Routes>
    </div>
  </BrowserRouter>
);

export default App;
