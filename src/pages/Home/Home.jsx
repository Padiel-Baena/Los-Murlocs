
import "../../styles/Inicio.css";

function Inicio() {
    return (
        <main>

            {/* PORTADA */}
            <header className="portada">
                <div className="row g-0 align-items-stretch">

                    <div className="col-md-6 portada-texto align-self-center">
                        <h1>Albergue Santa Quiteria</h1>
                        <p className="mb-0">
                            Descansa junto al río Mijares y descubre Almassora.
                        </p>
                    </div>

                    <div className="col-md-6 p-0">
                        <img
                            className="portada-foto"
                            src="https://commons.wikimedia.org/wiki/Special:FilePath/Ermita_de_Santa_Quiteria_%28Almassora%2C_Castell%C3%B3n%29.jpg?width=1200"
                            alt="Ermita de Santa Quitèria, en Almassora"
                        />
                    </div>

                </div>
            </header>


            {/* CONSULTA DE ESTANCIA */}
            <section className="panel mt-3" aria-labelledby="titulo-consulta">

                <h2 id="titulo-consulta" className="h3">
                    Consulta tu estancia
                </h2>

                <form action="#aviso-consulta" method="get">

                    <div className="row g-3 align-items-end">

                        <div className="col-sm-6 col-lg-3">
                            <label htmlFor="entrada" className="form-label">
                                Entrada
                            </label>

                            <input
                                type="date"
                                id="entrada"
                                name="entrada"
                                className="form-control"
                                required
                            />
                        </div>

                        <div className="col-sm-6 col-lg-3">
                            <label htmlFor="salida" className="form-label">
                                Salida
                            </label>

                            <input
                                type="date"
                                id="salida"
                                name="salida"
                                className="form-control"
                                required
                            />
                        </div>

                        <div className="col-sm-6 col-lg-3">
                            <label htmlFor="personas" className="form-label">
                                Personas
                            </label>

                            <input
                                type="number"
                                id="personas"
                                name="personas"
                                className="form-control"
                                min="1"
                                defaultValue="2"
                                required
                            />
                        </div>

                        <div className="col-sm-6 col-lg-3">
                            <button type="submit" className="btn btn-dorado w-100">
                                Buscar
                            </button>
                        </div>

                    </div>

                    <p id="aviso-consulta" className="small mt-3 mb-0">
                        Formulario de prueba. La consulta de disponibilidad
                        está pendiente de conectar.
                    </p>

                </form>
            </section>


            {/* PRESENTACIÓN */}
            <section className="panel" aria-labelledby="titulo-albergue">

                <div className="row g-4 align-items-center">

                    <div className="col-md-6">
                        <h2 id="titulo-albergue">
                            Nuestro albergue
                        </h2>

                        <p>
                            El albergue municipal se encuentra en el paraje
                            de Santa Quitèria, junto al río Mijares. Desde
                            aquí puedes acercarte a la ermita y al puente
                            medieval.
                        </p>

                        <a href="#galeria">
                            Ver la galería del albergue
                        </a>
                    </div>

                    <div className="col-md-6">
                        <img
                            className="foto-galeria"
                            src="../public/img/SantaQuiteria-4.jpg"
                            alt="Fachada del Albergue Santa Quiteria"
                            loading="lazy"
                        />
                    </div>

                </div>
            </section>


            {/* SERVICIOS */}
            <section aria-labelledby="titulo-servicios">

                <h2 id="titulo-servicios">
                    Servicios
                </h2>

                <ul className="row g-3 list-unstyled">

                    <li className="col-6 col-lg-3">
                        <div className="servicio">
                            Wifi gratuito
                        </div>
                    </li>

                    <li className="col-6 col-lg-3">
                        <div className="servicio">
                            Habitaciones
                        </div>
                    </li>

                    <li className="col-6 col-lg-3">
                        <div className="servicio">
                            Entorno natural
                        </div>
                    </li>

                    <li className="col-6 col-lg-3">
                        <div className="servicio">
                            Accesibilidad
                        </div>
                    </li>

                </ul>
            </section>


            {/* GALERÍA */}
            <section id="galeria" aria-labelledby="titulo-galeria">

                <h2 id="titulo-galeria">
                    Galería del albergue
                </h2>

                <div className="row g-3">

                    <figure className="col-md-4 mb-0">
                        <img
                            className="foto-galeria"
                            src="../public/img/Alrededores-1.jpg"
                            alt="Vista exterior del albergue"
                            loading="lazy"
                        />
                        <figcaption className="mt-2">
                            El albergue
                        </figcaption>
                    </figure>

                    <figure className="col-md-4 mb-0">
                        <img
                            className="foto-galeria"
                            src="../public/img/Habitacion-1.jpg"
                            alt="Interior de una habitación del albergue"
                            loading="lazy"
                        />
                        <figcaption className="mt-2">
                            Habitaciones
                        </figcaption>
                    </figure>

                    <figure className="col-md-4 mb-0">
                        <img
                            className="foto-galeria"
                            src="../public/img/Comedor-1.jpg"
                            alt="Zona común del albergue"
                            loading="lazy"
                        />
                        <figcaption className="mt-2">
                            Zonas comunes
                        </figcaption>
                    </figure>

                </div>
            </section>


            {/* ENTORNO */}
            <section className="panel mb-4" aria-labelledby="titulo-entorno">

                <h2 id="titulo-entorno">
                    Almazora y alrededores
                </h2>

                <p>
                    Dedica un paseo a la ermita de Santa Quitèria,
                    cruza el puente medieval y descubre la ribera del Mijares.
                </p>

                <a href="https://www.google.com/maps/search/?api=1&query=Ermita+de+Santa+Quiteria+Almassora">
                    Cómo llegar a la ermita
                </a>

                <p className="small mt-4 mb-0">
                    Fotografía de portada de{' '}

                    <a href="https://commons.wikimedia.org/wiki/File:Ermita_de_Santa_Quiteria_(Almassora,_Castell%C3%B3n).jpg">
                        Juan Emilio Prades Bel
                    </a>
                    , con licencia{' '}

                    <a href="https://creativecommons.org/licenses/by-sa/4.0/">
                        CC BY-SA 4.0
                    </a>
                    . Encuadre adaptado a la portada.
                </p>

            </section>

        </main>
    );
}

export default Inicio;
