/**
 * ============================================================================
 * ORIGEN NATIVA — Configuración Editable del Sitio
 * ============================================================================
 * Editá este archivo para:
 *  1) Configurar tu número real de WhatsApp y tu enlace real de Instagram.
 *  2) Reemplazar fácilmente las rutas de imágenes cuando subas tus fotos reales
 *     a la carpeta `public/images/` (por ejemplo `.jpg`, `.png` o `.webp`).
 */

window.ORIGEN_NATIVA_CONFIG = {
  // Contacto y redes sociales (reemplazá por tus datos reales)
  contacto: {
    // Formato internacional sin "+", espacios ni guiones (ej: Argentina: "5491112345678")
    whatsappNumero: '5491100000000',
    whatsappDisplay: '+54 9 11 0000-0000',
    whatsappMensajeGeneral:
      'Hola Origen Nativa, me gustaría recibir asesoramiento personalizado sobre sus productos botánicos.',
    instagramUrl: 'https://instagram.com/origennativa',
    instagramUsuario: '@origennativa'
  },

  // Catálogo de Productos Destacados (ficha técnica completa)
  productos: [
    {
      id: 'serum-exfoliante',
      categoria: 'facial',
      categoriaLabel: 'Línea Facial',
      volumen: '30 ml · Gotero de vidrio ámbar',
      nombre: 'Sérum Exfoliante de Origen Natural',
      nombreCorto: 'Sérum Exfoliante (30 ml)',
      imagen: './public/images/producto-serum.svg',
      resumen:
        'Renovador celular suave que desobstruye poros, unifica el tono y devuelve luminosidad sin agredir la barrera cutánea.',
      chips: ['Ácidos frutales', 'Sauce blanco', 'Caléndula', 'Glicerina vegetal'],
      descripcion: [
        'Formulado como un renovador celular de acción progresiva y respetuosa, nuestro Sérum Exfoliante de Origen Natural acompaña el ritmo biológico de la piel para mejorar su textura, destapar poros congestionados y devolver un brillo sano y natural.',
        'Su sinergia entre ácidos botánicos suaves y agua floral calmante de Caléndula permite exfoliar sin sensación de tirantez ni enrojecimiento, cuidando el equilibrio lipídico de la barrera cutánea.'
      ],
      beneficios: [
        'Renueva suavemente la superficie cutánea y afina la textura de la piel.',
        'Ayuda a desobstruir poros y minimizar impurezas sin resecar.',
        'Unifica el tono y revitaliza pieles apagadas devolviendo luminosidad natural.',
        'Calma, suaviza y retiene la hidratación gracias a la Caléndula y la glicerina vegetal.',
        'Apto para pieles que buscan una exfoliación botánica consciente, 100% vegana y libre de irritantes sintéticos.'
      ],
      activos: [
        {
          nombre: 'Ácidos frutales botánicos (AHA naturales)',
          detalle:
            'Promueven una renovación celular delicada que suaviza irregularidades y realza la luminosidad.'
        },
        {
          nombre: 'Extracto de Sauce blanco',
          detalle:
            'Fuente vegetal de salicina que ayuda a purificar los poros y equilibrar la piel sin agredirla.'
        },
        {
          nombre: 'Agua floral de Caléndula',
          detalle:
            'Aporta alivio inmediato, acción descongestiva y confort para mantener la barrera cutánea en calma.'
        },
        {
          nombre: 'Glicerina vegetal',
          detalle:
            'Humectante puro de origen vegetal que preserva la elasticidad y la hidratación profunda.'
        }
      ],
      modoUso: [
        'Con el rostro limpio y seco, aplicá de 3 a 4 gotas sobre rostro y cuello evitando el contorno de ojos.',
        'Distribuí con toques suaves hasta su absorción; no requiere enjuague.',
        'Usalo preferentemente en tu rutina nocturna, 2 a 3 veces por semana (o según la tolerancia de tu piel).',
        'A la mañana siguiente, acompañá siempre tu cuidado facial con protector solar.'
      ],
      whatsappMensaje:
        'Hola Origen Nativa, me gustaría recibir más información sobre el Sérum Exfoliante de Origen Natural (30 ml).'
    },
    {
      id: 'shampoo-vegetal',
      categoria: 'capilar',
      categoriaLabel: 'Línea Capilar',
      volumen: 'Limpieza suave · Uso frecuente',
      nombre: 'Shampoo Vegetal',
      nombreCorto: 'Shampoo Vegetal',
      imagen: './public/images/producto-shampoo-vegetal.svg',
      resumen:
        'Limpieza capilar suave con extractos vegetales puros y tensioactivos derivados del coco. Libre de sulfatos, parabenos, siliconas, sal y fragancias sintéticas.',
      chips: ['Tensioactivos de coco', 'Extractos vegetales', 'Sin sulfatos ni sal'],
      descripcion: [
        'Nuestro Shampoo Vegetal fue creado para limpiar el cuero cabelludo y la fibra capilar con absoluta delicadeza, respetando los aceites naturales que protegen tu pelo.',
        'Elaborado con tensioactivos suaves derivados del coco y extractos vegetales puros, genera una espuma cremosa y biodegradable libre de sulfatos, parabenos, siliconas, sal y fragancias sintéticas.'
      ],
      beneficios: [
        'Limpia eficazmente el cuero cabelludo sin irritar ni resecar las puntas.',
        'Respeta el pH natural y favorece el equilibrio saludable de la raíz.',
        'Deja el cabello liviano, suelto, con movimiento y brillo real sin residuos sintéticos.',
        'Ideal para cueros cabelludos sensibles o personas en transición a cosmética capilar limpia.',
        'Fórmula 100% vegana, cruelty free y biodegradable en envase de vidrio reutilizable.'
      ],
      activos: [
        {
          nombre: 'Tensioactivos derivados del Coco',
          detalle:
            'Agentes limpiadores suaves de origen vegetal que higienizan sin barrer la barrera protectora natural.'
        },
        {
          nombre: 'Extractos vegetales puros',
          detalle:
            'Aportan frescura botánica, vitalidad y suavidad desde la raíz hasta las puntas.'
        },
        {
          nombre: 'Fórmula 100% libre de agresores',
          detalle:
            'Cero sulfatos, cero parabenos, cero siliconas, cero sal añadida y cero fragancias sintéticas.'
        }
      ],
      modoUso: [
        'Humedecé abundantemente el cabello con agua tibia para activar la fibra capilar.',
        'Aplicá una pequeña cantidad en tus manos y masajeá suavemente el cuero cabelludo con la yema de los dedos.',
        'Dejá que la espuma natural recorra los largos al enjuagar con abundante agua.',
        'Si sentís que tu cabello lo necesita, realizá un segundo lavado breve para potenciar la suavidad.'
      ],
      whatsappMensaje:
        'Hola Origen Nativa, me gustaría consultar por el Shampoo Vegetal y saber si es ideal para mi tipo de cabello.'
    },
    {
      id: 'shampoo-oasis',
      categoria: 'capilar',
      categoriaLabel: 'Línea Capilar',
      volumen: 'Hidratación intensa · Control de frizz',
      nombre: 'Shampoo Oasis',
      nombreCorto: 'Shampoo Oasis',
      imagen: './public/images/producto-shampoo-oasis.svg',
      resumen:
        'Línea capilar de hidratación intensa y control de frizz formulada con agua de Coco, extracto de Pepino, savia de Bambú y aceite de Jojoba prensado en frío.',
      chips: ['Agua de Coco', 'Pepino', 'Savia de Bambú', 'Jojoba prensado en frío'],
      descripcion: [
        'Shampoo Oasis es un baño de frescura e hidratación profunda diseñado para devolver elasticidad, suavidad y disciplina a los cabellos secos, con frizz o expuestos a la humedad.',
        'Combina activos botánicos de alta retención hídrica —agua de Coco, extracto de Pepino y savia de Bambú— junto al toque nutritivo del aceite de Jojoba prensado en frío para sellar la cutícula sin aportar peso.'
      ],
      beneficios: [
        'Hidratación botánica profunda desde el primer lavado sin apelmazar.',
        'Controla el frizz y ayuda a alinear la cutícula capilar de manera natural.',
        'Aporta elasticidad, fuerza y luminosidad a cabellos secos, ondulados o con rulos.',
        'Sensación refrescante y ligera que facilita el desenredado.',
        'Libre de sulfatos agresivos, siliconas y parabenos; 100% natural y vegano.'
      ],
      activos: [
        {
          nombre: 'Agua de Coco',
          detalle:
            'Rica en minerales y electrolitos vegetales que hidratan profundamente la fibra capilar.'
        },
        {
          nombre: 'Extracto de Pepino',
          detalle:
            'Refresca el cuero cabelludo y aporta hidratación ligera y suavidad inmediata.'
        },
        {
          nombre: 'Savia de Bambú',
          detalle:
            'Fuente natural de sílice vegetal que fortalece la estructura del cabello y mejora su elasticidad.'
        },
        {
          nombre: 'Aceite de Jojoba prensado en frío',
          detalle:
            'Lípido vegetal liviano que sella la humedad, doma el frizz y deja un brillo sedoso sin engrasar.'
        }
      ],
      modoUso: [
        'Aplicá sobre el cabello bien mojado enfocándote en el cuero cabelludo con un masaje circular pausado.',
        'Deslizá la espuma hidratante hacia medios y puntas, dejándola actuar 1 a 2 minutos como ritual nutritivo.',
        'Enjuagá con agua tibia o ligeramente fresca para potenciar el sellado del brillo.',
        'Complementá secando suavemente con toalla de algodón o microfibra sin frotar.'
      ],
      whatsappMensaje:
        'Hola Origen Nativa, quiero consultar por el Shampoo Oasis para hidratación y control de frizz.'
    }
  ],

  // Experiencia de Clientes (reemplazá las imágenes por fotos reales cuando las tengas)
  testimonios: [
    {
      id: 'camila',
      nombre: 'Camila Méndez',
      edad: '28 años',
      foco: 'Luminosidad y textura facial',
      titular: 'Recuperación de luminosidad y textura en la piel',
      productoUsado: 'Sérum Exfoliante',
      tiempoUso: '6 semanas de ritual nocturno',
      cita: '“Mi piel se veía opaca y con textura irregular, pero los exfoliantes convencionales siempre me la dejaban roja. Con el Sérum Exfoliante noté los poros mucho más limpios y un brillo sano desde la tercera semana, sin sentir jamás irritación.”',
      imagenAntes: './public/images/testimonio-camila-antes.svg',
      imagenDespues: './public/images/testimonio-camila-despues.svg',
      modoUnico: false
    },
    {
      id: 'sofia',
      nombre: 'Sofía Villalba',
      edad: '34 años',
      foco: 'Fuerza, brillo y anti-frizz',
      titular: 'Fuerza, brillo y control del frizz en el cabello',
      productoUsado: 'Shampoo Oasis',
      tiempoUso: '5 semanas de uso continuo',
      cita: '“Pensé que dejar los sulfatos y siliconas iba a dejar mi pelo sin forma, pero pasó exactamente lo contrario. El Shampoo Oasis me devolvió la suavidad, bajó muchísimo el frizz con la humedad y ahora mi cabello tiene un brillo natural increíble.”',
      imagenAntes: './public/images/testimonio-sofia-antes.svg',
      imagenDespues: './public/images/testimonio-sofia-despues.svg',
      modoUnico: false
    },
    {
      id: 'valentina',
      nombre: 'Valentina Ríos',
      edad: '31 años',
      foco: 'Piel sensible y reactiva',
      titular: 'Calma y alivio para piel sensible y reactiva',
      productoUsado: 'Sérum Exfoliante',
      tiempoUso: '4 semanas de ritual consciente',
      cita: '“Tengo piel muy reactiva y casi cualquier producto me provocaba ardor o tirantez. Con las fórmulas de Origen Nativa sentí alivio real: la caléndula y los activos suaves equilibraron mi piel y hoy volver a cuidarme es mi momento favorito del día.”',
      imagenAntes: './public/images/testimonio-valentina-antes.svg',
      imagenDespues: './public/images/testimonio-valentina-despues.svg',
      modoUnico: false
    }
  ]
};
