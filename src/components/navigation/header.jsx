import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
import Navbar from './Navbar';

function header(){
  return (  
<header>
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark">
        <div className="container">

            
            <a className="navbar-brand" href="#">
                <img src="../img/logo-santa-quiteria-invertido.png" alt="Logo del Albergue Santa Quiteria" width="30" height="30" className="d-inline-block align-text-top"/>
            </a>

            
            <Navbar />

        </div>
    </nav>
</header>
  )
}

export default header;