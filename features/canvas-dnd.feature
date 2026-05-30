# language: es
Característica: Arrastrar elementos al lienzo
  Como usuario que diseña una arquitectura
  Quiero arrastrar un icono del catálogo y soltarlo en el lienzo
  Para añadir nodos a mi diagrama

  Antecedentes:
    Dado un lienzo vacío

  Escenario: Soltar un icono crea un nodo
    Y un item "Servidor" en el catálogo
    Cuando arrastro "Servidor" y lo suelto en el lienzo
    Entonces el lienzo contiene 1 nodo con la etiqueta "Servidor"

  Escenario: La posición del nodo respeta el punto donde se suelta
    Cuando suelto un item en la coordenada de pantalla (200, 150)
    Entonces el nodo se crea en la posición del lienzo equivalente a (200, 150)

  Escenario: Soltar contenido no válido no crea ningún nodo
    Cuando ocurre un evento de soltar sin datos de arrastre válidos
    Entonces el lienzo sigue conteniendo 0 nodos
