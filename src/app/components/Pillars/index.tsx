import Image from "next/image";
import Link from "next/link";

type PillarCardProps = {
  image: string;
  name: string;
  role: string;
  wide?: boolean;
};

const PillarCard = ({ image, name, role, wide = false }: PillarCardProps) => {
  return (
    <div className="mx-auto flex flex-col items-center">
      {/* Image */}
      <div
        className="rounded-full border-ternary mx-auto w-48 h-48 lg:w-56 lg:h-56 bg-cover bg-center"
        style={{ backgroundImage: `url('${image}')` }}
      />

      {/* Glass Card + Expand on Hover */}
      <div
        className={`group mt-6 flex flex-col gap-2 rounded-2xl px-5 py-4 cursor-pointer
        bg-white/10 backdrop-blur-xl border border-white/20 shadow-lg
        transition-all duration-300 ease-in-out hover:scale-[1.03]
        ${wide ? "w-80 md:w-96 lg:w-[22rem]" : "w-64"}`}
      >
        <div className="text-lg lg:text-xl font-semibold line-clamp-2 capitalize text-center">
          {name}
        </div>

        <div className="w-24 h-0.5 bg-secondary mx-auto" />

        {/* Expand Role on Hover */}
        <div className="text-sm font-normal overflow-hidden max-h-10 transition-all duration-300 ease-in-out group-hover:max-h-40 text-center">
          {role}
        </div>
      </div>
    </div>
  );
};

const Pillars = (): JSX.Element => {
  return (
    <div className="w-full z-10 flex flex-col md:flex-row md:flex-wrap justify-between items-start px-4 xl:px-0 xl:max-w-6xl mx-auto gap-20">
      {/* ✅ Only Hemlata wider */}
      <PillarCard
        wide={true}
        image="/teachers/dr-hemlata-bagla.jpg"
        name="Col. Prof. Hemlata K. Bagla"
        role="Vice Chancellor, HSNC University, Mumbai"
      />

      <PillarCard
        image="/teachers/dr-tejashree-shanba.jpg"
        name="Prof (Dr.) Tejashree V. Shanbag"
        role="I/C Principal, K.C. College"
      />

      <PillarCard
        image="/teachers/dr-rakhi-gupta.jpg"
        name="Dr. Rakhi Gupta"
        role="HOD (Information Technology), K.C. College"
      />
    </div>
  );
};

export default Pillars;
