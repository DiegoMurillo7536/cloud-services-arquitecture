# language: es
Característica: Exportar e importar el diagrama
  Como usuario que diseña una arquitectura
  Quiero exportar e importar mi diagrama
  Para compartirlo y reutilizarlo

  Escenario: Exportar a JSON
    Dado un diagrama con nodos y conexiones
    Cuando exporto el diagrama a JSON
    Entonces obtengo un texto JSON con los nodos y las conexiones

  Escenario: Importar desde JSON válido
    Dado un texto JSON válido con un nodo
    Cuando importo el diagrama
    Entonces el lienzo contiene el nodo importado

  Escenario: Importar desde JSON inválido produce un error controlado
    Dado un texto JSON inválido
    Cuando intento importar el diagrama
    Entonces se informa de un error y el lienzo no cambia

  Escenario: Exportar a PNG
    Dado un diagrama visible en el lienzo
    Cuando exporto el diagrama a PNG
    Entonces se descarga una imagen PNG del lienzo

  Escenario: Exportar a SVG
    Dado un diagrama visible en el lienzo
    Cuando exporto el diagrama a SVG
    Entonces se descarga una imagen SVG del lienzo
