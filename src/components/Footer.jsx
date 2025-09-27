import { FaGithub, FaGoogle, FaInstagram, FaLinkedin } from "react-icons/fa6"

const links = [
    {href : "https://github.com/shikharsrivastava28" ,
     icon : <FaGithub />
     },
     {href : "https://www.instagram.com/v28shikhar/",
      icon : <FaInstagram />
     },
     {href : "https://mail.google.com/shikhar28sriva@gmail.com/",
     icon: <FaGoogle />
     },
     {href :"https://www.linkedin.com/in/shikhar-srivastava-178026333/",
     icon: <FaLinkedin />
     }
]
const Footer = () => {
  return (
    <footer className='w-screen bg-violet-300 py-4 text-black'>
        <div className='container mx-auto flex flex-col items-center justify-between gap-4
        px-4 md:flex-row'>
            <p className='text-center text-sm md:text-left'>
                &copy; AnimeAltar 2025. All Rigts Reserved
            </p>
            <div className='flex justify-center gap-4 md:justify-start'>
                {
                    links.map((link,ind)=>(
                        <a key={ind} href={link.href} target="_blank" rel="noopener noreferrer"
                        className="text-black transition-colors duration-500 ease-in-out
                        hover:text-white">
                            {link.icon}</a>
                    ))
                }
            </div>
            <a href="#privacy-policy" className="text-center text-sm hover:underline 
            md:text-right">Privacy Policy</a>
        </div>
    </footer>
  )
}

export default Footer