function Body({texto, setTexto, excluirEspacios, setExcluirEspacios, limitarCaracteres, setLimitarCaracteres}) {

    const LIMITE = 200
    const pasoLimite = limitarCaracteres && texto.length > LIMITE

    const readingTime = Math.ceil(texto.length / 200)

    return (
        <>
            <h2>Analyze your text in real time.</h2>
            <textarea 
                id="area_texto" 
                name="text" 
                placeholder="Please, Add some text." 
                value={texto} 
                onChange={(e) => setTexto(e.target.value)}
                style={pasoLimite ? { border: "2px solid red" } : {}}
            ></textarea>

            {limitarCaracteres && (
                <p style={{ color: pasoLimite ? "red" : "white" }}>
                    {texto.length} / {LIMITE} caracteres
                    {pasoLimite && ` — te pasaste por ${texto.length - LIMITE}`}
                </p>
            )}

            <div className="checkboxes">
                <label id="spaces">
                    <input type="checkbox" checked={excluirEspacios} name="spaces" onChange={(e) => setExcluirEspacios(e.target.checked)} />
                    Exclude spaces
                </label>
                <label id="limit">
                    <input type="checkbox" name="limit" checked={limitarCaracteres} onChange={(e) => setLimitarCaracteres(e.target.checked)} />
                    Set Character Limit
                </label>
                <p>Approx reading time &le; {readingTime} min</p>
            </div>
        </>
    )
}

export default Body
