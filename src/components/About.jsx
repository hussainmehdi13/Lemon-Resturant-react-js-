import about1 from "../assets/restaurant.jpg";
import about2 from "../assets/Mario and Adrian A.jpg";
import about3 from "../assets/Mario and Adrian b.jpg";

function About() {
  return (
    <section id="about" className="container-page flex flex-col items-start justify-between gap-8 py-16 px-5 md:flex-row md:items-center">
      <div className="max-w-md">
        <h2 className="text-5xl font-medium leading-none text-brand-green">Little Lemon</h2>
        <h3 className="mb-4 font-medium text-3xl">Chicago</h3>
        <p className="text-xl">
          Little Lemon is a family owned restaurant run by Adrian and Mario.
          Our recipes are traditional Mediterranean dishes with a modern twist,
          made with fresh, locally sourced ingredients.
        </p>
      </div>
      <div className="relative h-[340px] w-full max-w-[600px]">
        <img src={about3} alt="Adrian and Mario in the kitchen"
             className="absolute right-0 top-0 h-64 w-60 rounded-2xl object-cover" />
        <img src={about1} alt="Adrian and Mario with a dish"
             className="absolute bottom-0 left-35 h-64 w-60 rounded-2xl object-cover" />
        <img src={about2} alt="Adrian and Mario with a dish"
             className="absolute hidden top-0 left-0 h-64 w-60 rounded-2xl object-cover lg:flex" />
      </div>
    </section>
  );
}

export default About;