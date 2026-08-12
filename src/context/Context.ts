import { createContext } from "react";
import type { UserDetails } from "../types/authType";

export const User = createContext<UserDetails | null>(null)

