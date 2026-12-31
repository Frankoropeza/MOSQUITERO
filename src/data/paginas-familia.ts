const pregunta = (question: string, answer: string) => ({ question, answer });

export const paginasFamilia = {
  ventanas: {
    intro: 'Cotizamos mosquiteros a medida para ventanas con distintas formas de apertura. Antes de elegir la tela, abre la ventana como lo haces todos los días. Fíjate qué parte queda quieta, por dónde pasa la manija y desde qué lado alcanzas el cierre. Dos ventanas del mismo ancho pueden necesitar soluciones distintas por esos tres detalles.',
    revisar: [
      'Toma una foto desde dentro con la hoja cerrada y otra desde el mismo lugar con la hoja abierta. Si tiene brazo, seguro o compás, procura que se vea completo. En una proyectante interesa el espacio que ocupa el brazo al empujar la hoja. En una abatible importa el arco que describe hasta quedar abierta.',
      'Incluye un acercamiento del borde donde se encontrarían el bastidor y el marco. En madera conviene mostrar el acabado que quieres conservar. En herrería o PVC necesitamos distinguir el perfil fijo de la parte móvil. Si hay una protección exterior, toma la foto desde un punto al que puedas llegar con los pies en el piso.',
      'Indica qué parte quieres ventilar y cómo limpias hoy el vidrio. En una ventila alta puede ser más importante sacar la malla desde dentro que cubrir toda la superficie. Para un ventanal con paños fijos, señala únicamente las hojas que abres.',
    ],
    guias: ['como-medir-ventana-mosquitero', 'mosquitero-para-ventana-con-manija'],
    faqs: [
      pregunta('¿Qué foto muestra mejor una ventana proyectante?', 'Una vista lateral con la hoja abierta deja ver el brazo y el espacio que ocupa. Agrega otra de frente para ubicar el cierre.'),
      pregunta('¿Necesito medir también el vidrio fijo?', 'Señálalo en la foto general. Anota por separado el ancho y el alto del hueco que sí queda abierto al ventilar.'),
      pregunta('¿Qué pasa si la manija sobresale?', 'Muestra hasta dónde sale y cómo gira. Esa información permite revisar si el bastidor estorbaría al cerrar la ventana.'),
      pregunta('¿Puedo cotizar una ventana con reja?', 'Sí. Muestra desde el interior el espacio entre la hoja y la protección y señala desde dónde se podría retirar la malla.'),
      pregunta('¿Qué indico si tengo varias ventanas iguales?', 'Numera las ventanas y anota las medidas de cada abertura. Marca cuáles abren en sentido contrario aunque a simple vista parezcan iguales.'),
    ],
  },
  claros: {
    intro: 'Cotizamos mosquiteros a medida para terrazas, pérgolas y accesos donde una sola abertura comunica la casa con el exterior. Empieza por señalar cuánto espacio necesitas dejar libre cuando recibes visitas, mueves una mesa o sales al jardín. Esa franja de paso ayuda a decidir hacia dónde conviene recoger la malla.',
    revisar: [
      'Fotografía la abertura completa desde el interior e incluye el piso, los postes y el borde superior. En una terraza con cancel indica cuáles hojas se mueven y dónde se juntan al abrir. Si el acceso hace esquina, manda una vista de cada lado y otra del encuentro entre los dos frentes.',
      'Recorre el acceso como lo usas a diario. Ubica el costado donde estacionas muebles, el punto por donde sacas las sillas y cualquier desnivel del piso. Una malla que se recoge a un lado necesita dejar disponible ese costado. Para comparar una solución de dos hojas interesa también dónde quedaría la unión cuando ambas estén cerradas.',
      'Si estás contemplando un sistema motorizado, identifica desde dónde lo accionarías y muestra la zona superior del vano. En una pérgola abierta distingue los lados que quieres cerrar de los que seguirán libres. La cotización depende de ese alcance y de los apoyos disponibles.',
    ],
    guias: ['mosquitero-para-terraza-grande', 'como-medir-ventana-mosquitero'],
    faqs: [
      pregunta('¿Qué medidas envío para una terraza en esquina?', 'Anota por separado el ancho de cada frente y su altura. Identifica en ambas fotos el poste o punto donde se encuentran.'),
      pregunta('¿Se pueden comparar dos formas de recoger la malla?', 'Sí. Marca el lado que prefieres dejar libre y el lugar donde podrían reunirse dos hojas. Con ambas vistas se revisan los recorridos.'),
      pregunta('¿Qué debo mostrar de la pérgola?', 'Incluye los apoyos verticales y el borde de arriba en la misma toma. Señala qué tramo quieres cubrir entre un apoyo y el siguiente.'),
      pregunta('¿Importa que el piso cambie de nivel?', 'Sí. Fotografía el cambio junto al recorrido previsto y explica por dónde atraviesan normalmente las personas.'),
      pregunta('¿Qué información sirve para cotizar una cortina exterior?', 'Indica qué lado da al exterior, dónde terminaría el descenso y qué objetos hay debajo cuando usas la terraza.'),
    ],
  },
  'sin-taladrar': {
    intro: 'Cotizamos mosquiteros para quienes necesitan cubrir una ventana y conservar el marco sin perforaciones. Antes de elegir entre cinta, velcro, marco magnético o pieza ajustable, identifica qué superficie está disponible. Una pestaña angosta, una esquina redondeada o una manija pegada al borde pueden cambiar la forma de colocar y retirar la malla.',
    revisar: [
      'Mira el marco con la ventana cerrada. Distingue el borde fijo de los perfiles que se deslizan. Después abre la hoja y comprueba si queda libre el mismo contorno. Fotografía las cuatro esquinas y cualquier interrupción, como un seguro, una guía de persiana o una unión donde cambie el nivel de la superficie.',
      'Cuenta cómo esperas usar la ventana. Si abres la manija varias veces al día, interesa alcanzarla con un movimiento sencillo. Si retiras la malla para lavar el vidrio, explica desde qué lado puedes tomarla y dónde guardarías el bastidor. Para una vivienda rentada, aclara también si está permitido dejar cinta adherida.',
      'Describe el acabado tal como se ve: pintado, barnizado, liso o con relieve. Antes de aplicar un adhesivo hay que revisar la compatibilidad con ese acabado y las indicaciones del producto. Si el marco tiene pintura suelta, mándanos una foto del punto en vez de probar la cinta sobre él.',
    ],
    guias: ['mosquitero-sin-taladrar', 'mosquiteros-para-departamento-rentado'],
    faqs: [
      pregunta('¿Sin perforaciones significa que la ventana queda sin marcas?', 'El resultado depende de la superficie y la fijación. Si también necesitas evitar adhesivos, indícalo al pedir la cotización.'),
      pregunta('¿Qué diferencia hay entre la cinta magnética y la cortina de puerta?', 'En la ventana interesa sujetar la malla al perímetro. En la cortina para puerta los imanes reúnen las hojas después del paso.'),
      pregunta('¿Para qué sirve una trampilla?', 'Permite alcanzar la manija desde un punto del mosquitero. Muestra dónde está la manija y hacia dónde necesita girar.'),
      pregunta('¿Puedo pedir una pieza para armar en casa?', 'Sí. Comparte la forma del vano y señala si buscas solamente los componentes o también ayuda para elegir la fijación.'),
      pregunta('¿Todos los clips sirven en una vivienda rentada?', 'Revisa cómo se sujeta el clip concreto. Si necesita tornillo, solicita otra fijación compatible con las condiciones de tu vivienda.'),
    ],
  },
  pabellones: {
    intro: 'Cotizamos pabellones mosquiteros para cubrir el lugar donde duermes. La forma de entrar a la cama y el espacio alrededor importan tanto como su tamaño. Antes de elegir una red para cama, litera o hamaca, identifica desde dónde entrarás y qué lado debe quedar accesible cuando acomodes la ropa de cama.',
    revisar: [
      'Para una cama, manda una foto que incluya la cabecera y el espacio superior. Anota el ancho y el largo del colchón y señala si uno de los lados queda contra la pared. Si hay ventilador, lámpara o repisa cerca, inclúyelos en la foto para revisar qué área debe quedar despejada.',
      'En una litera distingue la cama de arriba de la de abajo. Muestra la escalera, la separación entre camas y el lado donde una persona se sienta para entrar. Conviene revisar el recorrido de la red abierta y recogida para que el acceso y los peldaños permanezcan libres.',
      'Para una hamaca muestra sus extremos y el espacio que ocupa al usarla. Si la red es para una cuna, identifica el modelo antes de comprar. Consulta las instrucciones de su fabricante sobre accesorios compatibles y comparte esa referencia. Si la compatibilidad está pendiente, conviene resolverla antes de elegir una cubierta.',
    ],
    guias: ['mosquitero-para-cama-o-para-ventana', 'como-eliminar-zancudos-del-cuarto'],
    faqs: [
      pregunta('¿Qué medidas describen mejor mi cama?', 'Envía el largo y el ancho del colchón junto con la altura libre sobre la cama. Una foto de costado ayuda a interpretar las tres medidas.'),
      pregunta('¿Puedo pedir una cubierta para la cama baja de una litera?', 'Indica que quieres cubrir solamente la cama inferior. Muestra el soporte de la cama superior y el lado que usas para entrar.'),
      pregunta('¿Qué pasa si cambio la cama de lugar?', 'Muestra también su nueva posición. El espacio junto al muro y los objetos que quedan arriba pueden cambiar aunque el colchón conserve sus medidas.'),
      pregunta('¿Cómo describo una hamaca para cotizar la red?', 'Fotografía la hamaca colgada, sus dos extremos y el lado por donde entras. Señala si la descuelgas después de cada uso.'),
      pregunta('¿Qué debo enviar además de una foto de la cuna?', 'Comparte la marca, el modelo y la indicación del fabricante sobre el uso de una cubierta. La edad por sí sola no identifica una red compatible.'),
    ],
  },
};
