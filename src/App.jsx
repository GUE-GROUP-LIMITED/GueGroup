import { lazy, Suspense, useState } from "react";
import Suspenser from "./components/layout/Suspenser";
const Layout = lazy(() => import("./Layout"));

function App() {
  return (
    <Suspense fallback={<Suspenser />}>
      <Layout />
    </Suspense>
  );
}

export default App;
