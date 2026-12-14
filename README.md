# Demos de webs para negocios de la Sagra

Páginas de ejemplo para enseñar en persona desde el móvil. Cada negocio tiene una sola página (`<carpeta>/index.html`) que no necesita nada más para funcionar: ni base de datos ni servidor.

**Ver en el móvil:** https://sergiodobladogarcia-creator.github.io/demos-webs/

| Carpeta | Negocio | Sector | Qué enseña |
|---|---|---|---|
| `pachas-peluqueros/` | Pachas Peluqueros · Numancia de la Sagra | Peluquería | Web + reserva de cita con profesional |
| `vanesa-cuesta/` | Centro de Estética Vanesa Cuesta · Casarrubuelos | Estética | Web + reserva de tratamientos |
| `guau-petes/` | Guau Petes · Mocejón | Peluquería canina | Web + cita según el tamaño del perro |
| `talleres-cipauto/` | Talleres Cipauto · Añover de Tajo | Taller mecánico | Web + cita previa + "¿cómo va mi coche?" (prueba con la matrícula 1234 ABC) |
| `los-jarabos/` | Los Jarabos · Añover de Tajo | Pizzería | Rehecha el 14/12/2026 al estilo de Los Chinos: fotos reales de Google, carta completa de su folleto, nota con WhatsApp y reparto a domicilio (mínimo 15 €, +2 €; terraza +0,20 €/producto) |
| `churreria-al-amanecer/` | Churrería Al Amanecer · Añover de Tajo | Churrería | Web + encargos para recoger |
| `clinica-dental-sixto/` | Clínica Dental Sixto · Añover de Tajo | Dentista | Web + solicitud de cita (mañana o tarde) + urgencias |
| `judo-anover/` | Club Deportivo Judo Añover | Club deportivo | Web + grupos por edad + inscripción a clase de prueba |
| `gastropub-dinos/` | Gastropub Dino's · Añover de Tajo | Bar | Rehecha el 14/12/2026 al estilo de Los Chinos: fotos reales de Google, carta completa de su Webnode, nota con WhatsApp (para llevar +0,50 €), grupos y horario de Google |
| `los-chinos-alameda/` | Los Chinos · Alameda de la Sagra | Bar cafetería y cocina china | Web al estilo de barespanol.com, con sus fotos reales (Google e Instagram), su carta completa con precios y alérgenos, filtro de alergias, nota para pedir por teléfono y reserva para fiestas |
| `peluqueria-maiden/` | Peluquería Barbería Maiden · Alameda de la Sagra | Peluquería | Web + reserva de cita con Lorena (8/12/2026) |
| `estetica-amparo-pantoja/` | Estética Amparo Rodríguez · Pantoja | Estética | Web + reserva de láser, cera y faciales (horario de ejemplo) |
| `talleres-royfer/` | Talleres Royfer · Añover de Tajo | Taller mecánico | Web + cita previa + "¿cómo va mi coche?" (1234 ABC; horario de ejemplo) |
| `tg-barbers/` | Tg Barber's · Pantoja | Barbería | Web + cita con Adri (horario de ejemplo; no tiene teléfono en Google) |
| `peluqueria-pinardo/` | Peluquería de Caballeros Pinardo · Mocejón | Barbería | Web + huecos libres por la tarde (horario real) |
| `we-hair-salon/` | WE Hair Salon & Barber Shop · Mocejón | Peluquería | Web + reserva de cita con Sandra (horario de ejemplo) |
| `peluqueria-colors-borox/` | Peluquería Color's · Borox | Peluquería | Web + reserva de cita (también peinado y maquillaje de novia) |
| `taller-santa-barbara-pantoja/` | Taller Santa Bárbara · Pantoja | Taller mecánico | Web + cita previa + "¿cómo va mi coche?" (prueba con la matrícula 1234 ABC) |
| `fisioterapia-maria-gamero/` | Fisioterapia María Gamero · Alameda de la Sagra | Fisioterapia | Web + cita eligiendo hueco libre según su horario real |

## Qué es real y qué es de ejemplo
- **Real** (de Google Maps, 2/12/2026): nombre, dirección, teléfono, horario, nota y número de opiniones, frases de sus opiniones y los nombres que salen en ellas (Aracelys y Óscar en Pachas, Lorena en Guau Petes, Vanesa e Isabel en Vanesa Cuesta, César en Cipauto).
- **De ejemplo:** servicios, duraciones, carta, precios y los huecos ocupados de las reservas. Los Jarabos no tiene horario en Google: solo se sabe que cierra los martes.
- **No hay fotos reales**, salvo en Los Chinos, Dino's y Los Jarabos. Dino's y Los Jarabos llevan las fotos de su Google (y Los Jarabos su carta en papel). Los Chinos lleva las fotos, el logo y la carta de su Google y su Instagram (diciembre de 2026). Cuando un negocio contrate, se ponen sus fotos.
- Las reservas, citas, encargos y pedidos se pueden probar enteros, pero no se envían a nadie.
- Todas llevan `noindex` para que Google no las muestre como si fueran la web oficial del negocio.

## Verlas en el ordenador
Desde el Escritorio: `python -m http.server 5177 --directory demos-webs` y abre http://localhost:5177

## Añadir una demo nueva
1. Copia la carpeta del negocio más parecido y cambia el nombre de la carpeta.
2. Cambia los textos, el horario (objeto `H` del script) y los servicios.
3. Añade su tarjeta en `index.html`.
4. `git add <carpeta> index.html` → `git commit` → `git push`. En uno o dos minutos ya se ve en el enlace.
