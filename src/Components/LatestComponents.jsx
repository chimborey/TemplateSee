import React from 'react'

const LatestComponents = () => {
  return (
    <section className='w-full'>
      <section className="overflow-hidden h-screen" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1489987707025-afc232f7ea0f?q=80&w=2670&auto=format&fit=crop')" }} data-aos="zoom-out" data-aos-delay="100">
        <div className="bg-black/50 h-screen md:p-12 ">
          <div className="flex flex-col justify-center items-center h-screen text-center ltr:sm:text-left rtl:sm:text-right">
            <h2 className="text-2xl font-bold text-white sm:text-3xl md:text-5xl">Latest Shirts</h2>

            <p className="hidden max-w-lg text-white/90 md:mt-6 md:block md:text-lg md:leading-relaxed">
              Lorem ipsum dolor, sit amet consectetur adipisicing elit. Inventore officia corporis quasi
              doloribus iure architecto quae voluptatum beatae excepturi dolores.
            </p>

            <div className="mt-4 sm:mt-8">
              <a href="#" className="inline-block rounded-full bg-red-600 px-12 py-3 text-sm font-medium text-white transition hover:bg-red-700 focus:ring-3 focus:ring-yellow-400 focus:outline-hidden">
                Get Yours Today
              </a>
            </div>
          </div>
        </div>
      </section>
    </section>
  )
}

export default LatestComponents