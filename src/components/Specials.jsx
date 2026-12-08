import Card from './Card';
import greekSalad from "../assets/greek salad.jpg"
import bruschetta from "../assets/restaurant chef B.jpg"
import lemonDessert from "../assets/lemon dessert.jpg"


const specials = [
  {
    id: 1,
    title: "Greek salad",
    price: 12.99,
    image: greekSalad,
    description:
      "The famous greek salad of crispy lettuce, peppers, olives and our Chicago style feta cheese, garnished with crunchy garlic and rosemary croutons.",
  },
  {
    id: 2,
    title: "Bruschetta",
    price: 5.99,
    image: bruschetta,
    description:
      "Our Bruschetta is made from grilled bread that has been smeared with garlic and seasoned with salt and olive oil.",
  },
  {
    id: 3,
    title: "Lemon Dessert",
    price: 5.0,
    image: lemonDessert,
    description:
      "This comes straight from grandma's recipe book, every last ingredient has been sourced and is as authentic as can be imagined.",
  },
];

const Specials = () => {
  return (
    <section className='flex flex-col items-center'>
        <div className='flex flex-col md:flex-row md:gap-5 p-4 text-nowrap items-center justify-between'>
            <h2 className='text-2xl font-bold  my-5'>This weeks specials!</h2>
            <a href="" className='bg-[#F4CE14] h-10 w-full text-center rounded p-2'>Online Menu</a>
        </div>
        <div className='flex flex-col flex-wrap md:flex-row '>
            {specials.map((item)=>{
                return(<Card key={item.id} {...item}/>)
            })}
        </div>
    </section>
  )
}

export default Specials
