# language: es
Característica: Renombrar nodos del lienzo
  Como usuario que diseña una arquitectura
  Quiero poner un texto propio a cada figura del lienzo
  Para describir qué representa cada nodo (por ejemplo "get_data" en una API)

  Antecedentes:
    Dado un lienzo con un nodo con la etiqueta "API/Endpoint"

  Escenario: Editar la etiqueta de un nodo
    Cuando hago doble clic sobre la etiqueta del nodo
    Y escribo "get_data" y confirmo con Enter
    Entonces el nodo muestra la etiqueta "get_data"

  Escenario: Cancelar la edición conserva la etiqueta original
    Cuando hago doble clic sobre la etiqueta del nodo
    Y escribo "otro nombre" y cancelo con Escape
    Entonces el nodo sigue mostrando la etiqueta "API/Endpoint"

  Escenario: Una etiqueta vacía no reemplaza el nombre actual
    Cuando hago doble clic sobre la etiqueta del nodo
    Y borro el texto y confirmo
    Entonces el nodo sigue mostrando la etiqueta "API/Endpoint"

  Escenario: Renombrar solo afecta al nodo editado
    Dado otro nodo con la etiqueta "Base de datos"
    Cuando renombro el primer nodo a "get_data"
    Entonces el segundo nodo sigue mostrando la etiqueta "Base de datos"
