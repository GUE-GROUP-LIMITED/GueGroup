import { Suspense, useState } from "react";
import Suspenser from "./components/layout/Suspenser";
import Layout from "./Layout";

function App() {
  const [count, setCount] = useState(0);

  return <Suspense fallback={<Suspenser />}>
    <Layout/>
  </Suspense>;
}

export default App;
