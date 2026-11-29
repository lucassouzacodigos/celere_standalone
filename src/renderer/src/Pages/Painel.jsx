


import '../assets/main.css'
import * as painelControler from "../../services/painelControler.js"
import { useState, useEffect, useRef } from 'react'
import HomeButton from '../components/HomeButton'
import PainelChamadasItem from '../components/PainelChamadasItem.jsx'
import { AnimatePresence } from 'motion/react'

function valoresIguais(a, b) {
    if (Object.is(a, b)) return true
    if (a === null || b === null || typeof a !== 'object' || typeof b !== 'object') return false
    if (Array.isArray(a) !== Array.isArray(b)) return false

    const chavesA = Object.keys(a)
    const chavesB = Object.keys(b)

    return chavesA.length === chavesB.length &&
        chavesA.every(chave =>
            Object.prototype.hasOwnProperty.call(b, chave) &&
            valoresIguais(a[chave], b[chave])
        )
}

export default function Painel(){

    const [dadosPainel, setDadosPainel] = useState([])
    const dadosPainelRef = useRef([])



    const handleAtualizaChamadas = async () => {
        const response = await painelControler.atualizaChamadas()
        setDadosPainel(response)
        console.log(response)
    }

    const handleCheckNovoPaciente = async() => {
        const response = await painelControler.atualizaChamadas()
        const dadosAtuais = dadosPainelRef.current

        if (!valoresIguais(response, dadosAtuais)){
            // console.log(response)
            // console.log(dadosAtuais)
            dadosPainelRef.current = response
            setDadosPainel(response)
            // console.log(`Novo paciente: ${response[0]?.NomeUsuario}`)
        } else {
            console.log("Nenhum novo paciente")
        }

    }



    useEffect(() => {
        handleAtualizaChamadas()
    }, [])

    useEffect(() => {
        dadosPainelRef.current = dadosPainel
    }, [dadosPainel])

    useEffect(() => {
        async function falarNovoPaciente(){
            if (dadosPainel[0] == undefined ) return
            await painelControler.falarPaciente(dadosPainel[0]?.NomeUsuario, dadosPainel[0]?.DscSiglaSala)
        }
        falarNovoPaciente()
    }, [dadosPainel])


    // Atualiza a cada 7 segundos
    useEffect(() => {
    const id = setInterval(() => {
        handleCheckNovoPaciente()
    }, 7000);

    return () => clearInterval(id); 
    }, []); 



    return(
        <div className='container' style={{backgroundColor: "white", color: "black", justifyContent: 'end', flexDirection: 'column'}}>
            <HomeButton/>
            {/* <button onClick={handlePing}>att infos painel?</button>
            <button onClick={handleAtualizaTempoEspera}>atualizatempoespera</button>
            <button onClick={handleValidaGrid}>validagrid</button>
            <button onClick={handleAtualizaChamadas}>atualizachamadas</button> */}

            <div className='painelContent flex-center' style={{backgroundColor:'#ffffff', flexDirection: "column", alignItems: 'center'}}>

                <div className='painelHeader flex-center bordaFina' style={{backgroundColor:'', width: "90%", height: "27%"}}>

                    <div className='linhaCima flex-center' style={{flexDirection: 'row', alignItems: 'center', justifyContent: 'start', backgroundColor:"#389c35", width: "100%", height: "27%", borderRadius: "8px 8px 0px 0px"}}>
                        <div style={{width: "70%", borderBottomWidth: "0px"}}>Paciente Atual:</div>
                        <div style={{borderLeft: "1px solid black", width: "20%", borderWidth: "0px"}} >Sala:</div>
                    </div>

                    <div className='linhaBaixo flex-center' style={{color:"red", flexDirection: 'row', alignItems: 'center', justifyContent: 'start', backgroundColor:"", width: "100%", height: "73%"}}>
                        <div style={{width: "70%", padding:"1%"}}>{dadosPainel[0]?.NomeUsuario}</div>
                        <div style={{borderLeft: "1px solid black", width: "30%", height: "100%", alignItems: 'center', justifyContent: 'center', display: 'flex', flexDirection: 'column', backgroundColor:"transparent"}} >
                            <p style={{}}>{dadosPainel[0]?.DscSiglaSala}</p>
                            <p>{dadosPainel[0]?.DataChamadaPainelSimples}</p> 
                        </div>
                    </div>

                </div>







                <div className='painelBody flex-center bordaFina' style={{backgroundColor:'inherit', width: "90%", height: "73%", flexDirection: 'column', justifyContent: 'start'}}>

                        <div className='legendasPainelBody flex-center' style={{backgroundColor: "#389c35"}}>
                                <span style={{width:"70%"}}>Ultimas Chamadas</span>
                                <span style={{width:"15%"}}>Sala</span>
                                <span style={{width:"15%"}}>Hora</span>
                        </div>

                            {
                                dadosPainel.length > 0 ?
                                dadosPainel.map((itemListaChamada, idx) => {
                                    if (idx == 0) return
                                    return(
                                        <PainelChamadasItem key={`${itemListaChamada?.DataChamadaPainelCompleta}`} keysend={idx} nome={itemListaChamada?.NomeUsuario} sala={itemListaChamada?.DscSiglaSala} hora={itemListaChamada?.DataChamadaPainelSimples} />
                                    )
                                }) : "ninguem"
                            }


                        {/* renderiza os pacientes */}
                        {/* {
                            dadosPainel.length > 0 ?
                            dadosPainel.map((itemListaChamadas, idx) => {
                                return(
                                    <div key={idx}>
                                        <p>{itemListaChamadas.NomeUsuario}</p>
                                        <button onClick={async()=> await painelControler.falarPaciente(itemListaChamadas.NomeUsuario, itemListaChamadas.DscSiglaSala)}>chamar</button>
                                    </div>
                                )
                            }) :
                            ""
                        } */}

                    </div>

            </div>




        </div>
    )

}