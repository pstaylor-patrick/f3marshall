import { redirect } from "next/navigation";
import { getStatsRedirectUrl } from "@f3marshall/redirects";

export default function StatsRedirect() {
  redirect(getStatsRedirectUrl());
}
