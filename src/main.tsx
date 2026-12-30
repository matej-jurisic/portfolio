import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import {
    createBrowserRouter,
    Navigate,
    RouterProvider,
} from "react-router-dom";
import App from "./app/App.tsx";
import { LanguageProvider } from "./context/ApplicationContext.tsx";
import Cv from "./pages/Cv.tsx";
import Experience from "./pages/Experience.tsx";
import Frontpage from "./pages/Frontpage.tsx";
import PostDetails from "./pages/PostDetails.tsx";
import PostList from "./pages/PostList.tsx";
import ProjectDetails from "./pages/ProjectDetails.tsx";
import ProjectList from "./pages/ProjectList.tsx";

// Links only animate between pages when the routes are defined here. Inside a
// nested <Routes> their viewTransition option is silently dropped.
const router = createBrowserRouter([
    {
        element: <App />,
        children: [
            { path: "/", element: <Frontpage /> },
            { path: "/experience", element: <Experience /> },
            { path: "/projects", element: <ProjectList /> },
            { path: "/projects/:projectName", element: <ProjectDetails /> },
            { path: "/blog", element: <PostList /> },
            { path: "/blog/:postName", element: <PostDetails /> },
            { path: "/cv", element: <Cv /> },
            { path: "*", element: <Navigate to="/" /> },
        ],
    },
]);

createRoot(document.getElementById("root")!).render(
    <StrictMode>
        <LanguageProvider>
            <RouterProvider router={router} />
        </LanguageProvider>
    </StrictMode>
);
