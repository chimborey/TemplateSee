import React from 'react'

const HeroConponents = () => {
      return (
            <section className='w-full py-14 h-screen'>
                  <div className="bg-white ">
                        <section className="bg-[#FCF8F1] bg-opacity-30 py-10 sm:py-16 lg:py-24">
                              <div className="px-4 mx-auto max-w-7xl sm:px-6 lg:px-8">
                                    <div className="grid items-center grid-cols-1 gap-12 lg:grid-cols-2">
                                          <div data-aos="fade-right" data-aos-delay="200">
                                                <p className="text-base font-semibold tracking-wider text-purple-600 uppercase">Empower yourself with knowledge</p>
                                                <h1 className="mt-4 text-4xl font-bold text-black lg:mt-8 sm:text-6xl xl:text-8xl">Explore new horizons with us</h1>
                                                <p className="mt-4 text-base text-black lg:mt-8 sm:text-xl">Unlock your full potential with our learning platform.</p>

                                                <a href="#" title="" className="inline-flex items-center px-6 py-4 mt-8 font-semibold text-black transition-all duration-200 bg-purple-300 rounded-full lg:mt-16 hover:bg-purple-400 focus:bg-purple-400" role="button">
                                                      Start learning now
                                                      <svg className="w-6 h-6 ml-8 -mr-2" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M13 9l3 3m0 0l-3 3m3-3H8m13 0a9 9 0 11-18 0 9 9 0 0118 0z"></path>
                                                      </svg>
                                                </a>

                                                <p className="mt-5 text-gray-600">Ready to dive in? <a href="#" title="" className="text-black transition-all duration-200 hover:underline">Sign up now</a></p>
                                          </div>

                                          <div data-aos="fade-left" data-aos-delay="200">
                                                <img className="w-full" src="https://website-builderx-assets.s3.ap-south-1.amazonaws.com/Active_Professionals_567614b9ea.png?updated_at=2024-10-10T22:32:54.971Z" alt=""/>
                                          </div>
                                    </div>
                              </div>
                        </section>
                  </div>
            </section>
      )
}

export default HeroConponents