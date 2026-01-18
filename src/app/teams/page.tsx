import Footer from "../components/Footer";

interface CardProps {
  image: string;
  name: string;
  role: string;
}

const Card = ({ image, name, role }: CardProps) => (
  <div className="mx-auto">
    <div
      className="rounded-full border-ternary mx-auto w-48 h-48 lg:w-44 lg:h-44 bg-cover bg-center"
      style={{ backgroundImage: `url('${image}')` }}
    />

    {/* ✅ group added here */}
    <div
      className="group mt-6 w-52 p-4 rounded-2xl text-center cursor-pointer
      bg-white/10 backdrop-blur-md border border-white/20 shadow-xl
      transition-all duration-300 hover:scale-[1.03]"
    >
      <div className="text-base font-semibold text-white capitalize">
        {name}
      </div>

      <div className="w-24 h-0.5 bg-secondary mx-auto my-2" />

      {/* ✅ group-hover triggers expand */}
      <div className="expand-text text-sm text-white/80 group-hover:max-h-40">
        {role}
      </div>
    </div>
  </div>
);


const Teams = () => {
  return (
    <main className="flex flex-col items-center justify-between gap-20 lg:gap-32 pb-12">
      <div className="w-full flex flex-col justify-between items-start px-4 xl:px-0 xl:max-w-6xl mx-auto gap-20">
        <h2 className="text-secondary text-[28px] md:text-[40px] font-normal leading-[48px]">
          Our Pillars
        </h2>

        <div className="flex flex-wrap gap-20">
          <Card image="/teachers/dr-hemlata-bagla.jpg" name="Col. Prof. Hemlata K. Bagla" role="Vice Chancellor, HSNC University, Mumbai" />
          <Card image="/teachers/dr-tejashree-shanba.jpg" name="Prof. (Dr.) Tejashree V. Shanbag" role="I/C Principal, K.C. College" />
          <Card image="/teachers/dr-shalini-r-sinha.jpg" name="Prof. Shalini R. Sinha" role="Vice Principal, K.C. College" />
          <Card image="/teachers/ritika-pathak.jpg" name="Dr. Ritika Pathak" role="Vice Principal, K.C. College" />
          <Card image="/teachers/rajesh-samant.jpg" name="Prof. Rajesh Samant" role="Vice Principal, K.C. College" />
          <Card image="/teachers/dr-rakhi-gupta-2.jpg" name="Dr. Rakhi Gupta" role="HOD (Information Technology), K.C. College" />
          <Card image="/teachers/neha-patel.jpg" name="Mrs. Neha Patel" role="Teacher In-Charge, Systematic Chaos" />
          <Card image="/teachers/pragati-thawani.jpg" name="Dr. Pragati Thawani" role="Assistant Professor" />
          <Card image="/teachers/sandhya-bhavsar.jpg" name="Mrs. Sandhya Bhavsar" role="Assistant Professor" />
          <Card image="/teachers/nashrah-gowalker.jpg" name="Mrs. Nashrah Gowalker" role="Assistant Professor" />
          <Card image="/teachers/ayesha-shaikh.jpg" name="Ms. Aisha Shaikh" role="Assistant Professor" />
          <Card image="/teachers/kaushal-shah.jpg" name="Mr. Kaushal Shah" role="Motivating Faculty" />
        </div>

        <h2 className="text-secondary text-[28px] md:text-[40px] font-normal leading-[48px]">
          Core Committee
        </h2>

        <div className="w-full flex justify-center gap-32">
          <Card image="/core-committee/pankaj.jpg" name="Pankaj Yadav" role="Chairperson" />
          <Card image="/core-committee/disha.jpg" name="Disha Shetty" role="Director" />
        </div>

        <h2 className="text-secondary text-[28px] md:text-[40px] font-normal leading-[48px]">
          Vice Chairpersons
        </h2>

        <div className="flex flex-wrap gap-20 justify-center">
          <div className="w-52 h-50">
            <Card image="/core-committee/archee.jpg" name="Archee Patel" role="Vice Chairperson" />
          </div>
          <div className="w-52">
            <Card image="/core-committee/manthan.jpg" name="Manthan Surve" role="Vice Chairperson" />
          </div>
          <div className="w-52">
            <Card image="/core-committee/arya.jpg" name="Arya Bansode" role="Vice Chairperson" />
          </div>
          <div className="w-52">
            <Card image="/core-committee/rex.jpg" name="Rex David" role="Vice Chairperson" />
          </div>
        </div>
      </div>

      <Footer />
    </main>
  );
};

export default Teams;
