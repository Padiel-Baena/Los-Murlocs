
function Footer() {
    return (
        <footer
            className="container-fluid py-4 px-4"
            style={{ backgroundColor: "#214bc0", fontFamily: "Georgia, serif" }}
        >
            <div className="row align-items-center justify-content-between g-4">

                {/* LOGO */}
                <div className="col-12 col-md-auto d-flex justify-content-center justify-content-md-start">
                    <img
                        src="/img/logo-santa-quiteria-invertido.png"
                        alt="Logo Albergue Almazora"
                        className="img-fluid"
                        style={{ height: "90px", width: "auto", display: "block" }}
                    />
                </div>

                {/* ENLACES */}
                <div className="col-12 col-md-auto d-flex flex-row justify-content-center gap-4 fs-5">
                    <a href="https://www.almassora.es/ca/articulos/aviso-legal" className="text-white link-underline link-underline-opacity-0 link-underline-opacity-100-hover link-offset-2">
                        <strong>Aviso legal</strong>
                    </a>

                    <a href="https://www.almassora.es/ca/articulos/politica-de-privacidad" className="text-white link-underline link-underline-opacity-0 link-underline-opacity-100-hover link-offset-2">
                        <strong>Privacidad</strong>
                    </a>

                    <a href="https://www.almassora.es/ca/articulos/contacto" className="text-white link-underline link-underline-opacity-0 link-underline-opacity-100-hover link-offset-2">
                        <strong>Contacto</strong>
                    </a>
                </div>

                {/* REDES SOCIALES Y AYUNTAMIENTO */}
                <div className="col-12 col-md-auto d-flex flex-row justify-content-center justify-content-md-end align-items-center gap-3">

                    <a href="https://www.almassora.es/ca" target="_blank" rel="noopener noreferrer" aria-label="Página web del Ayuntamiento de Almazora">
                        <img
                            src="/img/logoajuntament.png"
                            alt="Ayuntamiento de Almazora"
                            style={{ height: "45px", width: "auto", display: "block" }}
                        />
                    </a>

                    <a
                        href="https://www.facebook.com/100064581433914/"
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label="Facebook del Ayuntamiento de Almazora"
                        className="d-flex justify-content-center align-items-center rounded-circle text-decoration-none shadow-sm"
                        style={{
                            width: "45px",
                            height: "45px",
                            backgroundColor: "rgba(255, 255, 255, 0.4)",
                            color: "#0866FF"
                        }}
                    >
                        <i className="bi bi-facebook fs-4"></i>
                    </a>

                    <a
                        href="https://www.instagram.com/ajuntamentalmassora/?hl=es"
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label="Instagram del Ayuntamiento de Almazora"
                        className="d-flex justify-content-center align-items-center rounded-circle text-decoration-none shadow-sm"
                        style={{
                            width: "45px",
                            height: "45px",
                            backgroundColor: "rgba(255, 255, 255, 0.4)",
                            color: "#E4405F"
                        }}
                    >
                        <i className="bi bi-instagram fs-4"></i>
                    </a>

                </div>
            </div>
        </footer>
    );
}

export default Footer;
