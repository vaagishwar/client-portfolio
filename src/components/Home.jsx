import React, { useState } from 'react'
import face from '../assets/face.png'
import facebg from '../assets/facebg.png'
import dialogBox from '../assets/dialogBox.png'
import faceFrame from '../assets/faceFrame.png'
import arrow from '../assets/arrow.png'

const Home = () => {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <>
      <div className='flex flex-col items-center justify-center gap-6 h-screen relative animate-none'>
        {/* <img src={face} alt="" className='rounded-full size-40 shadow-2xl absolute animate-pulse' /> */}
<button class="button">
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 36 24">
        <path d="m18 0 8 12 10-8-4 20H4L0 4l10 8 8-12z"></path>
    </svg>
    Unlock Pro
</button>
<br />
        <nav className="bg-neutral-secondary-soft fixed w-full z-20 top-0 start-0 border-b border-default">
  <div className="max-w-screen-xl flex flex-wrap items-center justify-between mx-auto p-4">
    <a href="#home" className="flex items-center space-x-3 rtl:space-x-reverse">
      <img src={face} className="h-7 rounded-full" alt="" />
      <span className="self-center text-xl text-heading font-semibold whitespace-nowrap">
        Portfolio
      </span>
    </a>

    <button
  type="button"
  onClick={() => setIsOpen(!isOpen)}
  className="inline-flex items-center p-2 w-10 h-10 justify-center text-sm text-body rounded-base md:hidden hover:bg-neutral-secondary-soft hover:text-heading focus:outline-none focus:ring-2 focus:ring-neutral-tertiary"
  aria-controls="navbar-solid"
  aria-expanded={isOpen}
>
      <span className="sr-only">Open main menu</span>
      <svg
        className="w-6 h-6"
        aria-hidden="true"
        xmlns="http://www.w3.org/2000/svg"
        width="24"
        height="24"
        fill="none"
        viewBox="0 0 24 24"
      >
        <path
          stroke="currentColor"
          strokeLinecap="round"
          strokeWidth="2"
          d="M5 7h14M5 12h14M5 17h14"
        />
      </svg>
    </button>

    <div className={`${isOpen ? "block" : "hidden"} w-full md:block md:w-auto`} id="navbar-solid">
      <ul className="font-medium flex flex-col p-4 md:p-0 mt-4 border border-default rounded-base bg-neutral-secondary-soft md:flex-row md:space-x-8 rtl:space-x-reverse md:mt-0 md:border-0 md:bg-neutral-secondary-soft">
        <li>
          <a
            href="#home"
            className="block py-2 px-3 text-white bg-brand rounded md:bg-transparent md:text-fg-brand md:p-0"
            aria-current="page"
          >
            Home
          </a>
        </li>

        <li>
          <a
            href="#about"
            className="block py-2 px-3 text-heading rounded hover:bg-neutral-tertiary md:hover:bg-transparent md:border-0 md:hover:text-fg-brand md:p-0"
          >
            About Me
          </a>
        </li>

        <li>
          <a
            href="#projects"
            className="block py-2 px-3 text-heading rounded hover:bg-neutral-tertiary md:hover:bg-transparent md:border-0 md:hover:text-fg-brand md:p-0"
          >
            Projects
          </a>
        </li>

        <li>
          <a
            href="https://github.com/samsonarun"
            target="_blank"
            rel="noopener noreferrer"
            className="block py-2 px-3 text-heading rounded hover:bg-neutral-tertiary md:hover:bg-transparent md:border-0 md:hover:text-fg-brand md:p-0"
          >
            Github
          </a>
        </li>

        <li>
          <a
            href="#contact"
            className="block py-2 px-3 text-heading rounded hover:bg-neutral-tertiary md:hover:bg-transparent md:border-0 md:hover:text-fg-brand md:p-0"
          >
            Contact
          </a>
        </li>
      </ul>
    </div>
  </div>
</nav>
        <img src={arrow} alt="" className='absolute right-70 top-10 h-30 hidden xl:block' />
        <div className='relative flex justify-center w-50 items-center'>
        <img src={faceFrame} alt="" className='rounded-full w-50    absolute  animate-none -top-8' />
          <img src={facebg} alt="" className='rounded-full w-35 z-20 top-30  animate-none' />
        </div>

        <h1 className=' text-2xl lg:text-5xl font-medium text-center animate-none'>Hello I'm samson</h1>
        <p className='text-lg lg:text-2xl text-center px-10'>I have 100+ repositories on github, just hire me if you are thalapathi fan</p>
        <img src={dialogBox} alt="" className=' -z-20 hidden lg:block w-250 absolute' />
        {/* <button className='bg-black/90 text-white uppercase animate-none font-medium text-sm lg:text-xl px-4 py-3 rounded-full shadow-lg border border-gray-300'>Let us talk 😁</button> */}
        

        <div>
<div className="container">
  <div
    className="radio-wrapper"
    onClick={() =>
      window.open(
        "https://github.com/samsonarun",
        "_blank",
        "noopener,noreferrer"
      )
    }
  >
    <input type="radio" id="value-1" name="btn" className="input" />
    <div className="btn">
      <span aria-hidden="true">_</span>
      Github
      <span aria-hidden="true" className="btn__glitch">
        _Cyber🦾
      </span>
      <label className="number">r1</label>
    </div>
  </div>

  <div
    className="radio-wrapper"
    onClick={() =>
      window.open(
        "https://instagram.com/sk_arun_05",
        "_blank",
        "noopener,noreferrer"
      )
    }
  >
    <input
      type="radio"
      defaultChecked
      id="value-2"
      name="btn"
      className="input"
    />
    <div className="btn">
      _Insta
      <span aria-hidden="true">_</span>
      <span aria-hidden="true" className="btn__glitch">
        _I_n_s_t_a_
      </span>
      <label className="number">r2</label>
    </div>
  </div>

  <div
    className="radio-wrapper"
    onClick={() =>
      window.open(
        "mailto:samsonarun@gmail.com",
        "_blank",
        "noopener,noreferrer"
      )
    }
  >
    <input type="radio" id="value-3" name="btn" className="input" />
    <div className="btn">
      Gmail
      <span aria-hidden="true"></span>
      <span aria-hidden="true" className="btn__glitch">
        mail_
      </span>
      <label className="number">r3</label>
    </div>
  </div>
</div>

        </div>
      
      </div>   </>
  )
}

export default Home