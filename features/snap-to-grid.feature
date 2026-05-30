# language: es
Característica: Alineación con cuadrícula (snap to grid)
  Como usuario que diseña una arquitectura
  Quiero que los nodos se alineen a una cuadrícula
  Para mantener el diagrama ordenado y legible

  Escenario: El lienzo tiene el snap a la cuadrícula activado
    Dado el lienzo de diagramas
    Entonces el snap a la cuadrícula está activado
    Y el tamaño de la cuadrícula es de 16 píxeles

  Escenario: Una posición se ajusta al punto más cercano de la cuadrícula
    Dado una cuadrícula de 16 píxeles
    Cuando se ajusta la posición (20, 30)
    Entonces la posición resultante es (16, 32)
