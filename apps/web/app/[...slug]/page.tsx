import { redirect } from "next/navigation";
import { getRegionRedirectUrl } from "@f3marshall/redirects";

export default function CatchAll() {
  redirect(getRegionRedirectUrl());
}
