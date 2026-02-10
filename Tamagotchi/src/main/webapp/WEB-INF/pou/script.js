
class Tamagotchi {
    constructor(nombre) {
        this.nombre = nombre;
        this.energia = 10;
        this.hambre = 10;
    }

    jugar() {

        if (this.energia >= 2) {
            this.energia -= 2;
            this.hambre = Math.min(this.hambre + 1, 10);
            return true;
        }
        return false;
    }

    comer() {
        // Regla: Suma 1 energía, resta 2 hambre
        if (this.hambre >= 2) {
            this.hambre -= 2;
            this.energia = Math.min(this.energia + 1, 10);
            return true;
        }
        return false;
    }
}

const miMascota = new Tamagotchi("---");


function actualizarNombre() {
    const nombreInput = document.getElementById('inputNombre').value;
    miMascota.nombre = nombreInput || "---";
    document.getElementById('displayNombre').innerText = miMascota.nombre;
}

function actualizarInterfaz() {
    document.getElementById('statEnergia').innerText = miMascota.energia;
    document.getElementById('statHambre').innerText = miMascota.hambre;
    
 
    document.getElementById('btnJugar').disabled = (miMascota.energia < 2);
    document.getElementById('btnComer').disabled = (miMascota.hambre < 2);
}

function accionJugar() {
    const exito = miMascota.jugar();
    const msg = document.getElementById('mensaje');
    msg.innerText = exito ? "" : "¡Sin energía para jugar!";
    actualizarInterfaz();
}

function accionComer() {
    const exito = miMascota.comer();
    const msg = document.getElementById('mensaje');
    msg.innerText = exito ? "" : "¡No tiene suficiente hambre!";
    actualizarInterfaz();
}



actualizarInterfaz();