import { createBrowserRouter, RouterProvider } from "react-router-dom";
import HomePage from "./routes/homePage/HomePage";
import { NavBar } from "./components/navBar/NavBar";
import { Layout } from "./routes/layout/Layout";
import { QualityPage } from "./routes/qualityPage/QualityPage";

function App() {
  const router = createBrowserRouter([
    {
      path: "/",
      element: <Layout />,
      children: [
        {
          path:'/',
          element: <HomePage/>
        },
        {
          path: '/quality',
          element: <QualityPage/>
        }
      ]
    },
  ]);
  return <RouterProvider router={router} />
}

export default App;
