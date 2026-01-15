import { createBrowserRouter } from "react-router";
import RouteLayout from "./Pages/RouteLayout";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: RouteLayout ,
    children: [
        {
            index:true,
            
        }
    ]
  },
]);