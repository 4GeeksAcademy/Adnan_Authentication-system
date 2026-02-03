import {
  createBrowserRouter,
  createRoutesFromElements,
  Route,
} from "react-router-dom";

import { Layout } from "./pages/Layout";
import { Home } from "./pages/Home";
import { Single } from "./pages/Single";
import { Demo } from "./pages/Demo";

// ✅ NEW pages
import Signup from "./pages/Signup";
import Login from "./pages/Login";
import Private from "./pages/Private";

export const router = createBrowserRouter(
  createRoutesFromElements(
    <Route path="/" element={<Layout />} errorElement={<h1>Not found!</h1>}>
      {/* Home */}
      <Route path="/" element={<Home />} />

      {/* Existing */}
      <Route path="/single/:theId" element={<Single />} />
      <Route path="/demo" element={<Demo />} />

      {/* ✅ Auth */}
      <Route path="/signup" element={<Signup />} />
      <Route path="/login" element={<Login />} />
      <Route path="/private" element={<Private />} />
    </Route>
  ),
  {
    // keeps your boilerplate basename support
    basename: import.meta.env.VITE_BASENAME || "/",
  }
);
