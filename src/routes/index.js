import { createBrowserRouter } from "react-router-dom";
import App from "../App.js";
import Home from "../pages/Home";
import Searchpage from "../pages/Searchpage.js";
import Explorepage from "../pages/Explorepage.js";
import Detailpage from "../pages/Detailpage.js";

const router = createBrowserRouter([
    {
        path: "/",
        element: <App/>,
        children: [
            { path: "", element: <Home/> },
            { path: ":explore", element: <Explorepage/> },
          {
                    path: ":explore/:id",
                    element: <Detailpage />
                    },

            { path: "search", element: <Searchpage/> }
        ]
    }
])

export default router;
