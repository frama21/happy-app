import {
  createRouter,
  createWebHashHistory,
  createWebHistory
} from "vue-router"
import HomeView from "../views/HomeView.vue"

// Browser/dev (http) uses clean history; the packaged Electron app is loaded
// from file:// where the History API can't resolve deep links, so fall back to
// hash history there. Keeps the same build working in a browser and in Electron.
const history =
  window.location.protocol === "file:"
    ? createWebHashHistory()
    : createWebHistory()

// Feature pages are lazy-loaded so the landing page stays lightweight.
export const router = createRouter({
  history,
  routes: [
    { path: "/", name: "home", component: HomeView },
    {
      path: "/berat-ideal",
      name: "berat-ideal",
      component: () => import("../views/BeratIdealView.vue")
    },
    {
      path: "/alay-gen",
      name: "alay-gen",
      component: () => import("../views/AlayGeneratorView.vue")
    },
    {
      path: "/test-ganteng",
      name: "test-ganteng",
      component: () => import("../views/TestGantengView.vue")
    },
    { path: "/:pathMatch(.*)*", redirect: "/" }
  ]
})
