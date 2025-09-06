import 'boxicons/css/boxicons.min.css'

const Header  = () => {

    //Toggling mobile menu
    const toggleMobileMenu = () => {
        const mobileMenu = document.getElementById('mobileMenu')
        if (mobileMenu.classList.contains('hidden')){
            mobileMenu.classList.remove('hidden')
        }else{
            mobileMenu.classList.add('hidden');
        }
    }

    return(
        <header className="flex justify-between items-center py-4 px-4 lg:px-20">

            {/* <h1 className="text-3xl mdLtext-4xl lg:text-5xl font-light m-0">
                KCP
            </h1> */}
            <img className="h-8 md:h-10 lg:h-12 object-contain" 
                src="/kcp-logo.png" 
                alt="KCP Logo" 
            />



            {/* Navigation Tabs */}
            <nav className="hidden md:flex items-center gap-9 ">
                <a className="text-base tracking-wider transition-colors hover:text-gray-300 z-50" href="#"> Home </a>
                <a className="text-base tracking-wider transition-colors hover:text-gray-300 z-50" href="#"> Communities and Collections </a>
                <a className="text-base tracking-wider transition-colors hover:text-gray-300 z-50" href="#"> All of DSpace </a>
                <a className="text-base tracking-wider transition-colors hover:text-gray-300 z-50" href="#"> Statistics </a>
                <a className="text-base tracking-wider transition-colors hover:text-gray-300 z-50" href="#"> About Us </a>
            </nav>

            <button className="hidden md:block bg-[#a7a7a7] text-black py-3 px-8 rounded-full border-none font-medium transition-all duration-500 hover:bg-white cursor-pointer z-50">Login</button>

            {/* Only Visible on mobile phones */}
            <button onClick={toggleMobileMenu} className='md:hidden text-3xl p-2 z-50'>
                <i class='bx bx-menu'></i>
            </button>

            <div id='mobileMenu' className='hidden fixed top-16 bottom-0 right-0 left-0 p-5 md:hidden z-40 bg-gray bg-opcaity-30 backdrop-blur-md'>
                <nav className='flex flex-col gap-5 items-center'>
                    <a className="text-base tracking-wider transition-colors hover:text-gray-300 z-50" href="#"> Home </a>
                    <a className="text-base tracking-wider transition-colors hover:text-gray-300 z-50" href="#"> Communities and Collections </a>
                    <a className="text-base tracking-wider transition-colors hover:text-gray-300 z-50" href="#"> All of DSpace </a>
                    <a className="text-base tracking-wider transition-colors hover:text-gray-300 z-50" href="#"> Statistics </a>
                    <a className="text-base tracking-wider transition-colors hover:text-gray-300 z-50" href="#"> About Us </a>
                </nav>
            </div>

        </header>
    )
}

export default Header