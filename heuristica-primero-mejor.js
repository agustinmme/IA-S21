// Representa un nodo del arbol de busqueda
class Nodo {
  constructor(valor, padre = null, heuristica = Infinity) {
    this.valor = valor;
    this.padre = padre;
    this.heuristica = heuristica;
  }
}

// Busqueda heuristica (greedy)
// inicial pos inicial _B
// objetivo pos objetivo _A
// dif diferencia entre posiciones (1 en este caso)
// maxNodos limite de nodos a explorar
function busquedaHeuristica(inicial, objetivo, dif, maxNodos = 1000) {
  // inicializo
  let raiz = new Nodo(inicial, null, Math.abs(inicial - objetivo));
  let frontera = [raiz];
  let visitados = new Set([inicial]);

  while (frontera.length > 0) {
    // ordeno la frontera segun la heuristica (menor primero)
    frontera.sort((a, b) => a.heuristica - b.heuristica);

    let actual = frontera.shift();
    console.log(`explorando pos ${actual.valor}, h=${actual.heuristica}`);

    // encontre la valor?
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

    // genero hijos: izquierda -dif y derecha +dif, y calculo su heurística
    let hijos = [actual.valor - dif, actual.valor + dif];
    for (let h of hijos) {
      if (!visitados.has(h) && visitados.size < maxNodos) {
        let heuristica = Math.abs(h - objetivo);
        let nodoHijo = new Nodo(h, actual, heuristica);
        frontera.push(nodoHijo);
        visitados.add(h);
      }
    }
  }

  return { encontrado: false, camino: [], nodos: visitados.size };
}

// ejemplo
const _B = 0;  
const _A = 5;  
const dif = 1;

let resultado = busquedaHeuristica(_B, _A, dif);
console.log(resultado);
