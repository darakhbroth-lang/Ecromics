
import { NavLink } from 'react-router-dom'
import { useCart } from '../../hook/useCart'
import { Link } from 'react-router-dom';
import { FaShoppingBag } from "react-icons/fa";

const navLinks = [
    {to :'/' , label:'ទំព័រដើម'},
    {to :'/shop' , label:'ផលិតផល'},
    {to :'/About' , label:'ព៏ត័មានលម្អិត'},
    {to :'/contact' , label:'ទំនាក់ទំនង'},

];

function Navbar() {
    const {itemCount , openCart} = useCart();
    const handleCartClick = () =>{
        openCart();
    }


  return (
    <nav className="bg-white text-black sticky top-0 z-50 shadow-md">
      <div className="max-w-8xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex gap-10 items-center justify-between h-16">
          <NavLink to='/'>
            <div className="flex-stick-0 font-bold text-3xl tracking-wide text-indigo-400">
            ហាងលក់សម្លៀកបំពាក់
          </div>
          </NavLink>
          <div className="hidden md:block">
            <nav className='items-center gap-10 lg:flex'>
                {navLinks.map((link)=>(
                    <NavLink 
                 key={link.to}
                 to={link.to}
                 className={({isActive}) =>
                    `font-display text-lg tracking-wide transition-colors ${
                     isActive ? 'text-white bg-orange-900 rounded-xl p-1' : 'text-black hover:text-gray-400'       
                    }`
                }
                >
                    {link.label}
                </NavLink>
                ))}
            </nav>
          </div>
          
         <Link to='/Login' className='border-0   rounded-xl p-2 bg-blue-900 shadow-md shadow-blue-800 font-bold text-lg text-white'>
           បង្កើតគណនី
         </Link> 
        <Link
            to="/cart"
            onClick={handleCartClick}
            aria-label={`Open cart with ${itemCount} items`}
            className="relative  items-center justify-center p-3 rounded-xl bg-slate-900 text-white hover:bg-slate-800 "
          >
            <FaShoppingBag className="w-5 h-5" />
            {itemCount > 0 && (
              <span className="absolute -top-1.5 -right-1 w-5 flex h-5 items-center justify-center rounded-full bg-red-600 px-1 font-bold text-white shadow-sm ring-2 ring-white">
                {itemCount}
              </span>
            )}
        </Link>
       
        </div>
      </div>
    </nav>
  )
}

export default Navbar