import { type RouteConfig, index, route } from "@react-router/dev/routes";


export default [
    
    /*
    route({
        path: "/event",
        element: "routes/event.tsx",
    }),
    */
    
    index("routes/Form/Login.tsx"),
    route("register", "routes/Form/Register.tsx"),
    route("dashboard", "routes/Dashboard.tsx"),
    
] satisfies RouteConfig;
