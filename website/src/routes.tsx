import { createBrowserRouter } from "react-router";
import Root from "./Root";
import { LandingPage } from "./components/LandingPage";
import { BlogList } from "./components/BlogList";
import { BlogArticle } from "./components/BlogArticle";
import { AppMain } from "./components/AppMain";

export const router = ((routes: any, opts: any = {}) => createBrowserRouter(routes, { basename: import.meta.env.BASE_URL, ...opts }))([
  {
    path: "/",
    Component: Root,
    children: [
      { index: true, Component: LandingPage },
      { path: "blog", Component: BlogList },
      { path: "blog/:articleId", Component: BlogArticle },
      { path: "app", Component: AppMain },
    ],
  },
]);
