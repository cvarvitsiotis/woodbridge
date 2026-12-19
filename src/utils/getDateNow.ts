import "server-only";
import { connection } from "next/server";
import { getDateNow as getRawDateNow } from "@/utils/date";

export async function getDateNow(): Promise<number> {
  await connection();
  return getRawDateNow();
}
