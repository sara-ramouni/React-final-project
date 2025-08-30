
import logo from "../img/logo.png";

export default function Footer() {
  return (
    <footer id="contact" className="py-12 text-white" style={{ backgroundColor: "#1a2d62" }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid md:grid-cols-4 gap-8">
        <div className="md:col-span-2">
          <div className="flex items-center gap-2 font-bold text-lg"> <img src={logo} className="w-17 h-17" /></div>
          <p className="mt-3 text-white/70 max-w-md">Lorem ipsum dolor sit amet, consectetur adipiscing elit. Fusce vitae risus nec dui venenatis dignissim.</p>
        </div>
        
        <div>
          <h4 className="font-semibold mb-3">Courses</h4>
          <ul className="space-y-2 text-white/80 text-sm">
            <li><a href="#">Creative writing </a></li>
            <li><a href="#">Digital Marketing </a></li>
            <li><a href="#">SEO Business</a></li>
             <li><a href="#">Graphic Design</a></li>
              <li><a href="#">Website Development </a></li>
          </ul>
        </div>
        <div>
          <h4 className="font-semibold mb-3">Company </h4>
          <ul className="space-y-2 text-white/80 text-sm">
            <li><a href="#">About us </a></li>
            <li><a href="#">Knowledge Base</a></li>
            <li><a href="#">Affiliate Program</a></li>
             <li><a href="#">Community</a></li>
              <li><a href="#">Market API</a></li>
          </ul>
        </div>
      </div>
      <div className="mt-10 border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-col md:flex-row items-center justify-between gap-4 text-white/70 text-sm">
          <p>© {new Date().getFullYear()} Edusion LMS. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <a href="#">Privacy</a>
            <a href="#">Terms</a>
            <a href="#">Cookies</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
