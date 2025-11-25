import { Link } from "react-router-dom";
import dummy from "../db/data.json";

const DayList = () => {
    //console.log(dummy);

    return (
        <ul className="list_day">
            {
                dummy.days.map(
                    record => (
                        <li key={record.id}>
                            <Link to={`/day/${record.day}`}>Day {record.day}</Link>
                        </li>
                    )
                )
            }
        </ul>
    );
}

export default DayList;