function Counter({texto, excluirEspacios}) {

    const words = texto.trim() === "" ? 0 : texto.trim().split(/\s+/).length

    return (
        <>
            <section id="scores">
                <div className="score-1">
                    <article className="background background-1">
                        <div className="number">
                            {excluirEspacios ? texto.replace(/ /g, "").length : texto.length}
                        </div>
                        <div className="text">
                            <p>Total Characters</p>
                        </div>
                    </article>
                </div>
                <article className="background background-2">
                    <div className="number">
                        {words}
                    </div>
                    <div className="text">
                        <p>Word Count</p>
                    </div>
                </article>
                <article className="background background-3">
                    <div className="number">
                        {texto.split(/[¡!¿?.]/).filter(text => text !== "").length}
                    </div>
                    <div className="text">
                        <p>Sentence Count</p>
                    </div>
                </article>
            </section>
        </>
    )
}

export default Counter
