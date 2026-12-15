import { createServerFn } from "@tanstack/react-start";
import { getRequest } from "@tanstack/react-start/server";
import { isNatalHost } from "./natal-site";

/** Diz se a requisição chegou pelo subdomínio da campanha de Natal. */
export const getSiteVariant = createServerFn({ method: "GET" }).handler(
  async () => ({
    natal: isNatalHost(new URL(getRequest().url).hostname),
  }),
);
