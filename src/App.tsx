import { BrowserRouter, Routes, Route } from "react-router-dom";
import { ThemeProvider } from "@/components/theme-provider";
import { DocsLayout } from "@/layouts/DocsLayout";
import { IntroPage } from "@/pages/IntroPage";
import { InstallationPage } from "@/pages/InstallationPage";
import { ComponentsPage } from "@/pages/ComponentsPage";
import { ExamplesPage } from "@/pages/ExamplesPage";
import { BlocksPage } from "@/pages/BlocksPage";

export function App() {
  return (
    <ThemeProvider defaultTheme="system">
      <BrowserRouter>
        <Routes>
        <Route path="/" element={<DocsLayout />}>
          <Route index element={<IntroPage />} />
          <Route path="installation" element={<InstallationPage />} />
          <Route path="components" element={<ComponentsPage />} />
          <Route path="examples" element={<ExamplesPage />} />
          <Route path="blocks" element={<BlocksPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
    </ThemeProvider>
  );
}

export default App;
