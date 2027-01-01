import { lazy, Suspense } from "react";
import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import { ThemePreferenceProvider } from "@/app/theme";
import { ErrorBoundary } from "@/components/ErrorBoundary";
import { retiredPaths, sectionPath, sections } from "@/config/navigation";
import HomePage from "@/pages/HomePage";

const NotFoundPage = lazy(() => import("@/pages/NotFoundPage"));

const errorMessage = <p role="alert" className="shell error-message">Something went wrong. Reload the page to try again.</p>;

export default function App() {
  return (
    <ErrorBoundary fallback={errorMessage}>
      <ThemePreferenceProvider>
        <BrowserRouter>
          <Suspense fallback={null}>
            <Routes>
              {sections.map(({ id }) => <Route key={id} path={sectionPath(id)} element={<HomePage />} />)}
              {Object.entries(retiredPaths).map(([path, id]) => (
                <Route key={path} path={`/${path}`} element={<Navigate to={sectionPath(id)} replace />} />
              ))}
              <Route path="*" element={<NotFoundPage />} />
            </Routes>
          </Suspense>
        </BrowserRouter>
      </ThemePreferenceProvider>
    </ErrorBoundary>
  );
}
