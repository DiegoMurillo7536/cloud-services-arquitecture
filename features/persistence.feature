# language: es
Característica: Persistencia del diagrama
  Como usuario que diseña una arquitectura
  Quiero que mi diagrama se guarde automáticamente
  Para no perder el trabajo al recargar la página

  Escenario: El diagrama se conserva tras recargar
    Dado un diagrama con 2 nodos y 1 conexión
    Cuando recargo la aplicación
    Entonces el diagrama sigue teniendo 2 nodos y 1 conexión

  Escenario: Limpiar el lienzo elimina nodos y conexiones
    Dado un diagrama con nodos y conexiones
    Cuando limpio el lienzo
    Entonces el lienzo no contiene nodos ni conexiones
