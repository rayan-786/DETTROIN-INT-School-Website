import { Award, BookOpen, GraduationCap, Users } from "lucide-react";

const stats = [
  { icon: Users, number: "500+", label: "Happy Students" },
  { icon: GraduationCap, number: "30+", label: "Expert Educators" },
  { icon: BookOpen, number: "20+", label: "Learning Programs" },
  { icon: Award, number: "10+", label: "Years of Excellence" },
];

export default function Stats() {
  return (
    <section className="bg-[#12372a] py-14">
      <div className="mx-auto grid max-w-7xl grid-cols-2 gap-8 px-5 md:grid-cols-4 lg:px-8">
        {stats.map(({ icon: Icon, number, label }) => (
          <div key={label} className="text-center">
            <Icon className="mx-auto mb-3 text-[#e9b949]" size={30} />
            <p className="text-3xl font-bold text-white md:text-4xl">
              {number}
            </p>
            <p className="mt-2 text-sm text-white/60">{label}</p>
          </div>
        ))}
      </div>
    </section>
  );
}