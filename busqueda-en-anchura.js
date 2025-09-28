// Representa un nodo del arbol de busqueda
class Nodo {
  constructor(valor, padre = null) {
    this.valor = valor;    
    this.padre = padre;     
  }
}

// Busqueda exhaustiva en arbol (BFS)
// inicial: pos inicial b
// objetivo: pos objetivo a
// dif: incremento/decremento para generar nuevos nodos
// maxNodos: limite de nodos para no caer en un loop
function busquedaExhaustivaArbol(inicial, objetivo, dif, maxNodos = 1000) {
  // inicializo
  let raiz = new Nodo(inicial);
  let cola = [raiz];
  let visitados = new Set([inicial]);

  while (cola.length > 0) {
    let actual = cola.shift();

    console.log(`explorando pos ${actual.valor}`);

    // Encontre el valor?
    if (actual.valor === objetivo) {
      // creo el camino desde la raiz
      let camino = [];
      let nodo = actual;
      while (nodo) {
        camino.unshift(nodo.valor);
        nodo = nodo.padre;
      }
      console.log(`encontrado en la pos ${actual.valor}`);
      return { encontrado: true, camino, nodos: visitados.size };
    }

    // genero hijos: izquierda -dif y derecha +dif
    let hijos = [actual.valor - dif, actual.valor + dif];
    for (let h of hijos) {
      if (!visitados.has(h) && visitados.size < maxNodos) {
        let nodoHijo = new Nodo(h, actual);
        cola.push(nodoHijo);
        visitados.add(h);
      }
    }
  }

  return { encontrado: false, camino: [], nodos: visitados.size };
}

// ejemplo
const _B = 0;   
const _A = 5;  
const dif = 1; // Para este caso voy a suponer diferencia 1, pero podria ser 0.0001, seria mas largo pero funcionaria..

let resultado = busquedaExhaustivaArbol(_B, _A, dif);
console.log(resultado);