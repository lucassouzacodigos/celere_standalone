

import '../assets/main.css'
import { motion } from 'motion/react'

export default function PainelChamadasItem({nome, sala, hora, keysend}){
    
    
    return(
        <div
        className="painelChamadasItem"
        style={{backgroundColor: keysend % 2 == 0 ? "white" : "#ececec"}}
        >
            <span style={{width:"70%"}}>{nome}</span>
            <span style={{width:"15%"}}>{sala}</span>
            <span style={{width:"15%"}}>{hora}</span>
        </div>
    )

}


