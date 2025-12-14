
import { useState } from "react";
import Button from "../Button";
import styles from "./Rolldice.module.css"
import Rules from "./Rules";
const Rolldice = ({ currdice, roledice, resetscore }) => {
    const [showrules, setShowrules] = useState(false);

    return (
        <div className={styles.dicerr}>
            <div className={styles.dice}
                onClick={roledice}>
                <img src={`/images/${currdice}.png`} alt="dice1" />
            </div>
            <p>Click on to roll</p>
            <br />
            <Button onClick={resetscore} isOutline={true} text="Reset Score" /> <br />
            <Button
                onClick={() => setShowrules(!showrules)}
                text="Show Rules"
            />

            {showrules && <Rules />}

        </div>
    )
}

export default Rolldice;