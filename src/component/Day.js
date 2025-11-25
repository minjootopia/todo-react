import dummy from "../db/data.json";
import { useParams } from "react-router-dom";

export default function Day(){
    //console.log("Day() - " + dummy);
    //console.log(dummy.words);
    //const day = 1;
    
    //const hook = useParams();
    //let day = hook.param_day;
    const day = useParams().param_day;
    
    const words = dummy.words.filter( record => (Number(record.day) === Number(day) )); // 나중에 여기서 ajax로 db 가져오면 됨 
    //console.log(hook);
    //console.log("words --> " + words);
    //console.log("param_day : " + param_day);
    


    return (
        <>
            <h2>Day {day}</h2>
            <table>
                <tbody>
                    {
                        words.map(
                            record => (
                                <tr key={record.id}>
                                    <td>{record.eng}</td>
                                    <td>{record.kor}</td>
                                </tr>
                            )
                        )
                    }

                </tbody>
            </table>
        </>
    );
}