# language: es
Característica: Conectar nodos
  Como usuario que diseña una arquitectura
  Quiero dibujar conexiones entre nodos
  Para representar el flujo de datos entre componentes

  Escenario: Crear una conexión entre dos nodos
    Dado un diagrama con los nodos "A" y "B"
    Cuando conecto el nodo "A" con el nodo "B"
    Entonces existe una arista desde "A" hacia "B"
    Y la arista muestra una punta de flecha

  Escenario: Cada nodo expone puntos de conexión en sus cuatro lados
    Dado un nodo en el lienzo
    Entonces el nodo expone puntos de conexión arriba, derecha, abajo e izquierda
