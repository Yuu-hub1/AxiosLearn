
import HomeLayout from "../../views/layouts/home";
import Features from "../../views/pages/feature";
import HomePage from "../../views/pages/home";
import Filter from "../../views/pages/home/pisah/filter";
import Pagination from "../../views/pages/home/pisah/paginate";
import Search from "../../views/pages/home/pisah/search";
import Sort from "../../views/pages/home/pisah/sort";

export const homeRoutes = {
  path: "/",
  element: <HomeLayout/> ,
  children: [
    { index: true, element: <HomePage/> },
    { path:"features", element: <Features/> },
    { path:"sort", element: <Sort/> },
    { path:"search", element: <Search/> },
    { path:"filter", element: <Filter/> },
    { path:"paginate", element: <Pagination/> },
  ],
};
