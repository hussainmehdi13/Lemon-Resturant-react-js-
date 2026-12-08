
const Card = ({title, price,description,image}) => {
  return (
    <article className='flex flex-col m-5 overflow-hidden w-80 lg:w-70 xl:w-80 bg-gray-400 rounded-xl'>
      <img src={image} alt="" className="w-full h-60 object-cover" />
      <div className='flex flex-col gap-3 '>
        <div className='flex justify-between p-3'>
            <h2 className='text-black text-2xl font-medium'>{title}</h2>
            <span className='text-[#EE9972] text-xl font-medium'>${price}</span>
        </div>
        <p className='px-4 h-50 text-xl'>
            {description}
        </p>
        <a href="" className='pb-3 m-4 text-xl'>Order a delivery</a>
      </div>
    </article>
  )
}

export default Card
