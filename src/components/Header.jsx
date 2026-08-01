import Logo from '../assets/images/logo.png'


function Header({modoOscuro, setModoOscuro}){
    return(
        <>
            <header>
                <img src={Logo} alt="logo" />
                <h1>Character counter</h1>
                <div>
                    <button onClick={() => setModoOscuro(!modoOscuro)}>
                        {modoOscuro ? "☾" : "☼"}
                    </button>
                </div>
            </header>
        </>
    )
}

export default Header
