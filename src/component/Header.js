import { Link } from "react-router-dom";
import DayList from "./DayList";

function Header(){
    return (
        <div className="header">
            <h1>
                <Link to="/">TODO 영어단어 암기장</Link>
            </h1>
            <div className="menu">
                <a href="#" className="link">Word +</a>
                <a href="#" className="link">Day +</a>
            </div>
            <div>
                <DayList/>
            </div>
        </div>
    );
}

export default Header;