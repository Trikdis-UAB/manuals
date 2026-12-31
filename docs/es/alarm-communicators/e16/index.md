# Comunicador Ethernet E16

<div style="text-align: center;">
  <img src="./image1.webp" alt="Parte frontal del comunicador Ethernet TRIKDIS E16. Los indicadores son NETWORK, DATA, POWER y TROUBLE; los terminales son +DC, -DC, CLK, DATA, I/O 1, I/O 2, I/O 3, COM, A RS485 y B RS485. Etiqueta de alimentación: 10–18 VDC, 0.25 A Max." width="400">
</div>

## Descripción

La función del Comunicador E16 es de mejorar los paneles de control compatibles para la señalización de eventos y control va través de Internet.

El comunicador transmite información de eventos completos al Central de Monitoreo.

El comunicador también funciona con la aplicación Protegus2. Con Protegus2, los usuarios pueden controlar el sistema de alarma de forma remota y obtener notificaciones de cualquier evento de seguridad. La app de Protegus2 es compatible con todos los paneles de control de varios fabricantes que son soportados por el comunicador E16. El comunicador puede transmitir notificaciones de eventos al Central de Monitoreo y trabajar de forma simultanea con Protegus2.

El Comunicador E16 se puede conectar directamente con los paneles de control DSC®, Paradox®, UTC Interlogix® (CADDX), Innerrange®, Texecom®, Honeywell®, Crow® and Pyronix®. Para paneles de otros fabricantes utilice el comunicador E16T.

**Características**

Envía eventos al receptor en una CRA:

- Envía eventos a los receptores de hardware o software TRIKDIS que funcionan con cualquier software de monitoreo.

- Puede enviar información de eventos a SIA DC-09 receptores.

- Puede enviar información de eventos a SUR-GARD receptores. El anexo contiene tabla de conversión de los códigos (Contacto ID a SIA).

- Supervisión de la conexión mediante sondeo al receptor de IP cada 30 segundos (o por período definido por el usuario).

- Canal de respaldo, que se utilizará si se pierde la conexión con el canal primario.

- Con canales de comunicación paralelos se pueden enviar eventos a dos receptores al mismo tiempo.

- Cuando el servicio *Protegus* está habilitado, los eventos se envían primero a CRA, y solo luego se envían a los usuarios de la aplicación.

Funciona con la aplicación Protegus2:

- Notificaciones de sonidos especiales y "Push" que informan sobre eventos.

- Armado/Desarmado de forma remota.

- Control remoto de dispositivos conectados (luces, portones/barreras, sistemas de ventilación, calefacción, aspersores, etc.).


- Monitorización remota de la temperatura (con los expansores iO y iO-WL).

- Diferentes derechos de usuario para administrador y instalador.

**Informes a los usuarios finales:**

- Los usuarios pueden ser informados sobre eventos con aplicación Protegus2.

**Salidas y entradas controlables:**

- 3 entradas/salidas universales. Modo de funcionamiento se establece como entrada o salida.

- Salidas controladas por Protegus2.

- Añada entradas y salidas controlables adicionales con expansores iO cableados e inalámbricos.

**Configuración rápida:**

- Las configuraciones pueden guardarse en un archivo y escribirse rápidamente en otros comunicadores.

- Dos niveles de acceso para configurar el dispositivo para el administrador de CRA y para el instalador.

- Configuración remota y actualización de firmware.

### Lista de paneles de Control compatibles 

| Fabricante | Modelo |
|------------|--------|
| DSC® | <u>PC585</u>, PC1404, <u>PC1565</u>, <u>PC1616</u>, <u>PC1832</u>, <u>PC1864</u>, PC5020 |
| PARADOX® | <u>SPECTRA SP4000</u>, <u>SP5500</u>, <u>SP6000</u>, <u>SP7000</u>, <u>SP65</u>, <u>SP5500+</u>, <u>SP6000+</u>, <u>SP7000+</u> |
| PARADOX® | <u>MAGELLAN MG5000</u>, <u>MG5050</u>, MG5050E, <u>MG5050+</u> |
| PARADOX® | <u>DIGIPLEX EVO192</u>, <u>EVOHD</u>, NE96, EVO48, EVO96 |
| PARADOX® | SPECTRA 1727, 1728, 1738 |
| PARADOX® | ESPRIT E55, 728ULT, 738ULT |
| UTC Interlogix® | <u>NetworX (Caddx) NX-4v2</u>, <u>NX-6v2</u>, <u>NX-8v2</u>, <u>NX-8E</u> |
| Texecom® | Premier 412, 816, 832, 832+ /​ <u>Premier 24</u>, <u>48</u>, <u>88</u>, <u>168</u> /​ <u>Premier Elite 12</u>, <u>24</u>, <u>48</u>, <u>64</u>, <u>88</u>, <u>168</u> |
| Pyronix® | MATRIX 424, MATRIX 832, MATRIX 832+, MATRIX 6, MATRIX 816 |
| Innerrange® | Inception, Integriti |
| Honeywell® | <u>Ademco Vista-15</u>, <u>Ademco Vista-20</u>, <u>Ademco Vista-48</u> |
| Crow® | Runner 4/​8, Runner 8/​16 |

**<u>Subrayado</u>** - paneles de control controlados directamente por E16. Paneles de control Paradox, que se controlan directamente, debe contener la versión de firmware V.4 o superior.

\* conéctese con paneles de control de otros fabricantes con el comunicador E16T.

### Especificaciones 

| Parámetro | Descripción |
|----|----|
| Entradas /​Salidas universales | 3, se puede establecer ya sea como entrada IN con el tipo: NC, NO, NC con EOL, NO con EOL, NC con DEOL, NO con DEOL (EOL = 2,2 kΩ), o la salida OUT (colector abierto (OC) hasta 0,15 A, 30 V CC máx.). /​ Expandible con expansores de la serie iO. |
| Voltaje de la fuente de alimentación | 10-18 V DC |
| Consumo de corriente | 100 mA (en modo de espera) /​ Hasta 250 mA (mientras envía datos) |
| Conexión Ethernet | Conector IEEE 802.3, 10 Base-T, RJ45 |
| Protocolos de Transmisión | TRK, DC-09_2007, DC-09_2012, TL150 |
| Cifrado de mensajes | AES 128 |
| Memoria | Hasta 60 mensajes |
| Modificación de los ajustes | Con el software de configuración TrikdisConfig de forma remota o local a través del puerto USB Mini-B |
| Entorno de Operación | Temperatura de -10 °C a 50 °C, humedad relativa - hasta 80% a +20 °C |
| Dimensiones del Comunicador | 88 x 62 x 25 mm |
| Peso | 80 g |

### Tablero del Comunicador

1.  Luces Indicadoras.

2.  Ranura Frontal de Apertura de la Cubierta.

3.  Terminal para conexiones externas.

4.  Puerto USB Mini-B para la programación del comunicador.

5.  Conexión Ethernet zócalo RJ45.

<img alt="Comunicador E16: a la izquierda, vista frontal con 1, luces NETWORK, DATA, POWER y TROUBLE, y 2, ranura para abrir la cubierta. A la derecha, interior con la cubierta retirada: 3, bloque de terminales etiquetados +DC, -DC, CLK, DAT, I/O1, I/O2, I/O3, COM, A RS485 y B RS485; 4, puerto USB Mini-B; 5, zócalo Ethernet RJ45." src="./image4.webp" style="width:4.724409448818897in;height:2.838582677165354in" />

### Propósito de las terminales

| Terminal | Descripción |
|----------|-------------|
| +DC | Terminal de fuente de alimentación (terminal positivo de 10-18 V CC) |
| -DC | Terminal de alimentación (terminal negativo de 0 V CC) |
| CLK | Terminal de bus serial para conexión directa al panel de control |
| I/​O 1 | 1r terminal de entrada/​salida |
| I/​O 2 | 2do terminal de entrada/​ salida |
| I/​O 3 | 3ro terminal de entrada/​salida |
| COM | Común (negativo) |
| A RS485 | Contacto A del bus RS485 para conectar la entrada iO o expansor de salida u otros aditamentos |
| B RS485 | Contacto B del bus RS485 para conectar la entrada iO o expansor de salida u otros aditamentos |

### LED indicador de operación

| Indicador | Estado de la luz | Descripción |
|-----------|------------------|-------------|
| NETWORK | Off | No conectado a una red de computador |
| NETWORK | Verde sólido | El comunicador está conectado a una red de computador |
| DATA | Off | No hay eventos no enviados |
| DATA | Verde sólido | Los eventos no enviados se almacenan en el búfer |
| DATA | Verde parpadeando | (Modo de configuración) Los datos se transfieren a/desde el comunicador |
| POWER | Off | La fuente de alimentación está apagada o desconectada |
| POWER | Verde sólido | La fuente de alimentación está encendida con suficiente voltaje |
| POWER | Amarillo sólido | La tensión de alimentación es insuficiente (≤11.5V) |
| POWER | Verde sólido y parpadeo amarillo | (Modo de configuración) Comunicador está listo para la configuración |
| POWER | Amarillo sólido | (Modo de configuración) No hay conexión con la computadora |
| TROUBLE | Off | No hay problemas de operación |
| TROUBLE | 1 parpadeo rojo | Error de conexión en el nivel "físico" (PHY Link status error), revisa el cable LAN |
| TROUBLE | 2 parpadeos rojos | Error de DHCP |
| TROUBLE | 3 parpadeos rojos | Error de DNS |
| TROUBLE | 6 parpadeos rojos | No hay conexión con el receptor |
| TROUBLE | 7 parpadeos rojos | Conexión perdida con el panel de control |
| TROUBLE | Parpadeo rojo | (Modo de configuración) Fallo de memoria |
| TROUBLE | Rojo sólido | (Modo de configuración) El firmware está dañado |

