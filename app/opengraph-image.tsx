import { OG_SIZE, ogImage } from "@/lib/og";

export const dynamic = "force-static";
export const size = OG_SIZE;
export const contentType = "image/png";
export const alt = "Стипендии за ученици и студенти: всички на едно място";

export default async function Image() {
  return ogImage({ title: "Всички стипендии за ученици и студенти на едно място", deadline: "Срокове, суми и условия" });
}
