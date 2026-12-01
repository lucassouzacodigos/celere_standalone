

import '../assets/main.css'
import { motion } from 'motion/react'

export default function PainelChamadasItem({nome, sala, hora, keysend, test}){
    
    
    return(
        <div
        className="painelChamadasItem"
        style={{backgroundColor: keysend % 2 == 0 ? "white" : "#d9ebd9"}}
        >
            <span style={{width:"70%", alignItems:"start"}}>{nome}</span>
            <span style={{width:"15%", borderLeft:"1px solid #000", height:"100%"}}>{sala}</span>
            <span style={{width:"15%", borderLeft:"1px solid #000", height:"100%"}}>{hora}</span>
        </div>
    )

}


