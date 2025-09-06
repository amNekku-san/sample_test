import 'boxicons/css/boxicons.min.css'
import Spline from '@splinetool/react-spline'

const Myiieee = () => {
  return (
    <main className="flex lg:mt-20 flex-col lg:flex-row items-center justify-between min-h-[calc(90vh-6rem)]">
        
        <div className="max-w-xl ml-[5%] z-10 mt-[90%] md:mt-[80%] lg:mt-0">

            {/* Tag box-with gradient border */}
            <div className='relative w-[95%] sm:w-48 h-10 bg-gradient-to-r from-[#656565] to-[#e99b63] shadow-[0_0_15px_rgba(255,255,255, 0.4)] rounded-full'>
                <div className='absolute inset-[3px] bg-black rounded-full flex items-center justify-center gap-1 '>
                    <i class='bx bx-library'></i>
                    KCP Library
                </div>
            </div>
            
            {/* Main Heading */}
            <h1 className='text-3xl sm:text-4xl md:text-5xl lg:text-3xl font-semibold tracking-wider my-3'>
                DSpace — Preserving, Sharing, <br/> and  Showcasing Your Digital Knowledge.
            </h1>

            <p className='text-sm sm:text-base tracking-wider text-gray-400 max-w-[30rem]'>
                DSpace KCP Library is the institutional repository of King’s College of the Philippines, providing open access to scholarly works, research, and digital collections for global academic engagement.
            </p>

            {/* Buttons */}
            <div className="flex flex-wrap gap-4 mt-6">
                <a className='border border-[#2a2a2a] py-2 sm:py-3 px-4 sm:px-5 rounded-full smLtext-lg text-sm font-semibold tracking-wider transition-all duration-300 hover:bg[#1a1a1a]' href="">
                    See more <i class='bx bx-link-external'></i>
                </a>

                <a className='border border-[#2a2a2a] py-2 sm:py-3 px-8 sm:px-10 rounded-full smLtext-lg text-sm font-semibold tracking-wider transition-all duration-300 hover:bg[#1a1a1a] bg-gray-300 text-black hover:text-white' href="">
                    Get started <i class='bx bx-link-external'></i>
                </a>
            </div>
        </div>

        {/* Library model */}
        {/* <Spline className='abolute lg:top-0 top-[-20] bottom-0 lg:left-[25%] sm:left-[-2%]' scene="https://prod.spline.design/GHuRZcY0xyGX1pjF/scene.splinecode" /> */}
        <Spline className='abolute lg:top-0 top-[-20] bottom-0 lg:left-[25%] sm:left-[-2%] scale-90%' scene="https://prod.spline.design/d83ur-bZWdj7EqI0/scene.splinecode" />

    </main>
  )
}

export default Myiieee
