import logo from "../assets/Logo.svg"

const links =["Home","About","Menu","Reservations","Order Online","Login"]

const Header = () => {
  return (
    <header className="bg-white p-4">
      <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
        <img src={logo} alt="Little Lemon Logo" className="h-12 w-auto"/>
        <nav>
          <ul className="flex flex-wrap gap-3 justify-center font-bold md:gap-6">
            {links.map((link)=>{
              return(
                <li key={link}>
                <a href="" className="hover:text-[#495E57]">{link}</a>
              </li>
              )
            })}
          </ul>
        </nav>
      </div>
    </header>
  )
}

export default Header
