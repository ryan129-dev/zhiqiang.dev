import { TechnicalResume } from "@/features/resume/TechnicalResume"

type Props = { searchParams: Promise<{ view?: string | string[] }> }

export default async function ResumePage({ searchParams }: Props) {
  return <TechnicalResume classic={(await searchParams).view === "classic"} />
}
