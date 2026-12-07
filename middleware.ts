import createMiddleware from "next-intl/middleware";
import { routing } from "./i18n/routing";

export default createMiddleware(routing);

export const config = {
  // Sve osim API ruta, Next internih fajlova i statičkih fajlova (sa tačkom u imenu)
  matcher: ["/((?!api|_next|_vercel|.*\\..*).*)"],
};
