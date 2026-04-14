import { useState } from "react"
import { text } from "stream/consumers"


interface INovaTarefa{
    onAdicionar: (texto: string) => void
}
export function NovaTarefa({ onAdicionar }: INovaTarefa) {

    const [texto,setTexto] = useState<string>('')

    const handleAdicionar = () => {
        if(texto.trim() !== ''){
            onAdicionar(texto)
            setTexto("")
        }

    }

    return(
        <div>
            <input 
            type="text"
            placeholder="Digite a nova Tarefa"
            value={texto}
            onChange={(e) => setTexto(e.target.value)}
            />
            <button onClick={handleAdicionar}>Adicionar</button>
        </div>
    )
}