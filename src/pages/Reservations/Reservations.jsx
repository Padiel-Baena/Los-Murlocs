import mainLayout from "../../layout/MainLayout";

function Reservations() {

    return(
        <main>
            <h1>Reserva tu estancia</h1>
            <p>Elige las fechas que mejor se adapten a ti</p>

            <div className="pasos ">

                <div className="paso activo">
                    <span className="numero">1</span>
                    <span className="texto">Fechas y personas</span>
                </div>

                <div className="linea"></div>

                <div className="paso">
                    <span className="numero">2</span>
                    <span className="texto">Revisar y confirmar</span>
                </div>

            </div>


        </main>
    )

}

export default Reservations;