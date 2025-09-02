import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { MainLayout } from "./components/layout/MainLayout";
import ScreenplayEditor from "./pages/ScreenplayEditor";
import CharacterDetailsPage from "./pages/CharacterDetailsPage";
import SceneDetailsPage from "./pages/SceneDetailsPage";
import ProjectNavigatorPage from "./pages/ProjectNavigatorPage";
import LocationsPage from "./pages/LocationsPage";
import NotesPage from "./pages/NotesPage";
import WorkflowHistoryPage from "./pages/WorkflowHistoryPage";
import NotFound from "./pages/NotFound";
import { ThemeProvider } from "./components/theme-provider";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <ThemeProvider defaultTheme="system" storageKey="vite-ui-theme">
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<MainLayout />}>
              <Route index element={<ScreenplayEditor />} />
              <Route path="project-navigator" element={<ProjectNavigatorPage />} />
              <Route path="characters" element={<CharacterDetailsPage />} />
              <Route path="scenes" element={<SceneDetailsPage />} />
              <Route path="locations" element={<LocationsPage />} />
              <Route path="notes" element={<NotesPage />} />
              <Route path="workflow-history" element={<WorkflowHistoryPage />} />
              {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
              <Route path="*" element={<NotFound />} />
            </Route>
          </Routes>
        </BrowserRouter>
      </TooltipProvider>
    </ThemeProvider>
  </QueryClientProvider>
);

export default App;