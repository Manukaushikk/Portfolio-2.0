import { lazy, Suspense } from "react";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import { ErrorBoundary } from "@/components/ErrorBoundary";
import HomePage from "@/pages/HomePage";
import { LinkProvider } from "@astryxdesign/core/Link";
import { Theme } from "@astryxdesign/core/theme";
import { Link } from "react-router-dom";
import { portfolioTheme } from "@/app/portfolioTheme";
import { ThemePreferenceProvider } from "@/app/theme";
import { useThemePreference } from "@/hooks/useThemePreference";
import { sections } from "@/config/navigation";

function AppTheme() {
  const { theme } = useThemePreference();
  return (
    <Theme theme={portfolioTheme} mode={theme}>
      <LinkProvider component={Link}>
        <BrowserRouter>
          <Suspense fallback={null}>
            <Routes>
              <Route path="/" element={<HomePage />} />
              {sections.filter(({ id }) => id !== "top").map(({ id }) => (
                <Route key={id} path={`/${id}`} element={<HomePage />} />
              ))}
              <Route path="*" element={<NotFoundPage />} />
            </Routes>
          </Suspense>
        </BrowserRouter>
      </LinkProvider>
    </Theme>
  );
}

const NotFoundPage = lazy(() => import("@/pages/NotFoundPage"));

const errorMessage = (
  <p role="alert" className="container py-16">
    Something went wrong. Reload the page to try again.
  </p>
);

export default function App() {
  return (
    <ErrorBoundary fallback={errorMessage}>
      <ThemePreferenceProvider>
        <AppTheme />
      </ThemePreferenceProvider>
    </ErrorBoundary>
  );
}
