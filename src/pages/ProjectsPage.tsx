import { Navigate } from "react-router-dom";

/** 项目集已并入「作品」页，保留路由以免旧链接失效 */
export function ProjectsPage() {
  return <Navigate to="/works" replace />;
}
