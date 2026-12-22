import { formatDate, formatMoney, PERIOD_LABELS } from "@/lib/format";
import { OG_SIZE, ogImage } from "@/lib/og";
import { getScholarship, getScholarships } from "@/lib/scholarships";

export const dynamicParams = false;
export const size = OG_SIZE;
export const contentType = "image/png";
export const alt = "Стипендия: сума и краен срок";

export function generateStaticParams() {
  return getScholarships().map((s) => ({ slug: s.slug }));
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const s = getScholarship((await params).slug)!;
  const top = s.amounts.length ? s.amounts.reduce((a, b) => (b.value > a.value ? b : a)) : null;
  return ogImage({
    title: s.name,
    amount: top ? `${s.amounts.length > 1 ? "до " : ""}${formatMoney(top)} ${PERIOD_LABELS[top.period]}` : undefined,
    deadline: s.deadline ? `Срок: ${formatDate(s.deadline)}` : s.rolling,
  });
}
