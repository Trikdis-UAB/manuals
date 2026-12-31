# Panel de control FLEXi SP3

<div style="text-align: center;">
  <img src="./sp3-product.webp" alt="FLEXi SP3" width="400">
</div>

**Preguntas comunes**

??? question "¿Cómo configuro un lector Wiegand único (sin teclado) para pulsar una salida de puerta?"

    --8<-- "es/faq/index.md:sp3-wiegand-reader-door-output-body"

    Consulta la sección completa: [Vinculación de llaves RFID (tarjetas)](#541-vinculacion-de-llaves-rfid-tarjetas).

¿No encuentras tu pregunta? Contacta con [support@trikdis.lt](mailto:support@trikdis.lt).

## Descripción

El panel de control *„FLEXi“ SP3* es el procesador de un sistema de alarma contra incendios y de allanamiento (a las instalaciones). Según la revisión de hardware, incorpora un módulo WiFi, un módem celular 2G o 4G y/o una conexión LAN por cable. El panel de control permite agrupar 64 zonas alámbricas e inalámbricas en un sistema de 8 particiones. Los usuarios pueden cambiar los modos de protección para estas áreas de forma remota (por ejemplo, a través de la aplicación móvil Protegus2, SMS, llamadas telefónicas) y mediante el uso de varios dispositivos que permiten la identificación personal (por ejemplo, teclados alámbricos e inalámbricos, llaves electrónicas, tarjetas RFID, etc.). Después de cualquier evento del sistema, se enviará un informe a la estación central de monitoreo (CRA) y/o a la aplicación Protegus2 del usuario a través de WiFi, de la red LAN por cable y/o de la red móvil (si hay una tarjeta SIM insertada), según la revisión de hardware.

**¿Cuándo recomendamos implementar el panel de control „FLEXi“ SP3?**

- Cuando se establece un nuevo sistema de seguridad electrónico para instalaciones pequeñas o de tamaño medio que necesita tener zonas cableadas e inalámbricas, donde una compañía de seguridad seleccionada se ocupa de la protección, el personal especializado se encarga del mantenimiento técnico, mientras que toda la información del sistema está disponible para el propietario de las instalaciones en la forma más conveniente.

- Si el sistema de alarma actual de hasta 64 zonas no admite agregar, por ejemplo, zonas inalámbricas, agrupación de zonas y controles remotos, no hay opción para permitir que una compañía de seguridad se encargue de proteger las instalaciones, o no hay la facilidad para permitir que el propietario de las instalaciones o los miembros de su familia supervisen y controlen el sistema de alarma de forma remota con la aplicación móvil de Protegus2. En estos y muchos otros casos se debe reemplazar la placa del panel de control con la placa „FLEXi“ SP3 y establecer los valores nominales de todas las resistencias de los circuitos EOL (End-Of-Line) del sensor del sistema mientras se programa el „FLEXi“ SP3.

- Cuando el sistema de alarma necesita realizar otras funciones además de la protección de las instalaciones, por ejemplo, abrir puertas y portones, regar el césped, iluminar, calentar, ventilar, enfriar, controlar otros sistemas de forma remota y funciones automáticas de arranque y finalización.

- El *„FLEXi“ SP3* es insuperable en el mercado cuando se trata de ahorrar los datos móviles de la tarjeta SIM sin reducir el nivel de protección proporcionado por la compañía de seguridad, y ofrece la oportunidad al propietario de las instalaciones de controlar el sistema a través de la aplicación móvil Protegus2.

**Características**

Transmite informes a la estación central de monitoreo (CRA) de la compañía de seguridad:

- Transmisión de informes de eventos a través del módulo WiFi incorporado, el módem celular 2G o 4G o la conexión LAN por cable, según la revisión de hardware, con prioridad elegida entre las conexiones disponibles.

- Es posible conectar otros módulos al *„FLEXi“ SP3* para enviar informes a través de Ethernet u ondas de radio VHF o UHF o del canal de comunicación Sigfox con prioridad elegida.

- Cualquier compañía de seguridad puede aceptar estos informes, siempre que su estación central de monitoreo incluya algún software moderno de TRIKDIS o un hardware receptor IP o un receptor IP que utilice el protocolo SIA DC-09 IP de otros fabricantes.


- Diseñado en base a dos décadas de experiencia en la transmisión de informes a los receptores de la estación de monitoreo central principal y auxiliar, lo que permite a las compañías de seguridad proporcionar el más alto nivel de protección a instalaciones con sistemas de alarma basados en el panel de control „FLEXi“ SP3.

- Se puede configurar que los informes se envíen obligatoriamente primero al CRA y solo después a particulares.

- Posibilidad de enviar informes de eventos a dos estaciones centrales de monitoreo de diferentes compañías de seguridad.

- Una multitud de canales de transmisión de mensajes y múltiples configuraciones para la prioridad de transmisión.

**Transmite informes a particulares:**

- Se comunica con la aplicación móvil de Protegus2 a través de WiFi y, si la tarjeta SIM está insertada, a través de redes móviles. La aplicación advierte sobre eventos del sistema mediante notificaciones push y señales sonoras especiales.

- Envía informes de eventos a través de mensajes SMS a 8 números telefónicos.

- Llama a 8 números telefónicos e informa sobre eventos con notificaciones de voz pregrabadas (Para panel de seguridad SP3_12xx con versión de firmware hasta la 1.13 inclusive).

- Activa remotamente el modo de protección seleccionado (Activar/Desactivar/Estancia/Suspensión).

- Control remoto de dispositivos conectados (sistema de iluminación, puertas automáticas, ventilación, calefacción, sistemas de riego, etc.).

- Medición remota de temperatura.

**Entradas y salidas (I/O):**

- 10 terminales de I/O, cada uno se puede configurar como terminal de entrada (IN) o salida (OUT). Tipos de entrada (IN): ATZ, EOL, NC, NO. Se pueden usar diferentes valores nominales de resistencias en los circuitos de tipo EOL y ATZ. El número de entradas IN se puede ampliar a 64 con el uso de teclados y módulos de expansión iO, iO-8, iO8-LORA, iO- LORA e iO-WL.

- La placa cuenta con 2 salidas. BELL es para controlar la sirena, y LED es para controlar las luces indicadoras. El número de salidas se puede ampliar a 16 utilizando los módulos de expansión iO, iO-8, iO8-LORA, iO-LORA, REL-LORA e iO-WL. Siete configuraciones operativas de salida. A cada salida se le puede asignar una lógica operativa, un programa de operación preestablecido, cualidades, por ejemplo, modo termostato

- El bus de datos de un cable (1-Wire) es para conectar sensores de temperatura (hasta 8) o un sensor de temperatura y humedad (1) o un lector de llaves electrónicas (iButton).

- El bus de datos GRN-YEL es para conectar 8 teclados del mismo tipo.

- El bus de datos RS485 es para conectar: módulos expansores de la serie iO; transceptores de radio para sensores inalámbricos RF-SH, RF-LORA, RF-S8, RF-HW; Módulo Ethernet E485; Transmisor de ondas de radio T16 VHF o UHF; módulo **SF485**.

**Control del sistema de alarma**

- 40 códigos de control del sistema de alarma (un código es de 4 o 6 dígitos). Es posible establecer la forma en que se debe ingresar el código de usuario para que se reconozca como un código de coacción, es decir, ingresar el código de usuario de esta manera desactivará la alarma, pero se enviará un informe especial al CRA indicando que la alarma fue desactivada como resultado de una coacción.

- Control con teclados: SK-LED TouchPad (Protegus SK232LED W), SK-LCD TouchPad (FLEXi SK232LCD), SK LCD Button, SK LED Button; Paradox K636, K10H (V) K32 + LED, K32LED, K32LCD+, K35, TM50, TM70; Teclado Crow CR16, CR-LCD; Lector de llaves electrónicas CZ-Dallas (iButton); lector de llave electrónica TM17; Lector RFID (Wiegand 26/34).

- Control remoto: a través de llamada telefónica, mensaje SMS y aplicación móvil de Protegus2.

**Instalación simple:**

- Múltiples tamaños de kits de montaje para „FLEXi“ SP3 que incluyen una carcasa metálica blanca decorativa con un transformador reductor incorporado o una fuente de alimentación conmutada.

- La configuración operativa predeterminada del „FLEXi“ SP3 basada en años de experiencia permite instalar 7 de cada 10 sistemas de seguridad de instalaciones pequeñas y medianas rápidamente y sin cambiar los parámetros.

- El panel de control „FLEXi“ SP3 puede reemplazar un panel anterior sin tener que cambiar los valores nominales de las resistencias de los circuitos EOL.

- La configuración se puede guardar en un archivo y usarse más tarde.

- Configuración del dispositivo mediante cable USB o de forma remota con el software TrikdisConfig.

- La conexión remota con el software TrikdisConfig permite cambiar los parámetros del panel de control „FLEXi“ SP3 y monitorear el funcionamiento del panel.

- Dos niveles de acceso para configurar parámetros: instalador y administrador.

### Especificaciones técnicas

| Parámetro | Descripción |
|-----------|-------------|
| Voltaje de alimentación [AC /​ DC] | 16 V AC o 16-24 V DC, 2,5 A |
| Consumo de corriente | Hasta 50 mA (en espera), /​ Hasta 200 mA (a corto plazo, mientras se envía) |
| Fuente de energía de respaldo [BAT] | 12 V Batería de ácido - plomo, 4 Ah/​7 Ah |
| Corriente de carga de la batería | Hasta 500 mA |
| Voltaje y corriente de alimentación para dispositivos externos [AUX] | 12 V DC, hasta 1 A |
| Salida de sirena [BELL] | 1 A |
| Salida [LED] | 0.1 A |
| Salida PGM | 0.1 A |
| Módulo WiFi | Incorporado en las revisiones de hardware que empiezan por 1, 2, 3E, 5 u 8 (por ejemplo, SP3_1xxx, SP3_8xxx). Las revisiones que empiezan por 3L, 4 o 6 no tienen WiFi. Las que empiezan por 3E, 3L, 4 o 6 tienen una conexión LAN por cable |
| Frecuencia WiFi, protocolo, tipo de cifrado | 2,4 GHz, 802.11 b/​g/​n, WPA, WPA2, WPA mixto |
| Tipo de configuración de red WiFi | DHCP o manual |
| Tarjeta SIM | 1, tamaño NANO |
| Frecuencias de módem GSM/​GPRS | 850 /​ 900 /​ 1800 /​ 1900 MHz |
| Frecuencias de módem 4G „FLEXi” SP3_14E /​ „FLEXi” SP3_24E /​ EMEA /​ Tailandia | B1/​B3/​B7/​B8/​B20/​B28 |
| Frecuencias de módem 4G „FLEXi” SP3_24S /​ América Latina /​ Australia /​ Nueva Zelanda | B1/​B3/​B4/​B5/​B7/​B8/​B28 |
| Frecuencias de módem 4G „FLEXi” SP3_24A /​ Norteamérica | B2/​B4/​B12 |
| Direcciones de transmisión de informes | A receptores principales y de respaldo de 2 compañías de seguridad diferentes;​ Al servidor en la nube de Protegus, a aplicación móvil Protegus2 en iOS/​Android;​ A 8 teléfonos móviles a través de mensajes SMS. Llama a 8 teléfonos móviles. Si un usuario responde la llamada, se anuncia el evento mediante voz (Para panel de seguridad SP3_12xx con versión de firmware hasta la 1.13 inclusive). |
| Canales de transmisión de informes de eventos | GPRS o 4G, WiFi, LAN (incorporada en las revisiones de hardware que empiezan por 3E, 3L, 4 o 6, o con módulo E485), SMS, Llamada de voz (Para panel de seguridad SP3_12xx con versión de firmware hasta la 1.13 inclusive), ondas de radio VHF/​UHF (con transmisor T16) |
| Protocolos para conexión a CRA | TCP /​ IP o UDP /​ IP, o SMS |
| Codificación de eventos | Códigos Contact ID |
| Cifrado de Informe | TRK AES 128, SIA IP AES 128 |
| Reloj interno | Sí |
| Capacidad de memoria Buffer | 60 eventos |
| Memoria de registro de eventos | Hasta 1000 eventos. Las entradas más antiguas se eliminan automáticamente. |
| Códigos de usuario | 40 (un código es de 4 o 6 dígitos) |
| Código de coacción | Se pueden elegir dos métodos de entrada de código durante la programación |
| Terminales de doble propósito [I/​O] | 10;​ Función IN o OUT seleccionada durante la programación. Si se selecciona IN, tipos disponibles: NC, NO, EOL, EOL_T, 3EOL, ATZ, ATZ_T. Si se selecciona OUT, la terminal se convierte en colector abierto (OC) con una corriente de hasta 100 mA |
| Número de particiones | 8 |
| Número de zonas | 10 (20 zonas si se usa ATZ), (se puede ampliar a 64 zonas con expansores) |
| Número de salidas PGM | 2 (puede alcanzar a 12 si los terminales IO se configuran como salidas. Puede expandirse a 16 salidas con expansores) |
| Cantidad máxima de teclados conectados | 8 |
| Teclados compatibles | SK-LED TouchPad (Protegus SK232 LED W) /​ SK-LCD TouchPad (FLEXi SK232LCD) /​ SK LCD Button /​ SK LED Button /​ Paradox K636 /​ Paradox K10H(V) /​ Paradox K32 LED /​ Paradox K32+ LED /​ Paradox K32LCD+ /​ Paradox K35 /​ Paradox TM50 /​ Paradox TM70 /​ Crow CR16 /​ Crow CR-LCD |
| Máximo de lectores RFID (Wiegand 26/​34) | 2 |
| Longitud del bus de datos de 1-Wire [1 WIRE] | Hasta 30 m |
| Sensores de temperatura compatibles | Maxim®/​Dallas® DS18S20, DS18B20;​ Serie AM2301 |
| Máximo de sensores de temperatura conectados al bus de datos de 1-Wire | 8 (Dallas) o 1 (si se usa un sensor de la serie AM2301) |
| Llaves electrónicas compatibles (iButton) [1 WIRE] | Maxim®/​Dallas® DS1990A |
| Máximo de llaves electrónicas (iButton) | 40 |
| Longitud del bus de datos RS485 | Hasta 100 m |
| Maximo de dispositivos conectados al bus de datos RS485 | 8 |
| Módulos soportados | iO-8 – módulo expansor;​ /​ iO – módulo expansor;​ /​ iO-MOD – iO-WL – Transmisor-receptor de ondas de radio;​ /​ iO-WL – módulo expansor inalámbrico;​ /​ RF-SH – receptor de ondas de radio para sensores inalámbricos;​ /​ RF-HW - receptor de ondas de radio para sensores inalámbricos;​ /​ RF-S8 - receptor de ondas de radio para sensores inalámbricos;​ /​ RF-LORA - receptor de ondas de radio para sensores inalámbricos;​ /​ E485 – módulo para conectarse a la red Ethernet;​ /​ TM17 – lector iButton;​ /​ CZ-Dallas – lector iButton;​ /​ T16 – Transmisor de ondas de radio VHF o UHF;​ /​ SF485 – módulo para conectarse a la red Sigfox;​ /​ iO-LORA - módulo expansor;​ /​ iO8-LORA - módulo expansor;​ /​ PB-LORA – botón de pánico;​ /​ REL-LORA – módulo de relé;​ /​ Lector RFID. |
| Ambiente de operación | Temperatura desde -10°C a 50°C, humedad relativa del 80% a 20°C, sin condensación. |
| Dimensiones del panel de control | 117x79x25 mm |
| Peso | 0.1 kg |

### Lista de módulos compatibles 

| **Nombre del módulo** | **Corriente** |
|----|----|
| Teclado SK-LED TouchPad (Protegus SK232 LED W) | Min 60 mA, max 150 mA |
| Teclado SK-LCD TouchPad (FLEXi SK232LCD) | Min 25 mA, max 60 mA |
| Teclado SK LCD Button | Max 70 mA |
| Teclado SK LED Button | Max 70 mA |
| Teclado Paradox K636 | Min 40 mA, max 70 mA |
| Teclado Paradox K10H(V) | Min 44 mA, max 72 mA |
| Teclado Paradox K32 LED | Min 49 mA, max 148 mA |
| Teclado Paradox K32+ LED | Min 49 mA, max 148 mA |
| Teclado Paradox K32LCD+ | Min. 70 mA, max. 150 mA |
| Teclado Paradox K35 | Min 30 mA, max 70 mA |
| Teclado Paradox TM50 | Мin 100 mA, max 230 mA |
| Teclado Paradox TM70 | Min 200 mA, max 330 mA |
| Teclado Crow CR16 | Min 40 mA, max 75 mA |
| Teclado Crow CR-LCD | Min 40 mA, max 75 mA |
| iO-8 módulo expansor | Max 20 mA |
| iO módulo expansor | Max 50 mA |
| iO-MOD – iO-WL Transmisor-receptor de ondas de radio | Min 50 mA, max 150 mA |
| iO-WL – módulo expansor inalámbrico | Max 200 mA |
| RF-SH – transmisor receptor sensores inalámbricos | Max 100 mA |
| Comunicador Ethernet E485 | Min 50 mA, max 150 mA |
| TM17 lector iButton | Max 50 mA |
| CZ-Dallas lector iButton | Max 25 mА |
| T16 (VHF o UHF) Transmisor de ondas de radio | Min 100 mA, max 1.2 A |
| Lector RFID (Wiegand 26/​34) | Max 100 mA |
| RF-LORA receptor para sensores y módulos LORA inalámbricos | Min. 50 mA, маx. 150 mA |
| iO-LORA módulo expansor | Max 50 mA |
| iO8-LORA módulo expansor | Max 50 mA |
| PB-LORA botón de pánico | Batería 3 V, CR123A |
| REL-LORA módulo de relé | Max 45 mA |
| RF-S8 receptor de sensor inalámbrico (S8) | Hasta 100 mA |
| RF-HW receptor de sensor inalámbrico (Honeywell) | Hasta 100 mA |

### Uso de terminales externos 

<img alt="Placa FLEXi SP3: 1. Luces indicadoras de conectividad y operación; 2. Bloque de terminales de la fuente de alimentación de respaldo; 3. Bloque de terminales de la fuente de alimentación principal; 4. Bloque de terminales externo; 5. Bloque de terminales del bus de datos 1-WIRE; 6. Conector SMA roscado para antena WiFi; 7. Soporte para tarjeta nano-SIM; 8. Conector SMA roscado para antena GSM; 9. Conector USB Mini-B (USB Type-C en las placas SP3_8xx) para configurar los ajustes del panel de control." src="./image4.webp" style="width:5.480010936132984in;height:3.806674321959755in" />

1.  Luces indicadoras de conectividad y operación.
2.  Bloque de terminales de la fuente de alimentación de respaldo.
3.  Bloque de terminales de la fuente de alimentación principal.
4.  Bloque de terminales externo.
5.  Bloque de terminales del bus de datos de 1-WIRE.
6.  Conector SMA para antena WiFi.
7.  Entrada Nano-SIM.
8.  Conector tipo SMA para antena GSM.
9.  Conector USB Mini-B (USB Type-C en las placas SP3_8xx) para configurar los ajustes del panel de control.

| **Terminal** | **Descripción** |
|----|----|
| Power terminal | Terminal de fuente de alimentación (16 V AC o positivo 16-24 V DC) |
| Power terminal | Terminal de fuente de alimentación (16 V AC o negativo 16-24 V DC) |
| BAT+ | Terminal positivo 12 V de Fuente de alimentación de respaldo |
| BAT- | Terminal negativo 12 V de Fuente de alimentación de respaldo |
| AUX+ | Terminal positivo de alimentación de 12 V para dispositivos externos. |
| AUX- | Terminal negativo común |
| GRN | Bus de datos del teclado |
| YEL | Bus de datos del teclado |
| A 485 | Terminal A del bus de datos *RS485* |
| B 485 | Terminal B del bus de datos *RS485* |
| IO1 – IO9 | Terminales de entrada/​salida (configuración predeterminada: entrada) |
| IO10 | Terminal de entrada/​salida (configuración predeterminada: Salida PGM, Restablecer sensor de incendio) |
| C | Terminal negativo común |
| LED | Salida PGM (configuración predeterminada: Estado del sistema) |
| +5 V | Terminal positivo de alimentación de 5 V para dispositivos *1-Wire* |
| 1 WIRE | Terminal de bus de datos *1-Wire* |
| C | Terminal negativo común |

### Indicador LED de operación

| Indicador LED | Estado de la luz | Descripción |
|---------------|--------------|-------------|
| NET | Verde parpadeante | La tarjeta SIM se está registrando en la red móvil. |
| NET | Verde sólido | Tarjeta SIM registrada en la red móvil. |
| NET | Amarillo parpadeante | Indica la intensidad de la señal móvil de 0 a 5. 3 es suficiente. |
| DAT | Apagado | No hay mensajes de eventos no enviados. |
| DAT | Verde sólido | El mensaje se está enviando. |
| DAT | Amarillo sólido | Mensajes de eventos no enviados en la memoria intermedia. |
| MOD | Verde parpadeante | Conectando a la red WiFi. |
| MOD | Verde sólido | Conectado a la red WiFi. |
| PWR | Verde parpadeante | Sin problemas de operación. |
| PWR | 1 destello rojo | No se detectó la tarjeta SIM |
| PWR | 2 destellos rojos | El código PIN de la tarjeta SIM es incorrecto |
| PWR | 3 destellos rojos | No es posible conectarse a la red móvil |
| PWR | 4 destellos rojos | No es posible conectarse al receptor CRA usando el canal 1 |
| PWR | 5 destellos rojos | No es posible conectarse al receptor CRA usando el canal 2 |
| PWR | 6 destellos rojos | Reloj interno no configurado |
| PWR | 7 destellos rojos | Voltaje insuficiente de la batería de respaldo |
| PWR | 8 destellos rojos | Sin corriente alterna |
| PWR | 9 destellos rojos | No es posible conectarse a la red WiFi |

### Versiones del firmware del panel de seguridad 

| **Revisión del firmware del panel de seguridad** | **Receptor inalámbrico** | **Sensores inalámbricos** | **Número de zonas admitidas** | **Teclados compatibles** | **Módulos compatibles** |
|----|----|----|:--:|----|----|
| SP3_xxx0 | RF-SH, RF-LORA | CROW | 32 | Flexi, Paradox, Crow CR Icon/LCD (ST) | iO, iO-8, iO-WL, iO-MO, TM17, E485, T16, SF485, RF-LORA, iO-LORA, iO8-LORA, PB-LORA, REL-LORA, RF-SH |
| SP3_xxx1 | RTX3, RF-LORA | PARADOX | 32 | Flexi, Paradox, Crow CR Icon/LCD (ST) | iO, iO-8, iO-WL, iO-MO, TM17, E485, T16, SF485, RF-LORA, iO-LORA, iO8-LORA, PB-LORA, REL-LORA |
| SP3_xxx2 | RF-HW, RF-LORA | HONEYWELL | 64 | Flexi, Paradox, Crow CR Icon/LCD (ST) | iO, iO-8, iO-WL, iO-MO, TM17, E485, T16, SF485, RF-LORA, iO-LORA, iO8-LORA, PB-LORA, REL-LORA, RF-HW |
| SP3_xxx4 | RF-LORA, RF-S8 | MAXIMUM, S8 | 64 | Flexi, Paradox | iO, iO-8, iO-WL, iO-MO, E485, T16, SF485, RF-LORA, iO-LORA, iO8-LORA, PB-LORA, REL-LORA, RF-S8 |

## Alimentación del panel de control <span id="2-alimentacion-panel-de-control"></span>

### Fuente de alimentación principal 

El panel de control y el sistema de alarma en su totalidad pueden alimentarse desde una fuente de corriente alterna o continua. En ambos casos, se debe conectar una fuente de alimentación de respaldo (una batería de 12 V) al sistema para garantizar que la fuente de alimentación no se interrumpa. Para cumplir con los requerimientos del estándar EN50131, la batería de respaldo debe ser capaz de funcionar durante 12 horas para una seguridad Grado II o 60 horas para seguridad Grado III después de interrumpirse la energía de la fuente de alimentación principal. Tenga en cuenta el consumo de corriente total de los módulos conectados adicionales, el consumo de corriente de los módulos individuales se muestra en el capítulo 1.2 "Lista de módulos compatibles".

### Fuente de alimentación de respaldo 

Si ocurriesen problemas con la alimentación del sistema desde la fuente de alimentación principal, se generará un informe de evento de *AC Fault* y el panel cambiará automáticamente a la batería de respaldo de 12 V. Si el voltaje de la batería cae a 11.5 V, se generará un informe de evento de *Batería Baja (Low Battery)*. La batería se desconectará si el voltaje cae por debajo de 9.5 V. Si se restablece el voltaje de la red AC, se generará un informe de *Restablecimiento de AC (AC Restore)* y el proceso de carga de la batería comenzará automáticamente. Cuando el voltaje de la batería aumente a 12.6 V, se generará un informe de evento de *Restauración De Batería (Battery Restore)*.

### Kits de panel de control 

#### Panel de control *„FLEXi“ SP3* 

| **Nombre**                                  | **Cantidad** |
|:--------------------------------------------|:-------------|
| Placa de Panel de control „FLEXi“ SP3 | 1 pza.       |
| Cable para conectar batería                 | 1 pza.       |
| Resistencia 2.2 kΩ                          | 20 pzas.     |
| Resistencia 4.7 kΩ                          | 10 pzas.     |
| Separador de plástico (piezas de montaje)   | 4 pzas.      |
| Antena ME301M con cable de 2.5 m de largo   | 2 pzas.      |

#### KIT Panel de control *„FLEXi“ SP3* 

| **Nombre** | **Cantidad** |
|:---|:---|
| Placa de Panel de control „FLEXi“ SP3, integrada en carcasa metálica | 1 pza. |
| Marco de metal K01 con transformador de 40 VA | 1 pza. |
| Resistencia 2.2 kΩ | 20 pzas. |
| Resistencia 4.7 kΩ | 10 pzas. |
| Antena ME301M con cable de 2.5 m de largo | 2 pzas. |
| Cable para conectar batería | 1 pza. |
| Sensor de manipulación | 1 pza. |
| Bloque de terminales con fusible de 0.5 A | 1 pza. |

#### KITi Panel de control *„FLEXi“ SP3* 

| **Nombre** | **Cantidad** |
|:---|:---|
| Placa de Panel de control „FLEXi“ SP3, integrada en carcasa metálica | 1 pza. |
| Carcasa metálica K02 con fuente de alimentación conmutada Mean Well | 1 pza. |
| Resistencia 2.2 kΩ | 20 pzas. |
| Resistencia 4.7 kΩ | 10 pzas. |
| Antena ME301M con cable de 2.5 m de largo | 2 pzas. |
| Cable para conectar batería | 1 pza. |
| Sensor de manipulación | 1 pza. |
| Bloque de terminales con fusible de 3.15 A | 1 pza. |

!!! note
    El cable USB (tipo Mini-B; Type-C para las placas SP3_8xx) para programar el panel de control se vende
    por separado.
## Instalación del sistema 

### Orden de instalación recomendada 

**Planeación del sistema:**

- Dibuja un plano de las instalaciones y marca las áreas donde se instalará la carcasa metálica con el panel de control, teclado(s), señalizadores, equipos controlados automáticamente o remotamente por el panel de control.

- Después de evaluar las instalaciones, los requerimientos planteados para su protección y las características de los posibles sensores, elige la cantidad de sensores a utilizar, sus tipos y las ubicaciones para instalarlos.

#### Instalación del panel de control en la carcasa <span id="311-instalacion-del-panel-de-control-en-el-marco-de-montaje"></span>

La placa del panel de control se puede instalar en una carcasa que ya cuenta con un transformador reductor con un fusible de 500 mA instalado y espacio destinado a una batería de respaldo. / Instala el panel de control en la carcasa de plástico o metálica elegida usando separadores de plástico. Si eliges una carcasa metálica, no olvides conectarla a tierra durante la instalación. La carcasa elegida debe cumplir con los requerimientos descritos en las normas EN 60950 y EN 50131.

<img alt="Vistas frontal y lateral del montaje: un soporte atraviesa la placa SP3 y la carcasa para mantenerlas separadas. El orificio de la placa se indica con Ø 4 y el de la carcasa con Ø 4,8." src="./image5.webp" style="width:2.6366721347331583in;height:1.6533366141732284in" />

**Dimensiones de la placa „FLEXi“ SP3**

La siguiente imagen muestra las dimensiones de la placa y sus orificios de montaje (en milímetros), y la ubicación de los orificios.

<img alt="Dimensiones de la placa FLEXi SP3 en milímetros: 116,5 de ancho y 78,5 de alto. Se indican cuatro orificios de montaje de Ø 4 mm; sus centros están separados 93 mm horizontalmente y 61 mm verticalmente. Los centros de los orificios izquierdos están a 5 mm del borde izquierdo y los de los orificios inferiores, a 10 mm del borde inferior." src="./image6.webp" style="width:5.223344269466317in;height:3.9800076552930883in" />

#### Orden de conexión de dispositivos 

<img alt="Diagrama de conexión del FLEXi SP3: 1. Conectar las antenas GSM y WiFi; 2. Insertar la tarjeta nano-SIM en el soporte SIM; 3. Conectar los dispositivos a los bornes del borde inferior de la placa; 4. Conectar la alimentación principal a los bornes AC/DC: transformador de ~230 V/16 V, 40 VA, 50 Hz, con fusible FU de 500 mA y 250 V en la entrada de ~230 V, o fuente de CC de 16–24 V y 2,5 A; 5. Conectar la batería de 12 V y 7 Ah, positivo a BAT+ y negativo a BAT–." src="./image7.webp" style="width:7.086805555555555in;height:3.286111111111111in" />

1.  Conecta las antenas GSM y WiFi a los conectores para antena.

2.  Inserta una tarjeta SIM activada en el soporte de la tarjeta SIM. La tarjeta SIM no es necesaria si el panel de control se conecta por WiFi o a través del módulo E485; en ese caso, marca **Desactivar la indicación de la ausencia de una tarjeta SIM** (ver capítulo 5.3 Ventana "Informes a CRA").

3.  Usando los diagramas de conexión entregados y los diagramas de conexión de cada dispositivo a conectar, conecta los contactos magnéticos de puertas y ventanas, sensores de movimiento, fuego y otros sensores, señalizadores, teclados y dispositivos controlados. Conecta a los terminales del panel los sensores de manipulación de la puerta de la carcasa y de la fijación a la pared.

4.  Conecta los cables de la fuente de alimentación principal a las terminales AC/DC del panel de control. Enciende la fuente de alimentación principal. El *„FLEXi“ SP3* reconocerá los teclados, expansores e interfaces que estén conectados correctamente utilizando buses de datos 1-WIRE y YEL/GRN.

5.  Inserta la batería de respaldo en la carcasa. Conecta las terminales de la batería a las terminales BAT + / BAT– del panel de control.

!!! note
    La batería debe recargarse en menos de 72 horas para que el sistema de
    alarma cumpla con Seguridad Clase II o 24 horas para cumplir con la
    Seguridad Clase III.
#### Recomendaciones para configurar los parámetros del panel de control

1.  Consulta el capítulo 5 "[Configuración de parámetros](#5-configuracion-de-parametros)" para información sobre cómo conectarse al panel para configurarlo.

2.  Configuración del sistema:

    1.  **Particiones**. Si deseas activar la protección para grupos de zonas específicos por separado, el sistema de alarma se puede dividir en particiones. Consulta el capítulo 5.2 Ventana "Opciones del sistema" sobre cómo dividir el sistema y establecer los atributos necesarios para la partición.

    2.  **Zonas.** Consulta el capítulo 5.7 Ventana "Zonas" para configurar cada zona de acuerdo con las características de los sensores y la operación deseada de la alarma cuando ocurra un evento en esa zona. Si el sistema de alarma se divide en particiones, cada zona se puede asignar a un área deseada.

    3.  **Usuarios.** Los *usuarios* del sistema deben ser creados para controlar el sistema de alarma a través del teclado, la llave iButton o una llamada telefónica (mensaje SMS). Consulta el capítulo 5.4 Ventana "Usuarios y Reportes" sobre cómo crear usuarios y asignarles permisos.

3.  Envío de mensajes:

    1.  **Configuración de hora.** La hora del panel de control debe establecerse para recibir mensajes con marcas de tiempo exactas. Consulta el capítulo 5.2 Ventana "Opciones del sistema".

    2.  **Habilitar envío de informes.** La configuración predeterminada habilita la función del envío de informes para todos los eventos. Si se produce algún evento, su informe se enviará a los destinatarios establecidos mediante los canales establecidos. Consulta el capítulo 5.10 Ventana "Eventos del sistema" sobre cómo deshabilitar la notificación de eventos específicos.

    3.  **Parámetros de la tarjeta SIM.** Si los mensajes deben enviarse a través de redes móviles, se deben establecer los parámetros para la tarjeta SIM que se está utilizando (consulta el capítulo 5.2 Ventana "Opciones del sistema").

    4.  **Informes a la estación central de monitoreo.** El envío de informes a la estación central de monitoreo está deshabilitado en la configuración predeterminada. Consulta el capítulo 5.3 Ventana "Informes a CRA" sobre cómo configurar los parámetros para enviar mensajes al CRA.

    5.  **Informes al usuario.** La comunicación con el servidor en la nube de Protegus está habilitada de forma predeterminada, y el envío de informes mediante mensajes SMS y llamadas telefónicas está desactivado. Consulta el capítulo 5.10 Ventana "Eventos del sistema" sobre cómo configurar los parámetros para enviar informes al teléfono móvil del usuario.

4.  Control remoto del sistema:

    1.  **Acceso de usuario.** El sistema de alarma puede ser controlado de forma remota (llamada telefónica y/o mensajes SMS) por los usuarios cuyos números de teléfono se ingresen en la lista de usuarios. Consulta el capítulo 5.4 Ventana "Usuarios y Reportes" sobre cómo ingresar números de teléfono.

    2.  **Control vía llamada telefónica.** Las llamadas telefónicas permiten activar o desactivar todo o parte del sistema de seguridad, controlar (encender o apagar) los equipos conectados a las salidas PGM. Consulta el capítulo 4.4 “Control vía llamada telefónica” sobre qué parámetros cambiar para permitir que las llamadas telefónicas modifiquen el estado de una salida PGM seleccionada que tiene un circuito de control conectado.

    3.  **Control vía mensajes SMS.** Con los mensajes SMS, es posible modificar algunos de los parámetros operativos del panel de control, activar o desactivar todo o parte de las instalaciones, controlar (encender o apagar) el equipo conectado a las salidas PGM. Consulta la lista de comandos SMS en el capítulo 4.3 "Configuración y control vía mensajes SMS".

5.  Adicionalmente:

    1.  **Modificación de códigos de control.** Recomendamos cambiar los códigos de configuración y control de alarma predeterminados del panel a algo que solo usted conozca.

        - El código de usuario **Maestro** se puede cambiar en la sección **Usuarios y Reportes** del menú del programa.

        - El código para **control remoto por SMS** se puede cambiar en la ventana **Opciones del Sistema** del menú del programa, en el campo **Contraseña SMS** de la sección **Acceso**.

        - **Los códigos de acceso para conectarse con TrikdisConfig** se pueden modificar en la sección **Acceso** en **Opciones del Sistema** del menú del programa.

### Conexión de sensores

Hay 10 terminales IO1 – IO10 (entradas) en la placa del panel de control para conectar circuitos de sensores. El número de entradas se puede ampliar a 64 utilizando expansores de entrada (iO, iO8, iO-WL, iO-LORA, iO8-LORA). Cualquier terminal puede configurarse como entrada y asignarse atributos de zona: tipo de circuito (NO, NC, EOL, EOL_T, 3EOL, ATZ, ATZ_T); sensibilidad a eventos temporales del circuito; función de zona (Delay, Instant, Instant Stay, Interior, Interior Stay, Fire, Keyswitch, 24_hour, Silent, Silent 24h), consulta el capítulo 5.7 Ventana "Zonas". Los expansores iO8 e iO8-LORA admiten todos los tipos de resistencia de zona (tipos EOL) del panel de control.

#### Diagrama para conectar sensores.

<div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 1rem; margin: 1rem 0;">
  <figure style="margin: 0;">
    <img src="./image8.webp" alt="Diagrama de conexión: circuito de sensor normalmente abierto (NO). Un contacto NO inicialmente abierto conecta IOx con C al activarse." style="width: 100%; height: auto;" />
  </figure>
  <figure style="margin: 0;">
    <img src="./image9.webp" alt="Diagrama de conexión: circuito de sensor normalmente cerrado (NC). Un contacto NC cerrado conecta IOx con C." style="width: 100%; height: auto;" />
  </figure>
  <figure style="margin: 0;">
    <img src="./image10.webp" alt="Tabla de resistencias con las columnas RT, R1 y R2. Las siete filas son 2.2k, 2.2k, 4.7k; 1k, 1k, 2.2k; 5.6k, 5.6k, 3.3k; 5.6k, 3.3k, 5.6k; 3.3k, 6.8k, 3.3k; 2.2k, 4.7k, 8.2k; y 4.7k, 4.7k, 2.2k." style="width: 100%; height: auto;" />
  </figure>
</div>

<div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 1rem; margin: 1rem 0;">
  <figure style="margin: 0;">
    <img src="./image11-no-eol-en.webp" alt="Diagrama de conexión en inglés: IOx a C. Circuito normalmente abierto con resistencia de fin de línea (EOL): el contacto NO y la resistencia R1 están en paralelo entre IOx y C, unidos en ambos extremos." style="width: 100%; height: auto;" />
  </figure>
  <figure style="margin: 0;">
    <img src="./image12.webp" alt="Diagrama de conexión: IOx a C. Circuito normalmente cerrado con resistencia de fin de línea (EOL): el contacto NC y la resistencia R1 están en serie." style="width: 100%; height: auto;" />
  </figure>
  <figure style="margin: 0;">
    <img src="./image13.webp" alt="Diagrama de conexión: entrada IOx del SP3 a C, normalmente cerrado con resistencia de fin de línea y reconocimiento de sabotaje y falla de cable (EOL_T). El contacto NC Tamper y RT están en serie; R1 está en paralelo con el otro contacto NC." style="width: 100%; height: auto;" />
  </figure>
</div>

<div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 1rem; margin: 1rem 0;">
  <figure style="margin: 0;">
    <img src="./image14.webp" alt="Diagrama de conexión: normalmente cerrado sin EOL (ATZ). Dos circuitos de detector están en serie entre IOx y C. El terminal 1 del detector tiene un contacto NC en paralelo con R1; el terminal 2 del detector tiene un contacto NC en paralelo con R2." style="width: 100%; height: auto;" />
  </figure>
  <figure style="margin: 0;">
    <img src="./image15.webp" alt="Diagrama de conexión: normalmente cerrado con EOL, con reconocimiento de sabotaje y falla de cable (ATZ_T). Dos circuitos de detectores están en serie entre IOx y C. El terminal 1 del detector tiene un contacto de sabotaje NC y RT en serie, seguidos de un contacto NC en paralelo con R1. El terminal 2 del detector tiene un contacto de sabotaje NC en serie, seguido de un contacto NC en paralelo con R2." style="width: 100%; height: auto;" />
  </figure>
</div>

<img alt="Diagrama de conexión: entrada IOx del SP3 a C, normalmente cerrado con resistencia de fin de línea y reconocimiento de sabotaje y falla de cable (3EOL). El contacto NC Tamper y RT están en serie, seguidos de R1 en paralelo con el contacto NC de Alarma y R2 en paralelo con el contacto NC de Antienmascaramiento." src="./image16.webp" style="width:3.15in;height:auto;" />

### Conexión de detectores de humo

Al „FLEXi“ SP3 se pueden conectar hasta 5 detectores de incendio de dos hilos.

Diagrama para conectar detectores de humo de dos cables.

Diagrama de cableado para detectores de humo de dos cables a salida PGM (LED). Al utilizar este esquema para conectar detectores de incendios, es necesario marcar el campo " **LED out for 2Wire fire sensor**" con una marca de verificación (consulte el capítulo 5.2 “Ventana “Opciones de sistema””).

<img alt="Diagrama de conexión: SP3 a dos detectores de humo de dos cables. AUX+ al IN superior del primer detector y LED al IN inferior; los OUT del primero continúan a los IN del segundo. Una resistencia de fin de línea de 2.2kΩ une los dos conductores al final del circuito." src="./image17.webp" style="width:4.570009842519685in;height:1.3300021872265966in" />

Diagramas de cableado para detectores de humo de dos hilos con módulo de relé SM1. Para conectar un circuito detector de humo a una entrada (IOx), la entrada debe tener asignada la función Zona de incendio (consulta el capítulo 5.7 Ventana "Zonas").

Para conectar un circuito detector de humo a una salida PGM (IO10) seleccionada, la función de ***Reinicio del Sensor de Fuego** (Fire Sensor Reset)* debe asignarse a la salida (consulta el capítulo 5.8 Ventana "PGM"). El relé (K1) se utiliza para detectar un cable roto y un detector de incendios retirado.

<img alt="Diagrama de conexión: SP3 a dos detectores de humo mediante SM1 y relé K1. AUX+ alimenta +12V de SM1 y el IN superior del primer detector; IO10 conecta a -12V de SM1 y a la bobina K1; R de SM1 conecta al IN inferior. Los OUT del primer detector continúan a los IN del segundo; el último + OUT va a la bobina K1. IOx conecta a C de SM1; C del SP3 conecta por la resistencia de fin de línea R1 y el contacto K1 a NC de SM1." src="./image18.webp" style="width:5.843345363079615in;height:2.193337707786527in" />

o

<img alt="Diagrama de conexión: conexión alternativa de SP3 a SM1 y detectores de humo de dos hilos. AUX+ va a +12V de SM1 y a + IN del detector; IO10 va a -12V de SM1 y a la bobina del relé K1; R de SM1 va a - IN del detector. Los terminales IN y OUT de los detectores continúan a lo largo del circuito; el último + OUT se conecta a K1. Circuito de supervisión: IOx va a C de SM1; la resistencia de fin de línea R1 está entre C y NO de SM1; C de SP3 va a NO de SM1 a través del contacto K1." src="./image19.webp" style="width:5.843345363079615in;height:2.00667104111986in" />

Diagrama para conectar detectores de humo de cuatro cables.

Para conectar un circuito detector de humo a una entrada (IOx), la entrada debe tener asignada la función *Zona de incendio* (consulta el capítulo 5.7 Ventana "Zonas").

Para conectar un circuito detector de humo de cuatro cables a una salida PGM (IO10) seleccionada, la función de ***Reinicio del Sensor de Fuego** (Fire Sensor Reset)* debe asignarse a la salida (consulta el capítulo 5.8 Ventana "PGM"). El relé (K1) se utiliza para detectar un cable roto y un detector de incendios retirado.

<img alt="Diagrama de conexión: detectores de humo de cuatro hilos y relé K1. De arriba abajo, AUX+, IOx, C e IO10 de SP3 se conectan a los terminales +, contacto superior, contacto inferior y − IN del primer detector. Cada uno de los cuatro terminales OUT continúa hasta el terminal IN correspondiente del siguiente detector. Después del último detector, el contacto K1 y la resistencia de fin de línea R1 están en serie entre las líneas IOx y C. La bobina del relé K1 se conecta entre las líneas AUX+ e IO10." src="./image20.webp" style="width:5.513344269466317in;height:1.4666699475065617in" />

### Diagrama para conectar una sirena

<img alt="Diagrama de conexión: SP3 a la sirena. BELL + va al cable Rojo de la sirena; BELL - va al cable Negro." src="./image21.webp" style="width:3.083339895013123in;height:1.2166688538932633in" />

<img alt="Diagrama de conexión: SP3 a la sirena exterior MR100. BELL + (+12V) va a Vdd; BELL - va a S y L; AUX - va a GND; C e IO9 van a los dos terminales SAB. Se muestran puentes en PL+, PS+, L-, S-, S1 y 4; las demás posiciones están marcadas PL-, PS-, L+, S+, S2, 1 y 16. JPS1 ON: R_SAB = 0 Ω; JPS1 OFF: R_SAB = 2,2 kΩ." src="./image22.webp" style="width:4.986676509186352in;height:1.8766699475065616in" />

El diagrama muestra la conexión y la configuración de la sirena exterior **MR100**. Si el panel de control utilizará un método diferente para monitorear la EOL (la configuración de fábrica es 2.2 kOhm EOL) del circuito de sabotaje de sirena (terminales SAB), es necesario cerrar los contactos JPS1 y conectar una resistencia del valor correspondiente en serie al circuito de sabotaje. El tipo de zona de **24_horas** está configurado de fábrica para la entrada IO9.

### Diagrama para conectar teclados y lectores RFID (Wiegand 26/34) 

Se pueden conectar hasta 8 dispositivos al bus de datos del teclado. El tipo de teclado conectado debe especificarse en el software TrikdisConfig (consulta el capítulo 5.5 Ventana "Módulos"). El panel de control reconocerá y vinculará automáticamente los dispositivos conectados.

Para operar la alarma con teclados Protegus o Paradox, incluidos los códigos de usuario, la anulación, iButton/RFID, llamadas, SMS y salidas PGM, consulta la [guía de usuario de FLEXi SP3 con teclados Protegus y Paradox](paradox-user-guide/index.md).

<img alt="Dos diagramas de conexión: a la izquierda, SP3 a teclado: AUX+ a RED, AUX- a BLK, GRN a GRN y YEL a YEL; AUX- conecta a ZONE mediante un contacto. Modelos indicados: SK-LED TouchPad, SK-LCD TouchPad, SK LCD Button, SK LED Button, Paradox K636, K10H(V), K32 LED, K32+ LED, K32LCD+, K35, TM50 y TM70. A la derecha, SP3 a Crow CR16 o Crow CR-LCD: AUX+ a POS, AUX- a NEG, GRN a DATA y YEL a CLOCK." src="./image23.webp" style="width:7.086805555555555in;height:1.7215277777777778in" />

<img alt="Diagrama de conexión: SP3 a teclado y lector RFID con teclado Wiegand 26/34. Teclado: AUX+ a RED, AUX- a BLK, GRN a GRN y YEL a YEL; ZONE queda sin conexión. Lector de entrada: AUX+ a R rojo (+U), AUX- a B negro (GND), IO1 a G verde (D0) e IO2 a W blanco (D1). Teclados indicados: SK-LED TouchPad, SK-LCD TouchPad, SK LCD Button, SK LED Button, Paradox K636, K10H(V), K32 LED, K32+ LED, K32LCD+, K35, TM50 y TM70." src="./image24.webp" style="width:3.9200076552930883in;height:3.5133409886264215in" />

<img alt="Diagrama de conexión: SP3 a teclado Crow CR16 o Crow CR-LCD y lector RFID con teclado Wiegand 26/34. Teclado: AUX+ a POS, AUX- a NEG, GRN a DATA y YEL a CLOCK. Lector de entrada: AUX+ a R rojo (+U), AUX- a B negro (GND), IO1 a G verde (D0) e IO2 a W blanco (D1)." src="./image25.webp" style="width:3.866674321959755in;height:3.24000656167979in" />

Se pueden conectar hasta 2 lectores RFID al panel de control. Si cuentan con 2 lectores RFID conectados al panel de control, no se pueden conectar teclados.

<img alt="Diagrama de conexión: SP3 a lector RFID de entrada con teclado Wiegand 26/34. AUX+ a R rojo (+U), AUX- a B negro (GND), GRN a G verde (D0) y YEL a W blanco (D1)." src="./image26.webp" style="width:3.853340988626422in;height:1.770003280839895in" />

<img alt="Diagrama de conexión: SP3 a dos lectores RFID con teclado Wiegand 26/34. Lector de entrada: AUX+ a R rojo (+U), AUX- a B negro (GND), GRN a G verde (D0) y YEL a W blanco (D1). Lector de salida: AUX+ a R, AUX- a B, IO1 a G e IO2 a W." src="./image27.webp" style="width:3.853340988626422in;height:3.2433398950131234in" />

### Diagrama para conectar lectores TM17, CZ-Dallas

El lector iButton **CZ-Dallas** se conecta al „FLEXi“ SP3 utilizando el bus de datos *"1 Wire".* La longitud de los cables que se conectan al bus de datos puede ser de hasta 30 m:

<img alt="Diagrama de conexión: SP3 al lector CZ-Dallas. AUX+ llega por sendas resistencias 1k a Marrón RED LED+ y Verde GREEN LED+; LED se une a Verde después de la resistencia. 1 W conecta a Blanco; C conecta a Amarillo LED- y Gris. La salida LED (en el texto de la imagen, xOUT) se configura en el tipo 'Estado del sistema'; con alarma activada, luz roja; con alarma apagada, luz amarilla." src="./image28.webp" style="width:5.000009842519685in;height:2.5966721347331583in" />

El lector **TM17** se conecta al „FLEXi“ SP3 utilizando el bus de datos *RS485*. La longitud de los cables que se conectan al bus de datos *RS485* puede ser de hasta 100 m.

<img alt="Diagrama de conexión: panel SP3 al lector TM17. AUX+ al cable Rojo (+12V), AUX- al Azul, 485 A al Negro y 485 B al Blanco. El TM17 muestra indicadores 1 a 6, State y Trouble." src="./image29.webp" style="width:3.626674321959755in;height:2.043337707786527in" />

### Diagrama para conectar un sensor de temperatura

**Los sensores de temperatura** deben conectarse de acuerdo con el diagrama provisto. Los sensores de temperatura Maxim®/Dallas® DS18S20, DS18B20 (hasta 8) o sensor de temperatura y humedad AM2301 (hasta 1) se pueden conectar al panel de control „FLEXi" SP3.

Si se utiliza un cable mayor a 0.5 metros para conectar un sensor de temperatura, recomendamos utilizar un **cable de par trenzado (UTP4x2x0.5 o STP4x2x0.5)**.

La terminal +5V en la placa sirve para alimentar dispositivos conectados al bus de datos 1-Wire con voltaje de 5 V DC. La corriente de salida máxima es de 0.2 A. La salida está protegida de sobrecargas. Si se excede la corriente máxima permitida, la alimentación se apagará automáticamente. El panel de control reconoce y vincula automáticamente los dispositivos conectados.

<div style="display: grid; grid-template-columns: repeat(2, 1fr); gap: 1rem; margin: 1rem 0;">
  <figure style="margin: 0;">
    <img src="./image30.webp" alt="Diagrama de conexión: panel SP3 al sensor de temperatura DS18B20. +5V a +Vdd por el cable Rojo, 1 W a DQ por el Amarillo y C a GND por el Negro." style="width: 100%; height: auto;" />
  </figure>
  <figure style="margin: 0;">
    <img src="./image31.webp" alt="Diagrama de conexión: panel SP3 al sensor de temperatura y humedad AM2301. +5V a +Vdd por el cable Rojo, 1 W a DQ por el Amarillo y C a GND por el Negro." style="width: 100%; height: auto;" />
  </figure>
</div>

### Diagramas para conectar un relé y un indicador LED

Usando las terminales de relé es posible controlar (encender/apagar) de forma remota varios dispositivos eléctricos. El terminal I/O universal del panel debe configurarse como una salida (OUT) y debe tener asignada la definición de Control remoto.

<img alt="Dos diagramas de conexión. Izquierda, panel SP3 a Relé: AUX+ e IOx a los dos extremos de la bobina; los contactos del relé están marcados NC, C y NO. Derecha, panel SP3 a LED: AUX+ a una resistencia 2k2 en serie con el LED, que vuelve a IOx." src="./image32.webp" style="width:4.040008748906387in;height:0.9000021872265966in" />

### Diagrama para conectar el comunicador Ethernet E485 

El módulo *E485* permite que el panel de control envíe y reciba comandos de control utilizando una conexión a internet alámbrica. Si un módulo *E485* está conectado al panel de control, los informes al CRA y a *Protegus2* se enviarán a través de Internet alámbrico y no se utilizará el internet móvil. Si se pierde la conectividad a internet por cable, se utilizará el internet móvil para enviar informes al CRA. Al restablecerse la conectividad a internet por cable, el panel de control dejará de usar el internet móvil y pasará a comunicarse con CRA y la aplicación móvil *Protegus2* a través del *E485*, es decir, internet por cable.

<img alt="Diagrama de conexión: panel SP3 al comunicador E485. AUX+ (+12 V) a + DC, AUX- a - DC, 485 A a A 485 y 485 B a B 485. Conexión RS485 hasta 100 m; el E485 se conecta a un Cable LAN." src="./image33.webp" style="width:3.3100065616797902in;height:1.6066699475065618in" />

Consulta el capítulo 5.3 Ventana "Informes a CRA" sobre cómo elegir la prioridad de conectividad (SIM, WiFi, LAN (E485)). La configuración del „FLEXi“ SP3 para el módulo Ethernet E485 se describe en el capítulo 5.5. Ventana "Módulos".

Si el E485 está conectado, no es necesaria una tarjeta SIM para el panel de control.

### Diagrama de cableado para el receptor de sensor inalámbrico RF-SH 

La versión del firmware del panel de seguridad „*FLEXi“ SP3* debe ser SP3_xxx0_0101.fw (versión 1.01 o superior). Al conectar el receptor de sensor inalámbrico *RF-SH*, el *„FLEXi“ SP3* es compatible con sensores inalámbricos (hasta 32 unidades), sirenas inalámbricas (hasta 16 unidades), controles remotos (hasta 42 unidades) y teclados inalámbricos (hasta 8 unidades) de Crow.

<img alt="Diagrama de conexión: panel SP3 al receptor RF-SH. AUX+ (+12 V) a +DC, AUX- a -DC, 485 A a A RS485 y 485 B a B RS485." src="./image34.webp" style="width:2.453338801399825in;height:1.2566688538932633in" />

### Diagrama de cableado para el receptor de sensor inalámbrico RTX3 

La versión de firmware del panel de seguridad *„FLEXi“ SP3* debe ser: SP3_xxx1_0112.fw (versión de firmware 1.12 o superior). Al conectar el receptor de sensor inalámbrico *RTX3*, *„FLEXi“ SP3* puede funcionar con sensores inalámbricos de Paradox (contactos magnéticos, sensores PIR, sensores de rotura de cristales (G550), detectores de humo (SD360), mandos a distancia (REM2, REM25), sirenas (SR230, SR250), teclados (K37), módulo de expansión de zona y PGM (2WPGM), repetidor (RPT1)).

Para el firmware, la conexión y la inscripción o eliminación de dispositivos inalámbricos Paradox con RTX3, consulta [Dispositivos inalámbricos Paradox con FLEXi SP3 (RTX3)](paradox-rtx3/index.md).

<img alt="Diagrama de conexión: SP3 a RTX3. AUX+ (+12 V) de SP3 va a RED de RTX3, AUX- a BLK, GRN a GRN y YEL a YEL." src="./image35.webp" style="width:2.2233377077865266in;height:1.20333552055993in" />

### Diagrama de cableado para el receptor de sensor inalámbrico RF-HW 

La versión del firmware del panel de seguridad *„FLEXi“ SP3* debe ser SP3_xxx2_0114.fw (versión 1.14 o superior). Al conectar el receptor de sensor inalámbrico *RF-HW*, el *„FLEXi“ SP3* puede funcionar con sensores inalámbricos, sirenas y controles remotos de Honeywell, (hasta 42).

<img alt="Diagrama de conexión: SP3 a RF-HW. AUX+ (+12 V) de SP3 va a +DC de RF-HW, AUX- a -DC, 485 A a A 485 y 485 B a B 485." src="./image36.webp" style="width:2.6100054680664915in;height:1.21333552055993in" />

### Diagrama de cableado para el receptor de sensor inalámbrico RF-S8 

La versión del firmware del panel de seguridad *„FLEXi“ SP3* debe ser SP3_xxx4_0122.fw (versión 1.22 o superior). Al conectar el receptor de sensor inalámbrico *RF-S8*, el *„FLEXi“ SP3* podrá funcionar con sensores inalámbricos S8, sirenas y controles remotos, (hasta 42).

<img alt="Diagrama de conexión: SP3 a RF-S8. AUX+ (+12 V) de SP3 va a +DC de RF-S8, AUX- a -DC, 485 A a A 485 y 485 B a B 485." src="./image37.webp" style="width:2.6066721347331585in;height:1.2300021872265967in" />

### Diagrama de cableado para el receptor de sensor inalámbrico RF-LORA 

La versión del firmware del panel de seguridad *„FLEXi“ SP3* debe ser SP3_xxx4_0122.fw (versión 1.22 o superior). Al conectar el receptor de sensor inalámbrico *RF-LORA*, el *„FLEXi“ SP3* es compatible con sensores inalámbricos (hasta 32), sirenas (hasta 16) y llaveros (hasta 32) de Maximum. / La configuración del *„FLEXi“ SP3* mediante módulos de expansión se describe en la sección 5.5 „La ventana "Módulos"“.

<img alt="Diagrama de conexión: SP3 a RF-LORA. AUX+ (+12 V) de SP3 va a +DC de RF-LORA, AUX- a -DC, 485 A a A 485 y 485 B a B 485." src="./image38.webp" style="width:2.8466721347331583in;height:1.2200021872265967in" />

### Diagrama de conexión para expansores de la serie LORA 

<img alt="Diagrama de conexión para expansores LORA. SP3 conecta AUX+ (+12 V), AUX-, 485 A y 485 B a +DC, -DC, A 485 y B 485 de RF-LORA, respectivamente. Se indican conexiones inalámbricas de hasta 5000 m con iO-LORA y con la serie de expansores REL-LORA, iO-8-LORA y PB-LORA. L y N de REL-LORA se conectan a 100–230 V AC; +DC y -DC de iO-8-LORA, a una fuente de 12–26 V; PB-LORA aparece sin cableado. iO-LORA recibe 12 V DC en +DC y -DC. Sus terminales D0, D1, -DC y +DC van, respectivamente, a los cables G (verde), W (blanco), B (negro) y R (rojo) del lector de entrada Wiegand 26/34. El terminal 1-Wire va al cable Blanco del lector CZ-Dallas; COM va al cable Gris y se une a LED- por el cable Amarillo. La conexión 1-Wire admite hasta 30 m. C de iO-LORA se conecta a +DC; NO va mediante una resistencia de 1 kΩ y el cable Marrón a Rojo LED+; NC va mediante otra resistencia de 1 kΩ y el cable Verde a Verde LED+. La salida xOUT debe configurarse como «Estado del sistema»: la luz del lector está roja con la alarma activada y verde con la alarma apagada." src="./image39.webp" style="width:7.086805555555555in;height:5.384027777777778in" />

### Diagramas para conectar módulos expansores de la serie iO 

Si el panel de control „FLEXi“ SP3 necesita más entradas IN o salidas OUT, conecta un expansor de entradas y salidas serie TRIKDIS iO alámbrico o inalámbrico. La configuración del „FLEXi“ SP3 para los módulos de expansión se describe en el capítulo 5.5 Ventana "Módulos".

<div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 1rem; margin: 1rem 0; max-width: 66%;">
  <figure style="margin: 0;">
    <img src="./image40.webp" alt="Diagrama de conexión: panel SP3 al expansor iO-8. AUX+ (+12 V) a +DC, AUX- a -DC, 485 A a A y 485 B a B." style="width: 100%; height: auto;" />
  </figure>
  <figure style="margin: 0;">
    <img src="./image41.webp" alt="Diagrama de conexión: panel SP3 al expansor iO-WL. AUX+ (+12 V) a +DC, AUX- a -DC, 485 A a A RS485 y 485 B a B RS485." style="width: 100%; height: auto;" />
  </figure>
</div>

<img alt="Diagrama de conexión: SP3 BAT+ y BAT- van a una batería de 12 V. AUX+ y AUX- del SP3, mediante cables rojo y azul, van a +DC y -DC de dos iO-MOD y un iO cableado; 485 A y 485 B, mediante cables negro y blanco, van a A RS485 y B RS485. Cada iO-MOD se enlaza de forma inalámbrica con un iO-WL, hasta 300 m. El iO-WL superior y el iO superior derecho reciben alimentación de 12–28 V en +DC y -DC, y sus terminales A RS485 y B RS485 se conectan entre sí por RS485, hasta 300 m. +5V, 1-Wire y COM del iO superior derecho van a Vdd+, DQ y GND de un sensor de temperatura DS18B20 o DS18S20. El iO-WL inferior recibe una alimentación de 12–28 V. Su terminal 1-Wire va al cable blanco del lector CZ-Dallas; COM va al cable gris y se une al cable amarillo de LED-. La conexión 1-Wire admite hasta 30 m. C del iO-WL inferior se une a +DC; NO va, mediante una resistencia de 1 kΩ y el cable marrón, a Rojo LED+; NC va, mediante otra resistencia de 1 kΩ y el cable verde, a Verde LED+. La salida xOUT debe establecerse en «Estado del sistema»: con la alarma activada, el lector se ilumina en rojo; con la alarma apagada, en verde. El diagrama indica hasta 8 módulos de expansión del sistema y hasta 4 módulos iO-MOD." src="./image42.webp" style="width:7.086805555555555in;height:4.575694444444444in" />

### Diagrama para conectar el transmisor RF T16

El transmisor RF *T16* se utiliza para transmitir los mensajes de eventos del panel de control a través de las redes de radio TRIKDIS. / El transmisor puede enviar sus propios mensajes de eventos y mensajes de eventos recibidos desde los paneles de control al CRA (centro de recepción de alarmas) con la posibilidad de reenviar hasta el usuario final.

<img alt="Diagrama de conexión: panel SP3 al transmisor T16. AUX+ (+12 V) a + DC, AUX- a - DC, 485 A a A 485 y 485 B a B 485." src="./image43.webp" style="width:2.2100043744531934in;height:1.2200021872265967in" />

### Diagrama para conectar módulo SF485 

El *SF485* actúa como un canal de comunicación de respaldo para transmitir eventos del panel de control al CRA (centro de recepción de alarmas) o a la aplicación móvil *Protegus2* a través de la red SigFox cuando los eventos no se pueden transmitir en el canal de comunicación principal. Los mensajes se transmiten en formato Contact ID.

<img alt="Diagrama de conexión: panel SP3 al módulo SF485. AUX+ (+12 V) a +DC, AUX- a -DC, 485 A a A 485 y 485 B a B 485." src="./image44.webp" style="width:2.20667104111986in;height:1.2000021872265967in" />

### Medida de tensión con „FLEXi“ SP3 

El *„FLEXi” SP3* se puede utilizar para medir voltaje DC. Se mide el voltaje de 0 V a 30 V (exceder los 30 V causará daños al panel de control *„FLEXI“ SP3*). La tensión medida debe conectarse a los terminales “IN1” y “C”. “IN1” - terminal positivo. “C” - terminal negativo.

<img alt="Diagrama de conexión: SP3 al equipo cuya tensión se mide. Entrada de tensión: IN1 a +U; C a -U." src="./image45.webp" style="width:3.506674321959755in;height:0.8966688538932633in" />

Conecte el „FLEXI“ SP3 a una computadora con un cable USB Mini-B (placas SP3_8xx: USB Type-C). Ejecute TrikdisConfig. El software reconocerá automáticamente el „FLEXI“ SP3 conectado y abrirá una ventana para la configuración. En la ventana “**Sensor**”, especifique el “**In1 Voltaje**” y también especifique la cantidad de voltaje por encima de la cual se generará un mensaje.

- **Máximo** - cuando el voltaje es superior a este ajuste, se generará un mensaje de evento. Para que se genere un mensaje de evento, la casilla “**Alto**” debe estar marcada. El voltaje se indica en Voltios.

- **Mínimo** - cuando el voltaje es menor que este ajuste, se generará un mensaje de evento. Para que se genere un mensaje de evento, la casilla “**Bajo**” debe estar marcada. El voltaje se indica en Voltios.

<img alt="TrikdisConfig, ventana «Sensores». La fila resaltada, ID 1, muestra el tipo de módulo «IN1 Voltaje», el nombre «Sensor 1», «Máximo» 15, «Mínimo» 6, las casillas «Alto» y «Bajo» marcadas y «Retraso, min» 0." src="./image46.webp" style="width:7.086614173228346in;height:2.090551181102362in" />

La salida PGM se puede controlar cuando se mide un voltaje por encima de un valor establecido o por debajo de un valor establecido. En TrikdisConfig, debe seleccionar la salida PGM y configurarla en el modo de funcionamiento del “**Control remoto**”.

<img alt="TrikdisConfig, ventana «PGM», pestaña «Salidas». La fila resaltada de PGM 3 muestra «PGM 3» como nombre, «SP3 10 I/O» como salida PGM, «Control remoto» como definición de salida y «Tiempo de Pulso, s» 20." src="./image47.webp" style="width:7.086614173228346in;height:1.9173228346456692in" />

Vaya a la pestaña “**Establecer acción**”.

<img alt="TrikdisConfig, PGM, pestaña Establecer acción. La fila 1 está habilitada: PGM Núm. PGM3 - SP3 10 I/O; Acción PGM encendido; Tiempo de Pulso 10; Factor Temperatura; Núm. de factor S1; Inicia cuando Valor mayor; Valor 13." src="./image48.webp" style="width:7.086614173228346in;height:1.9173228346456692in" />

- **Habilitar** – habilita la PGM.

- **Núm. de PGM** – especificar la salida PGM que será controlada por la entrada IN1.

- **Acción** - establecer el modo de funcionamiento de la salida PGM:
- **PGM apagado** – desactivar la salida PGM.

- **PGM encendido** – habilitar salida PGM.

- **Pulso apagado** – desactiva la salida OUT mientras dura el pulso (después de recibir un comando, la salida se apaga durante la duración del pulso y luego se enciende).

- **Pulso encendido** – activa la salida OUT mientras dura el pulso (después de recibir un comando, la salida se enciende durante la duración del pulso y luego se apaga).
- **Tiempo de Pulso, s** – establecer la duración del pulso (0-9999 segundos).
- **Factor** – seleccione “**Temperatura**”.

- **Núm. de Factor** – asigne la entrada de medición de voltaje IN1.

- **Inicia cuando** - establecer una condición adicional para la activación de la salida PGM.
- **Valor** – especifique el voltaje (V) que el controlador vigilará para controlar la salida PGM.

### Iniciando el panel de control 

Para encender el panel de control, primero debes encender la fuente de alimentación. Los indicadores LED del panel de control deben operar de la siguiente manera:

- El diodo “PWR” debe parpadear color verde - esto indica que el voltaje de la fuente de alimentación es suficiente;

- El diodo “NET” debe estar verde fijo y parpadear periódicamente en amarillo no menos de 3 veces - el color verde indica que la tarjeta SIM se ha registrado correctamente en la red móvil, y el número de parpadeos amarillos indica la intensidad de la señal móvil.

!!! note
    Una intensidad de red móvil suficiente es 3 (tres destellos amarillos en
    el indicador "NET"). / Si observas menos destellos amarillos del diodo
    "NET", la intensidad de la red móvil es insuficiente. Recomendamos
    elegir un lugar diferente para instalar el panel de control, cambiar la
    ubicación de la antena o usar una antena móvil más sensible. / Si la
    indicación de la luz es diferente, consulta el capítulo 1.4 "Indicación
    de operación LED" para conocer el motivo. / Si todas las luces
    indicadoras del „FLEXi" SP3 están apagadas, verifica la fuente de
    alimentación y las conexiones.
## Control remoto 

### Vincular el *„FLEXi“ SP3* a la cuenta *Protegus2* 

Con Protegus2, los usuarios pueden controlar el sistema de alarma de forma remota. También pueden ver el estado del sistema y recibir informes de eventos del sistema.

1.  Si aún no tiene una cuenta personal en el servidor en la nube de Protegus, ingresa a la página [www.protegus.app](https://www.protegus.app) usando un navegador web y crea una cuenta haciendo clic en el enlace *Registrarse (Sign up)*.

    <div style="margin: 20px 0; text-align: center;">
      <a href="https://play.google.com/store/apps/details?id=lt.apps.protegus2" target="_blank" style="display: inline-block; margin-right: 10px;">
        <img src="./protegus-android.webp" alt="Get it on Google Play" style="height:50px;">
      </a>
      <a href="https://www.protegus.app" target="_blank" style="display: inline-block; margin-right: 10px;">
        <img src="./protegus-web.webp" alt="Open Web App" style="height:50px;">
      </a>
      <a href="https://apps.apple.com/us/app/protegus-2/id1555450252" target="_blank" style="display: inline-block;">
        <img src="./protegus-ios.webp" alt="Download on the App Store" style="height:50px;">
      </a>
    </div>

2.  Haz clic en el enlace que recibirás en tu correo electrónico para activar tu cuenta.

3.  Descarga e instala la aplicación móvil Protegus2 en tu teléfono inteligente.
4. Ejecuta la aplicación móvil Protegus2 en tu teléfono inteligente e inicia sesión con tu nombre de usuario y contraseña.

!!! warning "Importante"
    Al agregar un „FLEXi" SP3 a Protegus2:
    
    1.  Se debe insertar una tarjeta SIM activada y se debe ingresar o desactivar el
        código PIN, o el panel de control debe estar conectado a una red
        WiFi;
    
    2.  El servicio en la nube de Protegus debe estar habilitado.
        Consulta el capítulo 5.4 "Usuarios y Reportes" (pestaña
        **Protegus**);
    
    3.  La alimentación debe estar encendida (el LED "PWR" debe estar
        parpadeando en verde);
    
    4.  Debe estar conectado a la red (el LED "NET" debe estar verde fijo
        si está conectado a la red móvil; y/o el LED "MOD" debe estar verde
        fijo si está conectado a la red WiFi).
5. Haga clic en “Agregar nuevo sistema” e ingrese el número “ID único/IMEI” del *“Flexi” SP3*, que encontrará en el producto o en la etiqueta del embalaje. Haga clic en el botón "Siguiente".

<img alt="Protegus2, pantalla Escanear código QR. Permite introducir el ID único/IMEI o escanear el código QR de la etiqueta del producto; la indicación señala que el IMEI se encuentra en la caja, el controlador o Trikdis Config. Abajo aparece Siguiente." src="./image50.webp" style="width:2.7244094488188977in;height:3.9330708661417324in" />

### Activar/desactivar el sistema utilizando *Protegus2* 

1.  Para controlar el panel de control, inicie sesión en *Protegus2*.

2.  En *Protegus2*, haga clic en el botón "Armado" (o "Desarmado"). En la ventana que se abre, ingrese el código de usuario del panel de control.

3.  Si el programa no responde a tus comandos o las vistas de la ventana del programa son completamente diferentes, ingresa a *Configuración* -> *Configuración del sistema* -> ¿Sistema desincronizado? y haz clic en el botón "Sync".

<img alt="Protegus2, pantalla del sistema con dos áreas: «sritis 1» está «Armado» y «SRITIS 2» está «Desarmado». La primera tiene controles «Armado» y «Desarm»; la segunda, «Arm» y «Desarmado»." src="./image51.webp" style="width:2.220472440944882in;height:3.279527559055118in" />

### Configuración y control vía mensajes SMS 

El panel de control „FLEXi“ SP3 se puede controlar y configurar de forma remota con mensajes SMS.

Estructura del mensaje SMS: Comando `[espacio]` Contraseña `[espacio]` Datos

La contraseña SMS predeterminada del panel de control es **123456**. ¡Por razones de seguridad, recomendamos cambiarla a algo que solo usted conozca y no olvides!

#### Lista de comandos SMS

| Comando | Datos | Descripción |
|---------|-------|-------------|
| INFO |  | Solicitar información sobre el panel de control. El nombre del objeto, el estado de la partición, el número IMEI, la intensidad de la señal móvil, la versión del firmware y el número de serie se incluirán en la respuesta. Ejemplo: INFO 123456 |
| RESET |  | Restablecer el dispositivo. Ejemplo: RESET 123456 |
| OUTPUTx | ON | Activar una salida, "x" es el número de salida. Ejemplo: OUTPUT1 123456 ON |
| OUTPUTx | OFF | Desactivar una salida, "x" es el número de salida. / Ejemplo: OUTPUT1 123456 OFF |
| OUTPUTx | PULSE=ttt | Activar una salida durante un tiempo específico - "x" es el número de salida OUT y "ttt" es un número de tres dígitos que especifica el tiempo de pulso en segundos. Ejemplo: OUTPUT1 123456 PULSE=002 |
| PSW | New password | Cambiar contraseña. Ejemplo: PSW 123456 654123 |
| TIME | YYYY/MM/DD,12:00:00 | Establecer fecha y hora. Ejemplo: TIME 123456 2025/05/09,10:02:00 |
| TXTA | Object name | Especificar el nombre del objeto. Ejemplo: TXTA 123456 Namas |
| RDR | PhoneNR#SMStext | Reenvía mensajes SMS al número especificado. El número de teléfono debe comenzar con un símbolo "+" y el código internacional del país. / Ejemplo: RDR 123456 +37061234567#forwarded text |
| ASKI |  | Enviar mensaje SMS con estados de entradas IN. Ejemplo.: ASKI 123456 |
| ASKO |  | Enviar mensaje SMS con estados de salidas OUT. Ejemplo: ASKO 123456 |
| ASKA |  | Enviar mensaje SMS con estados de áreas. Ejemplo: ASKA 123456 |
| ASKT |  | Enviar mensaje SMS con valores de todos los sensores de temperatura. / Ejemplo: ASKT 123456 |
| DISARM | SYS:x | Desactivar la alarma, "x" es el número de partición (1-8). / Ejemplo: DISARM 123456 SYS:1 |
| ARM | SYS:x | Activar la alarma, "x" es el número de partición (1-8). / Ejemplo: ARM 123456 SYS:1 |
| STAY | SYS:x | Activar área “x” en modo En Casa (Stay), “x” es el número de partición (1-8). / Ejemplo: STAY 123456 SYS:1 |
| SLEEP | SYS:x | Activar área “x” en modo Sleep (Noche), “x” es el número de partición (1-8). / Ejemplo: SLEEP 123456 SYS:1 |
| FRS |  | Restablece la salida del sensor de incendio, si la salida OUT tiene asignada la función "Restablecer sensor de incendio". Ejemplo: FRS 123456 |
| SETN | PhoneX=PhoneNR#Name#email | Agrega un número de teléfono, nombre de usuario y lo asigna al usuario "x". "x" es la línea del número de teléfono en la lista. El número de teléfono debe comenzar con un símbolo "+" y el código de país internacional. El número de teléfono y el nombre de usuario deben estar separados por un símbolo #. / Ejemplo: SETN 123456 PHONE5=+37061234567#JOHN#john@peter.com |
| SETN | PhoneX=DEL | Elimina el número de teléfono y el nombre de usuario de la lista. / Ejemplo: SETN 123456 PHONE5=DEL |
| UUSD | *Uusd code# | Envía un código UUSD al operador. Ejemplo: UUSD 123456 *245# |
| CONNECT | Protegus=ON | Conectarse al servicio en la nube Protegus. Ejemplo: CONNECT 123456 PROTEGUS=ON |
| CONNECT | Protegus=OFF | Desconectarse del servicio en la nube Protegus. Ejemplo: CONNECT 123456 PROTEGUS=OFF |
| CONNECT | Code=123456 | Código de servicio en la nube de Protegus. Ejemplo: CONNECT 123456 CODE=123456 |
| CONNECT | IP=0.0.0.0:8000 | Especifica el puerto y la IP TCP del canal de conexión del servidor principal. / Ejemplo: CONNECT 123456 IP=0.0.0.0:8000 |
| CONNECT | IP=0 | Para apagar el canal principal. Ejemplo: CONNECT 123456 IP=0 |
| CONNECT | ENC=123456 | Clave de cifrado TRK. Ejemplo: CONNECT 123456 ENC=123456 |
| CONNECT | APN=Internet | Nombre APN. Ejemplo: CONNECT 123456 APN=INTERNET |
| CONNECT | USER=user | Usuario APN. Ejemplo: CONNECT 123456 USER=User |
| CONNECT | PSW=password | Contraseña APN. Ejemplo: CONNECT 123456 PSW=Password |

### Control con llamada telefónica

!!! note
    El administrador del sistema puede controlar el panel de control
    mediante mensajes SMS y llamadas telefónicas. / Si deseas permitir que
    otros controlen el sistema a través de llamadas telefónicas, ingresa sus
    datos de identificación utilizando el software TrikdisConfig o
    comandos SMS. / **<u>El control con llamada telefónica no funciona con los
    paneles de control *SP3_хх7х*. Los paneles de control *SP3_12xx* no
    tienen mensaje de voz con firmware 1.14 y superior.</u>**
**Comandos de control de llamadas telefónicas del „FLEXi“ SP3**

Control de salidas OUT y particiones del sistema de alarma con llamadas telefónicas:

1.  Si al usuario se le asigna el permiso de controlar las salidas OUT y la salida OUT se le asigna el tipo "Control remoto" (usando TrikdisConfig), o el sistema de seguridad „FLEXi“ SP3 se divide en 1 o más áreas: llame al número de teléfono de la Tarjeta SIM del „FLEXi“ SP3. El *„FLEXi“ SP3* responderá la llamada y podrás marcar comandos usando el teclado numérico del teléfono (consulta la siguiente tabla).

#### Lista de comandos del teclado para teléfono móvil

| **Botones del teclado** | **Función** | **Descripción** |
|----|----|----|
| *[1][área no][#]* | Activar el área seleccionada del sistema de alarma | Ejemplo. (activar área 1): 11# |
| *[2][área no][#]* | Desactivar el área seleccionada del sistema de alarma | Ejemplo. (desactivar área 1): 21# |
| *[3][salida no][#][estado no]* | Control de salida OUT seleccionada | Controla una salida OUT especificada. / Estado: / *[0]* – salida desactivada; / *[1]* – salida activada; / *[2]* – desactivada por tiempo de pulso; / *[3]* – activada por tiempo de pulso; / (el tiempo de pulso se especifica utilizando el software TrikdisConfig, en la ventana "PGM") / Ejemplo. (establecer la salida 1OUT en estado "encendido"): 31#1 / Ejemplo. (establecer la salida 2OUT en estado "encendido" por el **tiempo de pulso** especificado en la tabla ***TrikdisConfig** en* "PGM"): 32#3 |
| *[4][#][grabación no][#]* | Iniciar grabación del archivo de sonido seleccionado | Ejemplo. (iniciar grabación de voz 1): 4#1# |
| *[5]* | Escuchar (1-5) la grabación de voz que acabas de realizar | Ejemplo: ***5*** |
| *[6]* | Guardar la grabación de voz | Ejemplo: ***6*** |

Una señal de audio acompaña al principio y al final de la grabación del archivo de audio. Tiempo de grabación de archivos de audio 15 seg. Una señal de audio acompaña al final de la reproducción de audio. El final de la grabación de audio se indica mediante una señal audible. Otras acciones solo se pueden tomar cuando se escucha la señal audible.

## Configuración de parámetros <span id="5-configuracion-de-parametros-con-el-software-trikdisconfig"></span>

La mayoría de los ajustes de este capítulo se pueden cambiar en la aplicación Protegus o en TrikdisConfig. Para qué sirve cada ajuste se explica una sola vez. Donde aparece el selector Protegus app | TrikdisConfig hay pasos para las dos herramientas, y los ajustes se nombran como en la herramienta elegida. Lo que solo existe en una de ellas está indicado. Solo con TrikdisConfig se puede restablecer la configuración predeterminada, actualizar el firmware, configurar los avisos por SMS y llamada a los usuarios sobre zonas, salidas PGM y eventos del sistema, cambiar los textos SMS de los eventos y activar el PING por SMS.

=== "Protegus app"

    **Antes de configurar con la aplicación.** El panel debe estar conectado a internet y añadido a una cuenta de Protegus2 (consulta [Vincular el „FLEXi“ SP3 a la cuenta Protegus2](#41-vincular-el-flexi-sp3-a-la-cuenta-protegus2)), y su firmware debe ser la versión 1.12 o posterior. Con una versión anterior, la aplicación avisa de que no es compatible y no muestra el botón **Leer**. Un panel que todavía no tiene conexión se configura primero por USB con TrikdisConfig. Si añades el panel desde el teléfono y la aplicación no lo encuentra conectado, solo ofrece configurar su WiFi desde el teléfono cuando la revisión empieza por 1, 2, 3E o 52. Las placas SP3_8xx (versión SP3_8…, por ejemplo SP3_8E74), que sustituyen a las SP3_1xx, todavía no están en las listas de revisiones de la aplicación. En estas placas la aplicación no muestra los grupos **SIM** y **Parámetros de la red WiFi** ni ofrece configurar el WiFi desde el teléfono, así que configura esos ajustes con TrikdisConfig.

    1. En la aplicación Protegus, abre el sistema y ve a **Ajustes → Ajustes avanzados**. La primera vez, la aplicación advierte de que una configuración incorrecta puede hacer que el sistema deje de funcionar; confirma que quieres continuar.
    2. Toca **Leer** para leer los ajustes del panel. Si el código de administrador no es el de fábrica, la aplicación pide el código de acceso.
    3. Cambia los ajustes, vuelve a **Ajustes avanzados** y toca **Escribir** para guardarlos en el panel.

    En la parte superior de cada ventana se ve el panel conectado: **ID Único**, versión (**SP3_1E74** es la revisión 1E74), **Serie**, **Boot** y **Firmware**.

    ![Aplicación Protegus, «Ajustes avanzados», „FLEXi“ SP3: tarjeta del panel con ID Único, SP3_1E74, número de serie 000123, Boot 1.02 y Firmware 1.23; botones Leer y Escribir; menús Opciones del sistema, Informes al CRA, Usuario & Informes, Módulos, Inalámbrico, Zonas, PGM, Sensores, Eventos del sistema y Log de eventos.](./protegus-app/sp3-menu-phone.webp){ .trik-mob-img }

=== "TrikdisConfig"

    1.  Descarga el software de configuración TrikdisConfig desde <u>www.trikdis.com/</u> ([descarga directa](https://drive.google.com/uc?export=download&id=1yXhcBs9oGJ6_qNTElp77_pmi1miGmpQV)) e instálalo.

    2.  Conecta el „FLEXi” SP3 a una computadora con un cable USB Mini-B (placas SP3_8xx: USB Type-C).

        **Nota:** Si se conecta el „FLEXi” SP3 a una computadora con un cable USB mientras está encendido y en funcionamiento, el „FLEXi” SP3 dejará de realizar las funciones del panel de control y cambiará al modo de programación.

    3.  Inicia el software de configuración TrikdisConfig. El programa reconocerá automáticamente el dispositivo conectado y abrirá automáticamente la ventana de configuración del „FLEXi” SP3.

    4.  Haz clic en **Leer [F4]** para consultar los parámetros actuales del „FLEXi” SP3. Si aparece una ventana emergente, ingresa el código de *administrador* o *instalador*.

    5.  Cambia los ajustes y haz clic en **Escribir [F5]** para guardarlos en el „FLEXi” SP3.

### Descripción de la barra de estado de TrikdisConfig

Cuando el „FLEXi“ SP3 está conectado, TrikdisConfig mostrará información en la barra de estado sobre el dispositivo conectado.

<img alt="TrikdisConfig, barra de estado del dispositivo conectado. Muestra los campos IMEI/ID único, Dispositivo, SN, BL, FW y HW, además de Estado: La escritura finalizó, Estado USB y Propósito: Administrador." src="./image52.webp" style="width:7.086614173228346in;height:0.5551181102362205in" />

| Nombre | Descripción |
|----|----|
| IMEI/​ID único | Número IMEI del dispositivo |
| Estado | Estado operativo |
| Dispositivo | Tipo de dispositivo (debe mostrar SP3_xxxx) |
| SN | Número de serie del dispositivo |
| BL | Versión del Bootloader |
| FW | Versión de firmware del dispositivo |
| HW | Versión de hardware del dispositivo |
| Estado | Tipo de conexión con el programa (USB o remoto) |
| Propósito | Muestra el nivel de acceso (se muestra después de ingresar un código de acceso) |

Cuando se hace clic en el botón **Leer [F4]**, el programa leerá y mostrará la configuración almacenada en el „FLEXi“ SP3. Con TrikdisConfig, puedes modificar la configuración deseada de acuerdo con las descripciones de las ventanas del programa que se muestran a continuación.

### Ventana "Opciones de Sistema"

**Sistema general**

=== "Protegus app"

    Abre **Opciones del sistema → Sistema general**.

    <span class="trik-mob-pair">
    <span class="trik-mob-pair__item"><img class="trik-mob-img" alt="Aplicación Protegus, «Opciones del sistema → Sistema general», parte superior: tarjeta del panel; grupo «General» con Nº de cuenta 0001, Nombre del objeto SP3 security77, Período de test 1 día 0 h, Comenzar test en 13:30, Borrar eventos después del reinicio activado, Idioma del texto alfabeto cirílico, Suspender informes de eventos 10 eventos iguales, Restaurar informes de eventos después de 1 min, EOL typo 2k2+2k2+4k7, Prueba de ruta de comunicación 1 día, Salida LED para sensor de incendio de 2Wire desactivada y Retraso de falla de AC 300 s." src="./protegus-app/sp3-systemoptions-general-1-phone.webp" /><span class="trik-mob-pair__caption">General</span></span>
    <span class="trik-mob-pair__item"><img class="trik-mob-img" alt="Aplicación Protegus, «Opciones del sistema → Sistema general», parte inferior: grupo «SIM» con Operador preferido vacío, PIN de la tarjeta SIM 1234, APN internet y Acceso, Contraseña e ICCID bloqueado vacíos; grupo «Ajustes de hora» con los botones Tiempo de lectura y Fijar tiempo, Tiempo del módulo N/A, Zona horaria +2 h 0 min, Tiempo de actualización mediante Módem GSM y Horario de verano activado." src="./protegus-app/sp3-systemoptions-general-2-phone.webp" /><span class="trik-mob-pair__caption">SIM, Ajustes de hora</span></span>
    </span>

    En la aplicación, **Nombre del objeto** admite hasta 19 caracteres y **Retraso de falla de AC** está en el grupo **General**. **Fijar tiempo** escribe de inmediato la hora del teléfono en el panel. El grupo **SIM** aparece cuando la revisión empieza por 1, 2, 52, 4 o 6, salvo 10 y 20. **Operador preferido** funciona a partir del firmware 1.21. Los ajustes «Cuantas área SMS» y «Llamada» de TrikdisConfig no están en la aplicación.

=== "TrikdisConfig"

    **Pestaña "Sistema general"**
    {: .trik-tab-title }

    <img alt="TrikdisConfig, Opciones de sistema, pestaña Sistema General. En General se muestran Objeto ID: 0001, Período de test: 1 día(s) y 0 h, y Comenzar test en: 13:30; en SIM, APN: internet; en Ajustes de hora, Zona horaria: +2, Horario de verano activado y Retraso por fallo de alimentación, s: 300." src="./image53.webp" style="width:7.086614173228346in;height:4.043307086614173in" />

**Grupo de configuraciones "General"**

- Si los informes se enviarán al CRA, ingresa el <span class="trik-term"><span class="trik-term-app"><strong>Nº de cuenta</strong></span><span class="trik-term-tc"><span class="trik-term-note"> (TrikdisConfig: </span><strong>Objeto ID</strong><span class="trik-term-note">)</span></span></span> (número hexadecimal de 4 símbolos, 0-9, A-F) proporcionado por el CRA. (**No utilice números de objeto FFFE, FFFF.**).

- **Nombre del objeto** – se incluirá en los informes enviados a través de mensajes SMS (hasta 20 símbolos en TrikdisConfig, 19 en la aplicación; se pueden utilizar letras y números).

- **Período de test** – si la casilla está marcada, se enviarán informes de prueba periódicos cada período establecido, a menos que se marque **Comenzar test en** y se establezca una hora.

- **Comenzar test en** – marca la casilla y especifica la hora en que se deben enviar los informes de prueba.

- **Cuantas área SMS** – los modos de protección actuales de las áreas especificadas se incluirán en el informe de prueba periódico. *Solo en TrikdisConfig.*

- **Borrar eventos después del reinicio** – si la casilla está marcada, todos los informes de eventos no enviados en la memoria intermedia se eliminarán si se reinicia el panel de control.

- **Idioma de texto** – se utilizarán símbolos específicos del idioma seleccionado en los mensajes SMS.

- <span class="trik-term"><span class="trik-term-app"><strong>Suspender informes de eventos</strong></span><span class="trik-term-tc"><span class="trik-term-note"> (TrikdisConfig: </span><strong>Suspender informe de eventos cuando…</strong><span class="trik-term-note">)</span></span></span> – establece cuántas veces debe repetirse el mismo evento, y en cuántos segundos, para que se dejen de enviar informes sobre él.

- <span class="trik-term"><span class="trik-term-app"><strong>Restaurar informes de eventos</strong></span><span class="trik-term-tc"><span class="trik-term-note"> (TrikdisConfig: </span><strong>Restaurar eventos después de reporte</strong><span class="trik-term-note">)</span></span></span> – establece el tiempo después del cual se cancelará la suspensión de informes de eventos. El tiempo puede ser de 0 a 999 minutos.

- **Llamada** – cuando se produzca un evento, el „FLEXi“ SP3 llamará al usuario(s) tantas veces como se configure. Si la llamada es rechazada o respondida, el „FLEXi“ SP3 dejará de llamar. La duración de una llamada es de 20 segundos. *Solo en TrikdisConfig.*

- **EOL tipo** – especificar los valores nominales de las resistencias conectadas a los sensores (EOL – End Of Line. RT+R1+R2. Resistencia RT - sabotaje; resistencia R1 - sensor Nr.1; resistencia R2 - sensor Nr.2). Se puede elegir entre 2k2+2k2+4k7, 1k+1k+2k2, 5k6+5k6+3k3, 5k6+3k3+5k6, 3k3+6k8+3k3 y 2k2+4k7+8k2 y, a partir del firmware 1.19, también 4k7+4k7+2k2.

- **Prueba de ruta de comunicación** – especifique el intervalo de tiempo después del cual el panel de control verificará los canales de comunicación de respaldo enviando mensajes al CRA. Después de enviar los mensajes a través de los canales de comunicación de respaldo, el panel de control volverá al canal de comunicación principal.

- **Salida de LED para sensor de incendio 2Wire** - marque la casilla cuando conecte el sensor de fuego de dos cables a la salida LED.

**Grupo de configuraciones “SIM”**

- Ingresa el **PIN de la tarjeta SIM**. Si el código PIN está deshabilitado para la tarjeta SIM, no cambies el código predeterminado.

  - **APN** – nombre del punto de acceso a internet móvil del proveedor de servicios. Debes ingresar el APN si los mensajes de eventos deberán enviarse a la nube de Protegus o al CRA a través de internet móvil.
- Si el proveedor de servicios de la red GPRS lo requiere, ingresa el nombre de usuario y la contraseña del APN en los campos <span class="trik-term"><span class="trik-term-app"><strong>Acceso</strong></span><span class="trik-term-tc"><span class="trik-term-note"> (TrikdisConfig: </span><strong>Usuario</strong><span class="trik-term-note">)</span></span></span> y **Contraseña**.

- **ICCID bloqueado** - ingrese el número ICCID de la tarjeta SIM si desea que el panel de control funcione solo con esta tarjeta SIM.

- **Operador preferido** – después de ingresar el código del operador de la red móvil, el comunicador se conectará solo a la red del operador seleccionado. El código del operador de telefonía móvil consta de códigos MCC y MNC. A partir del firmware 1.21.

**Grupo de configuraciones “Ajustes de hora”**

Puedes configurar la hora haciendo clic en el botón <span class="trik-term"><span class="trik-term-app"><strong>Fijar tiempo</strong></span><span class="trik-term-tc"><span class="trik-term-note"> (TrikdisConfig: </span><strong>Establecer hora de PC</strong><span class="trik-term-note">)</span></span></span>. Si se elige <span class="trik-term"><span class="trik-term-app"><strong>Deshabilitado</strong></span><span class="trik-term-tc"><span class="trik-term-note"> (TrikdisConfig: </span><strong>Desactivado</strong><span class="trik-term-note">)</span></span></span> en el campo <span class="trik-term"><span class="trik-term-app"><strong>Tiempo de actualización mediante</strong></span><span class="trik-term-tc"><span class="trik-term-note"> (TrikdisConfig: </span><strong>Tiempo de Sincronización</strong><span class="trik-term-note">)</span></span></span>, el panel de control usará la hora de la computadora (en la aplicación, la del teléfono) que se escribe con este botón. Si se elige un módem o un servidor en el campo <span class="trik-term"><span class="trik-term-app"><strong>Tiempo de actualización mediante</strong></span><span class="trik-term-tc"><span class="trik-term-note"> (TrikdisConfig: </span><strong>Tiempo de Sincronización</strong><span class="trik-term-note">)</span></span></span>, el panel de control sincronizará su hora de acuerdo con ese módem o servidor.

- <span class="trik-term"><span class="trik-term-app"><strong>Zona horaria</strong></span><span class="trik-term-tc"><span class="trik-term-note"> (TrikdisConfig: </span><strong>Zona horaria (horas)</strong><span class="trik-term-note">)</span></span></span> – especifica la zona horaria de tu país. Por ejemplo, si el panel de control se instalará en Lituania, ingresa **+2**.

- <span class="trik-term"><span class="trik-term-app"><strong>Tiempo de actualización mediante</strong></span><span class="trik-term-tc"><span class="trik-term-note"> (TrikdisConfig: </span><strong>Tiempo establecido</strong><span class="trik-term-note">)</span></span></span> – especifica un servidor para sincronizar el reloj interno del „FLEXi“ SP3. La sincronización se produce después de encender el panel de control.

- **Horario de verano** – si marca la casilla, el reloj interno del panel de control cambiará automáticamente al horario de verano o invierno.

- <span class="trik-term"><span class="trik-term-app"><strong>Retraso de falla de AC</strong></span><span class="trik-term-tc"><span class="trik-term-note"> (TrikdisConfig: </span><strong>Retraso por fallo de alimentación, s</strong><span class="trik-term-note">)</span></span></span> - en el caso de un corte de energía eléctrica, se enviará una notificación de corte de energía después del tiempo de retraso especificado. Cuando se restablezca la tensión de alimentación, se enviará una notificación de la recuperación de la tensión de alimentación después del retardo de tiempo especificado.

**Áreas (particiones)**

=== "Protegus app"

    Abre **Opciones del sistema → Áreas** y toca un área.

    ![Aplicación Protegus, «Opciones del sistema → Áreas»: Áreas habilitadas 8 y la lista de Area 1 a Area 8.](./protegus-app/sp3-systemoptions-areas-phone.webp){ .trik-mob-img }

    ![Aplicación Protegus, ventana de un área: Nombre del área Area 1, Retraso de Entrada 10, Retraso de Salida 45, Sirena 300, Sonido, Re-ARM y Force ARM desactivados, Interruptor de llave Nivel y Tamper Siempre audible.](./protegus-app/sp3-systemoptions-area-phone.webp){ .trik-mob-img }

    Si la revisión empieza por 4 o 6 y el firmware es 1.15 o posterior, la aplicación también muestra **Armar después**: el tiempo, en minutos, que pasa desde que se desarma el sistema hasta que vuelve a armarse solo (con 2, a los dos minutos). Con 0, el sistema no se arma solo.

=== "TrikdisConfig"

    **Pestaña "Particiones"**
    {: .trik-tab-title }

    <img alt="TrikdisConfig, Opciones de sistema, pestaña Particiones. Particiones habilitadas: 8. Area 1 tiene Entrada 10, Salir 60 y Sirena 300; Area 2 a Area 8 tienen Entrada 30, Salir 30 y Sirena 120. En Interruptor, Area 3 indica Pulso y las demás, Nivel." src="./image54.webp" style="width:7.086614173228346in;height:2.8070866141732282in" />

- <span class="trik-term"><span class="trik-term-app"><strong>Áreas habilitadas</strong></span><span class="trik-term-tc"><span class="trik-term-note"> (TrikdisConfig: </span><strong>Particiones habilitadas</strong><span class="trik-term-note">)</span></span></span> – ingresa el número de partes independientes en las que se dividirá el sistema de alarma.

- <span class="trik-term"><span class="trik-term-app"><strong>Nombre del área</strong></span><span class="trik-term-tc"><span class="trik-term-note"> (TrikdisConfig: </span><strong>Nombre de partición</strong><span class="trik-term-note">)</span></span></span> – ingresa el nombre de la partición.

- <span class="trik-term"><span class="trik-term-app"><strong>Retraso de Entrada</strong></span><span class="trik-term-tc"><span class="trik-term-note"> (TrikdisConfig: </span><strong>Entrada</strong><span class="trik-term-note">)</span></span></span> – tiempo para ingresar a las instalaciones por una zona <span class="trik-term"><span class="trik-term-app"><strong>Retardo</strong></span><span class="trik-term-tc"><span class="trik-term-note"> (TrikdisConfig: </span><strong>Entrada</strong><span class="trik-term-note">)</span></span></span>, caminar hacia un teclado y desactivar el sistema de alarma. El tiempo puede estar entre 0 y 999 segundos.

- <span class="trik-term"><span class="trik-term-app"><strong>Retraso de Salida</strong></span><span class="trik-term-tc"><span class="trik-term-note"> (TrikdisConfig: </span><strong>Salir</strong><span class="trik-term-note">)</span></span></span> – tiempo para salir de las instalaciones por una zona <span class="trik-term"><span class="trik-term-app"><strong>Retardo</strong></span><span class="trik-term-tc"><span class="trik-term-note"> (TrikdisConfig: </span><strong>Entrada</strong><span class="trik-term-note">)</span></span></span> después de ingresar el código de activación del sistema de alarma usando un teclado. El tiempo puede estar entre 0 y 999 segundos. Si el sistema de alarma se activa de forma remota, por ejemplo, a través de la aplicación móvil Protegus2, el sistema no contará el tiempo de salida y se activará de inmediato.

- **Sirena** –duración de la sirena una vez que se activa la alarma. El tiempo puede estar entre 0 y 999 segundos.

- **Sonido** - la sirena emitirá un sonido corto una sola vez cuando la alarma se active y dos veces cuando se desactive.

- **Re-ARM** – marca esta casilla si requieres que el sistema vuelva a activar automáticamente el sistema de alarma después de que el sistema se desarmó de forma remota, pero la zona <span class="trik-term"><span class="trik-term-app"><strong>Retardo</strong></span><span class="trik-term-tc"><span class="trik-term-note"> (TrikdisConfig: </span><strong>Entrada</strong><span class="trik-term-note">)</span></span></span> no se violó durante el tiempo de entrada establecido.

- **Force ARM** – marca esta casilla para permitir cambiar el sistema al modo de protección (ARM) incluso si hay zonas *Stay* violadas, siempre que no esté violada la zona <span class="trik-term"><span class="trik-term-app"><strong>Retardo</strong></span><span class="trik-term-tc"><span class="trik-term-note"> (TrikdisConfig: </span><strong>Entrada</strong><span class="trik-term-note">)</span></span></span>.

- **Interruptor de llave** – elige de qué manera - Pulso o Nivel - se debe activar una *zona Keyswitch* para que el sistema habilite o deshabilite la protección de las instalaciones.

- **Tamper** – elige el tipo de reacción (**Silencio / Audible cuando está armado / Siempre audible**) cuando el sistema detecta un evento de sabotaje del sensor. **Silencio**: los destinatarios recibirán informes de eventos, pero la sirena no se encenderá; **Audible cuando está armado**: los destinatarios recibirán informes de eventos, pero la sirena se encenderá solo si el evento ocurre cuando el sistema está activado; **Siempre audible**: los destinatarios recibirán informes de eventos y la sirena se encenderá incluso cuando el sistema de alarma esté desactivado.

**Agendario**

=== "Protegus app"

    Abre **Opciones del sistema → Agendario**. Toca la hora de un horario para cambiarla. Con la flecha se despliegan el área, la acción, los ajustes de festivos y los días de la semana.

    ![Aplicación Protegus, «Opciones del sistema → Agendario», primeras filas de la lista: 22:00, activado, de lunes a viernes, Armar; 07:00, activado, de lunes a viernes, Desarmar; después, filas 00:00 desactivadas, Desarmar.](./protegus-app/sp3-systemoptions-schedulers-phone.webp){ .trik-mob-img }

    En **Grupo de festivos**, **Ninguno** significa cualquier grupo de festivos.

=== "TrikdisConfig"

    **Pestaña "Agendario"**
    {: .trik-tab-title }

    <img alt="TrikdisConfig, Opciones de sistema, pestaña Agendario. Las filas visibles tienen Habilitar desmarcado, Partición 1, Hora 00:00, Acción Desarmar, días de la semana desmarcados, Festivos Deshabilitado y Grupo de festivos Ninguno." src="./image55.webp" style="width:7.086614173228346in;height:1.7440944881889764in" />

En esta tabla, puedes organizar escenarios para activar y desactivar automáticamente el sistema de seguridad eligiendo diferentes días de la semana y días festivos.

- **Habilitar** – habilita la programación con la que el sistema se activa y desactiva automáticamente.

- <span class="trik-term"><span class="trik-term-app"><strong>Área</strong></span><span class="trik-term-tc"><span class="trik-term-note"> (TrikdisConfig: </span><strong>Partición</strong><span class="trik-term-note">)</span></span></span> – especifica la partición afectada por la programación específica.

- **Hora** – establece la hora en que se debe realizar la acción específica.

- <span class="trik-term"><span class="trik-term-app"><strong>Habilitado solo cuando no está armado</strong></span><span class="trik-term-tc"><span class="trik-term-note"> (TrikdisConfig: </span><strong>No Armado</strong><span class="trik-term-note">)</span></span></span> - marque la casilla y la acción programada se realizará solo si el panel de control no está armado en modo AWAY. A partir del firmware 1.15.

- **Acción** – configura el modo de protección (**Desarmar / Armar / Sleep / Stay**) al que el sistema cambiará automáticamente a la hora especificada.

- **Lunes, ...Domingo** – marca los días de la semana en los que el tiempo y el modo de protección establecidos serán válidos.

- **Festivos** – establece el comportamiento de la programación durante días festivos (<span class="trik-term"><span class="trik-term-app"><strong>Desactivado / Ignorar en Festivos / Adicional cuando Festivos / Solo Festivos</strong></span><span class="trik-term-tc"><span class="trik-term-note"> (TrikdisConfig: </span><strong>Deshabilitado / Ignorar en festivos / Adicional en festivos / Solo festivos</strong><span class="trik-term-note">)</span></span></span>). <strong>Desactivado</strong>: no tomar en cuenta festivos. <strong>Ignorar en festivos</strong>: no aplica el horario durante los días festivos. <span class="trik-term"><span class="trik-term-app"><strong>Adicional cuando Festivos</strong></span><span class="trik-term-tc"><span class="trik-term-note"> (TrikdisConfig: </span><strong>Adicional en festivos</strong><span class="trik-term-note">)</span></span></span>: realiza una acción adicional durante los festivos. <strong>Solo festivos</strong>: aplica el horario durante los festivos.

- **Grupo de festivos** – especifica un grupo de festivos (**Ninguno**/1/2/3/4) que la programación considere festivos. Si se elige **Ninguno**, la programación funcionará en modo festivo durante cualquier día festivo activo.

**Festivos**

=== "Protegus app"

    Abre **Opciones del sistema → Festivos**. Toca una fecha para cambiarla. Con la flecha se elige el grupo de festivos, del 1 al 4.

    ![Aplicación Protegus, «Opciones del sistema → Festivos», primeras filas de la lista: del 26-12-24 al 26-12-26, activado, Grupo 1; después, filas del 00-01-01 al 00-01-01, activadas, Grupo ninguno.](./protegus-app/sp3-systemoptions-holidays-phone.webp){ .trik-mob-img }

=== "TrikdisConfig"

    **Pestaña "Festivos"**
    {: .trik-tab-title }

    <img alt="TrikdisConfig, Opciones de sistema, pestaña Festivos. En las cuatro filas visibles, Habilitar está marcado, Fecha de inicio y Fecha de finalización muestran 01.01.2000, y Grupo 1 a Grupo 4 están desmarcados." src="./image56.webp" style="width:7.086614173228346in;height:1.736220472440945in" />

- **Habilitar** –marca esta casilla para habilitar los festivos.

- **Fecha de inicio** –establece la fecha de inicio de los festivos.

- **Fecha de finalización** – establece la fecha de finalización de los festivos. Si los festivos duran solo un día, esta fecha debe coincidir con la **Fecha de inicio**.

- <span class="trik-term"><span class="trik-term-app"><strong>Grupo</strong></span><span class="trik-term-tc"><span class="trik-term-note"> (TrikdisConfig: </span><strong>Grupo 1, Grupo 2, Grupo 3, Grupo 4</strong><span class="trik-term-note">)</span></span></span> – combinar los festivos en grupos.

**Problemas del sistema**

=== "Protegus app"

    Abre **Opciones del sistema → Problemas del sistema** y activa **Restringir ARM** en los fallos que deban impedir el armado.

    ![Aplicación Protegus, «Opciones del sistema → Problemas del sistema»: 13 fallos, de «Falla de AC» a «Fallo de antienmascaramiento», cada uno con el interruptor Restringir ARM, todos desactivados.](./protegus-app/sp3-systemoptions-troubles-phone.webp){ .trik-mob-img }

=== "TrikdisConfig"

    **Pestaña "Problemas del sistema"**
    {: .trik-tab-title }

    <img alt="TrikdisConfig, ventana «Opciones de sistema», pestaña «Problemas del sistema». La tabla enumera los fallos desde «Fallo de AC» hasta «Fallo Antimasking»; todas las casillas «Restringir ARM» están desmarcadas." src="./image57.webp" style="width:7.086614173228346in;height:2.984251968503937in" />

Si se marca al menos un campo de falla interna del panel de control, entonces el panel de control no podrá armarse si esta falla está presente.

**Acceso**

=== "Protegus app"

    Abre **Opciones del sistema → Acceso**.

    ![Aplicación Protegus, «Opciones del sistema → Acceso»: Código de administrador, SMS código y Código de instalador con los códigos ocultos; Permisos de instalador: Puede cambiar Nº de cuenta. activado; Configuración de área y todos los menús, de usuarios a eventos del sistema, en Editable.](./protegus-app/sp3-systemoptions-access-phone.webp){ .trik-mob-img }

    El ajuste **Puede cambiar Nº de cuenta** es un interruptor; en **Configuración de área** y en cada menú se elige **Editable**, **Visible** u **Oculto**. **Código de administrador** y **SMS código** solo los ve el administrador. El permiso del instalador para cambiar los ajustes de la tarjeta SIM se configura solo con TrikdisConfig.

=== "TrikdisConfig"

    **Pestaña "Acceso"**
    {: .trik-tab-title }

    <img alt="TrikdisConfig, Opciones de sistema, pestaña Acceso. Códigos de acceso muestra Código de administrador: 123456, Contraseña SMS y Código de instalador. En Permisos de instalador, Objeto ID y Tarjeta SIM están marcados; Configuración de área y los menús visibles están en Editable." src="./image58.webp" style="width:7.086614173228346in;height:3.1102362204724407in" />

**Grupo de configuración "Códigos de acceso"**

- **Código de administrador** – *(código predeterminado: 123456)* proporciona acceso total a la configuración (el código debe ser de 6 símbolos de longitud; puede consistir en letras latinas y/o números).

- <span class="trik-term"><span class="trik-term-app"><strong>SMS código</strong></span><span class="trik-term-tc"><span class="trik-term-note"> (TrikdisConfig: </span><strong>Contraseña SMS</strong><span class="trik-term-note">)</span></span></span> – *(contraseña predeterminada: 123456)* se utiliza para controlar el sistema de forma segura vía mensajes SMS. Por razones de seguridad, modifícala a una contraseña de 6 símbolos que solamente usted conozca.

- **Código de instalador** – *(código predeterminado: 654321)* da acceso a instaladores para configurar el sistema. Por razones de seguridad, cámbialo por un código de 6 símbolos que solamente usted conozca.

!!! note
    Si se establece el *código de administrador* predeterminado (123456),
    después de presionar **Leer [F4]**, el programa inmediatamente
    mostrará los parámetros operativos actuales del dispositivo sin
    solicitar el código.
**Grupo de configuración "Permisos de instalador"**

- Especifica qué puede cambiar el instalador: el número de cuenta – <span class="trik-term"><span class="trik-term-app"><strong>Puede cambiar Nº de cuenta</strong></span><span class="trik-term-tc"><span class="trik-term-note"> (TrikdisConfig: </span><strong>Objeto ID</strong><span class="trik-term-note">)</span></span></span>; los ajustes de la tarjeta SIM – **Tarjeta SIM** (*solo en TrikdisConfig*); la configuración de área y cada menú, que pueden ser editables, solo visibles u ocultos.

### Ventana "Informes a CRA" 

**Informes**

=== "Protegus app"

    Abre **Informes al CRA → Informes**. Cada canal se activa con el interruptor **Activado**. El grupo **Canal de respaldo** aparece al activar el canal principal, y **Canal de respaldo paralelo**, al activar el paralelo.

    <span class="trik-mob-pair">
    <span class="trik-mob-pair__item"><img class="trik-mob-img" alt="Aplicación Protegus, «Informes al CRA → Informes», parte superior: tarjeta del panel; Canal principal activado, Tipo de comunicación TCP/IP, Dominio o IP receiver.example.com, Puerto 55555, Protocolo SIA DC-09_2012, SIA DCS activado, Habilitar encriptación activado, Clave de encriptación oculta y La clave es HEX desactivado." src="./protegus-app/sp3-reporting-1-phone.webp" /><span class="trik-mob-pair__caption">Canal principal</span></span>
    <span class="trik-mob-pair__item"><img class="trik-mob-img" alt="Aplicación Protegus, «Informes al CRA → Informes», parte inferior: Canal de respaldo y Canal paralelo, los dos desactivados, Puerto 0, Protocolo TRK y Clave de encriptación oculta." src="./protegus-app/sp3-reporting-2-phone.webp" /><span class="trik-mob-pair__caption">Canales de respaldo y paralelo</span></span>
    </span>

    - **Tipo de comunicación**: TCP/IP o UDP/IP; con el protocolo TL150, solo UDP/IP.
    - **Protocolo**: TRK, SIA DC-09_2012, SIA DC-09_2007, SIA DC-09_IPcom y, a partir del firmware 1.14, TL150.
    - Con TRK, **Clave de encriptación** tiene 6 caracteres. Con los demás protocolos, la aplicación muestra **Habilitar encriptación**, **Clave de encriptación** y **La clave es HEX**: con la encriptación activada, la clave tiene 16 caracteres, o 32 caracteres hexadecimales si **La clave es HEX** está activado. Una clave más corta se completa con ceros.
    - **SIA DCS** aparece con los protocolos SIA DC-09. Si está activado, el panel envía a la CRA mensajes SIA, para lo que se necesita un receptor SIA o IPcom.

    Los informes a la CRA por SMS y los números de teléfono del segundo canal de respaldo se configuran solo con TrikdisConfig.

=== "TrikdisConfig"

    **Pestaña "Informes"**
    {: .trik-tab-title }

    <img alt="TrikdisConfig, Informes a CRA, pestaña Informes. Canal principal y Canal de respaldo tienen Tipo de comunicación Deshabilitado; Canal paralelo y Canal paralelo de reserva tienen TCP/IP. Los cuatro muestran Protocolo TRK, Puerto 0 y los campos Dominio o IP, Número de teléfono y Clave de encriptación." src="./image59.webp" style="width:7.086614173228346in;height:3.838582677165354in" />

El panel de control envía mensajes a la estación central de monitoreo a través de Internet (IP) o mensajes SMS.

Los mensajes se pueden enviar a través de múltiples canales de comunicación. Los canales de comunicación principal y paralelo pueden funcionar en paralelo, por lo que la central puede enviar eventos a dos receptores al mismo tiempo. Se puede asignar un canal de comunicación de respaldo tanto al canal principal como al paralelo, que se utilizará en caso de una pérdida de comunicación en el canal principal o en el paralelo.

Con el protocolo **TRK**, la comunicación está cifrada y protegida por una contraseña, y se necesita un receptor TRIKDIS para recibir los eventos y pasarlos al software de monitoreo.

- **Para conectarse a través de IP** – receptor de software IPcom Windows/Linux, receptor IP/SMS de hardware RL14 o receptor multicanal RM14.

- **Para recibir mensajes SMS** – receptor IP/SMS de hardware RL14, receptor multicanal RM14 o receptor SMS GM14.

La comunicación por SMS es particularmente útil como canal de respaldo, porque funciona aun cuando no hay conexión de internet móvil. No recomendamos el SMS como canal primario.

**Grupos de configuración "Canal principal" y "Canal de respaldo"**

- **Tipo de comunicación** – elige un protocolo para comunicarse con el receptor (TCP/IP, UDP/IP; SMS solo en TrikdisConfig).

- **Dominio o IP** – ingresa el dominio o la dirección IP del receptor.

- **Puerto** –ingresa el número de puerto de red del receptor.

- **Protocolo** – **TRK** para transferencia de datos utilizando receptores Trikdis, **SIA DC-09** para receptores IP capaces de recibir informes de eventos transmitidos en protocolos SIA DC-09.

- **Número de teléfono** – (solo para mensajes SMS) ingresa el número de teléfono de un receptor TRIKDIS SMS. El número de teléfono debe comenzar con el código internacional del país (por ejemplo, 370xxxxxxxx). *Solo en TrikdisConfig.*

- **Clave de encriptación** – con **TRK**, una clave de 6 dígitos que debe coincidir con la clave de encriptación del receptor CRA.

Si se establecen los parámetros para el canal paralelo (parallel channel), los informes se enviarán utilizando ambos canales simultáneamente. Ambos canales no se pueden configurar para el mismo receptor.

**Grupos de configuración "Canal de respaldo 2" y "Canal paralelo de reserva 2"** *Solo en TrikdisConfig.*

Los mensajes SMS de respaldo se envían cuando los informes no se pueden transmitir por el canal principal, ni por el paralelo, ni por los canales de respaldo. Es especialmente útil porque funciona aun cuando no hay conexión IP en la red móvil del operador.

Este canal solo funciona cuando el primer canal y su canal de respaldo están configurados en modo IP.

Las notificaciones SMS se envían al receptor SMS de la CRA: 1) inmediatamente después de que el panel empiece a funcionar por primera vez; y 2) si se interrumpe la conexión TCP/IP o UDP/IP en el primer canal y en su canal de respaldo.

- **Número de teléfono** – (solo para mensajes SMS) ingresa el número de teléfono de un receptor TRIKDIS SMS. El número de teléfono debe comenzar con el código internacional del país (por ejemplo, 370xxxxxxxx).

**Ajustes de los informes**

=== "Protegus app"

    Abre **Informes al CRA → Ajustes**.

    <span class="trik-mob-pair">
    <span class="trik-mob-pair__item"><img class="trik-mob-img" alt="Aplicación Protegus, «Informes al CRA → Ajustes», parte superior: tarjeta del panel; grupo «Ajustes» con Regresar a Primario después 5 min, Ping de IP habilitado activado, Período de Ping por IP 60 s, Informes de copia de seguridad después 3 intentos, DNS1 8.8.8.8, DNS2 1.1.1.1, Nº de cuenta en SIA DC-09 0001, Nº de receptor SIA DC-09 1, Nº de línea SIA DC-09 1 y Hora local en SIA desactivada." src="./protegus-app/sp3-reporting-settings-1-phone.webp" /><span class="trik-mob-pair__caption">Ajustes</span></span>
    <span class="trik-mob-pair__item"><img class="trik-mob-img" alt="Aplicación Protegus, «Informes al CRA → Ajustes», parte inferior: Modo de informe: para CRA y Protegus2, Tipo principal WiFi, Backup type SIM y Backup type 2 desactivado; Radio T16 (RS485) desactivado; Volver a principal (ambos canales) 10 min; Parámetros de la red WiFi: WiFi SSID nombre Sample-WiFi, contraseña, DHCP modo activado, IP estática, Máscara de subred y Puerta de enlace predeterminada 0.0.0.0." src="./protegus-app/sp3-reporting-settings-2-phone.webp" /><span class="trik-mob-pair__caption">Modo de informe, Parámetros de la red WiFi</span></span>
    </span>

    El envío de PING se activa con el interruptor **Ping de IP habilitado**. Lo que se puede elegir en **Modo de informe** depende de la revisión del panel:

    - 10 y 20: no hay SIM.
    - 3E y 3L: **LAN (ethernet)** en lugar de SIM; 3E no tiene **LAN (RS485)** y 3L no tiene WiFi.
    - 4 y 6: **LAN (ethernet)** en lugar de WiFi.

    El nombre y la contraseña de la red WiFi están en el grupo **Parámetros de la red WiFi**, junto con los ajustes de DHCP e IP (revisiones que empiezan por 1, 2, 3E o 5). En las revisiones que empiezan por 3E, 3L, 4 o 6 hay un grupo **Parámetros LAN** con los ajustes de DHCP e IP de la red cableada y, en el grupo **Ajustes**, el interruptor **Indicación de problema de LAN**. Con él activado, un LED de la placa del panel indica los problemas de la red LAN. El evento de problema de LAN se envía aunque esté desactivado. El período de PING por SMS y los parámetros SIM no están en la aplicación.

=== "TrikdisConfig"

    **Pestaña "Ajustes"**
    {: .trik-tab-title }

    <img alt="TrikdisConfig, ventana Informes a CRA, pestaña Ajustes. En Configuraciones, Regresar al Primario después: 5 min; Periodo de Ping por IP: 60 s, activado; Ir al canal de reserva después de: 3 intentos; DNS1: 8.8.8.8; DNS2: 1.1.1.1. En Modo de informe, CRA y Protegus usan WiFi como tipo principal y SIM como reserva. En la red del comunicador, DHCP modo está activado y se muestran los campos de nombre y contraseña WiFi." src="./image60.webp" style="width:7.086614173228346in;height:3.8818897637795278in" />

<strong>Grupo de configuración "</strong><span class="trik-term"><span class="trik-term-app"><strong>Ajustes</strong></span><span class="trik-term-tc"><span class="trik-term-note"> (TrikdisConfig: </span><strong>Configuraciones</strong><span class="trik-term-note">)</span></span></span><strong>"</strong>

- **Regresar al Primario después** – período de tiempo después del cual el „FLEXi“ SP3 intentará recuperar la conexión por el canal principal si estaba usando un canal de respaldo, en minutos.

- **Período de Ping por IP** – período para enviar señales PING para verificar la conexión IP (datos móviles, WiFi o Ethernet), en segundos. Para habilitar estas señales, marca la casilla.

- **SMS Ping período** – período para enviar señales PING para verificar la conectividad en el canal SMS, en minutos. Para habilitar estas señales, marca la casilla. *Solo en TrikdisConfig.*

- <span class="trik-term"><span class="trik-term-app"><strong>Informes de copia de seguridad después</strong></span><span class="trik-term-tc"><span class="trik-term-note"> (TrikdisConfig: </span><strong>Ir al canal de reserva después de</strong><span class="trik-term-note">)</span></span></span> – ingresa cuántos intentos fallidos de enviar mensajes utilizando el canal primario deben pasar antes de cambiar al *canal de* *respaldo*.

- **DNS1, DNS2** – direcciones del servidor DNS.

- <span class="trik-term"><span class="trik-term-app"><strong>Nº de cuenta en SIA DC-09</strong></span><span class="trik-term-tc"><span class="trik-term-note"> (TrikdisConfig: </span><strong>ID de objeto en SIA DC-09</strong><span class="trik-term-note">)</span></span></span> – especifica el número de objeto.

- **Núm. de receptor SIA DC-09** – especifica el número del receptor.

- **Núm. de línea SIA DC-09** – especifica el número de línea.

- **Hora local en SIA -** marque la casilla para indicar la hora configurada en el módulo en los mensajes enviados a la estación de monitoreo.

!!! warning "Importante"
    Independientemente de la configuración de IP, asegúrese de que las
    direcciones DNS coincidan con las admitidas por su ISP.
**Grupo de configuración "Modo de informe"**

Se establece el orden preferido de envío de mensajes a través de los canales CRA y al Protegus2. Los tipos de canales de comunicación se establecen en orden. Si no es posible establecer una conexión a través del canal de comunicación principal, se realiza la transición al canal de comunicación de respaldo, etc. Si el tipo de conexión de respaldo logró transmitir el mensaje al CRA, se intentará el tipo de conexión <span class="trik-term"><span class="trik-term-app"><strong>Volver a principal (ambos canales)</strong></span><span class="trik-term-tc"><span class="trik-term-note"> (TrikdisConfig: </span><strong>Regresar a principal</strong><span class="trik-term-note">)</span></span></span> después del intervalo de tiempo especificado.

- **Tipo principal** – selecciona un tipo de conexión (SIM, WiFi, <span class="trik-term"><span class="trik-term-app"><strong>LAN (RS485)</strong></span><span class="trik-term-tc"><span class="trik-term-note"> (TrikdisConfig: </span><strong>LAN (E485)</strong><span class="trik-term-note">)</span></span></span>) con el receptor CRA y Protegus2.

- <span class="trik-term"><span class="trik-term-app"><strong>Backup type</strong></span><span class="trik-term-tc"><span class="trik-term-note"> (TrikdisConfig: </span><strong>Tipo de reserva</strong><span class="trik-term-note">)</span></span></span> – selecciona un tipo de conexión (SIM, WiFi, <span class="trik-term"><span class="trik-term-app"><strong>LAN (RS485)</strong></span><span class="trik-term-tc"><span class="trik-term-note"> (TrikdisConfig: </span><strong>LAN (E485)</strong><span class="trik-term-note">)</span></span></span>) con el receptor CRA y Protegus2.

- <span class="trik-term"><span class="trik-term-app"><strong>Backup type 2</strong></span><span class="trik-term-tc"><span class="trik-term-note"> (TrikdisConfig: </span><strong>Tipo de reserva 2</strong><span class="trik-term-note">)</span></span></span> – seleccione un tipo de conexión (SIM, WiFi, <span class="trik-term"><span class="trik-term-app"><strong>LAN (RS485)</strong></span><span class="trik-term-tc"><span class="trik-term-note"> (TrikdisConfig: </span><strong>LAN (E485)</strong><span class="trik-term-note">)</span></span></span>) con el receptor CRA y Protegus2.

- <span class="trik-term"><span class="trik-term-app"><strong>Radio T16 (RS485)</strong></span><span class="trik-term-tc"><span class="trik-term-note"> (TrikdisConfig: </span><strong>Radio T16/SF485</strong><span class="trik-term-note">)</span></span></span> – marca esta casilla si el transmisor T16 se utilizará para transmitir información. El transmisor T16 funciona como un canal de conectividad de respaldo si se utiliza al menos uno de los otros métodos de conexión (SIM, WiFi, <span class="trik-term"><span class="trik-term-app"><strong>LAN (RS485)</strong></span><span class="trik-term-tc"><span class="trik-term-note"> (TrikdisConfig: </span><strong>LAN (E485)</strong><span class="trik-term-note">)</span></span></span>). Si no existen otros métodos de conexión, será el principal. El *T16* solo se puede usar para enviar informes al CRA.
- <span class="trik-term"><span class="trik-term-app"><strong>Volver a principal (ambos canales)</strong></span><span class="trik-term-tc"><span class="trik-term-note"> (TrikdisConfig: </span><strong>Regresar a principal (ambos canales)</strong><span class="trik-term-note">)</span></span></span> – período de tiempo después del cual el „FLEXi“ SP3 intentará recuperar la conexión por el canal principal si estaba usando un canal de respaldo, en minutos.

<strong>Grupo de configuración "</strong><span class="trik-term"><span class="trik-term-app"><strong>Parámetros de la red WiFi</strong></span><span class="trik-term-tc"><span class="trik-term-note"> (TrikdisConfig: </span><strong>Configuración de la red del comunicador</strong><span class="trik-term-note">)</span></span></span><strong>"</strong>

- **DHCP modo** – modo para registrarse en la red WiFi (manual o automático). Marca la casilla y el panel de control del „FLEXi“ SP3 leerá automáticamente la configuración de red (máscara de subred, puerta de enlace) y se le asignará automáticamente una dirección IP (modo de registro automático).

- **IP** **estática** – dirección IP estática para el modo de registro manual.

- **Máscara de subred** – máscara de subred para el modo de registro manual.

- <span class="trik-term"><span class="trik-term-app"><strong>Puerta de enlace predeterminada</strong></span><span class="trik-term-tc"><span class="trik-term-note"> (TrikdisConfig: </span><strong>Por defecto gateway</strong><span class="trik-term-note">)</span></span></span> – puerta de enlace para el modo de registro manual.

- **WiFi SSID nombre** – nombre de la red WiFi (a la que se conectará el panel de control „FLEXi“ SP3).

- **WiFi SSID contraseña** – contraseña de red WiFi.

**Grupo de configuración "Parámetros SIM"** *Solo en TrikdisConfig.*

- **Desactivar la indicación de la ausencia de una tarjeta SIM** – cuando se marca la casilla, el panel de control „FLEXi“ SP3 no mostrará una indicación de que no hay una tarjeta SIM insertada. Márcala cuando el panel de control funcione sin tarjeta SIM.

- **Utilice marcado y SMS cuando trabaje a través del módulo de Internet** – marcar esta casilla permitirá controlar el panel mediante llamadas telefónicas y mensajes SMS. Si la casilla no está marcada y hay una red WiFi disponible, no se utilizarán SMS ni llamadas telefónicas. Si la casilla no está marcada y no hay red WiFi, el „FLEXi“ SP3 aún podrá controlarse mediante llamadas telefónicas y mensajes SMS. El *„FLEXi“ SP3* enviará mensajes SMS al usuario.

- **Desactiva el uso de datos móviles de la tarjeta SIM** – marcar esta casilla desactivará el uso de los datos móviles de la tarjeta SIM. Los datos solo se enviarán mediante WiFi. Si una red WiFi no está disponible, el „FLEXi“ SP3 almacenará datos en la memoria. Cuando se restaure la red WiFi, el „FLEXi“ SP3 enviará datos mediante WiFi.

<a id="Users_window"></a>
### Ventana "Usuarios y Reportes"

**Usuarios**

=== "Protegus app"

    Abre **Usuario &amp; Informes → Usuarios** y toca un usuario. Los usuarios del 1 al 8 llevan una **A** en la lista: solo ellos reciben avisos por SMS y llamada, por eso solo ellos tienen el ajuste **Redireccionar mensajes SMS de remitentes desconocidos**.

    ![Aplicación Protegus, «Usuario & Informes → Usuarios»: en la lista, 1A John Smith, 2A Emma Jones, 3A Cleaner, de 4A a 8A vacíos sobre fondo gris y, después, los usuarios 9 a 13 vacíos.](./protegus-app/sp3-users-phone.webp){ .trik-mob-img }

    ![Aplicación Protegus, usuario John Smith con el botón Borrar: Nombre John Smith, Número de teléfono +447700900123, Correo electrónico john.smith@example.com, Código del teclado oculto, Código de Tag 000000000000, Puede controlar áreas 1,2; activados Puede armar el sistema, Puede desarmar el sistema, Puede controlar remotamente PGM y Usuario recibe mensajes de respuesta del módulo; abajo, Redireccionar mensajes SMS de remitentes desconocidos.](./protegus-app/sp3-user-phone.webp){ .trik-mob-img }

    **Nombre** admite hasta 18 caracteres y **Código de Tag**, hasta 12 caracteres hexadecimales. **Código del teclado** tiene 4 dígitos, o 6 si el firmware es 1.24 o posterior y **Código de usuario de 6 dígitos** está activado en **Módulos → Teclados**. Si otro usuario ya tiene ese correo electrónico, la aplicación avisa.

    El botón **Borrar** elimina el nombre, el teléfono, el correo electrónico, los códigos de teclado y de llave y las áreas del usuario, y desactiva **Puede armar el sistema**, **Puede desarmar el sistema** y **Puede controlar remotamente PGM**. **Usuario recibe mensajes de respuesta del módulo** y **Redireccionar mensajes SMS de remitentes desconocidos** se quedan como estaban: compruébalos cuando pongas a otra persona en el mismo lugar.

=== "TrikdisConfig"

    **Pestaña "Usuarios"**
    {: .trik-tab-title }

    <img alt="TrikdisConfig, ventana «Usuarios y Reportes», pestaña «Usuarios». La tabla «Usuarios y reportes al usuario» contiene los campos «Nombre», «Núm. de teléfono», «Correo electrónico», «Código», «Tag código» y «Áreas», seguidos de casillas de opciones de reporte." src="./image61.webp" style="width:7.086614173228346in;height:1.7480314960629921in" />

**Grupo de configuración "Usuarios y reportes al usuario"**

- **Nombre** – del usuario. Estos nombres se utilizarán en mensajes SMS de eventos.

- <span class="trik-term"><span class="trik-term-app"><strong>Número de teléfono</strong></span><span class="trik-term-tc"><span class="trik-term-note"> (TrikdisConfig: </span><strong>Núm. de teléfono</strong><span class="trik-term-note">)</span></span></span> – el número de teléfono del usuario que se utilizará para controlar el sistema de alarma de forma remota y recibirá mensajes SMS. Los números deben comenzar con el código internacional del país. Los primeros 8 números de teléfono recibirán informes utilizando mensajes y llamadas telefónicas.

- **Correo electrónico** – ingresa el correo electrónico del usuario, así el usuario será invitado a Protegus2 para controlar el sistema.

- <span class="trik-term"><span class="trik-term-app"><strong>Código del teclado</strong></span><span class="trik-term-tc"><span class="trik-term-note"> (TrikdisConfig: </span><strong>Código</strong><span class="trik-term-note">)</span></span></span> – el código asignado al usuario para activar y desactivar el sistema de alarma.

- <span class="trik-term"><span class="trik-term-app"><strong>Código de Tag</strong></span><span class="trik-term-tc"><span class="trik-term-note"> (TrikdisConfig: </span><strong>Tag código</strong><span class="trik-term-note">)</span></span></span> – ingresa el número de identificación de una tarjeta RFID, un mando RFID o una llave electrónica iButton.

- <span class="trik-term"><span class="trik-term-app"><strong>Puede controlar áreas</strong></span><span class="trik-term-tc"><span class="trik-term-note"> (TrikdisConfig: </span><strong>Áreas</strong><span class="trik-term-note">)</span></span></span> – las áreas que el usuario específico puede controlar.

- <span class="trik-term"><span class="trik-term-app"><strong>Puede armar el sistema</strong></span><span class="trik-term-tc"><span class="trik-term-note"> (TrikdisConfig: </span><strong>A</strong><span class="trik-term-note">)</span></span></span> – marca la casilla si deseas permitir al usuario ACTIVAR la alarma.

- <span class="trik-term"><span class="trik-term-app"><strong>Puede desarmar el sistema</strong></span><span class="trik-term-tc"><span class="trik-term-note"> (TrikdisConfig: </span><strong>D</strong><span class="trik-term-note">)</span></span></span> – marque la casilla si deseas permitir que el usuario DESACTIVE la alarma.

- <span class="trik-term"><span class="trik-term-app"><strong>Puede controlar remotamente PGM</strong></span><span class="trik-term-tc"><span class="trik-term-note"> (TrikdisConfig: </span><strong>PGM</strong><span class="trik-term-note">)</span></span></span> – si la casilla está marcada, el usuario puede llamar al „FLEXi“ SP3 y activar o desactivar las salidas OUT deseadas con tonos DTMF.

- <span class="trik-term"><span class="trik-term-app"><strong>Usuario recibe mensajes de respuesta del módulo</strong></span><span class="trik-term-tc"><span class="trik-term-note"> (TrikdisConfig: </span><strong>ACK</strong><span class="trik-term-note">)</span></span></span> – si la casilla está marcada, el „FLEXi“ SP3 enviará al usuario mensajes SMS con **texto de respuesta SMS** sobre la finalización de los comandos recibidos.

- <span class="trik-term"><span class="trik-term-app"><strong>Redireccionar mensajes SMS de remitentes desconocidos</strong></span><span class="trik-term-tc"><span class="trik-term-note"> (TrikdisConfig: </span><strong>FWD</strong><span class="trik-term-note">)</span></span></span> – si la casilla está marcada, los mensajes SMS recibidos de no-usuarios del sistema (por ejemplo, saldo de la cuenta de la tarjeta SIM, mensajes promocionales aleatorios, etc.) se reenviarán al usuario.

#### Vinculación de llaves RFID (tarjetas)

=== "Protegus app"

    Abre **Usuario &amp; Informes → Usuarios**, toca un usuario, escribe el número ID de la llave (tarjeta) RFID en **Código de Tag** y toca **Ajustes avanzados → Escribir**.

=== "TrikdisConfig"

    Puedes agregar llaves (tarjetas) RFID ingresando sus números ID en el campo Tag código en *TrikdisConfig*. Haz clic en el botón Escribir [F5] para escribir la lista de llaves (tarjetas) RFID en el panel de control.

--8<-- "es/faq/index.md:sp3-wiegand-reader-door-output"

<img alt="Tarjeta RFID con su número ID impreso delineado en rojo cerca del borde inferior." src="./image62.webp" style="width:2.3833377077865268in;height:1.5166699475065617in" />

#### Vinculación de llaves electrónicas (iButton)

Vinculación de llaves electrónicas con el lector TM17.

1.  Si la lista **Tag código** está vacía, la primera llave se debe escribir en la primera línea de la lista y se convierte en la **llave maestra**.

2.  Para activar el modo de vinculación de la llave de contacto, mantén presionada la **llave maestra** contra el "ojo" del lector de llaves durante al menos 10 segundos. Cuando el modo de vinculación está activado, el indicador LED *State* del lector de llaves TM17 comenzará a parpadear en verde.

3.  Para vincular las llaves de usuario, sostenlas contra el "ojo" del lector de llaves una por una. 3 señales sonoras del lector indicarán que la llave ha sido vinculada al sistema.

4.  Cuando termines de vincular las llaves electrónicas (iButton) del usuario, mantén presionada la **llave maestra** contra el lector de llaves para desactivar el modo de vinculación. Cuando el modo de vinculación está apagado, el indicador LED *State* del lector de llaves TM17 dejará de parpadear.

5.  Para eliminar todas las llaves (incluyendo la llave maestra), sostén la **llave maestra** contra el lector durante al menos 20 segundos.

Vinculación de llaves electrónicas con el lector CZ-Dallas.

1.  Si la lista **Tag código** está vacía, la primera llave se debe escribir en la primera línea de la lista y se convierte en la **llave maestra**.

2.  Para activar el modo de vinculación de la llave de contacto, mantén presionada la **llave maestra** contra el "ojo" del lector de llaves durante al menos 10 segundos.

3.  Para vincular las llaves de cada usuario, sostenlas contra el "ojo" del lector de llaves una por una.

4.  Cuando termines de vincular las llaves electrónicas (iButton) del usuario, mantén presionada la **llave maestra** contra el lector para desactivar el modo de vinculación.

5.  Para eliminar todas las llaves (incluyendo la llave maestra), sostén la **llave maestra** contra el lector durante al menos 20 segundos.

!!! warning "Importante"
    El propósito de la llave maestra es vincular otras llaves
    electrónicas. Si utilizas la llave maestra para los comandos
    ACTIVAR/DESACTIVAR, su ejecución tendrá un retraso.

**Protegus2**

=== "Protegus app"

    Abre **Usuario &amp; Informes → Protegus2**.

    ![Aplicación Protegus, «Usuario & Informes → Protegus2»: Habilitar el servicio en la nube Protegus2 activado, Habilitar informes paralelos activado y Protegus2 código de acceso a la nube oculto.](./protegus-app/sp3-users-cloud-phone.webp){ .trik-mob-img }

=== "TrikdisConfig"

    **Pestaña "Protegus"**
    {: .trik-tab-title }

    <img alt="TrikdisConfig, ventana Usuarios y Reportes, pestaña Protegus. En Aplicación en la Nube están marcadas Activar conexión e Informes paralelos; Código de acceso a la Nube muestra 123456." src="./image63.webp" style="width:7.086614173228346in;height:1.7440944881889764in" />

**Grupo de configuración "Aplicación en la Nube"**

- <span class="trik-term"><span class="trik-term-app"><strong>Habilitar el servicio en la nube Protegus2</strong></span><span class="trik-term-tc"><span class="trik-term-note"> (TrikdisConfig: </span><strong>Activar conexión</strong><span class="trik-term-note">)</span></span></span> – habilita el servicio en la nube de Protegus, el „FLEXi“ SP3 podrá intercambiar datos con la aplicación Protegus2 y será posible configurar el panel de control de forma remota utilizando TrikdisConfig.

- <span class="trik-term"><span class="trik-term-app"><strong>Habilitar informes paralelos</strong></span><span class="trik-term-tc"><span class="trik-term-note"> (TrikdisConfig: </span><strong>Informes paralelos</strong><span class="trik-term-note">)</span></span></span> – marque la casilla para que los mensajes se envíen simultáneamente a través del canal principal (al CRA) y a Protegus2.

- <span class="trik-term"><span class="trik-term-app"><strong>Protegus2 código de acceso a la nube</strong></span><span class="trik-term-tc"><span class="trik-term-note"> (TrikdisConfig: </span><strong>Código de acceso a la Nube</strong><span class="trik-term-note">)</span></span></span> – código de 6 dígitos para conectarse con Protegus2 (por defecto: 123456).

**Textos de respuesta SMS**

=== "Protegus app"

    Abre **Usuario &amp; Informes → Textos de respuesta SMS** y toca la respuesta cuyo texto quieras cambiar.

    ![Aplicación Protegus, «Usuario & Informes → Textos de respuesta SMS»: Comando hecho, Command done; Contraseña incorrecta, Wrong password; Comando equivocado, Wrong command; Datos erróneos, Wrong data.](./protegus-app/sp3-users-sms-phone.webp){ .trik-mob-img }

    La aplicación solo tiene estas cuatro respuestas. Los textos sobre el estado de las zonas y salidas se cambian solo con TrikdisConfig.

=== "TrikdisConfig"

    **Pestaña "SMS Textos de respuesta"**
    {: .trik-tab-title }

    <img alt="TrikdisConfig, ventana Usuarios y Reportes, pestaña SMS textos de respuesta. La tabla Texto de respuesta SMS permite editar la columna Texto de SMS para respuestas como Comando ejecutado, Contraseña errónea, Alarma de zona y Salida ON." src="./image64.webp" style="width:7.086614173228346in;height:2.4606299212598426in" />

**Grupo de configuración "Textos de respuesta SMS"**

- Los textos de las respuestas a los comandos enviados por SMS se pueden personalizar (en TrikdisConfig, en la columna **Texto de SMS**). Las respuestas <span class="trik-term"><span class="trik-term-app"><strong>Comando hecho / Contraseña incorrecta / Datos erróneos / Comando equivocado</strong></span><span class="trik-term-tc"><span class="trik-term-note"> (TrikdisConfig: </span><strong>Comando ejecutado / Contraseña errónea / Datos incorrectos / Comando erróneo</strong><span class="trik-term-note">)</span></span></span> están en la aplicación y en TrikdisConfig; **Alarma de zona**, **Restauración de zona**, **Salida ON** y **Salida OFF** se cambian *solo en TrikdisConfig*.

### Ventana "Módulos" 

**Teclados**

=== "Protegus app"

    Abre **Módulos → Teclados**. Arriba está el grupo **Configuración del teclado** y debajo, la lista **Teclados** con los teclados que ha encontrado el panel, su tipo y su número de serie. Toca un teclado para elegir las áreas que controla o para quitarlo con **Borrar**.

    <span class="trik-mob-pair">
    <span class="trik-mob-pair__item"><img class="trik-mob-img" alt="Aplicación Protegus, «Módulos → Teclados», parte superior: tarjeta del panel; Configuración del teclado: Tipo de teclado Paradox/Protegus, Wiegand adicional en 1IO/2IO desactivado, Duress tipo de código 0 en lugar del primer dígito, Rapido ARM activado, Códigos incorrectos hasta que se bloqueo 3, Temporizador del bloque 1 min, Tipo alarma de pánico, Tipo alarma médica y Tipo alarma de incendio en Silencioso, Lector de bajo voltaje (1IO/2IO) desactivado y en gris, Usar huella digital, No cambies el juego de caracteres y Pitido de entrada personalizado desactivados." src="./protegus-app/sp3-keypads-1-phone.webp" /><span class="trik-mob-pair__caption">Configuración del teclado</span></span>
    <span class="trik-mob-pair__item"><img class="trik-mob-img" alt="Aplicación Protegus, «Módulos → Teclados», parte inferior: en la lista, el teclado FLEXi LCD Button 52001A3C y siete lugares vacíos 00000000." src="./protegus-app/sp3-keypads-2-phone.webp" /><span class="trik-mob-pair__caption">Lista de teclados</span></span>
    </span>

    ![Aplicación Protegus, teclado FLEXi LCD Button con el botón Borrar: Serie 52001A3C, Area 1 y Area 2 activadas, de Area 3 a Area 8 desactivadas y el botón Ok.](./protegus-app/sp3-keypad-phone.webp){ .trik-mob-img }

    En la aplicación se puede elegir entre estos tipos de teclado: **Desactivado**, **Paradox/Protegus**, **Lector Wiegand** y **Crow CR Icon/LCD (ST)**. Crow no se ofrece cuando la revisión termina en 4 y el firmware es 1.18 o posterior. Los interruptores de áreas de un teclado aparecen con el tipo Crow y, si la revisión termina en 4 y el firmware es 1.19 o posterior, en los teclados cuyo número de serie empieza por 52, 51, 1E o 1D.

    **Código de usuario de 6 dígitos** funciona a partir del firmware 1.24; **Lector de bajo voltaje (1IO/2IO)**, **Usar huella digital** y **No cambies el juego de caracteres**, a partir del 1.15; **Pitido de entrada personalizado**, a partir del 1.17. **Lector de bajo voltaje (1IO/2IO)** solo se puede cambiar con **Wiegand adicional en 1IO/2IO** activado.

=== "TrikdisConfig"

    **Pestaña "Teclados"**
    {: .trik-tab-title }

    <img alt="TrikdisConfig, ventana Módulos, pestaña Teclados. La tabla muestra ocho filas con ID, Serial, Tipo de teclado, Áreas y Eliminar. A la derecha, Parámetros del teclado muestra un tipo cuyo texto visible comienza «Paradox/Proteg…», Rápido ARM activado, 3 códigos incorrectos hasta el bloqueo y Temporizador de bloqueo de 1 min." src="./image65.webp" style="width:7.086614173228346in;height:3.688976377952756in" />

- <span class="trik-term"><span class="trik-term-app"><strong>Serie</strong></span><span class="trik-term-tc"><span class="trik-term-note"> (TrikdisConfig: </span><strong>Serial</strong><span class="trik-term-note">)</span></span></span> – el número de serie del teclado detectado automáticamente por el panel de control. Para eliminar un teclado, usa el botón <span class="trik-term"><span class="trik-term-app"><strong>Borrar</strong></span><span class="trik-term-tc"><span class="trik-term-note"> (TrikdisConfig: </span><strong>Eliminar</strong><span class="trik-term-note">)</span></span></span>. En TrikdisConfig también puedes ingresar ceros.

- **Tipo de teclado** – tipo de teclado, detectado automáticamente por el panel de control.

- **Áreas** - puede especificar qué áreas podrá controlar el teclado (solo válido para los siguientes teclados: FLEXi SK LCD, FLEXi SK LED, SK LCD Button, SK LED Button).

- <span class="trik-term"><span class="trik-term-app"><strong>Borrar</strong></span><span class="trik-term-tc"><span class="trik-term-note"> (TrikdisConfig: </span><strong>Eliminar</strong><span class="trik-term-note">)</span></span></span> - botón para eliminar el teclado de la lista.

<strong>Grupo de configuración "</strong><span class="trik-term"><span class="trik-term-app"><strong>Configuración del teclado</strong></span><span class="trik-term-tc"><span class="trik-term-note"> (TrikdisConfig: </span><strong>Parámetros del teclado</strong><span class="trik-term-note">)</span></span></span><strong>"</strong>

- **Tipo de teclado** – especifica el tipo de teclado (Crow CR16, Paradox LED, lector Wiegand) conectado al panel de control (terminales GRN, YEL).

- **Wiegand adicional en 1IO/2IO** – marca la casilla si se conectará un lector de tarjetas RFID adicional. Se puede conectar un lector adicional a las terminales IO1 e IO2, las cuales no se pueden usar como entradas o salidas en este caso.

- **Código de usuario de 6 dígitos** - marque esta casilla y el código de usuario introducido desde el teclado tendrá 6 dígitos. Si el código actual tenía 4 dígitos, se añadirán los dos primeros dígitos al código de usuario (1234 se convierte en 123412). Todos los códigos de usuario de 4 dígitos se modificarán según el método descrito.

- **Duress tipo de código** – elige un tipo de código de coacción. Si estás obligado a activar o desactivar el sistema de alarma e ingresar el código de coacción, el sistema activará o desactivará el sistema e inmediatamente enviará una advertencia silenciosa al CRA (estación central de monitoreo).

- **Rápido ARM** – los botones ARM, STAY, SLEEP se pueden usar para activar rápidamente el sistema de seguridad sin ingresar un código.

- **Códigos incorrectos hasta que se bloqueo** – ingresa el número de códigos incorrectos permitidos antes de bloquear el teclado.

- **Temporizador de bloqueo** – ingresa el tiempo durante el cual el teclado estará bloqueado.

- <span class="trik-term"><span class="trik-term-app"><strong>Tipo alarma de pánico</strong></span><span class="trik-term-tc"><span class="trik-term-note"> (TrikdisConfig: </span><strong>Tipo de alarma de pánico</strong><span class="trik-term-note">)</span></span></span> – especificar qué alarma (<span class="trik-term"><span class="trik-term-app"><strong>Audible / Silencioso / Desactivado</strong></span><span class="trik-term-tc"><span class="trik-term-note"> (TrikdisConfig: </span><strong>Audible / Silencio / Desactivado</strong><span class="trik-term-note">)</span></span></span>) suena cuando presiona las teclas de función **Panic Alarm** en el teclado. Cuando se configura la alarma **Audible**, los mensajes de alarma se envían a Protegus2 y a la CRA (centro de recepción de alarmas), y el panel de alarma hace sonar una alarma audible en el teclado y enciende la sirena. Cuando se configura la alarma **Silenciosa**, los mensajes de alarma se envían a Protegus2 y a la CRA, y el panel de alarma silencia las señales audibles. Si el valor se establece en **Desactivado**, los mensajes de alarma no se enviarán a Protegus2 ni a la CRA.

- <span class="trik-term"><span class="trik-term-app"><strong>Tipo alarma médica</strong></span><span class="trik-term-tc"><span class="trik-term-note"> (TrikdisConfig: </span><strong>Tipo de alarma médica</strong><span class="trik-term-note">)</span></span></span> – especificar qué alarma (<span class="trik-term"><span class="trik-term-app"><strong>Audible / Silencioso / Desactivado</strong></span><span class="trik-term-tc"><span class="trik-term-note"> (TrikdisConfig: </span><strong>Audible / Silencio / Desactivado</strong><span class="trik-term-note">)</span></span></span>) sonará cuando se presionen las teclas de función de **Alarma Médica** en el teclado. Cuando la alarma **Audible** está configurada, los mensajes de alarma se envían a Protegus2 y a la CRA, y el panel de seguridad hace sonar una alarma audible en el teclado y enciende la sirena. Cuando se establece la alarma **Silenciosa**, los mensajes de alarma se envían a Protegus2 y a la CRA, y el panel de alarma deshabilitará las señales audibles. Si el valor se establece en **Desactivado**, los mensajes de alarma no se enviarán a Protegus2 ni a la CRA.

- <span class="trik-term"><span class="trik-term-app"><strong>Tipo alarma de incendio</strong></span><span class="trik-term-tc"><span class="trik-term-note"> (TrikdisConfig: </span><strong>Tipo de alarma de incendio</strong><span class="trik-term-note">)</span></span></span> - especificar qué alarma (<span class="trik-term"><span class="trik-term-app"><strong>Audible / Silencioso / Desactivado</strong></span><span class="trik-term-tc"><span class="trik-term-note"> (TrikdisConfig: </span><strong>Audible / Silencio / Desactivado</strong><span class="trik-term-note">)</span></span></span>) sonará cuando presione las teclas de función de **Alarma de Incendio** en el teclado. Cuando la alarma **Audible** está configurada, los mensajes de alarma se envían a Protegus2 y a la CRA, y el panel de seguridad hace sonar una alarma audible en el teclado y enciende la sirena. Cuando se establece la alarma **Silenciosa**, los mensajes de alarma se envían a Protegus2 y a la CRA, y el panel de alarma deshabilitará las señales audibles. Si el valor se establece en **Desactivado**, los mensajes de alarma no se enviarán a Protegus2 ni a la CRA.

- **Lector de bajo voltaje (1IO/2IO)** – marque la casilla para cambiar el protocolo de comunicación entre el panel de control y el lector si el lector RFID conectado no funciona.

- **Usar huella digital** – marque la casilla si se conectará un lector de huellas dactilares con protocolo Wiegand 26/34.

- **No cambies el juego de caracteres** - marque la casilla para no cambiar la codificación de texto de los nombres de zonas y particiones para el teclado SK-LCD TouchPad.

- **Pitido de entrada personalizado** - marque la casilla y el pitido del teclado de retardo de entrada será intermitente.

**Módulos RS485**

=== "Protegus app"

    Abre **Módulos → RS485 módulos** y toca un módulo o, para añadir uno nuevo, una fila libre **&lt;Añadir módulo&gt;**. Con el firmware 1.23 o posterior, **Actualizar** muestra la intensidad de la señal y la tensión de alimentación de cada módulo.

    ![Aplicación Protegus, «Módulos → RS485 módulos»: botón Actualizar; RF-LORA 0A13F7, señal 92 %, 12.1 V; iO-8 expansor 0B2C51, 78 %, 12 V; E485 módulo 0C3D82, señal N/A, 12 V; y cinco filas libres para añadir módulos.](./protegus-app/sp3-rs485-phone.webp){ .trik-mob-img }

    ![Aplicación Protegus, ventana del segundo módulo: Módulo iO-8 expansor, Firmware versión 1.10, Número de serie 0B2C51, Nombre del expansor Garage y el botón Ok.](./protegus-app/sp3-rs485-module-phone.webp){ .trik-mob-img }

    Los módulos que se pueden elegir dependen de la revisión y del firmware del panel. Los comunicadores E485, SF485, RF-S8/S9 y PSTN solo se pueden añadir una vez cada uno. **Área asignada** solo aparece en el lector TM17.

=== "TrikdisConfig"

    **Pestaña "RS485 módulos"**
    {: .trik-tab-title }

    <img alt="TrikdisConfig, ventana «Módulos», pestaña «RS485 módulos». La lista desplegable «Módulo» está abierta y muestra opciones como «Expansor iO», «E485 módulo» y «RF-LORA receiver»." src="./image66.webp" style="width:7.086614173228346in;height:3.6338582677165356in" />

**Grupo de configuración "Módulos RS485"**

- **ID** – número del módulo en la lista.

- **Módulo** – elige el módulo que se está utilizando (iO, iO-WL, TM17, iO-8, RF-SH, E485, T16, SF485, iO-MO, iO-LORA, iO8-LORA, PB-LORA, REL-LORA, RF-LORA, RF-HW, RF-S8) de la lista de módulos.

- **Núm. de serie** – número de serie obligatorio, en formato hexadecimal (0–9, A–F), que aparece en las etiquetas adhesivas en la carcasa y el embalaje del módulo.

- <span class="trik-term"><span class="trik-term-app"><strong>Área asignada</strong></span><span class="trik-term-tc"><span class="trik-term-note"> (TrikdisConfig: </span><strong>Área</strong><span class="trik-term-note">)</span></span></span> – asigna el módulo a un área (el TM17 mostrará el estado del área a la que está asignado y también los estados de las zonas asignadas a la misma área).

- <span class="trik-term"><span class="trik-term-app"><strong>Nombre del expansor</strong></span><span class="trik-term-tc"><span class="trik-term-note"> (TrikdisConfig: </span><strong>Nombre</strong><span class="trik-term-note">)</span></span></span> – puedes darle un nombre al módulo.

- **Versión de firmware** – cuando el „FLEXi“ SP3 encuentra el módulo conectado se mostrará la versión de su firmware.

**Ajustes del E485**

=== "Protegus app"

    En la aplicación, los ajustes de red del E485 están en la ventana del propio comunicador: abre **Módulos → RS485 módulos** y toca **E485 módulo**.

    ![Aplicación Protegus, ventana del tercer módulo: Módulo E485 módulo, Firmware versión 1.02, Número de serie 0C3D82, Nombre del expansor E485, DHCP modo activado, IP estática, Máscara de subred y Puerta de enlace predeterminada 0.0.0.0 y el botón Ok.](./protegus-app/sp3-rs485-e485-phone.webp){ .trik-mob-img }

=== "TrikdisConfig"

    **Pestaña "E485 configuraciones"**
    {: .trik-tab-title }

    <img alt="TrikdisConfig, ventana «Módulos», pestaña «E485 configuraciones». En «Configuración de la red del comunicador», «DHCP modo» está marcado; «IP estática», «Máscara de subred» y «Por defecto gateway» muestran 0.0.0.0." src="./image67.webp" style="width:7.086614173228346in;height:2.106299212598425in" />

**Grupo de configuración "Configuración de la red del comunicador"**

- **DHCP modo** – modo para registrarse en la red LAN (manual o automático). Marca la casilla y el panel de control del „FLEXi“ SP3 leerá automáticamente la configuración de red (máscara de subred, puerta de enlace) y se le asignará automáticamente una dirección IP (modo de registro automático).

- **IP** **estática** – dirección IP estática para el modo de registro manual.

- **Máscara de subred** – máscara de subred para el modo de registro manual.

- <span class="trik-term"><span class="trik-term-app"><strong>Puerta de enlace predeterminada</strong></span><span class="trik-term-tc"><span class="trik-term-note"> (TrikdisConfig: </span><strong>Por defecto gateway</strong><span class="trik-term-note">)</span></span></span> – puerta de enlace para el modo de registro manual.

### Ventana "Sensores inalámbricos" 

=== "Protegus app"

    Abre **Inalámbrico**. La lista muestra la tensión de la batería y la intensidad de la señal de cada dispositivo inalámbrico; toca un dispositivo para ver sus ajustes. Para leer los niveles actuales de batería y señal, toca **Actualizar** (el botón no aparece si la revisión termina en 1).

    ![Aplicación Protegus, «Inalámbrico», pestaña «Sensores»: aviso de que los ajustes han cambiado y hay que escribirlos; botones Aprender y Actualizar; 1 Corner Pir 403117, 3.05 V, 86 %; 2 Magnet 403542, 3.10 V, 72 %; 3 Smoke 404018, 3.00 V, 64 %; 4 Remote control 405233, 2.95 V, 78 %; lugares 5 a 11 libres (Disabled).](./protegus-app/sp3-wireless-phone.webp){ .trik-mob-img }

    ![Aplicación Protegus, ventana del sensor inalámbrico Corner Pir: Dispositivo Corner Pir, Número de serie 403117, RSSI 86 %, Batería 3.05 V, Habilitar LED activado, Sleep tiempo 10 s, Sensibilidad PIR1 10, Recuento de pulsos PIR1 3 y el botón Ok.](./protegus-app/sp3-wireless-device-phone.webp){ .trik-mob-img }

    El botón **Actualizar** solo lee estos niveles. Aunque después la aplicación indique que los ajustes han cambiado, no hace falta escribir nada en el panel. Los ajustes de un dispositivo dependen de su tipo. Si la revisión termina en 4 y el firmware es 1.19 o posterior, la aplicación muestra además **Tiempo de supervisión (min)**, de 30 a 2880 minutos. Si en ese tiempo el panel no recibe ninguna señal de un sensor inalámbrico, envía el evento de fallo *RF device lost* (Contact ID 381) y, cuando el sensor vuelve a responder, *RF device restore*.

=== "TrikdisConfig"

    <img alt="TrikdisConfig, ventana Sensores inalámbricos, pestaña Sensores. La tabla muestra los campos ID, Tipo de dispositivo, Núm. de serie, Área, Usuario Tecla3, Tecla4 y Configurar; las filas visibles tienen Tipo de dispositivo: Deshabilitado." src="./image68.webp" style="width:7.086614173228346in;height:1.7519685039370079in" />

Con el módulo RF-LORA conectado, el „FLEXi“ SP3 puede utilizar sensores inalámbricos, sirenas y llaveros de "**Maximum**".

#### Registro del receptor RF-LORA de sensores inalámbricos en el panel “FLEXi” SP3 

El panel de seguridad „FLEXi“ SP3 debe tener el firmware de la revisión 4 (SP3_xxx4_0121.fw, versión de firmware 1.21 o superior) para que funcione con los sensores y sirenas inalámbricos "**Maximum**". Es necesario conectar un transceptor inalámbrico RF-LORA al panel.

=== "Protegus app"

    1. Enciende el panel „FLEXi“ SP3 y espera 1 minuto.
    2. En la aplicación Protegus, abre **Ajustes → Ajustes avanzados** y toca **Leer**.
    3. Abre **Módulos → RS485 módulos**. Si **RF-LORA** está en la lista, tócalo: si aparece **Firmware versión**, el módulo ya está registrado y no hay que hacer nada más.
    4. Toca **&lt;Añadir módulo&gt;**, elige **RF-LORA** en **Módulo**, escribe el número de serie del RF-LORA en **Número de serie** (está en el dispositivo y en la etiqueta del embalaje) y toca **Ok**.
    5. Toca **Ajustes avanzados → Escribir**.
    6. Espera 1 minuto a que el „FLEXi“ SP3 y el RF-LORA se conecten y toca **Leer**.
    7. En **Módulos → RS485 módulos**, toca la fila del RF-LORA. Si aparece **Firmware versión**, el módulo está registrado.

=== "TrikdisConfig"

    1.  Encienda la fuente de alimentación del panel de control **„*FLEXi” SP3***.

    2.  Espere 1 minuto.

    3.  Ejecuta ***TrikdisConfig**.*

    4.  Conecte el **„*FLEXi” SP3*** a su computadora con un cable USB Mini-B (placas SP3_8xx: USB Type-C).

    5.  En la lista de módulos debe aparecer “**RF-LORA receiver**”, y también se indicará el número de serie y la versión del firmware. Si ve la versión de firmware del transceptor RF-LORA, puede omitir los pasos 6 a 14.

        <img alt="TrikdisConfig, ventana Módulos, pestaña RS485 módulos. La primera fila, resaltada en rojo, muestra un RF-LORA receiver registrado en Expander ID1, área 1, con versión de firmware RF-Lora 433 02.39." src="./image69.webp" style="width:7.086614173228346in;height:1.7244094488188977in" />

    6. Si “**RF-LORA receiver**” no se indica en la lista, entonces debe seleccionar “**RF-LORA receiver**” en la lista.

    7.  En el campo **„Núm. de Serie”**, ingrese el número de serie del dispositivo RF-LORA. El número de serie se puede encontrar en el dispositivo y en la etiqueta del embalaje.

        <img alt="TrikdisConfig, ventana Módulos, pestaña RS485 módulos. La primera fila, resaltada en rojo, muestra RF-LORA receiver en Expander ID1, área 1, mientras se edita el campo Núm. de Serie." src="./image70.webp" style="width:7.086614173228346in;height:1.7322834645669292in" />

    8. Haga clic en **Escribir [F5]**.

    9.  Desconecte el cable USB.

    10.  Espere 1 minuto para que el **„*FLEXi” SP3 y el RF-LORA*** se conecten.

    11.  Conecte el cable USB Mini-B (placas SP3_8xx: USB Type-C) a “FLEXi” SP3.

    12.  Haga clic en **Leer [F4]**.

    13.  La versión de firmware del RF-LORA aparecerá en la ventana **„Módulos”**.

        <img alt="TrikdisConfig, ventana Módulos, pestaña RS485 módulos. La primera fila, resaltada en rojo, muestra un RF-LORA receiver registrado en Expander ID1, área 1, con versión de firmware RF-Lora 433 02.39." src="./image69.webp" style="width:7.086614173228346in;height:1.7244094488188977in" />

    14. El módulo RF-LORA ahora está vinculado al “FLEXi” SP3.

    15. Desconecte el cable USB.

    16. Haga clic en **„Desconectar”**.

        <img alt="TrikdisConfig, ventana Módulos, pestaña RS485 módulos. El botón Desconectar está resaltado en rojo; la tabla inferior muestra el módulo RF-LORA receiver registrado." src="./image71.webp" style="width:7.086614173228346in;height:1.7283464566929134in" />

    17. Espere 1 minuto.

#### Registro remoto de sensores inalámbricos 

=== "Protegus app"

    La aplicación siempre se conecta al panel a distancia, así que el panel debe estar conectado a internet.

    1. Inserta las baterías en los sensores inalámbricos. El módulo RF-LORA debe estar al menos a 1 m de los sensores.
    2. Abre **Inalámbrico** y toca **Aprender**. La aplicación muestra **Modo de aprendizaje** y el indicador “**DATA/TROUBLE**” del módulo RF-LORA parpadea en verde/rojo. Si la aplicación avisa de que la operación se ha cancelado, comprueba que todas las áreas estén desarmadas y que el sistema no tenga fallos, y vuelve a intentarlo.
    3. Presiona el botón “**TAMPER**” del sensor.

        <img alt="Dibujo de la parte posterior de un sensor inalámbrico abierto. Una flecha roja etiquetada «Tamper» señala el interruptor antisabotaje con resorte situado cerca de la esquina superior izquierda." src="./image76.webp" style="width:1.7733366141732283in;height:2.37667104111986in" />

    4. Cuando la aplicación encuentre el sensor («Se encontró un nuevo dispositivo»), elige una zona libre en **Seleccionar zona** y su función en **Seleccionar definición de zona**. Con otros dispositivos, como una sirena o un llavero, puede que tengas que elegir una salida, un área o un usuario en lugar de una zona.
    5. Para añadir otro sensor, presiona su botón “**TAMPER**” y elige también su zona y su definición.
    6. Toca **Dejar de aprender** y después **Ajustes avanzados → Escribir**.
    7. En **Zonas**, comprueba que los sensores estén asignados a las zonas y áreas correctas.

    Para eliminar un dispositivo inalámbrico, ábrelo en **Inalámbrico**, elige **Desactivado** en **Dispositivo**, toca **Ok** y después **Ajustes avanzados → Escribir**.

=== "TrikdisConfig"

    Mediante TrikdisConfig, conéctese de forma remota al panel de control **„*FLEXi” SP3***.

    !!! warning "Importante"
        La configuración remota solo funcionará cuando **„*FLEXi" SP3***:

        1.  Se debe insertar una tarjeta SIM activada y se debe ingresar o
            deshabilitar el código PIN, o el panel de control debe estar
            conectado a una red WiFi.

        2.  Si se usa una tarjeta SIM, el internet móvil está activado en ella.

        3.  El servicio en la nube de Protegus debe estar habilitado.

        4.  La alimentación debe estar encendida (el LED **„PWR"** debe estar
            parpadeando en verde).

        5.  Debe estar conectado a la red (el LED **„NET"** debe estar verde
            fijo y amarillo parpadeando).
    En la sección **„Acceso remoto”** ingrese el número **„ID único”** del panel de control. Este número se puede encontrar en el dispositivo y en la etiqueta del empaque.

    <img alt="TrikdisConfig, sección «Acceso remoto». El campo «ID único» y el botón «Configuración» están resaltados para conectarse a un panel de control." src="./image95.webp" style="width:7.086614173228346in;height:2.1496062992125986in" />

    Haga clic en **„Configuración”**.

    En la ventana recién abierta, haga clic en **Leer [F4]**. Si es necesario, introduzca el código de administrador o instalador.

    Vaya a la ventana **„Sensores inalámbricos”**.

    <img alt="TrikdisConfig, ventana «Sensores inalámbricos». La tabla «Sensores» muestra dispositivos «Deshabilitado», con los botones «Emparejamiento de sensor» y «Actualizar» encima." src="./image73.webp" style="width:7.086614173228346in;height:1.7322834645669292in" />

    Haga clic en el botón **„Emparejamiento de sensor”**.

    <img alt="TrikdisConfig, ventana «Sensores inalámbricos», pestaña «Sensores». La tabla muestra dispositivos «Deshabilitado», con los botones «Emparejamiento de sensor» y «Actualizar» encima." src="./image74.webp" style="width:7.086614173228346in;height:1.7401574803149606in" />

    Todos los sensores inalámbricos se pueden vincular simultáneamente. Inserte la batería (CR2) en el sensor inalámbrico (PIR, contacto magnético, sensor de inundación, sensor de humo (batería CR123A), sirena).

    Al registrar sensores, el módulo *RF-LORA* debe estar al menos a 1 m de los sensores.

    1.  El indicador “**DATA/TROUBLE**” en el módulo **RF- LORA** parpadeará en verde/rojo.

    2.  Módulo RF-LORA: cambia al modo de aprendizaje. TrikdisConfig abrirá la ventana de enlace del sensor.

        <img alt="TrikdisConfig, ventana Modo de emparejamiento. Un indicador de espera acompaña el mensaje que pide insertar las baterías en el nuevo sensor y esperar a que se complete la inicialización; debajo aparece el botón para dejar de emparejar." src="./image75.webp" style="width:3.7401574803149606in;height:2.3031496062992125in" />

    3. Presione el botón „**TAMPER**” en el sensor.

        <img alt="Dibujo de la parte posterior de un sensor inalámbrico abierto. Una flecha roja etiquetada «Tamper» señala el interruptor antisabotaje con resorte situado cerca de la esquina superior izquierda." src="./image76.webp" style="width:1.7733366141732283in;height:2.37667104111986in" />

    4. En el módulo RF-LORA, el indicador “**DATA/TROUBLE**” se volverá verde por un corto tiempo (esto significa que el sensor está registrado). Después de unos segundos, el indicador “**DATA/TROUBLE**” comenzará a parpadear en verde/rojo nuevamente.

    5.  Se abrirá una nueva ventana en TrikdisConfig. El sensor debe tener asignado un **„Número de zona”** y una **„Definición de zona”**.

    6.  Haga clic en **„Guardar”**.

        <img alt="TrikdisConfig, ventana Se encontró un nuevo dispositivo. Se detectó un PIR de esquina; Número de zona está establecido en 1 y Definición de zona en Instantaneo. Los campos y el botón Guardar están resaltados en rojo." src="./image77.webp" style="width:3.0708661417322833in;height:2.1811023622047245in" />

    7. El sensor inalámbrico está incluido en la lista de sensores.

    8.  Si necesita agregar el siguiente sensor, presione el botón "**TAMPER**" en el sensor. Y realice los ajustes descritos anteriormente.

    9.  Haga clic en **„Dejar de emparejamiento”** para completar el registro de sensores inalámbricos.

        <img alt="TrikdisConfig, ventana Modo de emparejamiento. Se encontró un nuevo dispositivo, identificado como PIR de esquina; están resaltados el aviso y el botón Dejar de emparejamiento." src="./image78.webp" style="width:3.7401574803149606in;height:2.6535433070866143in" />

    10. Haga clic en „**Sí**” para que los sensores se escriban en el panel de control **„*FLEXi” SP3*** o „**No**” si desea ajustar los parámetros de manera adicional.

        <img alt="TrikdisConfig, ventana Guardar configuración. Pregunta si se quieren guardar nuevos parámetros en el módulo; está resaltado el botón Yes." src="./image79.webp" style="width:2.7559055118110236in;height:1.1929133858267718in" />

    Espera unos minutos. Haga clic en **LEER [F4]**.

    TrikdisConfig mostrará una lista de sensores inalámbricos registrados en la ventana **„Sensores inalámbricos”**. El campo "**Núm. de serie**" contendrá el número de serie.

    <img alt="TrikdisConfig, ventana Sensores inalámbricos. La primera fila resaltada muestra ID 1 y Tipo de dispositivo PIR de esquina; la columna Núm. de serie contiene el identificador del sensor." src="./image80.webp" style="width:7.086614173228346in;height:1.7480314960629921in" />

    Verifique que los sensores estén correctamente asignados a las **„Zonas”** y **„Áreas”** del panel de control (ventana **„Zonas”**).

    <img alt="TrikdisConfig, ventana Zonas, pestaña Configuraciones de zonas. La fila resaltada de Zona 1 muestra Entrada Inalámbrico PIR, Área 1 y Tipo EOL_T." src="./image81.webp" style="width:7.086614173228346in;height:1.7401574803149606in" />

    Si establece el tipo de zona **EOL-T**, se habilitará el modo de monitoreo de manipulación del sensor.

    Haga clic en **Escribir [F5]** después de realizar los cambios.

    !!! note
        Para eliminar sensores inalámbricos de la memoria del **„*FLEXi" SP3***:

        1.  Ejecuta ***TrikdisConfig**.*

        2.  Conecte el **„*FLEXi" SP3*** a una computadora mediante un cable USB
            Mini-B (placas SP3_8xx: USB Type-C) o conéctese al **„*FLEXi" SP3*** de forma remota. Haga clic
            en el botón **Leer [F4]**.

        3.  En la ventana de TrikdisConfig **„Sensores inalámbricos"**, en
            la columna **„Tipo de dispositivo"**, seleccione **„Deshabilitado"**
            en lugar del sensor inalámbrico que desea eliminar y haga clic en
            **Escribir [F5]**. El sensor inalámbrico ahora se elimina de la
            memoria del **„*FLEXi" SP3***.

#### Registro de sensores inalámbricos sin acceso remoto 

Todos los sensores inalámbricos se pueden vincular simultáneamente. Inserte la batería (CR2) en el sensor inalámbrico (PIR, contacto magnético, sensor de inundación, sensor de humo (batería CR123A), sirena). **Al registrar sensores, el módulo *RF-LORA* debe estar al menos a 1 m de los sensores.**

1.  Asegúrese de que el transceptor RF-LORA esté registrado con el panel de seguridad “FLEXi” SP3.

2.  Encienda el panel de seguridad “FLEXi” SP3.

3.  Retire la cubierta del transceptor RF-LORA.

4.  Mantenga presionado el botón “**LEARN**” en el módulo RF-LORA hasta que el indicador “**DATA/TROUBLE**” parpadee en verde/rojo.

5.  Suelte el botón "**LEARN**".

6.  Un indicador parpadeante “**DATA/TROUBLE**” indica que el RF-LORA está en modo de registro de dispositivo inalámbrico.
7.  Presione el botón „TAMPER” en el sensor.

    <img alt="Dibujo de la parte posterior de un sensor inalámbrico abierto. Una flecha roja etiquetada «Tamper» señala el interruptor antisabotaje con resorte situado cerca de la esquina superior izquierda." src="./image76.webp" style="width:1.7733366141732283in;height:2.37667104111986in" />

8. En el módulo RF-LORA, el indicador “**DATA/TROUBLE**” se volverá verde por un corto tiempo (esto significa que el sensor está registrado).

9.  Después de unos segundos, el indicador “**DATA/TROUBLE**” comenzará a parpadear en verde/rojo nuevamente.

10.  Si necesita agregar el siguiente sensor, presione el botón "**TAMPER**" en el sensor.

11.  Para completar el registro de sensores inalámbricos, debe presionar y mantener presionado el botón “**LEARN**” hasta que el indicador “**DATA/TROUBLE**” deje de parpadear en verde/rojo. Suelte el botón "**LEARN**". El transceptor RF-LORA ha salido del modo de registro.

Después, comprueba el resultado:

=== "Protegus app"

    1. Toca **Ajustes avanzados → Leer** (el panel debe estar conectado a internet).
    2. Abre **Inalámbrico**: los dispositivos registrados aparecen en la lista.
    3. En **Zonas**, comprueba que los sensores estén asignados a las zonas y áreas correctas.
    4. Si has cambiado algo, toca **Ajustes avanzados → Escribir**.

=== "TrikdisConfig"

    1.  Conecte el cable USB Mini-B (placas SP3_8xx: USB Type-C) al “FLEXi” SP3.

    2.  Ejecute TrikdisConfig. Presione el botón **Leer [F4].**

    3.  TrikdisConfig mostrará una lista de sensores inalámbricos registrados en la ventana **„Sensores inalámbricos”**. El campo "**Núm. de serie**" contendrá el número de serie.

        <img alt="TrikdisConfig, ventana Sensores inalámbricos. La primera fila resaltada muestra ID 1 y Tipo de dispositivo PIR de esquina; la columna Núm. de serie contiene el identificador del sensor." src="./image80.webp" style="width:7.086614173228346in;height:1.7480314960629921in" />

    4. Verifique que los sensores estén correctamente asignados a las **„Zonas”** y **„Áreas”** del panel de control (ventana **„Zonas”**).

        <img alt="TrikdisConfig, ventana Zonas, pestaña Configuraciones de zonas. La fila resaltada de Zona 1 muestra Entrada Inalámbrico PIR, Área 1 y Tipo EOL_T." src="./image81.webp" style="width:7.086614173228346in;height:1.7401574803149606in" />

    5. Haga clic en **Escribir [F5]** después de realizar los cambios.

    6. Sensores inalámbricos registrados.

### Ventana "Zonas"

**Configuración de zonas**

=== "Protegus app"

    Abre **Zonas** y toca una zona. En la lista se ve la entrada, las áreas, la definición y el tipo de cada zona, o **Desactivado** si no tiene ninguna entrada asignada.

    ![Aplicación Protegus, «Configuración de zonas»: Zone 1, SP3 1 I/O, Area 1, Instantáneo, EOL_T; Zone 2, SP3 2 I/O, Area 1, Interior, EOL; Zone 3 a 7, SP3 3 a 7 I/O, Area 1, Instantáneo, EOL; Zone 8 a 10, Desactivado; Zone 11, Inalámbrico Corner Pir ID1, Area 1, Instantáneo, NC; Zone 12, Magnet ID2, Area 1, Retardo, NC; Zone 13, Smoke ID3, Area 1, Fuego, NC.](./protegus-app/sp3-zones-phone.webp){ .trik-mob-img }

    ![Aplicación Protegus, ventana de Zone 1: Entrada SP3 1 I/O, Áreas asignadas Area 1, Definición Instantáneo, Tipo EOL_T, Habilitar timbre desactivado, Se puede omitir activado, Forzar ARM desactivado, Informar al CRA y Informar a la nube Protegus2 activados, Tiempo de reacción 400 ms, Código CID de evento de zona 130 y el botón Ok.](./protegus-app/sp3-zone-phone.webp){ .trik-mob-img }

    En las entradas de los expansores iO, iO-WL, iO-MO, iO-LORA y PB-LORA, la aplicación solo permite elegir el tipo NO o NC.

=== "TrikdisConfig"

    **Pestaña "Configuraciones de zonas"**
    {: .trik-tab-title }

    <img alt="TrikdisConfig, ventana «Zonas», pestaña «Configuraciones de zonas». La tabla muestra el nombre, la entrada, el área, la definición, el tipo, las opciones de informe, el retraso y el código de cada zona. La zona 1 usa SP3 1 I/O, área 1, definición Entrada y tipo EOL_T." src="./image82.webp" style="width:7.086614173228346in;height:1.9251968503937007in" />

- **Zona** – el número de la zona en la lista.

- <span class="trik-term"><span class="trik-term-app"><strong>Nombre de la zona</strong></span><span class="trik-term-tc"><span class="trik-term-note"> (TrikdisConfig: </span><strong>Nombre</strong><span class="trik-term-note">)</span></span></span> - ingrese el nombre de la zona.

- **Entrada** – puedes seleccionar qué entrada IN del módulo expansor o „FLEXi“ SP3 se asignará a la zona.

- <span class="trik-term"><span class="trik-term-app"><strong>Áreas asignadas</strong></span><span class="trik-term-tc"><span class="trik-term-note"> (TrikdisConfig: </span><strong>Área</strong><span class="trik-term-note">)</span></span></span> – asigna la zona a un área.

- **Definición** – a cada zona se le puede asignar una de estas funciones de zona:

  - <span class="trik-term"><span class="trik-term-app"><strong>Retardo</strong></span><span class="trik-term-tc"><span class="trik-term-note"> (TrikdisConfig: </span><strong>Entrada</strong><span class="trik-term-note">)</span></span></span> – para conectar el contacto magnético de la puerta de entrada. Puedes establecer tiempos de entrada y salida para este tipo de zona. Después de que se active la alarma, se permite la violación de la zona <span class="trik-term"><span class="trik-term-app"><strong>Retardo</strong></span><span class="trik-term-tc"><span class="trik-term-note"> (TrikdisConfig: </span><strong>Entrada</strong><span class="trik-term-note">)</span></span></span> dentro del tiempo de salida. Si la zona sigue violada después de acabarse el tiempo, las salidas OUT "Sirena" y "Flash" se activan y se envían informes de alarma. Cuando la alarma esté activada, una violación de la zona <span class="trik-term"><span class="trik-term-app"><strong>Retardo</strong></span><span class="trik-term-tc"><span class="trik-term-note"> (TrikdisConfig: </span><strong>Entrada</strong><span class="trik-term-note">)</span></span></span> inicia el contador de tiempo de entrada, durante el cual la alarma debe desactivarse. Si la alarma aún no está desactivada y se acabó el tiempo, las salidas OUT "Sirena" y "Flash" se activan y se envían informes de alarma.

  - **Interior** – para conectar el sensor de movimiento situado junto a la puerta de entrada.

Si el sistema de alarma está activado y se activa la zona "Interior", se activan las señales de salida OUT para "Sirena" y "Flash" y se envía un informe sobre la activación del sistema de alarma.

Si el sistema de alarma está activado y la zona <span class="trik-term"><span class="trik-term-app"><strong>Retardo</strong></span><span class="trik-term-tc"><span class="trik-term-note"> (TrikdisConfig: </span><strong>Entrada</strong><span class="trik-term-note">)</span></span></span> se activa primero, la zona "Interior" también se puede activar durante el tiempo de entrada establecido. Si la alarma no se desactiva durante el tiempo de entrada establecido, las señales de salida OUT para "Sirena" y "Flash" se activan y se envía un informe sobre la activación del sistema de alarma.

- <span class="trik-term"><span class="trik-term-app"><strong>Interior Presente</strong></span><span class="trik-term-tc"><span class="trik-term-note"> (TrikdisConfig: </span><strong>Interior Stay</strong><span class="trik-term-note">)</span></span></span> – para conectar el sensor de movimiento situado junto a la puerta de entrada.

Si el sistema de alarma está activado y se activa la zona "Interior Stay", se activan las señales de salida OUT para "Sirena" y "Flash" y se envía un informe sobre la activación del sistema de alarma.

Si el sistema de alarma está activado y la zona <span class="trik-term"><span class="trik-term-app"><strong>Retardo</strong></span><span class="trik-term-tc"><span class="trik-term-note"> (TrikdisConfig: </span><strong>Entrada</strong><span class="trik-term-note">)</span></span></span> se activa primero, la zona "Interior Stay" también se puede activar durante el tiempo de entrada establecido. Si la alarma no se desactiva durante el tiempo de entrada establecido, las señales de salida OUT para "Sirena" y "Flash" se activan y se envía un informe sobre la activación del sistema de alarma.

Cuando el sistema de alarma está activado en modo STAY, las zonas de "Interior Stay" no están protegidas.

- **Instantáneo** – para conectar sensores de movimiento. Si se viola la zona "Instantáneo" cuando la alarma está activada, las salidas OUT "Sirena" y "Flash" se activan y se envía un mensaje sobre la activación de la alarma.

- <span class="trik-term"><span class="trik-term-app"><strong>Instantáneo Presente</strong></span><span class="trik-term-tc"><span class="trik-term-note"> (TrikdisConfig: </span><strong>Instant Stay</strong><span class="trik-term-note">)</span></span></span> – para conectar sensores de movimiento. Si se viola una zona de "Instant Stay" cuando la alarma está activada, las salidas OUT "Sirena" y "Flash" se activan y se envía un mensaje sobre la activación de la alarma. Cuando el sistema de alarma está activado en modo STAY, las zonas de "Instant Stay" no están protegidas.

- **Fuego** – para conectar sensores de fuego. Si se viola esta zona, las salidas OUT "Sirena" y "Flash" se activan inmediatamente y se envía un informe de evento.

  - **Interruptor de llave** – para conectar un teclado u otro interruptor. Si el interruptor activa esta zona, la alarma de seguridad se activará o desactivará. La alarma se activará después de que pase el **tiempo de salida** establecido.

  - <span class="trik-term"><span class="trik-term-app"><strong>24 horas</strong></span><span class="trik-term-tc"><span class="trik-term-note"> (TrikdisConfig: </span><strong>24_horas</strong><span class="trik-term-note">)</span></span></span> – para conectar detectores de rotura de cristal y manipulación. Si se viola esta zona, las salidas OUT "Sirena" y "Flash" se activan inmediatamente y se envía un informe de evento.

  - <span class="trik-term"><span class="trik-term-app"><strong>Silencioso</strong></span><span class="trik-term-tc"><span class="trik-term-note"> (TrikdisConfig: </span><strong>Silenciosa</strong><span class="trik-term-note">)</span></span></span> – si la alarma está activada y se viola esta zona, se enviará un informe de evento de inmediato, pero no se generarán señales de salida OUT de "Sirena" y "Flash".

  - <span class="trik-term"><span class="trik-term-app"><strong>Silencioso 24h</strong></span><span class="trik-term-tc"><span class="trik-term-note"> (TrikdisConfig: </span><strong>Silenciosa_24h</strong><span class="trik-term-note">)</span></span></span> – para conectar botones de pánico. Si se viola esta zona, se enviará inmediatamente un informe de evento independientemente del estado del sistema de seguridad, pero no se activarán las señales de salida "Sirena" y "Flash".
- **Tipo** – elige el tipo de circuito conectado a la entrada de zona IN de una lista: NC – normalmente cerrado; NO – normalmente abierto; EOL - con una resistencia *end of line*; EOL_T - con una resistencia *end of line* y monitoreo de manipulación; ATZ – circuito normalmente cerrado de dos zonas con resistencias *end of line*, sin función de monitoreo de manipulación (para usar este tipo, elige la segunda zona ATZ en la lista de entrada); ATZ_T – circuito normalmente cerrado de dos zonas con resistencias *end of line*, con función de monitoreo de manipulación (para usar este tipo, elige la segunda zona ATZ en la lista de entrada); 3EOL - con una resistencia *end of line* y monitoreo de manipulación (esta configuración es para cuando se utiliza un detector de movimiento PIR con función antienmascaramiento).

- <span class="trik-term"><span class="trik-term-app"><strong>Habilitar timbre</strong></span><span class="trik-term-tc"><span class="trik-term-note"> (TrikdisConfig: </span><strong>Timbre</strong><span class="trik-term-note">)</span></span></span> - marque la casilla y el teclado emitirá un pitido cuando se active la zona.

- <span class="trik-term"><span class="trik-term-app"><strong>Se puede omitir</strong></span><span class="trik-term-tc"><span class="trik-term-note"> (TrikdisConfig: </span><strong>Bypass</strong><span class="trik-term-note">)</span></span></span> – marca esta casilla si deseas permitir que esta zona se anule e ignore cuando se active.

- <span class="trik-term"><span class="trik-term-app"><strong>Forzar ARM</strong></span><span class="trik-term-tc"><span class="trik-term-note"> (TrikdisConfig: </span><strong>Forzar</strong><span class="trik-term-note">)</span></span></span> – marca esta casilla si deseas permitir el activado del sistema de seguridad con la zona abierta. Cuando la alarma está activada, las zonas abiertas configuradas en modo "Forzar" se desconectarán temporalmente. Después de restaurar la zona, se encenderán y se controlarán nuevamente. Una violación de esta zona activará una alarma.

- <span class="trik-term"><span class="trik-term-app"><strong>Informar al CRA</strong></span><span class="trik-term-tc"><span class="trik-term-note"> (TrikdisConfig: </span><strong>CRA</strong><span class="trik-term-note">)</span></span></span> – si la casilla está marcada, los informes de eventos de zona se enviarán a la estación central de monitoreo (CRA).

- <span class="trik-term"><span class="trik-term-app"><strong>Informar a la nube Protegus2</strong></span><span class="trik-term-tc"><span class="trik-term-note"> (TrikdisConfig: </span><strong>Prot.</strong><span class="trik-term-note">)</span></span></span> – si la casilla está marcada, los informes de eventos de zona se enviarán a la nube de Protegus.

- <span class="trik-term"><span class="trik-term-app"><strong>Tiempo de reacción</strong></span><span class="trik-term-tc"><span class="trik-term-note"> (TrikdisConfig: </span><strong>Retraso</strong><span class="trik-term-note">)</span></span></span> – tiempo de reacción de la entrada IN de la zona, en milisegundos.
- <span class="trik-term"><span class="trik-term-app"><strong>Código CID de evento de zona</strong></span><span class="trik-term-tc"><span class="trik-term-note"> (TrikdisConfig: </span><strong>Código CID</strong><span class="trik-term-note">)</span></span></span> – códigos de evento Contact ID. Este código se completará automáticamente después de seleccionar una definición para la zona.

- **Sonido (Sound)** – especifica el número de la grabación de voz que se reproducirá al usuario cuando el panel de control del „FLEXi“ SP3 llame durante una alarma (esta función es válida para el panel de seguridad SP3_12xx con versión de firmware hasta la 1.13 inclusive). *Solo en TrikdisConfig.*

**Pestaña "SMS y llamadas"** *Solo en TrikdisConfig.*

<img alt="TrikdisConfig, ventana Zonas, pestaña SMS y llamadas. La tabla de Usuario 1 muestra las filas Evento y Restauración de cada zona, con casillas SMS y Llam. sin marcar." src="./image83.webp" style="width:7.086614173228346in;height:2.094488188976378in" />

Esta pestaña se mostrará si hay al menos un número de teléfono de usuario introducido en la ventana *"Usuarios y Reportes".*

- **Zn** – número de zona con la palabra de identificación del evento. Puede ser "*Evento*" o "*Restaurar*".

- **Usuario / SMS y Llamada** – elige de qué manera se informará a los usuarios sobre los eventos en cada zona individual, mediante mensajes SMS y/o llamadas telefónicas.

### Ventana "PGM"

**Salidas**

=== "Protegus app"

    Abre **PGM → Salidas** y toca una salida.

    ![Aplicación Protegus, «PGM → Salidas»: 1 PGM 1, CAMPANA, Sirena, Area 1; 2 PGM 2, LED, Estado del sistema, Area 1; 3 PGM 3, SP3 10 I/O, Reinicio del sensor de incendios; 4 Garden lights, SP3 9 I/O, Mando a distancia; 5 Heating, SP3 8 I/O, Termostato; PGM 6 a PGM 15, Desactivado.](./protegus-app/sp3-outputs-phone.webp){ .trik-mob-img }

    ![Aplicación Protegus, ventana de la salida Garden lights: Nombre Garden lights, Salida SP3 9 I/O, Definición Mando a distancia, Tiempo de pulso 20 s, Informar al CRA desactivado, Informar a la nube Protegus2 activado y el botón Ok.](./protegus-app/sp3-output-phone.webp){ .trik-mob-img }

    **Tiempo de pulso** solo aparece cuando la definición es **Mando a distancia**. A partir del firmware 1.19 también se puede elegir **Restablecimiento de incendio (invertido)**, que funciona al revés que **Reinicio del sensor de incendios**.

=== "TrikdisConfig"

    **Pestaña "Salidas"**
    {: .trik-tab-title }

    <img alt="TrikdisConfig, ventana «PGM», pestaña «Salidas». PGM 1 usa BELL con definición de salida Sirena; PGM 2 usa LED con estado del sistema; PGM 3 usa SP3 10 I/O con restablecimiento del sensor de fuego. Todas las filas visibles tienen un tiempo de pulso de 20 s." src="./image84.webp" style="width:7.086614173228346in;height:2.0984251968503935in" />

- **PGM Núm.** – especifica el número de salida de PGM en la lista.

- **Nombre** - ingrese el nombre de la salida PGM.

- <span class="trik-term"><span class="trik-term-app"><strong>Salida</strong></span><span class="trik-term-tc"><span class="trik-term-note"> (TrikdisConfig: </span><strong>PGM Salida</strong><span class="trik-term-note">)</span></span></span> – asigna las salidas OUT del „FLEXi“ SP3 o un dispositivo externo a la PGM.

- <span class="trik-term"><span class="trik-term-app"><strong>Área asignada</strong></span><span class="trik-term-tc"><span class="trik-term-note"> (TrikdisConfig: </span><strong>Áreas</strong><span class="trik-term-note">)</span></span></span> – asigna la salida OUT a un área.

- <span class="trik-term"><span class="trik-term-app"><strong>Definición</strong></span><span class="trik-term-tc"><span class="trik-term-note"> (TrikdisConfig: </span><strong>Definición de salida</strong><span class="trik-term-note">)</span></span></span> – elige el modo operativo de la salida OUT.
- **Sirena** – para conectar una sirena.

- <span class="trik-term"><span class="trik-term-app"><strong>Mando a distancia</strong></span><span class="trik-term-tc"><span class="trik-term-note"> (TrikdisConfig: </span><strong>Control remoto</strong><span class="trik-term-note">)</span></span></span> – para controlar dispositivos eléctricos externos.

- <span class="trik-term"><span class="trik-term-app"><strong>Reinicio del sensor de incendios</strong></span><span class="trik-term-tc"><span class="trik-term-note"> (TrikdisConfig: </span><strong>Sensor de fuego de reiniciado</strong><span class="trik-term-note">)</span></span></span> – para restablecer un sensor de incendio después de la activación.

- **Estado del sistema** – para conectar un indicador de estado del sistema de seguridad. Por ejemplo, un LED puede mostrar cuando la alarma está activada/desactivada.

- <span class="trik-term"><span class="trik-term-app"><strong>Flash</strong></span><span class="trik-term-tc"><span class="trik-term-note"> (TrikdisConfig: </span><strong>Destello</strong><span class="trik-term-note">)</span></span></span> – si la alarma está activada, se genera una señal continua; si se dispara, una señal de pulsos. La señal se corta cuando se desactiva la alarma.

- **Termostato** – esta configuración hará que la salida PGM funcione en modo termostato. Se debe conectar un sensor de temperatura al „FLEXi“ SP3. La salida PGM debe tener configurado el modo termostato y debe especificarse la temperatura que debe mantener.

- <span class="trik-term"><span class="trik-term-app"><strong>Zumbador</strong></span><span class="trik-term-tc"><span class="trik-term-note"> (TrikdisConfig: </span><strong>Timbre</strong><span class="trik-term-note">)</span></span></span> – para repetir las señales de sonido desde un teclado.
- <span class="trik-term"><span class="trik-term-app"><strong>Tiempo de pulso</strong></span><span class="trik-term-tc"><span class="trik-term-note"> (TrikdisConfig: </span><strong>Tiempo de pulso, s</strong><span class="trik-term-note">)</span></span></span> – puedes establecer la duración de activación de OUT desde 0 a 9999 segundos.

- <span class="trik-term"><span class="trik-term-app"><strong>Informar al CRA</strong></span><span class="trik-term-tc"><span class="trik-term-note"> (TrikdisConfig: </span><strong>CRA</strong><span class="trik-term-note">)</span></span></span> – si esta casilla está marcada, los informes de activación/desactivación de la salida PGM se enviarán a la estación central de monitoreo (CRA).

- <span class="trik-term"><span class="trik-term-app"><strong>Informar a la nube Protegus2</strong></span><span class="trik-term-tc"><span class="trik-term-note"> (TrikdisConfig: </span><strong>Prot.</strong><span class="trik-term-note">)</span></span></span> – si la casilla está marcada, los informes de activación/desactivación de la salida PGM se enviarán a la nube de Protegus.

**Control automático de las salidas**

=== "Protegus app"

    Abre **PGM → Establecer acción**. Cada fila muestra la salida y su acción, debajo la condición y, a un lado, el interruptor que activa la fila. Toca una fila para definir la condición (**Si**) y la salida con su acción (**Entonces**).

    ![Aplicación Protegus, «PGM → Establecer acción»: primera fila, Garden lights - SP3 9 I/O ON, Si Armar Area 1; segunda fila, Garden lights - SP3 9 I/O OFF, Si Desarmar Area 1; las dos activadas; las demás, N/A y desactivadas.](./protegus-app/sp3-actions-phone.webp){ .trik-mob-img }

    En **Si** se indica también cuándo se cumple la condición (por ejemplo, alarma o restauración) y, si hace falta, un valor. Las acciones son **off**, **on**, **Pulso OFF**, **Pulso ON** y, a partir del firmware 1.20, **Toggle** (la salida pasa al estado contrario cada vez que se cumple la condición). Las condiciones **AC perdido**, **Batería baja** y **Manipulación de zona** también necesitan el firmware 1.20.

=== "TrikdisConfig"

    **Pestaña "Establecer acción"**
    {: .trik-tab-title }

    <img alt="TrikdisConfig, ventana «PGM», pestaña «Establecer acción». La tabla contiene columnas para habilitar, número de PGM, acción, tiempo de pulso, factor, número de factor, inicio y valor. Las filas visibles están deshabilitadas y muestran N/A como número de PGM, PGM apagado como acción y Armar como factor." src="./image85.webp" style="width:7.086614173228346in;height:2.0984251968503935in" />

- **Núm.** – número de salida en la lista.
- **Habilitar** – activa el algoritmo de operación PGM.

- <span class="trik-term"><span class="trik-term-app"><strong>Entonces</strong></span><span class="trik-term-tc"><span class="trik-term-note"> (TrikdisConfig: </span><strong>PGM Núm.</strong><span class="trik-term-note">)</span></span></span> – selecciona la salida OUT PGM deseada que se controlará cuando se cumpla la condición indicada.

- **Acción**:
- <span class="trik-term"><span class="trik-term-app"><strong>off</strong></span><span class="trik-term-tc"><span class="trik-term-note"> (TrikdisConfig: </span><strong>PGM apagado</strong><span class="trik-term-note">)</span></span></span> – estado de salida OUT - "apagado".

- <span class="trik-term"><span class="trik-term-app"><strong>on</strong></span><span class="trik-term-tc"><span class="trik-term-note"> (TrikdisConfig: </span><strong>PGM encendido</strong><span class="trik-term-note">)</span></span></span> – estado de salida OUT - "encendido".

- <span class="trik-term"><span class="trik-term-app"><strong>Pulso OFF</strong></span><span class="trik-term-tc"><span class="trik-term-note"> (TrikdisConfig: </span><strong>Pulso apagado</strong><span class="trik-term-note">)</span></span></span> – estado inicial de salida OUT - "encendido". Después del comando, el estado OUT se convertirá en "apagado" durante el tiempo del pulso, y más tarde volverá automáticamente al estado "encendido" inicial.

- <span class="trik-term"><span class="trik-term-app"><strong>Pulso ON</strong></span><span class="trik-term-tc"><span class="trik-term-note"> (TrikdisConfig: </span><strong>Pulso encendido</strong><span class="trik-term-note">)</span></span></span> – estado inicial de salida OUT - "apagado". Después del comando, el estado OUT se activará durante el **Tiempo de Pulso**, y luego volverá automáticamente al estado inicial "apagado".
- <span class="trik-term"><span class="trik-term-app"><strong>Tiempo de pulso</strong></span><span class="trik-term-tc"><span class="trik-term-note"> (TrikdisConfig: </span><strong>Tiempo de Pulso, s</strong><span class="trik-term-note">)</span></span></span> – puedes configurar el tiempo de pulso desde 0 a 9999 segundos.

- <span class="trik-term"><span class="trik-term-app"><strong>Si</strong></span><span class="trik-term-tc"><span class="trik-term-note"> (TrikdisConfig: </span><strong>Factor/Núm. de factor</strong><span class="trik-term-note">)</span></span></span> – elige qué evento (<span class="trik-term"><span class="trik-term-app"><strong>Zona (alarmada) / Sensor / Interferencia / Sensor perdido / iButton / Armar / Desarmar / SMS recibido / Zona / Stay / Sleep / AC perdido / Batería baja / Manipulación de zona</strong></span><span class="trik-term-tc"><span class="trik-term-note"> (TrikdisConfig: </span><strong>Entrada, Temperatura, Interferencia, Problema del sensor de temperatura, iButton, Armar, Desarmar, SMS recibido, Zona (seguir), Stay, Sleep, AC perdido, Batería baja, Manipulación de zona</strong><span class="trik-term-note">)</span></span></span>) encenderá la salida OUT.

  - Las programaciones se pueden asignar a una salida OUT. La programación muestra cuándo se debe activar la salida. Se pueden preparar hasta 10 programaciones diferentes en la pestaña <span class="trik-term"><span class="trik-term-app"><strong>PGM → Agendarios</strong></span><span class="trik-term-tc"><span class="trik-term-note"> (TrikdisConfig: </span><strong>Horario</strong><span class="trik-term-note">)</span></span></span>.

- **Inicia cuando** – puedes establecer una condición adicional para activar la salida OUT según el evento.

- **Valor** – dependiendo de la condición elegida (SMS recibido, Temperatura) se puede especificar un valor (texto del mensaje SMS recibido, voltaje o temperatura). Si se identifica este valor, se realizará la acción elegida. El texto del mensaje SMS se puede separar usando símbolos de %. Los símbolos % se utilizan para separar la palabra clave que cambiará el estado de una salida PGM de todo el mensaje SMS recibido.

**%.....%** - parte del texto del mensaje SMS recibido debe coincidir con el texto ingresado entre símbolos de % (por ejemplo **%hoUSe%**. El texto en un mensaje SMS debe incluir el texto "hoUSe". Ejemplo de un mensaje SMS: **VacationhoUSe25864**).

**.....%** - el comienzo del mensaje SMS recibido debe coincidir con el texto ingresado hasta el símbolo % (por ejemplo, **hoUSe%**. El mensaje SMS debe comenzar con el texto **"hoUSe"**. Ejemplo de un mensaje SMS: **hoUSeddss**).

**%.....** – el final del mensaje SMS recibido debe coincidir con el texto ingresado después del símbolo %. (por ejemplo, **%hoUSe**. El mensaje SMS debe terminar con el texto **"hoUSe"**. Ejemplo de un mensaje SMS: **1144hoUSe**).

El texto del mensaje SMS distingue entre mayúsculas y minúsculas.

**Control**

=== "Protegus app"

    Abre **PGM → Control**.

    <span class="trik-mob-pair">
    <span class="trik-mob-pair__item"><img class="trik-mob-img" alt="Aplicación Protegus, «PGM → Control», parte superior: tarjeta del panel; Entrada/Salida control: iButton activado, PGM Garden lights - SP3 9 I/O, PGM modo Pulso, Acción de área Armar/Desarmar; Wiegand 1 y Wiegand 2 con Activado y Código desactivados, PGM Ninguno, PGM modo Pulso y Acción de área Ninguno." src="./protegus-app/sp3-control-1-phone.webp" /><span class="trik-mob-pair__caption">Entrada/Salida control</span></span>
    <span class="trik-mob-pair__item"><img class="trik-mob-img" alt="Aplicación Protegus, «PGM → Control», parte inferior: Control de teclado Paradox: Tecla de utilidad 1 (2), Estados de área; Tecla de utilidad 2 (5), PGM Garden lights - SP3 9 I/O, PGM modo Pulso; teclas 3 a 6, PGM Ninguno, PGM modo Pulso." src="./protegus-app/sp3-control-2-phone.webp" /><span class="trik-mob-pair__caption">Control de teclado Paradox</span></span>
    </span>

    Con un teclado Crow, la aplicación muestra el grupo **Control de salida de teclado Crow** en lugar de las teclas Paradox.

=== "TrikdisConfig"

    **Pestaña "Control"**
    {: .trik-tab-title }

    <img alt="TrikdisConfig, ventana PGM, pestaña Control. Control de Entrada/Salida muestra los lectores iButton, Wiegand 1 (G/Y) y Wiegand 2 (I/O), con PGM Ninguno, PGM modo Pulso y acción Desarmar; Control de teclado Paradox muestra Llave de utilidad 1 en Estados de área." src="./image86.webp" style="width:7.086614173228346in;height:2.5236220472440944in" />

**Grupo de configuraciones "Control de Entrada/Salida"**

- **Lector** – se indican los lectores que se pueden conectar al panel de seguridad.

- <span class="trik-term"><span class="trik-term-app"><strong>Activado</strong></span><span class="trik-term-tc"><span class="trik-term-note"> (TrikdisConfig: </span><strong>EN</strong><span class="trik-term-note">)</span></span></span> – marque la casilla para permitir que el lector controle la salida PGM.

- **Código** - marque la casilla para que con el código de usuario se pueda controlar la salida PGM especificada o el modo de protección.

- **PGM** – especificar la salida PGM que controlará el lector. La salida PGM debe configurarse en modo de <span class="trik-term"><span class="trik-term-app"><strong>Mando a distancia</strong></span><span class="trik-term-tc"><span class="trik-term-note"> (TrikdisConfig: </span><strong>Control remoto</strong><span class="trik-term-note">)</span></span></span>.

- **PGM modo** – establecer el modo de activación de la salida PGM (<span class="trik-term"><span class="trik-term-app"><strong>Pulso / Level</strong></span><span class="trik-term-tc"><span class="trik-term-note"> (TrikdisConfig: </span><strong>Pulso / Nivel</strong><span class="trik-term-note">)</span></span></span>).

- **Acción de área** - indica el cambio del modo de seguridad del panel de seguridad cuando se acerca una llave iButton o una tarjeta RFID al lector.

**Grupo de configuraciones "Control de teclado Paradox"**

- <span class="trik-term"><span class="trik-term-app"><strong>Tecla de utilidad</strong></span><span class="trik-term-tc"><span class="trik-term-note"> (TrikdisConfig: </span><strong>Llave de utilidad</strong><span class="trik-term-note">)</span></span></span> - si mantiene presionadas las teclas de función durante 3 segundos, se activará la salida PGM. La salida PGM se activará por una duración de pulso (si el modo de operación es **Pulso**) o el nivel de la señal de salida PGM cambiará (si el modo de operación es <span class="trik-term"><span class="trik-term-app"><strong>Level</strong></span><span class="trik-term-tc"><span class="trik-term-note"> (TrikdisConfig: </span><strong>Nivel</strong><span class="trik-term-note">)</span></span></span>).

**Horarios de las salidas**

=== "Protegus app"

    Abre **PGM → Agendarios**. Toca una hora para cambiarla, activa el horario con su interruptor y toca la flecha para elegir los días. Los días de inicio y de fin se eligen por separado.

    ![Aplicación Protegus, «PGM → Agendarios»: el primer horario va de las 19:00 a las 23:00 («Hora de inicio» y «Para el tiempo»), todos los días de la semana, activado; los demás, de 00:00 a 00:00, sin días y desactivados.](./protegus-app/sp3-output-schedulers-phone.webp){ .trik-mob-img }

=== "TrikdisConfig"

    **Pestaña "Horario"**
    {: .trik-tab-title }

    <img alt="TrikdisConfig, ventana PGM, pestaña Horario. La tabla muestra Núm., Habilitar, Tiempo desde y Tiempo hasta, con casillas para Lun a Dom en ambos horarios; las horas visibles son 00:00 y las casillas están sin marcar." src="./image87.webp" style="width:7.086614173228346in;height:2.1102362204724407in" />

- **Núm.** – número de horario en la lista.

- **Habilitar** – activa la programación.

- <span class="trik-term"><span class="trik-term-app"><strong>Hora de inicio</strong></span><span class="trik-term-tc"><span class="trik-term-note"> (TrikdisConfig: </span><strong>Tiempo desde</strong><span class="trik-term-note">)</span></span></span> – establece la hora en que se activará OUT (hora de inicio programada).

- <span class="trik-term"><span class="trik-term-app"><strong>Para el tiempo</strong></span><span class="trik-term-tc"><span class="trik-term-note"> (TrikdisConfig: </span><strong>Tiempo hasta</strong><span class="trik-term-note">)</span></span></span> – configura la hora en que se apagará OUT (hora de finalización programada).
- **Lun – Dom** – puedes marcar los días de la semana en que OUT deberá activarse/desactivarse.

**Termostatos**

=== "Protegus app"

    Abre **PGM → Termostatos** y toca un termostato.

    ![Aplicación Protegus, «PGM → Termostatos»: primer termostato, Heating - SP3 8 I/O, Living room - Calor - Temperatura 21.50; las otras tres filas, Ninguno.](./protegus-app/sp3-thermostats-phone.webp){ .trik-mob-img }

    Los demás ajustes del termostato aparecen al activar **Activo**.

=== "TrikdisConfig"

    **Pestaña "Termostato"**
    {: .trik-tab-title }

    <img alt="TrikdisConfig, ventana PGM, pestaña Termostato. La tabla muestra Núm., PGM Núm., Acción, Activar, Sensor Núm. y Temperatura; en las filas visibles figuran PGM N/A, Acción Calor, Sensor N/A y Temperatura 0." src="./image88.webp" style="width:7.086614173228346in;height:3.4173228346456694in" />

- **Núm.** – el número del termostato en la lista.

- <span class="trik-term"><span class="trik-term-app"><strong>Salida asignada</strong></span><span class="trik-term-tc"><span class="trik-term-note"> (TrikdisConfig: </span><strong>PGM Núm.</strong><span class="trik-term-note">)</span></span></span> – especifica el número de salida PGM que controlará el termostato.

- **Acción** – configura el modo de funcionamiento del termostato: calefacción o refrigeración.

- <span class="trik-term"><span class="trik-term-app"><strong>Activo</strong></span><span class="trik-term-tc"><span class="trik-term-note"> (TrikdisConfig: </span><strong>Activar</strong><span class="trik-term-note">)</span></span></span> – si la casilla está marcada, el termostato funcionará con el sensor de temperatura seleccionado de acuerdo con la temperatura establecida.

- <span class="trik-term"><span class="trik-term-app"><strong>Sensor asignado</strong></span><span class="trik-term-tc"><span class="trik-term-note"> (TrikdisConfig: </span><strong>Sensor Núm.</strong><span class="trik-term-note">)</span></span></span> – asigna un sensor de temperatura al termostato.

- **Temperatura –** establece la temperatura que mantendrá el termostato.

**Pestaña "SMS y llamadas"** *Solo en TrikdisConfig.*

<img alt="TrikdisConfig, ventana PGM, pestaña SMS y llamadas. Para Usuario 1, la tabla muestra las filas Evento y Restauración de las salidas PGM, con casillas SMS y Llam. sin marcar." src="./image89.webp" style="width:7.086614173228346in;height:2.2913385826771653in" />

Esta pestaña se mostrará si hay al menos un número de teléfono de usuario introducido en la ventana *"Usuarios y Reportes"*. Esta configuración solo se puede realizar para los primeros 8 usuarios.

- **PGM** – muestra el número de salida OUT y el tipo de evento de activación/desactivación (“Evento” - evento de activación de salida OUT y “Restauración” - evento de desactivación de salida OUT).

- **Usuario / SMS y Llam.** – elige a qué usuarios informar utilizando mensajes SMS y/o llamadas telefónicas cuando la salida OUT está activada/desactivada.

### Ventana "Sensores"

=== "Protegus app"

    Abre **Sensores**. Arriba se elige **Tipo de sensor**; para configurar un sensor, tócalo en la lista.

    ![Aplicación Protegus, «Sensores»: Tipo de sensor Dallas 1-Wire; 1 Living room, Sensor en entrada de 1W; 2 a 8, Desactivado.](./protegus-app/sp3-sensors-phone.webp){ .trik-mob-img }

    ![Aplicación Protegus, ventana de un sensor: Nombre Living room, Tipo de módulo Sensor en entrada de 1W, Número de serie 28FF6A1B3C160452, Max. temp. 30, Enviar evento cuando se alcance el máximo desactivado, Min. temp. 5, Enviar evento cuando se alcance el mínimo desactivado y Retardo 0 min.](./protegus-app/sp3-sensor-phone.webp){ .trik-mob-img }

    **Retardo** funciona a partir del firmware 1.15.

=== "TrikdisConfig"

    <img alt="TrikdisConfig, ventana «Sensores». La tabla incluye tipo de módulo, número de serie, nombre del sensor, máximo, mínimo, alto, bajo y retraso. El menú abierto «Tipo de sensor» ofrece «Dallas 1-Wire» y «Humedad y Temperatura (AM23xx serie)»." src="./image90.webp" style="width:7.086614173228346in;height:2.8622047244094486in" />

- **ID** – número del sensor de temperatura en la lista.

- **Tipo de módulo** – elige un sensor de temperatura para asignar a la ID.

- **Núm. de serie –** número de serie del sensor de temperatura leído por el panel de control**.**

- <span class="trik-term"><span class="trik-term-app"><strong>Nombre</strong></span><span class="trik-term-tc"><span class="trik-term-note"> (TrikdisConfig: </span><strong>Nombre del sensor</strong><span class="trik-term-note">)</span></span></span> – asigna un nombre al sensor de temperatura.

- <span class="trik-term"><span class="trik-term-app"><strong>Max. temp.</strong></span><span class="trik-term-tc"><span class="trik-term-note"> (TrikdisConfig: </span><strong>Máximo</strong><span class="trik-term-note">)</span></span></span> – cuando el valor medido (temperatura, humedad o voltaje) es superior a esta configuración, se generará un informe de evento. Para que se genere un mensaje de evento, la casilla <span class="trik-term"><span class="trik-term-app"><strong>Enviar evento cuando se alcance el máximo</strong></span><span class="trik-term-tc"><span class="trik-term-note"> (TrikdisConfig: </span><strong>Alto</strong><span class="trik-term-note">)</span></span></span> debe estar marcada.

- <span class="trik-term"><span class="trik-term-app"><strong>Min. temp.</strong></span><span class="trik-term-tc"><span class="trik-term-note"> (TrikdisConfig: </span><strong>Mínimo</strong><span class="trik-term-note">)</span></span></span> – cuando el valor medido (temperatura, humedad o voltaje) es inferior a esta configuración, se generará un informe de evento. Para que se genere un mensaje de evento, la casilla <span class="trik-term"><span class="trik-term-app"><strong>Enviar evento cuando se alcance el mínimo</strong></span><span class="trik-term-tc"><span class="trik-term-note"> (TrikdisConfig: </span><strong>Bajo</strong><span class="trik-term-note">)</span></span></span> debe estar marcada.

- <span class="trik-term"><span class="trik-term-app"><strong>Retardo</strong></span><span class="trik-term-tc"><span class="trik-term-note"> (TrikdisConfig: </span><strong>Retraso</strong><span class="trik-term-note">)</span></span></span> - se enviará un evento si el valor medido (Máx. o Mín.) por el sensor se excede dentro del tiempo establecido. El tiempo de retraso se ingresa en minutos.

- **Tipo de sensor** – elige el tipo de sensor de temperatura conectado (**Dallas 1Wire** - se pueden conectar hasta 8 sensores de temperatura de este tipo. Si se eligen los sensores de Dallas, se vincularán automáticamente; **Humedad y temperatura (AM23xx serie)** - se puede conectar un sensor de temperatura y humedad AM2301. Si se va a utilizar el sensor de Humedad y Temperatura, debe elegirse manualmente en **Tipo de módulo**).

### Ventana "Eventos de sistema"

**Eventos**

=== "Protegus app"

    Abre **Eventos del sistema**. Cada evento se activa con el interruptor de su fila; toca la flecha para ver **Informe a CRA**, **Reporte a la nube** y **Código CID**.

    ![Aplicación Protegus, «Eventos del sistema», eventos activados con su código CID: Batería baja 302, Prueba periódica 602, Armar/Desarmar 401, RS485 fallo 333, Alta temperatura 158, Baja temperatura 159, Sensor de temperatura perdido 380, Interferencia GSM 344, AC fallo 301 y Parcial ARM 456.](./protegus-app/sp3-events-phone.webp){ .trik-mob-img }

=== "TrikdisConfig"

    **Pestaña "Eventos"**
    {: .trik-tab-title }

    <img alt="TrikdisConfig, ventana Eventos de sistema, pestaña Eventos. La tabla muestra ID, Nombre del evento, Habilitar, CRA, Prot., Código CID, SMS texto del evento y SMS texto de restauración; entre los eventos visibles están Batería baja, Periodo de prueba, Armar/Desarmar y Falla RS485." src="./image91.webp" style="width:7.086614173228346in;height:2.2913385826771653in" />

- **ID** – número de evento en la lista.

- **Nombre del evento** – nombre del evento.

- **Habilitar** – permite el reconocimiento de eventos y la generación de informes.

- <span class="trik-term"><span class="trik-term-app"><strong>Informe a CRA / Reporte a la nube</strong></span><span class="trik-term-tc"><span class="trik-term-note"> (TrikdisConfig: </span><strong>CRA / Prot.</strong><span class="trik-term-note">)</span></span></span> – los informes de eventos seleccionados se enviarán al CRA y/o a la nube de Protegus.

- **Código CID** – código Contact ID del evento.

- **SMS texto del evento** – texto SMS de evento. *Solo en TrikdisConfig.*

- **SMS texto de restauración** – texto SMS de evento de restauración. *Solo en TrikdisConfig.*

**Pestaña "SMS y llamadas"** *Solo en TrikdisConfig.*

<img alt="TrikdisConfig, ventana Eventos de sistema, pestaña SMS y llamadas. La tabla muestra ID, Evento de texto SMS y, para Usuario 1, casillas SMS y Llam. sin marcar." src="./image92.webp" style="width:7.086614173228346in;height:2.283464566929134in" />

Esta pestaña se mostrará si hay al menos un número de teléfono de usuario introducido en la ventana *"Usuarios y Reportes"*.

- **ID** – número y palabra de identificación (Evento, Restauración) del evento.

- **Evento de texto SMS** – texto que se usará en mensajes de SMS del evento.

- **Usuario / SMS y Llamada** – elige las formas en que se informará a los usuarios sobre cada evento: mensaje **SMS** y/o **Llamada** telefónica.

### Ventana "Registro de eventos"

=== "Protegus app"

    Abre **Log de eventos** y toca **Leer log**. El evento más reciente aparece arriba, con su código y su hora. Si el código de administrador no es el de fábrica, la aplicación lo pide. El botón **Borrar log** solo lo ven los usuarios que pueden cambiar los ajustes.

    ![Aplicación Protegus, «Log de eventos»: botones Leer log y Borrar log; eventos 8 a 1, del más reciente al más antiguo: Sistema 1 desarmado. Usuario Nº1, 2026-10-07 07:40:55; Prueba periódica; Entrada restaurada. IN3; Alarma en entrada IN3; Sistema 1 armado. Usuario Nº1; AC restauración; AC fallo; Sistema 1 desarmado. Usuario Nº2, 2026-10-06 07:45:12.](./protegus-app/sp3-eventlog-phone.webp){ .trik-mob-img }

=== "TrikdisConfig"

    <img alt="TrikdisConfig, ventana Registro de eventos. Sobre la tabla están los botones Leer Registro y Borrar Registro; las columnas son Evento Núm., Tiempo, CID y Definición de evento." src="./image93.webp" style="width:7.086614173228346in;height:2.4606299212598426in" />

- Botón <span class="trik-term"><span class="trik-term-app"><strong>Leer log</strong></span><span class="trik-term-tc"><span class="trik-term-note"> (TrikdisConfig: </span><strong>Leer Registro</strong><span class="trik-term-note">)</span></span></span> – comando para leer el registro de eventos desde la memoria del dispositivo.

- <span class="trik-term"><span class="trik-term-app"><strong>Borrar log</strong></span><span class="trik-term-tc"><span class="trik-term-note"> (TrikdisConfig: </span><strong>Borrar Registro</strong><span class="trik-term-note">)</span></span></span> – comando para borrar las entradas del registro de eventos de la memoria del dispositivo.

- En la tabla, puedes encontrar el **Evento** **Núm.**, **Tiempo**, código **CID** y **Definición de evento**. El registro de eventos puede mostrar hasta 1000 eventos almacenados en la memoria del „FLEXi“ SP3.

### Restablecer la configuración predeterminada

Para restablecer la configuración predeterminada del panel de control, haz clic en el botón **Restaurar** en TrikdisConfig.

<img alt="TrikdisConfig: botón Restaurar resaltado junto a Configuraciones predeterminadas." src="./image94.webp" style="width:7.086614173228346in;height:1.078740157480315in" />

### Configuración remota con TrikdisConfig <span id="513-control-remoto-con-trikdisconfig"></span>

!!! warning "Importante"
    La configuración remota solo funcionará si:
    
    1.  Tarjeta SIM activada con PIN ingresado o requisito de código PIN
        deshabilitado, o dispositivo conectado a una red WiFi;
    
    2.  El servicio Protegus está habilitado. Ver 5.4 "Usuarios y
        Reportes" en "Protegus";
    
    3.  Encendido (el LED "**PWR**" parpadea en verde);
    
    4.  Cuando está registrado en la red (el LED "**NET**" está en verde fijo
        cuando está registrado en una red móvil; y/o el LED "**MOD**" está
        en verde fijo cuando está conectado a una red WiFi).
1.  En su PC abra el software de configuración de TrikdisConfig.

2.  En el campo "**ID único**", ingrese el IMEI o ID único del panel de control. Este número puede ser encontrado en el dispositivo y en la etiqueta del empaque.

<img alt="TrikdisConfig, sección «Acceso remoto». El campo «ID único» y el botón «Configuración» están resaltados para conectarse a un panel de control." src="./image95.webp" style="width:7.086614173228346in;height:2.1496062992125986in" />

3. (Opcional) En el campo "**Nombre del sistema**", escriba el nombre del panel de control.

2.  Presione “**Configuración”**.

3.  Se abrirá la ventana de configuración del panel de control. Presione el botón **Leer [F4]** para leer la configuración del panel de control. Si aparece una ventana pidiéndole que ingrese el código de administrador o instalador, ingrese el código de administrador o instalador de 6 dígitos. Para guardar la contraseña, marque la casilla **Recordar contraseña**.

4.  Establezca la configuración deseada y presione **Escribir** **[F5]** cuando haya terminado.

### Prueba del panel de control <span id="514-desempeno-de-la-prueba"></span>

Una vez completada la configuración e instalación, realice una verificación del sistema:

1.  Genere un evento:

    - armar/desarmar el sistema con el teclado del panel de control;

    - activar una zona cuando el sistema está armado.

2.  Verifique que los eventos se reciban en la CRA y/o en la aplicación Protegus2.

3.  Para probar las salidas del panel de control (PGM), enciéndalas remotamente y verifique su funcionamiento.

4.  Si se utilizará el control remoto del panel de control, arme y desarme el sistema de forma remota con la aplicación Protegus2.

### Actualización de firmware

!!! note
    Después de conectar el „FLEXi" SP3 a TrikdisConfig, el
    programa solicitará automáticamente actualizar el firmware si existen
    actualizaciones disponibles. Se necesita una conexión a Internet para
    esta función. / Si el software antivirus está instalado en su
    computadora, puede bloquear la función de actualización automática de
    firmware. En este caso, deberá configurar su software antivirus.
El firmware del „FLEXi“ SP3 también se puede actualizar manualmente. Todas las configuraciones anteriores del „FLEXi“ SP3 permanecen sin cambios después de una actualización. Si el firmware se instala manualmente, se puede cambiar a una versión más nueva o más antigua.

Realiza estos pasos:

1.  Ejecuta ***TrikdisConfig**.*

2.  Conecta el „FLEXi“ SP3 a una computadora con un cable USB Mini-B (placas SP3_8xx: USB Type-C) o conéctate al „FLEXi“ SP3 de forma remota. Si existe una versión más reciente del firmware, el programa ofrecerá instalarlo automáticamente.

3.  Abre la ventana **Firmware** de TrikdisConfig.

<img alt="TrikdisConfig, ventana «Firmware». El campo «Abrir archivo de firmware» está vacío; a su lado aparecen el botón «Abrir firmware» y el botón deshabilitado «Actualizar (F12)». La barra de progreso muestra 0%." src="./image96.webp" style="width:7.086614173228346in;height:2.9488188976377954in" />

4. Haz clic en el botón **Abrir firmware** y elige el archivo de firmware requerido.

2.  Haga clic en el botón **Actualizar [F12]**.

3.  Espera a que finalicen las actualizaciones.

Una vez que se finalice la configuración, haz clic en el botón **Escribir [F5]** y desconecta el cable USB.

## Garantía y Limitación de Responsabilidad.

El panel de control tiene una garantía de 24 meses a partir de la fecha de la compra. Durante el período de garantía, se garantizan reparaciones sin costo por fallas causadas por el fabricante.

La garantía es válida si el panel de control fue instalado por personal capacitado siguiendo las instrucciones en este documento y las regulaciones aplicables para la instalación de equipos eléctricos y operado siguiendo las instrucciones de este documento y las regulaciones aplicables para la operación segura de equipos eléctricos.

El panel de control debe enviarse a reparación en el embalaje del fabricante junto con un informe de defectos que indique las características del funcionamiento defectuoso.

Una vez que la garantía ha expirado, el mantenimiento técnico y las reparaciones del panel de control corren a cargo del comprador.

La garantía puede finalizar antes de tiempo si:

- Personal no autorizado reparó o intentó reparar el panel de control;

- El panel se usó para cualquier otro propósito que no sea el propuesto;

- El panel fue almacenado y/o instalado en lugares inadecuados con condiciones climáticas incompatibles o un ambiente químico corrosivo;

- El panel se rompió por fuerza mecánica y/o se dañó intencionalmente;

- El panel fue dañado por *circunstancias de fuerza mayor* (descarga de rayos, etc.).

El fabricante no es responsable por:

- el funcionamiento defectuoso del panel de control si el panel no se instala o no se usa de acuerdo con su manual.

- el funcionamiento defectuoso del panel de control si la causa es un mal funcionamiento o pérdida de conectividad GSM/GPRS/Internet o fallas en la red del operador.

- restricciones o terminación de los servicios de conectividad GSM/GPRS/Internet al comprador o usuario del panel, y no se compensará al comprador o usuario del panel por los daños a la propiedad o no relacionados a la propiedad causados por esto.

- restricciones o terminación del servicio de suministro eléctrico al comprador o usuario del panel, y no se compensará al comprador o usuario del panel por los daños a la propiedad o no relacionados a la propiedad causados por esto.

- robo, incendio en las instalaciones o cualquier otra pérdida sufrida por el comprador o usuario del panel, y no compensará al comprador o usuario del panel por los daños a la propiedad o no relacionados a la propiedad causados por estos eventos.

## Medidas de precaución

Lea este manual atentamente antes de usar el panel de control.

El panel de control „FLEXi“ SP3 es un dispositivo eléctrico, lo que significa que debe ser instalado y mantenido solo por personal capacitado siguiendo las instrucciones de este documento y las regulaciones aplicables para la instalación de equipos eléctricos.

¡La alimentación al panel debe estar desconectada durante la instalación!

El panel de control debe instalarse en una ubicación con acceso limitado dentro de las instalaciones y tener una distancia segura a los equipos electrónicos sensibles. El panel no es resistente a vibraciones, otros efectos mecánicos, humedad y ambientes químicos corrosivos. El panel de control cumple con los requerimientos aplicables a la Especificación Ambiental Clase II de la Norma EN 50131.

!!! warning

    Las carcasas, transformadores, baterías y equipos de programación
    utilizados deben cumplir los requisitos de seguridad de la norma EN
    60950.
    
    El dispositivo se alimenta de una red de suministro eléctrico de 230 V y
    50 Hz a través de un transformador reductor Clase II que reduce el
    voltaje a 16-18 V o de una fuente de alimentación DC de 16-24 V. Se
    utiliza una batería de 12 V con al menos 7 Ah de capacidad como fuente
    de alimentación auxiliar. El consumo de corriente depende de la potencia
    de los dispositivos externos conectados.
    
    Para protección, se debe instalar en el circuito de alimentación un
    interruptor de seguridad automático de dos polos. El espacio entre los
    contactos abiertos debe ser de al menos 3 mm. El interruptor de
    seguridad debe instalarse en una ubicación conocida por los
    especialistas que proveen mantenimiento al panel de control.
    
    Para desconectar el panel de control de la red eléctrica:
    
    - de la red de AC: apague el interruptor de seguridad automático;
    
    - de la batería: desconecta las terminales.