### Esquema estructural del uso del dispositivo E16

<img alt="Diagrama de bloques: panel de control → comunicador Ethernet E16 → router → internet. Desde internet, una ruta va al servidor Protegus y después a un teléfono con la app Protegus; otra va a un receptor y después al software de monitoreo de una central receptora de alarmas." src="./image5.webp" style="width:7.0875in;height:2.923611111111111in" />

!!! note "Nota"
    Antes de empezar, asegúrese de tener todo lo necesario:
    
    1.  Cable USB (tipo Mini-B) para la configuración.
    
    2.  Por lo menos 4 alambres para conectar el comunicador con el panel de
        control.
    
    3.  Un cable CRP2.4 para conectarse con el puerto serial del panel de
        Paradox.
    
    4.  Desatornillador de cabeza plana de 2,5 mm.
    
    5.  Manual de instalación del panel de control de seguridad.
    
    Ordene los componentes necesarios de forma separada de su distribuidor
    local.
## ¿Cómo configurar el comunicador con el software de TrikdisConfig?

1.  Descargue el software de TrikdisConfig de [www.trikdis.com](http://www.trikdis.com) ([descarga directa](https://drive.google.com/uc?export=download&id=1yXhcBs9oGJ6_qNTElp77_pmi1miGmpQV)) e instálelo.

2.  Abra la cubierta del E16 con el desatornillador de cabeza plana como se muestra a continuación:

    <img alt="Dos dibujos muestran un desatornillador de cabeza plana introducido en la ranura de apertura de la cubierta del E16 y luego movido hacia abajo para liberar la cubierta frontal. Un detalle separado etiqueta el conector USB Mini-B." src="./image6.webp" style="width:6.876680883639545in;height:1.850003280839895in" />

3.  Usando el cable USB mini-B conecte el E16 a la computadora.

4.  Abra el programa de configuración de TrikdisConfig. El software reconocerá de forma automática el comunicador conectado y abrirá una ventana para su configuración.

5.  Haga clic en **Leer [F4]** para leer la información sobre los parámetros del comunicador. Si se solicita, ingrese el código de 6 dígitos del Administrador o del Instalador en la ventana emergente.

A continuación, habrá una descripción de las opciones que necesitan ser configurados para el comunicador, para que este empiece a enviar notificaciones al CRA y para permitir que el control de seguridad sea controlado por la app de Protegus2.

### Opciones de conexión para la app de Protegus2

**En la ventana de “Ajustes del sistema”:**

<img alt="TrikdisConfig, ventana Ajustes del sistema del E16. Los números rojos señalan: 1, Tipo de panel, con una opción PARADOX seleccionada; 2, Control directo, marcado; 3, Contraseña de descarga de PC." src="./image7.webp" style="width:7.082677165354331in;height:1.7834645669291338in" />

1.  Seleccione el tipo de panel de control que será conectado al comunicador.

2.  Active Armado/Desarmado Remoto si usted desea que los usuarios puedan tener control del panel en la app de Protegus2 con su código. Esta opción sólo es mostrada en paneles controlados de forma directa.

3.  Para el control directo de los paneles de Paradox y Texecom ingrese la contraseña de la descarga del panel de su Computadora. Debe ser idéntica a la contraseña que fue ingresada en el panel de control.

!!! note "Nota"
    Para que funcione el control directo del panel, usted necesitará cambiar
    las opciones del panel. El cómo hacer esto está descrito en el capitulo
    4 "Programando el panel de control para leer eventos y tener control
    directo". En esta sección usted encontrará información de como cambiar
    la contraseña de la descarga de la computadora/UDL.
**Ventana de “Informes para usuario”, pestaña de “Servicio Protegus”:**

<img alt="TrikdisConfig, ventana «Informes para usuario», sección «Servicio PROTEGUS». Las llamadas señalan la casilla «Activar conexión» marcada y el campo «Código de acceso a Protegus»." src="./image8.webp" style="width:7.082677165354331in;height:1.7716535433070866in" />

4. Habilitar la conexión a la Servicio Protegus.

2.  Cambie el Código de acceso de la nube para iniciar sesión con Protegus si usted desea que los usuarios requieran ingresarlo cuando se agrega el sistema a la app de Protegus2 (contraseña por defecto – 123456).

Cuando termine con la configuración, de clic en **Escribir [F5]** y desconecte el cable USB.

!!! note "Nota"
    Para más información sobre otras opciones de E16 en
    TrikdisConfig vea el capitulo 6 de "Descripción de la ventana de
    TrikdisConfig".
### Configuración para conectarse con el CRA 

**En la ventana de “Ajustes del sistema”:**

<img alt="TrikdisConfig, «Ajustes del sistema» del E16. Los números rojos señalan: 1, «Número de objeto», con el valor 1122; 2, «Tipo de panel», cuyo desplegable muestra «4. PARADOX SP4000, S»." src="./image9.webp" style="width:7.082677165354331in;height:1.7834645669291338in" />

1.  Ingrese el número de ID del objeto proporcionado por el Centro de Monitoreo (4 caracteres, 0-9, A-F. **No utilice números de objeto FFFE, FFFF**).

2.  Seleccione el tipo de panel que será conectado al comunicador.

En la ventana de opciones de “CRA ajustes” para el “Canal de comunicación principal”:

<img alt="TrikdisConfig, ventana «CRA informes», pestaña «CRA ajustes». Canal de comunicación principal: «Modo» IP, «Protocolo» TRK, «Clave de cifrado TRK» oculta, «Dominio o IP» 155.14.178.152, «Puerto» 55448 y «TCP o UDP» TCP. Modo del canal de reserva: IP, TRK, clave oculta, dominio o IP 160.12.15.180, puerto 44558 y TCP. En «Segundo canal», «Tipo de comunicación» está en «Desactivar»." src="./image10.webp" style="width:7.082677165354331in;height:3.547244094488189in" />

3. **Modo** – seleccione el método de conexión IP.

2.  **Protocolo** – seleccione el tipo de protocolo para mensajes de evento: TRK (para los receptores de TRIKDIS); DC-09_2007 o DC-09_2012 (a receptores universales); TL150 (para los receptores de SUR-GARD).

3.  **Clave de cifrado TRK** – Ingrese la llave de encriptación que está establecida en el receptor.

4.  **Dominio o IP** – ingrese la dirección del dominio o IP del receptor.

5.  **Puerto** – ingrese el número de puerto de la red del receptor.

6.  **TCP o UDP** – elija un protocolo de transmisión de evento (TCP o UDP, en donde se transmitirán los eventos.

!!! note "Nota"
    SI usted seleccione el protocolo DC-09, adicionalmente en la pestaña de
    Opciones ingrese los números del objeto, línea y receptor.
9. (Recomendado) Configure las opciones de respaldo del canal primario.

10.  (Recomendado) Configure el canal paralelo y su configuración de canal de respaldo paralelo.

Cuando la configuración esté lista, de clic en **Escribir [F5]** y desconecte el cable USB.

!!! note "Nota"
    Para más información sobre otras opciones de E16 en
    TrikdisConfig, vea el capitulo 6 "Descripción de la ventana de
    TrikdisConfig".
## Diagramas de conexión, instalación y puesta en servicio

### Diagramas para conectar los paneles de control

Siguiendo uno de estos diagramas provistos a continuación, conecte el comunicador con el panel de control.

#### DSC

<img class="wiring-diagram" alt="Diagrama de conexión: BUS de Datos del panel DSC al E16. RED (+12 V) a +DC, BLK a -DC, YEL a CLK y GRN a DATA." src="./wiring-dsc.webp" width="530" height="489" />

!!! note "Nota"
    A través del bus de teclado, el comunicador recibe del panel los estados generales de las zonas y no puede distinguir el tipo de zona (incendio, robo, fuga de agua, etc.). Todas las alarmas se envían como alarma general, Contact ID E130, y algunas CRA gestionan estos eventos de forma distinta a la del tipo de zona que realmente se activó. E16 no tiene terminales TIP/RING. Para enviar los eventos con los códigos Contact ID propios del panel (por ejemplo, E110 para una alarma de incendio), utilice un comunicador que se conecte al mismo tiempo al bus de teclado y a los terminales TIP/RING del panel: GT, GT+ o GET.

#### PARADOX

<img class="wiring-diagram" alt="Diagrama de conexión del puerto serial del panel PARADOX al E16 con el cable EX-CRP2.4. R (rojo, +12 V) a +DC, B (negro) a -DC, Y (amarillo) a CLK y G (verde) a DATA." src="./wiring-paradox.webp" width="661" height="468" />

#### CADDX

<img class="wiring-diagram" alt="Diagrama de conexión: BUS de Datos del panel CADDX al E16. POS (+12 V) a +DC, COM a -DC y DATA a DATA; CLK queda sin usar." src="./wiring-caddx.webp" width="530" height="488" />

#### TEXECOM

<img class="wiring-diagram" alt="Diagrama de conexión del puerto serial del panel TEXECOM al E16 con el cable EX-CRP4. R (rojo, +12 V) a +DC, B (negro) a -DC, BL (azul) a CLK y W (blanco) a DATA." src="./wiring-texecom.webp" width="637" height="492" />

#### INNERRANGE INCEPTION

<img class="wiring-diagram" alt="Diagrama de conexión: INNERRANGE INCEPTION a E16. VOUT + (+12V) a +DC; VOUT 0V a -DC, unido al cable negro del cable USB 993030USB; cable verde a CLK y cable blanco a DATA." src="./wiring-innerrange-inception.webp" width="648" height="471" />

#### INNERRANGE INTEGRITI

<img class="wiring-diagram" alt="Diagrama de conexión: INNERRANGE INTEGRITI a E16 mediante el cable INTG-996795. +DET (+13V) a +DC, GND 5 del Puerto 0 a -DC, Rx 3 a CLK y Tx 2 a DATA." src="./wiring-innerrange-integriti.webp" width="563" height="459" />

#### Crow Runner 4/8, Runner 8/16

<img class="wiring-diagram" alt="Diagrama de conexión del BUS de Datos del panel Crow Runner 4/8 o Runner 8/16 al E16. POS (+12 V) a +DC, NEG a -DC, CLK a CLK y DATA a DATA." src="./wiring-crow-runner.webp" width="590" height="507" />

#### Pyronix

<img class="wiring-diagram" alt="Diagrama de conexión del BUS de Datos del panel Pyronix al E16. +AUX (+12 V) a +DC, -AUX a -DC y KD a DATA; CLK queda sin conectar." src="./wiring-pyronix.webp" width="590" height="508" />

#### Honeywell Vista-20, Vista-48

<img class="wiring-diagram" alt="Diagrama de conexión: bus de teclado del panel Honeywell Vista-20 o Vista-48 a E16. Terminal 5 (+12V) a +DC, terminal 4 a -DC, terminal 7 a CLK y terminal 6 a DATA." src="./wiring-honeywell-vista.webp" width="582" height="488" />

### **Diagramas de conexión para control el panel de control a través de la zona de keyswitch**

Siga este esquema si el panel de seguridad será controlado, pero no de forma directa, pero con una salida PGM *E16* para prender/apagar la zona de keyswitch del sistema. / El comunicador *E16* tiene tres salidas OUT (PGM) programables que pueden controlar tres áreas del sistema de seguridad. Si usted quiere controlar el sistema de esta forma, no seleccione la casilla de Armado/Desarmado remoto en la ventana de “configuración del sistema” de *TrikdisConfig*.

<img alt="Diagrama de conexión: panel de control a E16. Bus de datos o puerto serial: RED (+12V) a + DC, BLK a - DC, YEL a CLK y GRN a DATA. Interruptor de llave: 1-st Area a I/O 1, 2-nd Area a I/O 2 y 3-rd Area a I/O 3." src="./image16.webp" style="width:4.0350076552930885in;height:2.3800043744531933in" />

### Diagramas para la conexión de entrada

El comunicador tiene 3 terminales de entrada / salida universales que se pueden configurar en el modo de entrada IN. Los circuitos NC, NO, NO / EOL, NC / EOL, NO / DEOL, NC / DEOL pueden conectarse al terminal de entrada. Configuración de entrada predeterminada - NO. El tipo de entrada se puede cambiar en la ventana TrikdisConfig IN / OUT -> Tipo.

Conecte la entrada de acuerdo al tipo de entrada seleccionada (NC, NO, NO/EOL, NC/EOL, NO/DEOL, NC/DEOL), como se muestra en los esquemas de abajo:

#### Normalmente abierto (NA)

<img class="wiring-diagram" alt="Diagrama de conexión: contacto normalmente abierto (NO) entre COM e INx. Cortocircuito: alarma; circuito abierto: restablecimiento." src="./wiring-input-no.webp" width="286" height="341" />

#### Normalmente cerrado (NC)

<img class="wiring-diagram" alt="Diagrama de conexión: contacto normalmente cerrado (NC) entre COM e INx. Cortocircuito: restablecimiento; circuito abierto: alarma." src="./wiring-input-nc.webp" width="289" height="341" />

#### Normalmente cerrado con resistencia de fin de línea de 2,2k (EOL)

<img class="wiring-diagram" alt="Diagrama de conexión: contacto NC con una resistencia de fin de línea de 2,2k en serie entre COM e INx (EOL 2,2k). Cortocircuito: alarma; circuito abierto: alarma; 2,2k: restablecimiento." src="./wiring-input-nc-eol.webp" width="387" height="359" />

#### Normalmente abierto con resistencia de fin de línea de 2,2k (EOL)

<img class="wiring-diagram" alt="Esquema de conexión de entrada: contacto NO con una resistencia de fin de línea de 2,2k en paralelo entre COM e INx (EOL 2,2k). Cortocircuito: alarma; circuito abierto: alarma; 2,2k: restablecimiento." src="./wiring-input-no-eol.webp" width="311" height="519" />

#### Normalmente abierto con resistencia de fin de línea y reconocimiento de manipulación

<img class="wiring-diagram" alt="Esquema de conexión de entrada con reconocimiento de manipulación (DEOL): entre COM e INx, un interruptor Tamper y una resistencia de 2,2k en serie; después, el contacto NO con una segunda resistencia de 2,2k en paralelo. Cortocircuito: manipulación; circuito abierto: manipulación; 2,2k: alarma; 3,3k-5,5k: restablecimiento." src="./wiring-input-no-deol.webp" width="408" height="530" />

#### Normalmente cerrado con resistencia de fin de línea y reconocimiento de manipulación

<img class="wiring-diagram" alt="Esquema de conexión de entrada con reconocimiento de manipulación (DEOL): entre COM e INx, un interruptor Tamper y una resistencia de 2,2k en serie; después, el contacto NC con una segunda resistencia de 2,2k en paralelo. Cortocircuito: manipulación; circuito abierto: manipulación; 2,2k: restablecimiento; 3,3k-5,5k: alarma." src="./wiring-input-nc-deol.webp" width="417" height="530" />

!!! note "Nota"
    Si más entradas o salidas necesitan ser conectadas al comunicador,
    conecte el expansor alámbrico o inalámbrico serie iO de TRIKDIS.
    El método de conexión está descrito en el manual de iO.
### Conectar el cable LAN

<img alt="Diagrama de conexión: conector de un cable LAN dirigido hacia el comunicador E16." src="./image19.webp" style="width:2.8250054680664918in;height:2.282504374453193in" />

### Esquemas de cableado de un relé

Con los contactos de relé se puede controlar (encender/ apagar) diversos aparatos electrónicos. El terminal de I/O del comunicador debe configurarse en un modo de salida (OUT).

<img alt="Diagrama de conexión: E16 a relé. El terminal +DC se conecta a un extremo de la bobina y el terminal I/O x al otro. Los contactos del relé están identificados como NC, C y NO." src="./image20.webp" style="width:2.4775043744531935in;height:0.8950021872265966in" />

### Esquemas para la conexión de módulos de expansión de la serie de iO

Si es necesario conectar más entradas o salidas al comunicador, o si desea conectar un sensor de temperatura, conecte el expansor de salida inalámbrico o por cable de la serie TRIKDIS iO. Configuración de los módulos expansores conectados al E16 se describe en el capítulo 6.7 “Ventana “RS485 modules”.

<img alt="Diagrama de conexión: panel de control, E16 y módulos iO, iO-8, iO-MOD e iO-WL. Alimentación: +AUX del panel a + DC del E16, iO, iO-8 e iO-MOD; -AUX a sus terminales - DC. Bus RS485: A RS485 del E16 a A RS485 de iO, iO-8 e iO-MOD; B RS485 a sus terminales B RS485. iO-MOD se comunica inalámbricamente con iO-WL hasta 300 m. Fuente de 12-28 V DC, 0,5 A a + DC y - DC de iO-WL; sensor DS18B20 o DS18S20: + 5 V a Vdd+, 1 - Wire a DQ y COM a COM." src="./image21.webp" style="width:7.0875in;height:3.5395833333333333in" />

### Cambiando en la fuente de alimentación para el panel de control

Prenda la fuente de alimentación del panel de control. El indicador de luz LED en el comunicador E16 debe mostrar:

- El LED de “POWER” se iluminará de color verde cuando se encuentre prendido;

- El LED de “NETWORK” se iluminará de color verde cuando se registre a una red.

!!! note "Nota"
    Si la indicación de luz es diferente, consulte la sección 1.5 "LED
    indicator de operación" para determinar qué sucede. Si la indicación
    E16 no está encendida, verifique la fuente de alimentación y las
    conexiones.
## Programando el panel de control para leer eventos y tener control directo

A continuación, se describirá cómo programar los paneles de control para que el comunicador E16 puede leer eventos del panel y pueda controlarlo de forma remota.

Para habilitar el control remoto del panel de control, asegúrese que la casilla de Armado/Desarmado Remoto se encuentre seleccionada en la ventana de “configuración del sistema” de TrikdisConfig.

### DSC

Los paneles DSC no necesitan ser programados.

### PARADOX

Los paneles de control de Paradox necesitan ser programados sólo para control directo con Protegus. No necesita programar los paneles de Paradox para que puedan leer eventos.

Para el control remoto de los paneles de Paradox, usted necesita establecer la contraseña de descarga de la computadora. Esta contraseña debe ser igual a la contraseña que fue establecida en la ventana de “configuración del sistema” de TrikdisConfig, cuando la casilla a un lado de Armado/Desarmado Remoto fue seleccionada.

Para establecer esta contraseña, con el teclado conectado al panel de control:

- Para las series MAGELLAN, SPECTRA: vaya a la celda 911 e ingrese la contraseña de cuatro dígitos de la descarga de computadora.

- Para las series DIGIPLEX EVO: vaya a la celda 3012 e ingrese la contraseña de cuatro dígitos de la descarga de computadora.

### TEXECOM

Los paneles de control de Texecom necesitan ser programados para leer eventos y tener control remoto.

Usted necesita establecer el código UDL del panel de Texecom. Esta contraseña debe ser igual a la contraseña que fue establecida en la ventana de “Ajustes del sistema”, cuando la casilla a un lado de Armado/Desarmado remoto fue seleccionada.

El panel de control puede ser programado con el software de Texecom – Wintex. Ingrese el código “**UDL passcode**” (4 dígitos) en la ventana “**Communication Options**”, pestaña “**Options**”.

También, puede programar con el teclado conectado al panel de control:

1.  Ingrese el código de 4 dígitos del instalador y presione el botón de [Menu] para entrar al menú de programación.

2.  Presione el [9] inmediatamente después de esto.

3.  Presione [7][6], y luego [2]. Ingrese el código UDL de 4 dígitos (el código UDL debe ser igual a la “**Contraseña de descarga de PC**” configurada en el comunicador E16).

4.  Presione [Yes] y salga del modo de programación presionando [Menu].

### UTC INTERLOGIX (CADDX)

La versión del panel de control debe ser el V2 o mayor. Con el teclado conectado al panel de control:

1.  Presione [\*][8] e ingrese el código del instalador (por defecto es – 9713).

2.  Ingrese el número del dispositivo asignado al comunicador conectado (por defecto – 0).

3.  Establezca la configuración de abajo para cada fila. En secuencia, presione la posición, número del segmento e ingrese la configuración requerida. Si presiona [\*] (asterisco), usted regresará al campo de entrada local.

| Posición | Segmento | Configuración |
|----------|----------|---------------|
| 23 | 3 | 12345678 |
| 37 (no es necesario) | 3 | 12345678 |
| 37 (no es necesario) | 4 | 1234567* |
| 90 | 3 | 12345678 |
| 93 | 3 | 12345678 |
| 96 | 3 | 12345678 |
| 99 | 3 | 12345678 |
| 102 | 3 | 12345678 |
| 105 | 3 | 12345678 |
| 108 | 3 | 12345678 |

Después de haber programado todos los campos enlistados, presione [Exit] dos veces para salir del modo de programación.

### INNERRANGE

La versión del panel de control de Innerrange Inception debe ser el 2.3.0.3507-r0 o mayor.

El panel de control debe estar conectado al internet. Conéctese con Innerrange Inception al ingresar en: <https://skytunnel.com.au/inception/SERIALNUMBER>, donde el NÚMERO SERIAL es el número del controlador que podrá encontrar en la cubierta del panel.

Abra la ventana de Configuración > General > Reporte de Alarmas. En la configuración de Reporte de Dispositivos de Terceras partes usted necesita ingresar:

<img alt="Inception, ventana Alarm Reporting, sección 3rd Party Device Configuration. Enable 3rd Party Device Reporting está marcada; 3rd Party Device Type tiene el valor Trikdis; Serial Port tiene el valor Serial Port 1 (Plugged In, In Use By 3rd Party Device)." src="./image22.webp" style="width:6.625984251968504in;height:3.2125984251968505in" />

1.  Habilitar Reporte de Dispositivos de Terceras partes – seleccione esta casilla.

2.  Tipo de Dispositivo de Terceras partes – establezca “Trikdis”.

3.  Puerto serial – establezca “Puerto Serial 1 (conectado, en uso por un dispositivo de una Tercera parte)”.

4.  Guarde la configuración y salga de la aplicación.

El panel de alarma **Innerrange Integriti** debe tener firmware **19.1.0.36608** o mayor y software profesional **19.1.0.15396** o mayor.

Especifique el protocolo de comunicación Trikdis en el programa de configuración del panel de alarma. Formato de datos - Contact ID. El puerto (TTL Port-0) del panel de alarma, al que está conectado el comunicador E16, tiene la configuración 19200, 8, N, 1. Guarde la configuración y salga del programa.

### Honeywell Ademco Vista

Siga estos pasos para los paneles **Honeywell Ademco Vista-20 y Honeywell Ademco Vista-48**. La versión del firmware del panel debe ser V5.3 o superior.  Con un teclado que está conectado al panel:

1.  Entrar en el modo de programación. Ingrese el código del instalador [4] [1] [1] [2] y luego [8] [0] [0]. Alternativamente, encienda el panel de control y, dentro de los 50 segundos posteriores a encenderlo, presione los botones [\*] y [#] al mismo tiempo (este método puede usarse cuando se salió del modo de programación presionando el teclado [\*] [9] [8]).

2.  Active el envío de información de Contacto ID del evento a través de LRR. Presione [\*] [2] [9] [1] [#] en el teclado.

3.  Cuando use la función „Armar/Desarmar Remoto“, permita usar la segunda dirección AUI. En el teclado, presione [\*] [1] [8] [9] [1] [1] [#].

4.  Salga del modo de programación. En el teclado presione [\*] [9] [9].  

### Crow

No es necesario programar los paneles Crow Runner 4/8 y Runner 8/16.

##  Conectado el comunicador a la app Protegus2

Con Protegus2, los usuarios podrán controlar su sistema de alarmas de forma remota. Podrán ver el estado del sistema y recibir notificaciones sobre eventos del sistema. Protegus2 funciona con sistemas de seguridad de otras marcas, que soportan el comunicador E16.

1.  Descargue y abra la aplicación Protegus2 o utilice la versión de navegador de internet: [www.protegus.app](https://www.protegus.app):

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

2.  Inicie sesión con su nombre de usuario y contraseña o regístrese para crear una nueva cuenta.
3. De clic en "Añadir nuevo sistema" un nuevo sistema e ingrese la dirección MAC *E16*. Este número puede ser encontrado en el dispositivo y en la etiqueta del empaque. Haga clic en "Siguiente".

![Pantalla Escanear código QR de Protegus2 para añadir un sistema: campo ID único/IMEI vacío, «O», botón Escanear Código QR, el texto «Escanee el código QR o complete el campo de texto.» y un dibujo de la etiqueta del producto con el código QR resaltado. Botones Cancelar y Siguiente.](./protegus-app/e16-add-system-qr-phone.webp){ .trik-mob-img }

4.  Ingrese el nombre del sistema. Haga clic en el botón "Siguiente".

![Pantalla Añadir nuevo sistema de Protegus2: Nombre E16, círculo de color Fondo y Zona horaria Europe/Madrid. Botones Cancelar y Siguiente.](./protegus-app/e16-add-system-details-phone.webp){ .trik-mob-img }

!!! warning "Importante"
    Al agregar E16 a Protegus2, revise si:
    
    1.  La servicio Protegus está activada. Podrá encontrar
        información sobre como activar la nube en la sección 6.4 Ventana de
        "Informes para Usuario".
    
    2.  La fuente de alimentación está conectada (el LED de "POWER" debe
        iluminarse de color verde);
    
    3.  Estar registrado en la red (el LED de "NETWORK" debe iluminarse de
        color verde).
### Configuraciones adicionales para armar/desarmar el sistema con la zona keyswitch

!!! warning "Importante"
    La zona de panel de control, donde la salida del E16 se encuentra
    conectada, tiene que ser establecida a modo de keyswitch.
Siga las instrucciones de abajo si el panel de control se controlará con la salida PGM del E16, que activa/desactiva la zona keyswitch del panel de control.

1.  Haga clic en el botón "**Continuar**".

![Pantalla de Protegus2 «El sistema no se controla de forma remota»: dibujo de un comunicador junto a una persona pensativa, «¡Qué necesita saber!» y la indicación de conectar la salida al terminal de entrada del sistema de seguridad y configurar Protegus2 para armar o desarmar el sistema. Botón Continuar.](./protegus-app/e16-add-system-indirect-phone.webp){ .trik-mob-img }

2. Ingrese "**Nombre del área**". Habilite el control de salida PGM mediante la aplicación Protegus2.

3.  Seleccione “**Pulso**” o “**Nivel**”, dependiendo de cómo esté configurado el tipo de zona del interruptor de llave. Si es necesario, puede cambiar el intervalo de pulso.

4.  Haga clic en el botón "**Guardar**".

![Pantalla Agregar nueva área de Protegus2: Número de área 1, Nombre del área Casa, armado automático «No ut…» (texto cortado), desarmado automático desactivado, «Control con Protegus2» activado, Assigned Output PGM1 (sin traducir en la app), Pulso seleccionado con intervalo de 3 segundos, Nivel sin seleccionar. Botones Cancelar y Guardar.](./protegus-app/e16-add-system-area-phone.webp){ .trik-mob-img }

5. Si hay otra sección de alarmas de seguridad, debes hacer clic en “**Haga clic para agregar un área**”. La configuración de la salida PGM es similar a la descrita anteriormente.

6.  Después de completar la configuración, haga clic en el botón "**Saltar**".

![Pantalla Áreas de Protegus2: área Casa, «Controlado con: PGM1», con botón para eliminar; debajo, botón con signo más y «Haga clic para agregar un área». Botones Saltar y Siguiente.](./protegus-app/e16-add-system-area-list-phone.webp){ .trik-mob-img }

### Control del sistema con Protegus2 

1.  Haga clic en el icono de estado del sistema "Desarm".

2.  *Protegus2* recibirá un mensaje sobre el cambio en el estado del sistema de seguridad y el ícono de estado cambiará de estado.

![Pantalla principal del sistema E16 en Protegus2: En línea, área Casa con estado Desconocido, botones Arm y Desarm, y botón de la salida PGM2.](./protegus-app/e16-add-system-dashboard-phone.webp){ .trik-mob-img }

## Descripción de la ventana de TrikdisConfig 

### Barra de Estado 

Después de conectar E16 y haciendo clic en **Leer [F4]**, TrikdisConfig proporcionará información sobre el dispositivo conectado en la barra de estado.

<img alt="La barra de estado de TrikdisConfig muestra el campo «MAC/ID única», «Estado: lectura finalizada», «Dispositivo E16_1000», «BL: 1.00», «FW:1.10» y «HW: 0.01». También muestra los campos «SN», «Estado», «HID» y «Administrado»." src="./image34.webp" style="width:7.106299212598425in;height:0.6220472440944882in" />

**Barra de Estado**

| Nombre | Descripción |
|----|----|
| MAC/​ID única | Número MAC del dispositivo |
| Estado | Estado de acción |
| Dispositivo | Tipo de dispositivo (E16) |
| SN | Número de serie |
| BL | Versión del cargador de arranque |
| FW | Versión de firmware |
| HW | Versión del hardware |
| Estado | Estado de conexión |
| Administrador | Nivel de acceso (aparece después de que sea confirmado el código de acceso) |

Después de pulsar **Leér [F4]**, el programa leerá y mostrará los ajustes, que se establecen en E16. Establezca los ajustes necesarios de acuerdo con las descripciones de las ventanas del TrikdisConfig las cuales se dan a continuación.

### Ventana de “Ajustes del sistema” 

<img alt="TrikdisConfig, ventana Ajustes del sistema. En General, Número de objeto: 1122; Tipo de panel: 4. PARADOX SP4000, S; Control directo activado; Tiempo de sincronización: Servicio PROTEGUS. En Acceso aparecen los campos Código de administrador y Código de instalador y los permisos del instalador." src="./image35.webp" style="width:7.082677165354331in;height:3.0866141732283463in" />

**Grupo de opciones “General”**

- Ingrese el ID del objeto (número de 4 caracteres hexadecimales, provistos por el CRA. **No utilice números de objeto FFFE, FFFF.**).

- Seleccione el **Tipo de panel** con el que se conectará al comunicador.

- **Control directo** – cuando la casilla haya sido seleccionada, el E16 controlará de forma remota y directa el panel de control. Esta opción será visible sólo para los paneles controlados de forma directa. Para un control directo de los paneles de control, usted necesita cambiar la configuración del panel, como se describe en la sección 4, “Programando el panel de control para leer eventos y control directo”.

- **Contraseña de descarga de PC** – para tener un control directo de los paneles de control de Paradox y Texecom usted deberá ingresar la contraseña PC/UDL. Debe ser igual a la contraseña que fue ingresada en el panel de control. El cómo cambiar la contraseña está descrito en la sección 4 “Programando el panel de control para leer notificaciones y tener control directo”.

- **Tiempo** **de sincronización** – establezca el tiempo de sincronización (el comunicador usará el tiempo del servidor seleccionado).

**Grupo de opciones de “Acceso”**

Al configurar el comunicador E16 hay dos niveles de acceso para el administrador e instalador:

- **Código de administrador** – permite el acceso a todos los campos de configuración (código predeterminado - 123456).

- **Código de instalador** – acceso limitado para configurar el comunicador (código predeterminado - 654321).

- **Sólo un administrador puede restaurar -** si esta casilla ha sido seleccionada, las configuraciones de fábrica pueden ser restauradas solo después de ingresar el código del administrador.

- **Permitir que el instalador cambie** – puede especificar que opciones pueden ser cambiadas por el instalador.

!!! note "Nota"
    Los códigos de Administrador y de Instalador deben consistir de 6
    dígitos o caracteres en latín.
### Ventana de “CRA informes”

<img alt="TrikdisConfig, ventana «CRA informes», pestaña «CRA ajustes». «Canal de comunicación principal» y «Modo del canal de reserva» están en «Desactivar»; «Segundo canal» y «Reserva del canal paralelo» están en «IP» con protocolo «TRK». Los cuatro grupos muestran «TCP» en «TCP o UDP», claves de cifrado TRK ocultas y los campos «Dominio o IP» y «Puerto» vacíos." src="./image36.webp" style="width:7.082677165354331in;height:4.02755905511811in" />

**Pestaña de parámetros “CRA ajustes”**

Los eventos pueden ser enviados a través de varios canales de comunicación. Los primeros y segundos canales de comunicación pueden ser operados de forma simultánea y el comunicador puede enviar eventos a dos receptores al mismo tiempo. Se puede asignar un canal de respaldo tanto al canal primario como al paralelo, que se usará cuando se interrumpa la conexión por el canal primario o por el paralelo.

La comunicación está codificada y está protegida por una contraseña. Se requiere un receptor TRIKDIS para recibir la información de los eventos y enviarla al software de monitoreo:

- **Para conectarse a través de IP** – software receptor IPcom Windows/Linux, hardware IP/SMS receptor RL14 o receptor multicanal RM14.

**Grupo de opciones del “Canal de comunicación principal”**

- **Modo** – seleccione que método de conexión será usado: IP.

- **Protocolo** – seleccione en que tipo de código serán enviados los eventos: TRK (a receptor TRIKDIS), DC-09_2007 o DC-09_2012 (a receptores universales); TL150 (a receptor SUR-GARD).

- **Clave de cifrado TRK** – Ingrese la llave de encriptación de 6 dígitos que está establecida en el receptor.

- **Dominio o IP** – ingrese la dirección del dominio o IP del receptor.

- **Puerto** – ingrese el número del puerto de la red.

- **TCP o UDP** – seleccione en que protocolo (TCP o UDP) deberían ser enviados los eventos.

**Grupo de opciones de “Segundo canal”**

Los eventos de este canal son transmitidos en paralelo con el primer canal. Cuando el segundo canal es habilitado, los eventos pueden ser enviados de forma simultánea a dos receptores (por ejemplo, estaciones de monitoreo local y centralizado). Las opciones del canal paralelo son las mismas que las descritas anteriormente.

Grupo de opciones de “Modo del canal de reserva”

Habilite el modo de respaldo de canal para enviar eventos a través de canales de respaldo si la conexión se ha perdido. Las opciones de los canales de respaldo son las mismas que las descritas arriba.

**Pestaña de “Ajustes”**

<img alt="TrikdisConfig, CRA informes, pestaña Ajustes. Período de prueba activado: 24 h y 0 min; Período de ping IP activado: 0 min y 30 s; Número de línea y receptor: 00 RR y 0 L; canal de reserva después de 2 intentos; volver a principal después de 1 min y 30 s. Configuración de DC-09: ID de objeto 123456, línea 1 y receptor 1." src="./image37.webp" style="width:7.090551181102362in;height:2.377952755905512in" />

**Grupo “Ajustes”**

- **Periodo de prueba** – el periodo de evento de PRUEBA para la prueba de la conexión. Los eventos de prueba son enviados como mensajes de Contacto ID y son reenviados al software de monitoreo.

- **Periodo de ping IP** – periodo para enviar señales PING internas. Estos mensajes sólo son enviados a través del canal IP. El receptor no reenviará los mensajes PING al software de monitoreo para evitar sobrecargarlo. Las notificaciones sólo serán enviadas al software de monitoreo si el receptor falla en recibir los mensajes PING del dispositivo dentro de un lapso de tiempo establecido.

Por defecto, la notificación de “Conexión perdida” será transmitida al software de monitoreo si el mensaje PING no es recibido en el receptor durante un tiempo tres veces mayor que el establecido en el dispositivo. Por ejemplo, si el PING es establecido para 3 minutos, el receptor transferirá la notificación de “Conexión perdida” si no recibe un PING en los próximos 9 minutos.

Las señales PING mantienen la sesión activa de comunicación entre el dispositivo y el receptor. Una sesión activa es requerida para conexiones remotas, control y configuración del dispositivo. Recomendamos establecer un periodo de PING no mayor a 5 minutos.

- **Ir al canal de reserva después de intentos** – indica el número de intentos fallidos al tratar de enviar el mensaje a través del canal primario. Si es dispositivo falla en la transmisión un número especifico de veces, el dispositivo se conectará para transmitir el mensaje a través del canal de Respaldo.

- **Volver a principal después** – tiempo en el que después el E16 intentará reconectarse y transmitir mensajes a través de un canal Primario.

**Grupo de opciones de “Configuración DC-09”**

Las opciones son mostradas cuando el protocolo DC-09_2007 o DC-09_2012 es establecido en el campo de Protocolo del canal de comunicación para enviar eventos a los receptores universales.

- **ID de objeto en DC-09** – ingrese el número del objeto. Si la codificación DC-09 es seleccionada, el número del objeto ingresado en el campo será usado. Se puede ingresar un número hexadecimal de 3 a 16 caracteres. El número es provisto por el centro de recibimiento de alarmas.

- **Núm. de línea DC-09** – ingrese el número de línea en el receptor.

- **Núm. de receptor DC-09** - ingrese el número del receptor.

### Ventana de “Informes para usuario” 

**Pestaña de la “Servicio Protegus”**

<img alt="TrikdisConfig, Informes para usuario, pestaña Servicio PROTEGUS. Activar conexión está seleccionado y Código de acceso a Protegus muestra 123456." src="./image38.webp" style="width:7.082677165354331in;height:1.7755905511811023in" />

- **Activar conexión** – marque la casilla para habilitar el servicio Protegus2. El comunicador E16 podrá intercambiar datos con la aplicación Protegus2 y configurarse de forma remota con TrikdisConfig.

- **Código de acceso a Protegus** – aquí puede cambiar la contraseña de 6 dígitos para conectarse al servidor de Protegus (por defecto esta es – 123456). Si la contraseña ha sido cambiada usted tendrá que reingresarla cuando agregue el sistema en la app de Protegus2. Esta es una medida de seguridad adicional.

### Ventana de “Adjustes de Ethernet“ 

<img alt="TrikdisConfig, ventana «Ajustes de Ethernet». «Usar DHCP» está marcado. «IP estática» es 0.0.0.0, «Máscara de subred» 255.255.255.0, «Por defecto gateway» 0.0.0.0, «DNS 1» 8.8.8.8 y «DNS 2» 8.8.4.4." src="./image39.webp" style="width:7.082677165354331in;height:2.251968503937008in" />

**Grupo de opciones de “Adjustes de Ethernet”**

- **Use DHCP** – marque la casilla para que el comunicador se registre automáticamente en la red. Si el registro automático falla, deberá ingresarlo manualmente:
- **IP estática** – dirección IP del comunicador.

- **Máscara de subred** – máscara de subred.

- **Por defecto gateway** – para conectarse a internet.
- **DNS1, DNS2** – (Sistema de Nombre de Dominio) identifica el servidor que especifica la dirección IP del dominio. Usada cuando el dominio está establecido en el campo de canal de comunicación de Dominio o IP (no dirección IP). Las opciones por defecto son direcciones de servidores DNS establecidas por Google.

### Ventana de “IN/OUT“

<img alt="TrikdisConfig, ventana «IN/OUT». El terminal 1 está en «Apagado»; el terminal 2 está en «IN» con tipo «NO»; el terminal 3 tiene abierto el menú «Propósito» con «OUT» seleccionado. Las filas «IN2_ALARM» e «IN2_TAMPER» tienen activado el informe de incidente y restauración, con códigos Contact ID 130 y 144, respectivamente, «Part.» 99 y «Zona» 002." src="./image40.webp" style="width:7.086614173228346in;height:2.47244094488189in" />

El comunicador tiene 3 terminales universales (entrada/salida). La tabla puede configurar el modo de funcionamiento del terminal (Apagado, IN, OUT). La entrada debe especificar el tipo de circuito a conectar NC, NO, NO / EOL, NC / EOL, NO / DEOL, NC / DEOL.

Se pueden conectar sensores adicionales a las entradas del comunicador. Cuando se activa el sensor, el comunicador enviará un mensaje de evento. A la entrada se le asigna un código de Contact ID, que se enviará a CRA y Protegus2.

- **Activar** – marque los eventos cuyos mensajes se enviarán a la CRA y a Protegus2.

- **E/R** – especifique la condición de envío del evento interno del comunicador (Evento o Restablecimiento).

- **CID** – ingrese el código de evento o deje el valor predeterminado. Este código se envía a la CRA y a Protegus2.

- **Part**. – ingrese el número de área que se enviará cuando ocurra el evento interno y cuando se restablezca.

- **Zona** - ingrese el número de zona que se enviará cuando ocurra el evento interno y cuando se restablezca.

### Ventana de “RS485 modules”

El comunicador se puede conectar a un expansor de la serie iO para agregar entradas adicionales, salidas controladas y un bus para sensores de temperatura. Los extensores conectados deben incluirse en la tabla Lista de módulos.

<img alt="TrikdisConfig, ventana «RS485 modules», pestaña «Modules list». La tabla tiene las columnas «ID», «Tipo de módulo» y «Serial Núm.». El menú «Tipo de módulo» está abierto y tiene resaltado «Expansor iO-8»." src="./image41.webp" style="width:7.090551181102362in;height:2.141732283464567in" />

Grupo de opciones de “Modules list”

- **ID** – número del módulo en la lista.

- **Tipo de Módulo** – seleccione el módulo que usted utiliza de la lista de módulos.

- **Serial Núm.** – número de serie obligatorio de 6 dígitos, el cual está indicado en la etiqueta en la caja del módulo y en el paquete.

Vaya a los **RS485 modules** → **Module 1**.

**Pestañas “Module 1”**

Después de añadir el expansor al comunicador como se ha descrito en el párrafo anterior, en la ventana de los **RS485 modules** aparecerá una nueva pestaña con los ajustes de este módulo. A la pestaña se le asignará un número. A continuación se describen los ajustes para los expansores de las series iO-8 e iO.

#### Ventana de ajustes del expansor iO-8

<img alt="TrikdisConfig, ventana «RS485 modules», pestaña «Module 1» del «Expansor iO-8». «Recuento de entrada» es 3 y «Mostrar ID de objeto» está desmarcado. «BUS_FAULT» tiene el código Contact ID 333; «INPUT1», «INPUT2» e «INPUT3» tienen el código 130, «Part.» 91 y «Zona» 001, 002 y 003, respectivamente. El informe de incidente y restauración está activado en las cuatro filas; las entradas muestran el tipo «NO»." src="./image42.webp" style="width:7.082677165354331in;height:2.5354330708661417in" />

El expansor iO-8 tiene 8 contactos de terminal universales (entrada/salida). Se pueden conectar hasta cuatro expansores iO-8.

- **Recuento de entrada -** seleccione el número de contactos de la terminal que deben configurarse en modo de entrada (IN). El resto de los contactos de la terminal se convertirán en salidas (OUT).

Los ajustes para las salidas controlables se establecen directamente en la aplicación Protegus2. Allí se puede asignar una salida para armar/desarmar el sistema de alarma o para el control remoto de los dispositivos.

En la tabla se pueden asignar entradas de eventos de Contacto ID y códigos de restauración. Después de que se activa la entrada, el comunicador enviará un evento con el código de evento establecido al receptor en el CRA, a la aplicación Protegus2.

**Código del incidente del ID de contacto:**

- **Activar -** permite la transmisión de mensajes cuando se activa la entrada.

- **E/R -** elija qué tipo de evento se enviará cuando se active la entrada, **Evento** o **Restaurar**.

- **CID -** asigne un código de evento de ID de contacto a la entrada.

- **Part. -** asigne la partición (área) a la entrada. Esta se ajusta automáticamente: si el número de módulo es 1, el área es 91; si el número de módulo es 4, el área es 94.

- **Zona -** establezca el número de zona para la entrada.

**Código del restauración del ID de contacto:**

- **Activar -** permite la transmisión de mensajes cuando se restaura la entrada.

- **E/R -** elija qué tipo de evento se enviará cuando se restaure la entrada, **Restaurar** o **Evento**.

- **CID -** asigne un código de restauración del ID de contacto a la entrada.

- **Part. -** asigne la partición (área) a la entrada. Esta se ajusta automáticamente: si el número de módulo es 1, el área es 91; si el número de módulo es 4, el área es 94.

- **Zona -** establezca el número de zona para la entrada.

- **Tipo de entrada -** seleccione el tipo de entrada (NO o NC).

**Ventana de ajustes del expansor iO**

<img alt="TrikdisConfig, RS485 modules, Module 1, ajustes del expansor iO. Tipo de entrada IN: NO; Max °C(T1): 30; Min °C(T2): 15. Control de relé: If TT1 y Ninguno, entonces OFF durante 0 h, 0 min y 0 s. La tabla muestra INPUT, HIGH_TEMPERATURE, LOW_TEMPERATURE y BUS_FAULT con informes de incidente y restauración activados." src="./image43.webp" style="width:7.086614173228346in;height:3.216535433070866in" />

El expansor iO dispone de: terminales para 1 entrada, 1 salida (contactos de relé) y bus serie 1-Wire para la conexión de sensores de temperatura.

La salida del relé se puede controlar según las condiciones lógicas (Y, OR, XOR).

- **Tipo de entrada IN -** ajuste el tipo de entrada (NO o NC).

- **Max ºC (T1) -** cuando la temperatura es superior a esta configuración, se genera un mensaje de evento. Para que se genere un mensaje de evento, éste debe estar habilitado en la tabla.

- **Min ºC (T2**) - cuando la temperatura es inferior a esta configuración, se genera un mensaje de evento. Para que se genere un mensaje de evento, éste debe estar habilitado en la tabla.

- **Control de relé -** ajuste las condiciones lógicas (Y, OR, XOR) en las que se controlará la salida de relé.

En la tabla se pueden asignar entradas de eventos de Contacto ID y códigos de restauración. Después de que se activa una entrada, el comunicador enviará un evento con el código de evento establecido al receptor en el CRA y a la aplicación Protegus2. Ajuste la configuración como se describe en la página anterior acerca de la **Ventana de ajustes del expansor iO-8**.

### Ventana de “Resumen del incidente”

Esta ventana le permitirá prender, apagar y modificar los mensajes internos enviados por su dispositivo. Deshabilitar el mensaje interno en esta ventana prevendrá que sea enviado a pesar de otras opciones.

<img alt="TrikdisConfig, ventana «Resumen del incidente». El incidente y la restauración de «COMMUNICATION» están desactivados, con código 350. Los de «POWER» están activados, con código 302. Los incidentes «REMOTE_FINISHED», «REMOTE_STARTED», «START» y «TEST» están activados, con códigos 412, 411, 700 y 602. Los valores mostrados de «Part.» y «Zona» son 99 y 999." src="./image44.webp" style="width:7.086614173228346in;height:1.9566929133858268in" />

- **COMMUNICATION** – mensaje de falla de comunicación entre el panel de control y E16.

- **POWER** – aviso de baja tensión de alimentación.

- **REMOTE_STARTED** – mensaje de inicio de sesión remoto para configurar E16 con TrikdisConfig.

- **REMOTE_FINISHED** – mensaje sobre desconexión de configuración remota con TrikdisConfig.

- **START** – mensaje sobre la conexión del E16 a la red.

- **TEST** – mensaje de prueba periódica.

!!! note "Nota"
    Para habilitar los mensajes de PRUEBA periódicos y establecer el
    período, vaya a la ventana "**CRA informes**" **→ Ajustes → Período de
    prueba.**
- **Activar** – marque la casilla para habilitar el envío de mensajes.

Puede cambiar el código de identificación de contacto para cada evento, así como el número de zona y área que se informará.

### Restablecer la configuración de fábrica

Para restablecer el comunicador a la configuración de fábrica, presione el botón **Restaurar** en ***TrikdisConfig*.**

<img alt="TrikdisConfig, sección «Ajustes por defecto», con el botón «Restaurar» enmarcado en rojo. Debajo se muestra la MAC/ID única del dispositivo. La barra inferior indica «Estado: lectura finalizada», dispositivo E16_1000, número de serie, BL 1.00, FW 1.10 y HW 0.01." src="./image45.webp" style="width:7.090551181102362in;height:0.952755905511811in" />

## Configuración Remota

!!! warning "Importante"
    La configuración remota sólo funcionará si:
    
    1.  La servicio Protegus está activada. Podrá encontrar
        información sobre como activar la nube en la sección 6.4 Ventana de
        "Informes para Usuario".
    
    2.  La fuente de alimentación está conectada (el LED de "POWER" debe
        iluminarse de color verde);
    
    3.  Estar registrado en la red (el LED de "NETWORK" debe iluminarse de
        color verde).
1.  En su PC abra el software de configuración de TrikdisConfig.

2.  En la sección de acceso remoto ingrese la dirección MAC del comunicador. Este dirección puede ser encontrado en el dispositivo y en la etiqueta del empaque.

<img alt="TrikdisConfig, sección Acceso remoto. Están resaltados el campo vacío ID único y el botón Configuración; a su lado aparecen Nombre del sistema y Control." src="./image46.webp" style="width:7.0078740157480315in;height:1.0393700787401574in" />

3. (Opcional) en el espacio del nombre de Sistema ingrese el nombre deseado para el comunicador.

2.  Presione **Configuración**.

3.  En la nueva ventana de clic en **Leer [F4].**

4.  A petición, ingrese el código del administrador o instalador. Para guardar la contraseña, seleccione “Recordar contraseña” en la ventana principal.

5.  Establezca las opciones deseadas y presione **Escribir [F5].**

## Desempeño de la Prueba del Comunicador

Después de que la configuración y la instalación hayan sido completadas, lleve a cabo una prueba de sistema:

Genere un evento:

1.  Asegúrese de que la alimentación esté encendida.

2.  Verifique la conexión de red (el indicador de NETWORK es verde).

3.  Generar un evento:

- Armando y desarmando el sistema con el teclado del panel de control;

- Activando una alarma de zona cuando el sistema de seguridad esté armado.

1.  Verifique que los eventos hayan sido recibidos por la CRA y/o en la aplicación Protegus2.

2.  Para probar la entrada del comunicador, actívela y verifique que se reciba el evento correcto.

3.  Para probar las salidas del comunicador, enciéndalas de forma remota y verifique su funcionamiento.

4.  Si el panel de control será controlado de forma remota, arme/desarme el sistema de seguridad de forma remota con la aplicación Protegus2.

## Actualización del firmware

!!! note "Nota"
    Cuando el comunicador esté conectado a TrikdisConfig, el programa
    ofrecerá actualizar el firmware del dispositivo si es que hay alguna
    actualización disponible. Las actualizaciones requieren una conexión al
    internet. / El antivirus, el cortafuegos o una configuración
    estricta del acceso a internet pueden bloquear la actualización
    automática del firmware. En este caso usted debe reconfigurar su software de antivirus.
El firmware del comunicador puede ser actualizado o cambiado de forma manual. Después de una actualización, el comunicador mantendrá cualquier opción establecida. Cuando escriba el firmware de forma manual, este puede ser cambiado a una versión más reciente o antigua. Para actualizar:

1.  Abra ***TrikdisConfig**.*

2.  Conecte el comunicador a través de cable USB a la computadora o conéctese al comunicador de forma remota.

    - Si existe una versión más nueva del firmware, el software ofrecerá descargar el archivo de la versión más nueva del firmware.

3.  Seleccione la parte de Firmware del menú.

<img alt="TrikdisConfig, ventana «Firmware» para E16_1000. «Firmware» está seleccionado en el menú; la ruta del archivo está vacía, «Abrir firmware» está disponible, «Actualizar (F12)» está desactivado y el progreso es 0%." src="./image47.webp" style="width:7.086614173228346in;height:3.1929133858267718in" />

4. Presione Abrir firmware y seleccione el archivo de firmware requerido. Si no tiene el archivo, el archivo de la versión más nueva del firmware puede ser descargado por usuario registrado desde [www.trikdis.com](http://www.trikdis.com), bajo la sección de descargar del comunicador E16.

2.  Presione **Actualizar [F12]**.

3.  Espere a que se complete la actualización.

## Requerimientos de Seguridad

El comunicador deberá ser instalado y mantenido por personal calificado.

Antes de la instalación, por favor lea con cuidado este manual, para poder evitar cualquier error que lleve al mal funcionamiento o incluso daño del equipo.

Desconecte la fuente de alimentación antes de hacer cualquier conexión eléctrica.

<img alt="Símbolo de un contenedor de basura con ruedas tachado (WEEE), que indica que el dispositivo debe desecharse por separado de los residuos domésticos." src="./image2.webp" style="width:0.34375in;height:0.38819444444444445in" />Los cambios, modificaciones o reparaciones no autorizados por el fabricante anulan sus derechos de garantía.

Por favor actúe de acuerdo a sus reglas locales y no se deshaga de su sistema de alarma sin uso o sus componentes con otro desecho normal de su casa.

## Anexo

El comunicador puede funcionar con un receptor SUR-GARD. El comunicador convierte los códigos Contact ID que recibe del panel de alarma en códigos SIA.

**Tabla de conversión de los códigos Contacto ID a código SIA**

| **Evento del sistema** | **Código de informe CID** | **Código de informe de SIA** |
|----|:--:|:--:|
| Alarma médica | E100 | "MA" |
| Emergencia personal | E101 | "QA" |
| Incendio en la zona: <z> | E110 | "FA" |
| Flujo de aguas detectado en la zona: <z> | E113 | "SA" |
| Alarma de la estación manual en la zona: <z> | E115 | "FA" |
| Pánico en la zona: <z> | E120 | "PA" |
| Alarma de pánico por el usuario: <v> | E121 | "HA" |
| Alarma de pánico en la zona: <z> | E122 | "PA" |
| Alarma de pánico en la zona: <z> | E123 | "PA" |
| Alarma de pánico en la zona: <z> | E124 | "HA" |
| Alarma de pánico en la zona: <z> | E125 | "HA" |
| Alarma activa en la zona: <z> | E130 | "BA" |
| Alarma activa en la zona: <z> | E131 | "BA" |
| Alarma activa en la zona: <z> | E132 | "BA" |
| Alarma activa en la zona: <z> | E133 | "BA" |
| Alarma activa en la zona: <z> | E134 | "BA" |
| Alarma activa en la zona: <z> | E135 | "BA" |
| Tamper activo en la zona: <z> | E137 | "TA" |
| Intrusión verificada en la zona: <z> | E139 | "BV" |
| Alarma activa en la zona: <z> | E140 | "UA" |
| Fallo del sistema (143) | E143 | "ET" |
| Tamper activo en la zona: <z> | E144 | "TA" |
| Tamper activo en la zona: <z> | E145 | "TA" |
| Alarma activa en la zona: <z> | E146 | "BA" |
| Alarma activa en la zona: <z> | E150 | "UA" |
| Gas detectado en la zona: <z> | E151 | "GA" |
| Pérdida de agua detectada en la zona: <z> | E154 | "WA" |
| Rotura de lámina detectada en la zona: <z> | E155 | "BA" |
| Alta temperatura en el sensor: <n> | E158 | "KA" |
| Baja temperatura en el sensor: <n> | E159 | "ZA" |
| CO detectado en la zona: <z> | E162 | "GA" |
| Falla en zona de fuego: <z> | E200 | "FS" |
| Monitoreo de alarma | E220 | "BA" |
| Fallo del sistema (300) | E300 | "YP" |
| Pérdida de fuente de alimentación AC | E301 | "AT" |
| Batería baja | E302 | "YT" |
| Fallo del sistema (304) | E304 | "YF" |
| Reiniciar sistema en zona: <z> | E305 | "RR" |
| Programación del panel modificada | E306 | "YG" |
| Apagado del sistema | E308 | "RR" |
| Fallo en la batería (309) | E309 | "YT" |
| Fallo de toma a tierra | E310 | "US" |
| Fallo en batería (311) | E311 | "YM" |
| Sobrecarga en fuente de alimentación (312) | E312 | "YP" |
| Restablecimiento del ingeniero por usuario: <v> (313) | E313 | "RR" |
| Fallo en Sirena/Relé | E320 | "RC" |
| Fallo del sistema (321) | E321 | "YA" |
| Fallo del sistema (330) | E330 | "ET" |
| Fallo del sistema (332) | E332 | "ET" |
| Fallo del sistema (333) | E333 | "ET" |
| Fallo del sistema (336) | E336 | "VT" |
| Fallo del sistema (338) | E338 | "ET" |
| Fallo del sistema (341) | E341 | "ET" |
| Fallo del sistema (342) | E342 | "ET" |
| Fallo del sistema (343) | E343 | "ET" |
| Fallo del sistema (344) | E344 | "XQ" |
| Fallo de comunicación del sistema (350) | E350 | "YC" |
| Fallo de comunicación del sistema (351) | E351 | "LT" |
| Fallo de comunicación del sistema (352) | E352 | "LT" |
| Fallo del sistema (353) | E353 | "YC" |
| Fallo de comunicación del sistema (354) | E354 | "YC" |
| Fallo del sistema (355) | E355 | "UT" |
| Problema de fuego en zona: <z> | E373 | "FT" |
| Problema en la zona: <z> | E374 | "EE" |
| Problema en la zona: <z> | E378 | "BG" |
| Problema en la zona: <z> | E380 | "UT" |
| Avería en zona inalámbrica: <z> | E381 | "US" |
| Fallo del módulo inalámbrico (382) | E382 | "UY" |
| Tamper activo en la zona: <z> | E383 | "TA" |
| Batería baja en zona inalámbrica: <z> | E384 | "XT" |
| Problema en la zona: <z> (389) | E389 | "ET" |
| Problema en la zona: <z> (391) | E391 | "NA" |
| Problema en la zona: <z> (393) | E393 | "NC" |
| Usuario <v> desarmó el sistema | E400 | "OP" |
| Usuario <v> desarmó el sistema | E401 | "OP" |
| Desarme automático | E403 | "OA" |
| Desarmado diferido <v> usuario | E405 | "OR" |
| Alarma cancelada por el usuario: <v> | E406 | "BC" |
| Usuario <v> desarmó de forma remota | E407 | "OP" |
| Desarmado rápido | E408 | "OP" |
| Desarmado remoto | E409 | "OS" |
| Solicitud de devolución de llamada realizada por CRA | E411 | "RB" |
| Descarga de datos realizada con éxito | E412 | "RS" |
| Acceso denegado para el usuario: <v> | E421 | "JA" |
| Entrada por usuario <v> | E422 | "DG" |
| Acceso Forzado <z> zona | E423 | "DF" |
| Acceso de salida denegado para el usuario <v> | E424 | "DD" |
| Salida usuario <v> | E425 | "DR" |
| Usuario <v> desarmó demasiado pronto | E451 | "OK" |
| Usuario <v> armó el sistema demasiado tarde | E452 | "OJ" |
| Usuario <v> Falló al abrir | E453 | "CT" |
| Usuario <v> Falló al cerrar | E454 | "CI" |
| Auto armado fallido | E455 | "CI" |
| Armado parcial por el usuario: <v> | E456 | "CG" |
| Violación de salida por usuario: <v> | E457 | "EE" |
| El usuario <v> desarmó el sistema después de una alarma | E458 | "OR" |
| Armado reciente, usuario: <v> | E459 | "CR" |
| Introducido código incorrecto | E461 | "JA" |
| Tiempo de auto-armado ampliado por usuario: <v> | E464 | "CE" |
| Dispositivo deshabilitado (501) | E501 | "RL" |
| Dispositivo deshabilitado (520) | E520 | "RO" |
| Sensor inalámbrico deshabilitado en la zona: <z> (552) | E552 | "YS" |
| Zona <z> anulada | E570 | "UB" |
| Zona <z> anulada | E571 | "FB" |
| Zona <z> anulada | E572 | "MB" |
| Zona <z> anulada | E573 | "BB" |
| Anulación de grupo por usuario: <v> | E574 | "CG" |
| Zona <z> anulada | E576 | "UB" |
| Bypass en zona <z> cancelado | E577 | "UB" |
| Ventilación de zona anulada | E579 | "UB" |
| Prueba de recorrido activada por usuario <v> | E607 | "TS" |
| Informe de prueba manual | E601 | "RX" |
| Informe de test periódico | E602 | "RP" |
| Evento del sistema (605) | E605 | "JL" |
| Evento del sistema (606) | E606 | "LF" |
| Problema en el informe de test periódico | E608 | "RY" |
| Evento del sistema (622) | E622 | "JL" |
| Evento del sistema (623) | E623 | "JL" |
| Hora y fecha restablecida por usuario <v> | E625 | "JT" |
| Fecha/hora inexacta | E626 | "JT" |
| Programación de sistema iniciada | E627 | "LB" |
| Programación del sistema terminada | E628 | "LS" |
| Evento del sistema (631) | E631 | "JS" |
| Evento del sistema (632) | E632 | "JS" |
| Sistema no activo (654) | E654 | "CD" |
| Alarma médica restaurada | R100 | "MH" |
| Emergencia personal restaurada | R101 | "QH" |
| No más alarma de incendio en la zona: <z> | R110 | "FH" |
| No más alarma de flujo de aguas en la zona: <z> | R113 | "SH" |
| Alarma de pánico restablecida en la zona: <z> | R120 | "PH" |
| Alarma de pánico cancelada por el usuario: <v> | R121 | "HH" |
| Alarma de pánico restablecida en la zona: <z> | R122 | "PH" |
| Alarma de pánico restablecida en la zona: <z> | R123 | "PH" |
| Alarma de pánico restablecida en la zona: <z> | R124 | "HH" |
| Alarma de pánico restablecida en la zona: <z> | R125 | "HH" |
| No más alarma en la zona: <z> | R130 | "BH" |
| No más alarma activa en la zona: <z> | R131 | "BH" |
| No más alarma activa en la zona: <z> | R132 | "BH" |
| No más alarma en la zona: <z> | R133 | "BH" |
| No más alarma en la zona: <z> | R134 | "BH" |
| No más alarma en la zona: <z> | R135 | "BH" |
| No más tamper en la zona: <z> | R137 | "TA" |
| No más alarma en la zona: <z> | R140 | "UH" |
| No más fallo del sistema (143) | R143 | "ER" |
| No más tamper en la zona: <z> | R144 | "TR" |
| No más tamper en la zona: <z> | R145 | "TR" |
| No más alarma en la zona: <z> | R146 | "BH" |
| No más alarma en la zona: <z> | R150 | "UH" |
| No más alarma de gas en la zona: <z> | R151 | "GH" |
| No más alarma de pérdida de agua en la zona: <z> | R154 | "WH" |
| Rotura de lámina restaurada en la zona: <z> | R155 | "BH" |
| La temperatura se ha normalizado en el sensor: <n> | R158 | "KH" |
| La temperatura se ha normalizado en el sensor: <n> | R159 | "ZH" |
| No más alarma de CO en la zona: <z> | R162 | "GH" |
| No más falla en la zona de fuego: <z> | R200 | "FV" |
| Monitoreo de restauración de alarma | R220 | "BH" |
| No más fallo del sistema (300) | R300 | "YA" |
| Fuente de alimentación AC OK | R301 | "AR" |
| Batería OK | R302 | "YR" |
| No más fallo del sistema (304) | R304 | "YG" |
| Restablecimiento del sistema restaurado en la zona: <z> | R305 | "RR" |
| No más fallo en batería (309) | R309 | "YR" |
| Falla de tierra restablecido | R310 | "UR" |
| No más fallo en batería (311) | R311 | "YR" |
| No más sobrecarga en fuente de alimentación (312) | R312 | "YQ" |
| No más fallo en Sirena/Relé | R320 | "RO" |
| No más fallo del sistema (321) | R321 | "YH" |
| No más fallo del sistema (330) | R330 | "ER" |
| No más fallo del sistema (332) | R332 | "ER" |
| No más fallo del sistema (333) | R333 | "ER" |
| No más fallo del sistema (336) | R336 | "VR" |
| No más fallo del sistema (338) | R338 | "ER" |
| No más fallo del sistema (341) | R341 | "ER" |
| No más fallo del sistema (342) | R342 | "ER" |
| No más fallo del sistema (344) | R344 | "XH" |
| No más fallo de comunicación del sistema (350) | R350 | "YK" |
| No más fallo de comunicación del sistema (351) | R351 | "LR" |
| No más fallo de comunicación del sistema (352) | R352 | "LR" |
| No más fallo del sistema (353) | R353 | "YK" |
| No más fallo de comunicación del sistema (354) | R354 | "YK" |
| No más fallo del sistema (355) | R355 | "UJ" |
| Restablecido problema de fuego en zona: <z> | R373 | "FJ" |
| No más problema en la zona: <z> | R374 | "EA" |
| No más problema en la zona: <z> | R380 | "UJ" |
| No más avería en zona inalámbrica: <z> | R381 | "UR" |
| No más fallo del módulo inalámbrico (382) | R382 | "BR" |
| No más tamper en la zona: <z> | R383 | "TR" |
| Batería OK en zona inalámbrica: <z> | R384 | "XR" |
| No más problema en la zona: <z> (391) | R391 | "NS" |
| No más problema en la zona: <z> (393) | R393 | "NS" |
| Usuario <v> armó el sistema | R400 | "CL" |
| Usuario <v> armó el sistema | R401 | "CL" |
| Armado automático | R403 | "CA" |
| Usuario <v> armó de forma remota | R407 | "CL" |
| Armado rápido | R408 | "CL" |
| Armado remoto | R409 | “CS” |
| Usuario <v> armó el modo Stay | R441 | "CG" |
| Usuario <v> armó demasiado pronto | R451 | “CK” |
| Usuario <v> desarmó el sistema demasiado tarde | R452 | “CJ” |
| Usuario <v> Falló al abrir | R454 | “CI” |
| Armado parcial por el usuario: <v> | R456 | "CG" |
| Desarmado reciente, usuario: <v> | R459 | “CR” |
| Dispositivo habilitado (501) | R501 | "RG" |
| Dispositivo habilitado (520) | R520 | "RC" |
| Sensor inalámbrico habilitado en la zona: <z> (552) | R552 | "YK" |
| Bypass en zona <z> cancelado | R570 | "UU" |
| Bypass en zona <z> cancelado | R571 | "FU" |
| Bypass en zona <z> cancelado | R572 | "MU" |
| Bypass en zona <z> cancelado | R573 | "BU" |
| Anulación de grupo por usuario: <v> cancelada | R574 | "CF" |
| Bypass en zona <z> cancelado | R576 | "UU" |
| Bypass en zona <z> cancelado | R577 | "UU" |
| Bypass de la zona de ventilación cancelada | R579 | "UU" |
| Prueba de recorrido desactivada por usuario <v> | R607 | "TE" |
| Hora y fecha restablecida por usuario <v> | R625 | "JT" |
| Sistema activo (654) | R654 | "CD" |
