import { AudiencePage, audienceMetadata } from "@/components/audience-page";

export const metadata = audienceMetadata("abroad");

export default function Page() {
  return <AudiencePage id="abroad" />;
}
