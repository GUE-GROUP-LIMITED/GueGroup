import { lazy, Suspense } from "react";
import { Analytics } from "@vercel/analytics/react";
import Suspenser from "./components/layout/Suspenser";
const Layout = lazy(() => import("./Layout"));

function App() {
  return (
    <>
      <Suspense fallback={<Suspenser />}>
        <Layout />
      </Suspense>
      <Analytics />
    </>
  );
}

export default App;
