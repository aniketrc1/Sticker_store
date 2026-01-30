import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faHeart } from "@fortawesome/free-solid-svg-icons";

import "./footer.css";
export default function Footer()
{
 return(
    <footer className="footer">
        bulit with 
        <FontAwesomeIcon icon={faHeart}
        className="footer-icon"
        aria-hidden="true"
        />
        by
        <a href="http://diploma2degree.com"
         target="_blank" 
         rel="noreferrer"
         >EazyBites</a>

    </footer>
 );
}