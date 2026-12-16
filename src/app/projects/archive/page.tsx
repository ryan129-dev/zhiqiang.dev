import { permanentRedirect } from "next/navigation"

export default function LegacyArchivePage() {
  permanentRedirect("/projects")
}
