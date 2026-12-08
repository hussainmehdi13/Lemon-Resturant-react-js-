import logo from "../assets/Logo.svg";

const navLinks = ["Home", "About", "Menu", "Reservations", "Order Online", "Login"];

function Footer() {
  return (
    <footer className="bg-[#EDEFEE] py-12 px-5">
      <div className="container-page grid grid-cols-1 gap-8 sm:grid-cols-2 md:grid-cols-4">
        <img src={logo} alt="Little Lemon logo" className="h-28 w-auto object-contain" />

        <nav aria-label="Footer">
          <h4 className="mb-2 text-xl">Doormat Navigation</h4>
          <ul className="space-y-1">
            {navLinks.map((l) => (
              <li key={l}>
                <a href={`#${l.toLowerCase().replace(" ", "-")}`} className="hover:underline">{l}</a>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <h4 className="mb-2 text-xl">Contact</h4>
          <ul className="space-y-1">
            <li>Address: 123 Lemon St, Chicago</li>
            <li>Phone: (555) 123-4567</li>
            <li>Email: hello@littlelemon.com</li>
          </ul>
        </div>

        <div>
          <h4 className="mb-2 text-xl">Social Media Links</h4>
          <ul className="space-y-1">
            <li><a href="https://facebook.com" className="hover:underline">Facebook</a></li>
            <li><a href="https://instagram.com" className="hover:underline">Instagram</a></li>
            <li><a href="https://twitter.com" className="hover:underline">Twitter</a></li>
          </ul>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
