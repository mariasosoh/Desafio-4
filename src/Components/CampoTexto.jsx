import './CampoTexto.css'

function CampoTexto({ label, tipo, valor, onChange }) {
    return (
        <div className="campo-texto">
            <label> {label} </label>
            <input type={tipo} value={valor} onChange={onChange} required
         />
        </div>
    )
}

export default CampoTexto