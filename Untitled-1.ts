//PRACTICA REALIZADA POR DIEGO MARTINEZ SILVA
type Lugar = {
    id:number,
    nombre: string,
    tipo: string,
    peligro: number
}

type Personaje = {
  id: number;
  nombre: string;
  fuerza: number;
  aliado: boolean;
}

type Objeto = {
  id: number;
  nombre: string;
  poder: number;
  categoria: string;
}

const lugares: Lugar[] = [
  { id: 1, nombre: "Bosque Misterioso", tipo: "bosque", peligro: 2 },
  { id: 2, nombre: "Cueva Oscura", tipo: "cueva", peligro: 5 },
  { id: 3, nombre: "Castillo Abandonado", tipo: "castillo", peligro: 4 },
];
 
const personajes: Personaje[] = [
  { id: 1, nombre: "Guardián", fuerza: 8, aliado: false },
  { id: 2, nombre: "Sabio", fuerza: 2, aliado: true },
  { id: 3, nombre: "Bandido", fuerza: 6, aliado: false },
  { id: 4, nombre: "Sabio AltoMando", fuerza: 19, aliado: false },
  { id: 5, nombre: "Sabio Hondo", fuerza: 1, aliado: false },
  { id: 6, nombre: "Sabio Seta", fuerza: 0, aliado: true },
  { id: 7, nombre: "Sabio Rayquaza", fuerza: 20000, aliado: true }
  
];
 
const objetos: Objeto[] = [
  { id: 1, nombre: "Espada", poder: 5, categoria: "arma" },
  { id: 2, nombre: "Antorcha", poder: 1, categoria: "herramienta" },
  { id: 3, nombre: "Amuleto", poder: 3, categoria: "mágico" },
  { id: 4, nombre: "Escudo", poder: 4, categoria: "arma" }
];

//    listarLugares: () => void
const listarLugares = (): void => {
    lugares.forEach(lugar => {
        console.log(`${lugar.nombre} (nivel de peligro: ${lugar.peligro})`);
    });
}
//ForEach lo unico que hace es recorrer el array de lugares 1 a 1 e ira ejecutando la funcion que le hemos dado con cada valor

//    buscarPersonaje: (nombre: string) => void
const buscarPersonaje = (nombre: string):Personaje[] => {
    //var encontrados:Personaje[];
//encontrados = personajes.filter(Personaje => Personaje.nombre.toLowerCase().includes(nombre.toLowerCase()))
return personajes.filter(Personaje => Personaje.nombre.toLowerCase().includes(nombre.toLowerCase()));
};
//Hemos declarado una variable que es un array de personajes y se agregaran aquellos que cumplan la condicion dada, al finalizar se nos devuelve ese array, me acabo de dar cuenta de que como la funcion filter ya nos crea automaticamente un nuevo array no lo tenemos que declarar, lo podemos devolver directamente

//    inventarioConFrases: () => string[]
const inventarioConFrases = (): string[] => {
    return objetos.map(objeto => `${objeto.nombre} (+${objeto.poder} poder, categoría: ${objeto.categoria})`);
}
//map nos devuelve un nuevo array (de strings) con los datos que se obtienen al filtrarlos por la "funcion" que le hemos dado

//    agruparObjetosPorCategoria: () => Record<string, number>
const agruparObjetosPorCategoria = (): Record<string, number> => {
    return objetos.reduce((acumulador, objeto) => {
        if (acumulador[objeto.categoria]) {
            acumulador[objeto.categoria] += objeto.poder;
        } else {
            acumulador[objeto.categoria] = objeto.poder;
        }
        return acumulador;
    }, {} as Record<string, number>);
}
//

//    poderTotalInventario: () => number
const poderTotalInventario= ():number => {
  return objetos.reduce((acumulador, objeto) => acumulador + objeto.poder, 0);
};



const main = (): void => {
  const opcion: number = 5; // Cambia este número para probar

  switch (opcion) {
    case 1:
      listarLugares();
      break;
    case 2:
      const nombreBuscado = "Sabio"; // Cambia el nombre para probar
      buscarPersonaje(nombreBuscado);
      break;
    case 3:
      console.log(inventarioConFrases());
      break;
    case 4:
      console.log(agruparObjetosPorCategoria());
      break;
    case 5:
      console.log("Poder total:", poderTotalInventario());
      break;
    default:
      console.log("Opción no válida.");
  }
};

main();
