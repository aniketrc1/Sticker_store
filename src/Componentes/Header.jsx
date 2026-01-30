import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faShoppingBasket,faTags } from "@fortawesome/free-solid-svg-icons";

export default function Header()
{
    return(

<header className="header">

    <div className="container">
        <a href="/" className="link"> 
     <FontAwesomeIcon icon={faTags} className="fa-icon"/>
    <span>Eazy Stickers</span>
        </a>

        <nav className="nav">
            <ul>
                <li >
                <a href="/" className="nav-link">
                
                      home
                </a>
                </li>
              <li >
                <a href="/about" className="nav-link">
                
                      about
                </a>
                </li>
               <li >
                <a href="/login" className="nav-link">
                
                      contact
                </a>
                </li>
             <li >
                <a href="/login" className="nav-link">
                login
                      
                </a>
                </li>
                    <li >

                        <a  href="/cart" className="nav-link">

                 <FontAwesomeIcon icon={faShoppingBasket}/>
                   </a>
                </li>
            </ul>
        </nav>

     
    </div>

</header>
    );
};
// export default Header;