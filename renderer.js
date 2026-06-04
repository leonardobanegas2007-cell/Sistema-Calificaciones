const cuenta = document.getElementById("cuenta");
const nombre = document.getElementById("nombre");
const asignatura = document.getElementById("asignatura");
const parcial1 = document.getElementById("parcial1");
const parcial2 = document.getElementById("parcial2");
const parcial3 = document.getElementById("parcial3");

const guardar = document.getElementById("guardar");
const tabla = document.getElementById("tablaEstudiantes");
const buscar = document.getElementById("buscar");

let estudiantes = [];
let indiceEditar = -1;

guardar.addEventListener("click", () => {

    if(
        cuenta.value.trim()==="" ||
        nombre.value.trim()==="" ||
        asignatura.value.trim()==="" ||
        parcial1.value==="" ||
        parcial2.value==="" ||
        parcial3.value===""){
            alert("Todos los campos son obligatorios");
            return;
    }

    let p1 = Number(parcial1.value);
    let p2 = Number(parcial2.value);
    let p3 = Number(parcial3.value);

    if(
        p1 < 0 || p1 > 100 ||
        p2 < 0 || p2 > 100 ||
        p3 < 0 || p3 > 100
    ){
        alert("Las notas deben estar entre 0 y 100");
        return;
    }

    let promedio = ((p1+p2+p3)/3).toFixed(2);
    let estado = promedio >= 70 ? "Aprobado" : "Reprobado";

    const estudiante = {
        cuenta: cuenta.value,
        nombre: nombre.value,
        asignatura: asignatura.value,
        p1,
        p2,
        p3,
        promedio,
        estado
    };

    if(indiceEditar === -1){
        estudiantes.push(estudiante);
    }else{
        estudiantes[indiceEditar] = estudiante;
        indiceEditar = -1;
        guardar.textContent = "Guardar";
    }

    limpiar();
    mostrarTabla();
});

function mostrarTabla(lista = estudiantes){

    tabla.innerHTML = "";

    lista.forEach((estudiante, index)=>{

        tabla.innerHTML += `
        <tr>
            <td>${estudiante.cuenta}</td>
            <td>${estudiante.nombre}</td>
            <td>${estudiante.asignatura}</td>
            <td>${estudiante.p1}</td>
            <td>${estudiante.p2}</td>
            <td>${estudiante.p3}</td>
            <td>${estudiante.promedio}</td>
            <td class="${estudiante.estado === 'Aprobado' ? 'aprobado':'reprobado'}">
                ${estudiante.estado}
            </td>
            <td>
                <button onclick="editar(${index})">Editar</button>
                <button onclick="eliminar(${index})">Eliminar</button>
            </td>
        </tr>
        `;
    });

    actualizarEstadisticas();
}

window.editar = function(index){

    let e = estudiantes[index];

    cuenta.value = e.cuenta;
    nombre.value = e.nombre;
    asignatura.value = e.asignatura;
    parcial1.value = e.p1;
    parcial2.value = e.p2;
    parcial3.value = e.p3;

    indiceEditar = index;
    guardar.textContent = "Actualizar";
}

window.eliminar = function(index){

    if(confirm("¿Desea eliminar este registro?")){
        estudiantes.splice(index,1);
        mostrarTabla();
    }
}

function limpiar(){
    cuenta.value="";
    nombre.value="";
    asignatura.value="";
    parcial1.value="";
    parcial2.value="";
    parcial3.value="";
}

buscar.addEventListener("keyup", ()=>{

    let texto = buscar.value.toLowerCase();

    let filtrados = estudiantes.filter(est =>
        est.nombre.toLowerCase().includes(texto)
    );

    mostrarTabla(filtrados);
});

function actualizarEstadisticas(){

    document.getElementById("total").textContent =
        estudiantes.length;

    let aprobados =
        estudiantes.filter(e => e.estado === "Aprobado").length;

    let reprobados =
        estudiantes.filter(e => e.estado === "Reprobado").length;

    document.getElementById("aprobados").textContent =
        aprobados;

    document.getElementById("reprobados").textContent =
        reprobados;

    let suma = estudiantes.reduce(
        (acum, e) => acum + Number(e.promedio), 0
    );

    let promedioGeneral =
        estudiantes.length > 0
        ? (suma / estudiantes.length).toFixed(2)
        : 0;

    document.getElementById("promedioGeneral").textContent =
        promedioGeneral;
}