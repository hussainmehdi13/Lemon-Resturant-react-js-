import heroimage from "../assets/restauranfood.jpg"

const Hero = () => {
  return (
    <section className="bg-[#495E57]  text-amber-50 p-4 gap-5 flex flex-col md:flex-row  justify-around 2xl:justify-center 2xl:gap-120" >
        <div className="flex flex-col gap-5 md:w-80 lg:w-">
            <div className="">
                <h1 className=" text-[#F4CE14] text-4xl font-bold">Little Lemon</h1>
                <h2 className="text-2xl font-medium ">Chicago</h2>
            </div>
            <div className="flex flex-col gap-3">
                <p className="font-medium ">
                    We are a family owned Mediterranean restaurant, focused on
                    traditional recipes served with a modern twist.
                </p>
                <a href="" className="bg-[#F4CE14] w-50  text-center  p-2 rounded text-black text-xl font-medium">Reserve a Table</a>
            </div>
        </div>
        <img src={heroimage} alt="Appetizer served on a slate board" className="w-full md:w-60 h-60 object-cover rounded-2xl"/>
    </section>
  )
}

export default Hero
