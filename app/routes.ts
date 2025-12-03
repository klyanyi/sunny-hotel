import { type RouteConfig, index,route } from "@react-router/dev/routes";

export default [
    route("/admin", "routes/admin.tsx"),
    route("/secure", "routes/secure.tsx"),
    index("routes/home.tsx")
] satisfies RouteConfig;


// export default [index("routes/home.tsx")] satisfies RouteConfig;

