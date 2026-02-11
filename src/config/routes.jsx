import { ROLES } from "./constants";

export const ROUTES = {
  FARMER_DASHBOARD: {
    path: "/farmer",
    role: ROLES.FARMER,
  },
  ADMIN_DASHBOARD: {
    path: "/admin",
    role: ROLES.ADMIN,
  },
  STORE_DASHBOARD: {
    path: "/store",
    role: ROLES.STORE_OWNER,
  },
};
