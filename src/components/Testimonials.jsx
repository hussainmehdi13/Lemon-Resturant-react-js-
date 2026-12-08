import React from 'react'


const reviews = [
  { id: 1, name: "Sara", rating: 5, text: "Best Mediterranean food in Chicago!" },
  { id: 2, name: "James", rating: 4, text: "Lovely atmosphere and friendly staff." },
  { id: 3, name: "Priya", rating: 5, text: "The lemon dessert is unforgettable." },
  { id: 4, name: "Tom", rating: 5, text: "Great for family dinners." },
];

function Testimonials() {
  return (
    <section className="bg-[#EDEFEE] py-12 px-5">
      <div className="container-page">
        <h2 className="mb-8 text-center text-5xl">Testimonials</h2>
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4 ">
          {reviews.map(({ id, name, rating, text }) => (
            <article key={id} className="rounded-xl bg-white p-4">
              <p className="tracking-widest text-[#F4CE14]" aria-label={`${rating} out of 5 stars`}>
                {"★".repeat(rating)}{"☆".repeat(5 - rating)}
              </p>
              <h3 className="text-xl">{name}</h3>
              <p>{text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Testimonials
