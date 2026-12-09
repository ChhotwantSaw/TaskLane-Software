import SchoolSite from "@/components/school-template/SchoolSite";
import { JsonLd } from "@/lib/seo";
import { school } from "@/lib/schools/currentSchool";
import { schoolJsonLd } from "@/lib/schools/schoolSeo";

// The sample school website, shown full page and inside the phone and computer frames on /schools.
// It is a made-up school, so search engines are told not to index it.
export const metadata = {
  title: `${school.name} (sample school website)`,
  description: "A sample school website made by Stellar Solution. The school, names and numbers are made up.",
  alternates: { canonical: "/schools" },
  robots: { index: false, follow: true },
};

export default function SampleSchoolPage() {
  return (
    <>
      {/* The same structured data a real school's site gets (address, hours, FAQ, events). */}
      <JsonLd data={schoolJsonLd(school)} />
      <SchoolSite school={school} />
    </>
  );
}
