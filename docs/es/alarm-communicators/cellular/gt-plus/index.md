# GT+ Comunicador

<div style="text-align: center;">
  <img src="./image1.webp" alt="Foto del comunicador celular GT+: panel frontal con indicadores de estado NETWORK, DATA, POWER, TROUBLE y BAND, el logotipo TRIKDIS y el bloque de terminales de tornillo etiquetado +12/24 VDC, -12/24 VDC, TIP, RING, CLK, DATA, 1 I/O, 2 I/O, A 485, B 485." width="400">
</div>

## Descripción 

El comunicador está diseñado para transmitir mensajes sobre eventos del panel de control al Centro de Monitoreo y a la aplicación Protegus2.

El comunicador celular GT+ se puede conectar directamente a los paneles de control (DSC, Paradox, UTC Interlogix (CADDX), Texecom, Innerrange, Honeywell) o a un comunicador telefónico (que admite Contact ID transmitido por tonos DTMF o SIA FSK) del panel de control.

El comunicador transmite información de eventos completos al Central de Monitoreo (CRA).

El comunicador también funciona con la aplicación Protegus2. Con Protegus2, los usuarios pueden controlar el sistema de alarma de forma remota y obtener notificaciones de cualquier evento de seguridad. La app de Protegus2 es compatible con todos los paneles de control de varios fabricantes que son soportados por el comunicador GT+. El comunicador puede transmitir notificaciones de eventos al Central de Monitoreo y trabajar de forma simultánea con Protegus2.

**Características**

El comunicador GT+ se puede conectar al bus serie (Serial bus) o al bus de teclado (Keypad bus) o al comunicador telefónico (TIP/RING) del panel de control.

Los paneles DSC se pueden conectar al mismo tiempo al bus de teclado y a los terminales TIP/RING del panel. El bus de teclado se utiliza para el control y el estado del panel, y los eventos se envían con los códigos Contact ID o SIA propios del panel.

Envía eventos al receptor en una CRA:

- Envía eventos a los receptores de hardware o software TRIKDIS que funcionan con cualquier software de monitoreo.

- Puede enviar información de eventos a SIA DC-09 receptores. El anexo contiene tabla de conversión de los códigos (Contacto ID a SIA).

- Puede enviar información de eventos a SUR-GARD receptores.

- Supervisión de la conexión mediante sondeo al receptor de IP cada 30 segundos (o por período definido por el usuario).

- Canal de respaldo, que se utilizará si se pierde la conexión con el canal primario.

- Con canales de comunicación paralelos se pueden enviar eventos a dos receptores al mismo tiempo.

- Cuando el servicio Protegus está habilitado, los eventos se envían primero a CRA, y solo luego se envían a los usuarios de la aplicación.

Funciona con la aplicación Protegus2:

- Notificaciones de sonidos especiales y "Push" que informan sobre eventos.

- Armado/Desarmado de forma remota.


- Control remoto de dispositivos conectados (luces, portones/barreras, sistemas de ventilación, calefacción, aspersores, etc.).

- Diferentes derechos de usuario para administrador, instalador y usuario.

**Informes a los usuarios finales:**

- Los usuarios pueden ser informados sobre eventos no solo con aplicación Protegus2, sino también con mensajes SMS y una llamada.

**Salidas y entradas controlables:**

- 2 entradas/salidas universales. Modo de funcionamiento se establece como entrada o salida.

- Salidas controladas por Protegus2 y SMS.

- Agregue entradas y salidas controladas adicionales con el expansor iO-8.

**Configuración rápida:**

- Las configuraciones pueden guardarse en un archivo y escribirse rápidamente en otros comunicadores.

- Dos niveles de acceso para configurar el dispositivo para el administrador de CRA y para el instalador.

- Configuración remota y actualización de firmware.

### Lista de paneles de Control compatibles 

| Fabricante | Modelo |
|------------|--------|
| DSC® | <u>PC585</u>, <u>PC1404</u>, <u>PC1565</u>, <u>PC1616</u>, <u>PC1832</u>, <u>PC1864</u>, PC5020 |
| PARADOX® | <u>SPECTRA SP4000</u>, <u>SP5500</u>, <u>SP6000</u>, <u>SP7000</u>, <u>SP65</u>, <u>SP5500+</u>, <u>SP6000+</u>, <u>SP7000+</u> |
| PARADOX® | <u>MAGELLAN MG5000</u>, <u>MG5050</u>, <u>MG5050E</u>, <u>MG5075</u>, <u>MG5050+</u> |
| PARADOX® | <u>DIGIPLEX</u> EVO48, <u>EVO192</u>, <u>EVOHD</u>, <u>EVOHD+</u> |
| PARADOX® | SPECTRA 1727, 1728, 1738 |
| PARADOX® | ESPRIT E55 |
| UTC Interlogix® | <u>NetworX (Caddx) NX-4v2</u>, <u>NX-6v2</u>, <u>NX-8v2</u>, <u>NX-8e</u> |
| Texecom® | <u>Premier 24</u>, <u>48</u>, <u>88</u>, <u>168</u>, <u>640</u> /​ <u>Premier Elite 12</u>, <u>24</u>, <u>48</u>, <u>64</u>, <u>88</u>, <u>168</u>, <u>640</u> |
| Innerrange® | Inception, Integriti |
| Honeywell® | <u>Ademco Vista-15</u>, <u>Ademco Vista-20</u>, <u>Ademco Vista-48</u> |

**<u>Subrayado</u>** - paneles de control controlados directamente por GT+. Paneles de control Paradox, que se controlan directamente, debe contener la versión de firmware V.4 o superior.

Los paneles DSC se pueden conectar solo al bus de teclado, o al bus de teclado y a los terminales TIP/RING al mismo tiempo (consulte la sección 3.2.1).

\*Los paneles de control de otros fabricantes se conectan al comunicador GT+ a través de un comunicador telefónico (que admite Contact ID transmitido por tonos DTMF o SIA FSK) del panel de control.

### Tipos de Comunicador 

Este manual es para comunicadores 4G.

### Especificaciones 

| Parámetro | Descripción |
|-----------|-------------|
| Conexión al panel de control | Bus serie, bus de teclado o TIP RING |
| Entradas /​Salidas universales | 2, se puede establecer ya sea como entrada IN con el tipo: NC, NO, NC con EOL, NO con EOL, NC con DEOL, NO con DEOL (EOL = 2,2 kΩ), o la salida OUT (colector abierto (OC) hasta 0,15 A, hasta 30 V CC). /​ Con los expansores iO-8, puede agregar entradas y salidas adicionales. |
| Modem EG915U-EU /​ (Europa) | LTE FDD: B1/​B3/​B5/​B7/​B8/​B20/​B28 |
| Modem EG915U-EU /​ (Europa) | GSM: B2/​B3/​B5/​B8 |
| Modem EG915U-LA /​ (América Latina) | LTE FDD: B2/​B3/​B4/​B5/​B7/​B8/​B28/​B66 |
| Modem EG915U-LA /​ (América Latina) | GSM: B2/​B3/​B5/​B8 |
| Modem BG95-M5 (Cat M1) | LTE-FDD: B1/​B2/​B3/​B4/​B5/​B8/​B12/​B13/​B18/​B19/​B20/​B25/​B26/​B27/​B28/​B66/​B85 |
| Modem BG95-M5 (Cat M1) | EGPRS: 850/​900/​1800/​1900 MHz |
| Voltaje de la fuente de alimentación | 10-32 V DC |
| Consumo de corriente | Hasta 100 mA (en modo espera) /​ Hasta 200 mA (durante el envío de datos) |
| Protocolos de Transmisión | TRK8, DC-09_2007, DC-09_2012, TL150 |
| Encriptación del mensaje | AES 128 |
| Memoria de eventos no enviados | Hasta 60 eventos |
| Modificación de los ajustes | Con el software de configuración TrikdisConfig de forma remota o local a través del puerto USB-С |
| Entorno de Operación | Temperatura de -10 °C a +50 °C, humedad relativa - hasta 80% a +20 °C |
| Dimensiones del Comunicador | 92 x 62 x 25 mm |
| Peso | 80 g |

### Tablero del Comunicador 

1.  Antena GSM conector SMA.

2.  Luces Indicadoras.

3.  Ranura Frontal de Apertura de la Cubierta.

4.  Terminal para conexiones externas.

5.  Puerto USB-C para la programación del comunicador.

6.  Botón “RESET”.

7.  Ranura Tarjeta SIM.

<img alt="Elementos del comunicador GT+ con referencias numeradas. A la izquierda, la cubierta cerrada: 1 conector SMA de la antena celular, 2 luces indicadoras, 3 ranura frontal para abrir la cubierta. A la derecha, la cubierta abierta con la placa de circuito: 4 terminal para conexiones externas, 5 puerto USB-C para programación, 6 botón RESET, 7 ranura para tarjeta SIM." src="./image4.webp" style="width:4.630009842519685in;height:3.11000656167979in" />

### Propósito de las terminales 

| Terminal | Descripción |
|----------|-------------|
| +12/​24 VDC | Terminal de conexión de alimentación (terminal positivo de 10-32 V CC) |
| -12/​24 VDC | Terminal de conexión de alimentación (terminal negativo de 0 V CC) |
| TIP | Terminal para conectar con panel de control TIP terminal |
| RING | Terminal para conectar con panel de control RING terminal |
| CLK | Terminal de bus serial o bus de teclado para conexión directa al panel de control |
| 1 I/​O | 1r terminal de entrada/​salida (configuración predeterminada - IN, NO circuito) |
| 2 I/​O | 2do terminal de entrada/​ salida (configuración predeterminada - IN, NO circuito) |
| A 485 | Contacto A del bus RS485 para conectar expansores iO-8 |
| B 485 | Contacto B del bus RS485 para conectar expansores iO-8 |

### LED indicador de operación 

| Indicador | Estado de la luz | Descripción |
|-----------|------------------|-------------|
| NETWORK | Off | Sin conexión a la red celular |
| NETWORK | Amarillo parpadeando | Conectándose a la red celular |
| NETWORK | Verde sólido con parpadeo amarillo | El comunicador está conectado a la red celular. / La potencia de la señal celular suficiente para el nivel 3 de 4G (tres parpadeos amarillos) |
| DATA | Off | No hay eventos no enviados |
| DATA | Verde sólido | Los eventos no enviados se almacenan en el búfer |
| DATA | Verde parpadeando | (Modo de configuración) Los datos se transfieren a/desde el comunicador |
| POWER | Off | La fuente de alimentación está apagada o desconectada |
| POWER | Verde sólido | La fuente de alimentación está encendida con suficiente voltaje |
| POWER | Amarillo sólido | La tensión de alimentación es insuficiente (≤11.5V) |
| POWER | Verde sólido y parpadeo amarillo | (Modo de configuración) Comunicador está listo para la configuración |
| POWER | Amarillo sólido | (Modo de configuración) No hay conexión con la computadora |
| TROUBLE | Off | No hay problemas de operación |
| TROUBLE | 1 parpadeo rojo | Tarjeta SIM no encontrada |
| TROUBLE | 2 parpadeos rojos | Problema con el código PIN de la tarjeta SIM (código PIN incorrecto) |
| TROUBLE | 3 parpadeos rojos | Problema de programación (No APN) |
| TROUBLE | 4 parpadeos rojos | Problema con el registro a la red GSM |
| TROUBLE | 5 parpadeos rojos | Problemas con el registro a la red GPRS/UMTS |
| TROUBLE | 6 parpadeos rojos | No hay conexión con el receptor |
| TROUBLE | 7 parpadeos rojos | Conexión perdida con el panel de control |
| TROUBLE | 8 parpadeos rojos | El número ICCID ingresado no coincide con el número ICCID de la tarjeta SIM |
| TROUBLE | Parpadeo rojo | (Modo de configuración) Fallo de memoria |
| TROUBLE | Rojo sólido | (Modo de configuración) El firmware está dañado |
| BAND | 1 parpadeo verde | Ninguna |
| BAND | 2 parpadeos verdes | GSM |
| BAND | 3 parpadeos verdes | GPRS |
| BAND | 4 parpadeos verdes | EDGE |
| BAND | 5 parpadeos verdes | HSDPA, HSUPA, HSPA+, WCDMA |
| BAND | 6 parpadeos verdes | LTE TDD, LTE FDD |

### Esquema estructural del uso del dispositivo GT+ 

<img alt="Diagrama de bloques del uso de GT+: el panel de control se conecta al comunicador LTE. El comunicador envía llamadas y SMS por GSM a un teléfono con la app Protegus, y se conecta por LTE a Internet. Desde Internet, el servidor Protegus llega al mismo teléfono; un enlace bidireccional conecta Internet con el receptor de la central receptora de alarmas, que envía los datos al software de monitoreo Monas MS." src="./image5.webp" style="width:7.0875in;height:3.0104166666666665in" />

!!! note "Nota"
    Antes de la instalación, asegúrese de tener:
    
    1.  Cable USB-C para configuración.
    
    2.  Cable de 4 hilos para conexión al panel de control.
    
    3.  Cable CRP2.4 para conexión al puerto serie del panel de control
        Paradox.
    
    4.  Destornillador de hoja plana de 2,5 mm.
    
    5.  Antena celular de ganancia suficiente si la conexión es débil.
    
    6.  Tarjeta SIM activada (la solicitud del código PIN se puede
        desactivar).
    
    7.  Instrucciones para el panel de control al que se conectará el
        comunicador.
    
    Puede solicitar los materiales necesarios a su proveedor local.
## ¿Cómo configurar el comunicador con el software de TrikdisConfig? 

1.  Descargue el software de TrikdisConfig de [www.trikdis.com](http://www.trikdis.com) ([descarga directa](https://drive.google.com/uc?export=download&id=1yXhcBs9oGJ6_qNTElp77_pmi1miGmpQV)) e instálelo.

2.  Abra la cubierta del GT+ con el desatornillador de cabeza plana como se muestra a continuación:

    <img alt="Dibujo lineal que muestra cómo abrir la cubierta del comunicador con un desatornillador de cabeza plana: introducirlo en la unión superior cerca de la antena y hacer palanca hacia afuera; después, introducirlo en la unión inferior y hacer palanca hacia abajo. Un detalle muestra la ubicación del puerto USB-C en el borde de la placa PCB." src="./image6.webp" style="width:6.543346456692913in;height:1.7866699475065617in" />

3.  Usando el cable USB-C conecte el GT+ a la computadora.

4.  Abra el programa de configuración de TrikdisConfig. El software reconocerá de forma automática el comunicador conectado y abrirá una ventana para su configuración.

5.  Haga clic en **Leer [F4]** para leer la información sobre los parámetros del comunicador. Si se solicita, ingrese el código de 6 dígitos del Administrador o del Instalador en la ventana emergente.

A continuación, habrá una descripción de las opciones que necesitan ser configurados para el comunicador, para que este empiece a enviar notificaciones al CRA y para permitir que el control de seguridad sea controlado por la app de Protegus2.

### Configuración para conectarse a la aplicación Protegus2 

**En la ventana de “Configuración del panel”:**

<img alt="TrikdisConfig para GT+_M150, ventana Configuración del panel. La llamada 1 señala el campo Protocolo de comunicación de TLC, configurado en 2. AUTO." src="./image7.webp" style="width:7.086614173228346in;height:1.5866141732283465in" />

1.  Si el comunicador está conectado a los terminales TIP/RING del panel de control, entonces debe configurarse en “**AUTO**”.

<img alt="TrikdisConfig para GT+_M150, ventana Configuración del panel. La llamada 2 señala Tipo de panel, cuyo valor visible comienza por 5. PARADOX SP/MG se; la 3 señala Control directo, marcado; la 4 señala el campo Contraseña de descarga de PC." src="./image8.webp" style="width:7.086614173228346in;height:1.9921259842519685in" />

2.  Si el comunicador está conectado al bus del teclado o al bus serie del panel de control, seleccione el modelo de panel de control que se conectará al comunicador.

3.  Marque la casilla “**Control directo**” si desea que el usuario pueda controlar el panel de control con un código (código de usuario del panel de control) y la aplicación Protegus2. Esta configuración se especifica para paneles de seguridad con control directo.

4.  Para controlar directamente los paneles de control de Paradox y Texecom, ingrese la “**Contraseña de descarga de PC**”. El código debe coincidir con el código ingresado en el panel de control.

Si un panel DSC está conectado al bus de teclado y a los terminales TIP/RING, configure “**Protocolo de comunicación**” en “**AUTO**” y seleccione el modelo del panel DSC en “**Tipo de panel**”. Marque “**Control directo**” para controlar el panel desde Protegus2. Consulte la sección 3.2.1.2.

!!! note "Nota"
    Para que funcione el control directo del panel, usted necesitará cambiar
    las opciones del panel. El cómo hacer esto está descrito en el capitulo
    4 "Programando el panel de control para leer eventos y tener control
    directo". En esta sección usted encontrará información de como cambiar
    la contraseña de la descarga de PC/UDL.
**Ventana de “Informes para usuario”, pestaña de “Servicio Protegus”:**

<img alt="Ventana de TrikdisConfig «Informes para usuario», pestaña «Servicio PROTEGUS»: la casilla «Activar conexión» está resaltada y marcada, y el campo «Código de acceso a Protegus» está resaltado." src="./image9.webp" style="width:7.086614173228346in;height:1.9803149606299213in" />

5. Habilitar la conexión a la “**Servicio Protegus**”.

6.  Cambie el Código de acceso de la nube para iniciar sesión con Protegus si usted desea que los usuarios requieran ingresarlo cuando se agrega el sistema a la app de Protegus2 (contraseña por defecto – 123456). Importante: si cambias el código vía TrikdisConfig, también debes cambiarlo en la aplicación Protegus2.

**En la ventana de la “Configuración de la red”**

<img alt="Ventana de TrikdisConfig «Configuración de la red», pestaña «SIM1»: el campo «PIN de la tarjeta SIM» está resaltado; «APN» está resaltado y contiene «internet»; los campos «DNS 1» y «DNS 2» están resaltados y vacíos." src="./image10.webp" style="width:7.086614173228346in;height:3.0708661417322833in" />

7. Ingrese el código PIN para la tarjeta SIM.

8.  Cambie el nombre **APN**, el **APN** puede ser encontrado en el sitio del operador de la tarjeta SIM (“internet” es universal y funciona en muchas redes de los operadores).

9.  **DNS1** - dirección predeterminada del servidor DNS de Google. **Independientemente de su configuración de IP, asegúrese de que sus direcciones DNS coincidan con las admitidas por su ISP**.

10.  **DNS2** - dirección predeterminada del servidor DNS de Google. **Independientemente de su configuración de IP, asegúrese de que sus direcciones DNS coincidan con las admitidas por su ISP**.

Cuando termine con la configuración, de clic en **Escribir [F5]** y desconecte el cable USB.

!!! note "Nota"
    Para más información sobre otras opciones GT+ en
    TrikdisConfig vea el capitulo 6 de „Descripción de la ventana de
    TrikdisConfig".
### Configuración para conectarse con el CRA 

**En la ventana de “Ajustes del sistema”:**

<img alt="TrikdisConfig para GT+_M150, ventana Ajustes del sistema. La llamada 1 señala el campo Número de objeto, con el valor de ejemplo 561234." src="./image11.webp" style="width:7.086614173228346in;height:1.4133858267716535in" />

1.  Ingrese el **Número de objeto** proporcionado por el Centro de Monitoreo (6 caracteres, 0-9, A-F. **No utilice números de objeto FFFE, FFFF**).

<img alt="TrikdisConfig, ventana Configuración del panel. En TLC, Protocolo de comunicación está en 2. AUTO; Primer tono HSK en Dual Tone y Segundo tono HSK en SIA FSK." src="./image12.webp" style="width:7.086614173228346in;height:1.6023622047244095in" />

2.  Si el comunicador está conectado a los terminales TIP/RING del panel de control, entonces debe configurarse en “**AUTO**”.

<img alt="TrikdisConfig, ventana Configuración del panel. En TLC, Protocolo de comunicación está en 1. DISABLED. En Bus de Data, Tipo de panel muestra 5. PARADOX SP/MG se y Control directo está marcado." src="./image13.webp" style="width:7.086614173228346in;height:1.9960629921259843in" />

3. Si el comunicador está conectado al bus del teclado o al bus serie del panel de control, seleccione el modelo de panel de control que se conectará al comunicador.

**En la ventana de opciones de “Ajustes CRA” para el “Canal de comunicación principal”:**

<img alt="TrikdisConfig, ventana CRA informes, pestaña CRA ajustes. En Canal de comunicación principal se señalan Modo: Desactivar; Protocolo sin seleccionar; Clave de encriptación activada; Dominio o IP y Puerto vacíos; TCP o UDP: TCP. También se señala el bloque Modo del canal de reserva, con Modo: Desactivar y TCP o UDP: TCP." src="./image14.webp" style="width:7.086614173228346in;height:3.358267716535433in" />

4. **Modo** – seleccione el método de conexión IP.

5.  **Protocolo** – seleccione el tipo de protocolo para mensajes de evento: **TRK8** (para los receptores de TRIKDIS), **DC-09_2007** o **DC-09_2012** (a receptores universales), **TL150** (para los receptores de SUR-GARD).

6.  **Clave de encriptación** – Ingrese la llave de encriptación que está establecida en el receptor.

7.  **Dominio o IP** – ingrese la dirección del dominio o IP del receptor.

8.  **Puerto** – ingrese el número de puerto de la red del receptor.

9.  **TCP o UDP** – elija un protocolo de transmisión de evento (TCP o UDP, en donde se transmitirán los eventos.

10.  (Recomendado) Realice ajustes para el “**Modo del canal de reserva**”.

**En la ventana de “Configuración de la red”:**

<img alt="Ventana de TrikdisConfig «Configuración de la red», pestaña «SIM1»: el campo «PIN de la tarjeta SIM» está resaltado; «APN» está resaltado y contiene «internet»; los campos «DNS 1» y «DNS 2» están resaltados y vacíos." src="./image15.webp" style="width:7.086614173228346in;height:3.02755905511811in" />

11. Ingrese el código PIN para la tarjeta SIM.

12. Cambie el nombre **APN**, el APN puede ser encontrado en el sitio del operador de la tarjeta SIM (“internet” es universal y funciona en muchas redes de los operadores).

13. **DNS1** - dirección predeterminada del servidor DNS de Google. **Independientemente de su configuración de IP, asegúrese de que sus direcciones DNS coincidan con las admitidas por su ISP**.

14. **DNS2** - dirección predeterminada del servidor DNS de Google. **Independientemente de su configuración de IP, asegúrese de que sus direcciones DNS coincidan con las admitidas por su ISP**.

Cuando la configuración esté lista, de clic en **Escribir [F5]** y desconecte el cable USB.

!!! note "Nota"
    Para más información sobre otras opciones GT+ en
    TrikdisConfig vea el capitulo 6 de „Descripción de la ventana de
    TrikdisConfig".
## Instalación y cableado 

### Proceso de instalación 

1.  Retire la cubierta superior y extraiga la terminal de contacto.

2.  Retire la placa PCB.

3.  Fije la parte inferior en un lugar adecuado con tornillos.

4.  Coloque la placa PCB de nuevo en la caja, inserte terminal de contacto.

5.  Atornille la antena celular

6.  Inserte la tarjeta nano-SIM.

7.  Cierre la cubierta superior.

<img alt="Dibujo lineal: a la izquierda, la placa dentro de la caja, con un cierre rodeado por un círculo en el borde izquierdo y una flecha hacia la izquierda que indica cómo liberarlo; a la derecha, la parte posterior vacía de la caja con dos orificios para tornillos de montaje rodeados por círculos." src="./image16.webp" style="width:3.937007874015748in;height:2.015748031496063in" />

<img alt="Dibujo lineal de la ranura SIM de la placa PCB, con una flecha que muestra una tarjeta nano-SIM entrando en la ranura." src="./image17.webp" style="width:2.2913385826771653in;height:0.984251968503937in" />

!!! note "Nota"
    Cheque si la tarjeta SIM ha sido activada. / Asegúrese que el servicio
    de internet móvil se encuentra habilitado (datos móviles) si se conecta
    a través del canal de IP. / Para evitar ingresar el código PIN en
    TrikdisConfig, inserte la tarjeta SIM en su celular y apague la función
    de petición de PIN.
### Diagramas para conectar los paneles de control 

Siguiendo uno de estos diagramas provistos a continuación, conecte el comunicador con el panel de control.

<!-- terminal-label-note -->

!!! note "Nota"
    En los diagramas siguientes, **+DC** y **−DC** son los terminales marcados **+12/24 VDC** y **−12/24 VDC** en el comunicador, y **A RS485** / **B RS485** son los terminales marcados **A 485** / **B 485**.

#### DSC

##### Bus de teclado

<img class="wiring-diagram" alt="Diagrama de conexión: bus de datos del panel DSC al GT+. RED a +DC, BLK a -DC, YEL a CLK y GRN a DATA." src="./wiring-dsc.webp" width="545" height="481" />

!!! note "Nota"
    Solo con el bus de teclado, el comunicador recibe del panel los estados generales de las zonas y no puede distinguir el tipo de zona (incendio, robo, fuga de agua, etc.). Todas las alarmas se envían como alarma general, Contact ID E130, y algunas CRA gestionan estos eventos de forma distinta a la del tipo de zona que realmente se activó. Para enviar los eventos con los códigos Contact ID o SIA propios del panel (por ejemplo, E110 para una alarma de incendio), conecte también los terminales TIP/RING; consulte la sección 3.2.1.2.

    Un detector de humo de 2 hilos conectado al terminal PGM2 del panel (opción 04 de PGM2) se envía como Contact ID E140, alarma general, no como alarma de incendio E111. Para enviarlo como incendio, conecte también los terminales TIP/RING.

##### Bus de teclado y TIP/RING

<img class="wiring-diagram" alt="Diagrama de conexión: panel DSC con GT+. Bus de datos: RED a +DC (+12V), BLK a -DC, YEL a CLK y GRN a DATA. Terminales del comunicador telefónico: TIP del panel a TIP de GT+ y RING del panel a RING de GT+." src="./wiring-dsc-tip-ring.webp" width="650" height="513" />

El bus de teclado se utiliza para el control y el estado del panel: armado/desarmado remoto y estados de las particiones y las zonas. Los eventos se envían a través del comunicador telefónico del panel conectado a los terminales TIP/RING, por lo que llegan con los códigos Contact ID o SIA propios del panel. Mientras se utiliza TIP/RING, los eventos del bus de teclado no se envían por segunda vez.

Al conectar el comunicador al bus del teclado y a los terminales TIP/RING del panel de control, debe realizar las siguientes configuraciones para el comunicador GT+ en la ventana “**Configuración del panel**”:

1.  Configure “**Protocolo de comunicación**” en “**AUTO**”.

2.  Seleccione el modelo del panel DSC en “**Tipo de panel**”.

3.  Seleccione “**Control directo**” si desea que los usuarios puedan controlar el panel usando la aplicación Protegus2.

El comunicador telefónico del panel DSC debe programarse para enviar los eventos, como se describe en la sección 4.1.1 "DSC".

#### PARADOX

##### Puerto serie

<img class="wiring-diagram" alt="Diagrama de conexión: puerto serial del panel PARADOX al GT+ mediante el cable EX-CRP2.4. Hilo rojo (R) a +DC, negro (B) a -DC, amarillo (Y) a CLK y verde (G) a DATA." src="./wiring-paradox.webp" width="650" height="481" />

##### Bus de teclado y TIP/RING (SP/SP+/MG/MG+)

<img class="wiring-diagram" alt="Diagrama de conexión: panel PARADOX SP, SP+, MG o MG+ con GT+. Bus de datos: +AUX a +DC (+12V), -AUX a -DC, GRN a DATA y YEL a CLK. Terminales de la línea telefónica del comunicador: TIP del panel a TIP de GT+ y RING del panel a RING de GT+." src="./image23.webp" width="650" height="545" />

Esta conexión utiliza el bus de teclado del panel en lugar de su puerto serie, por lo que no se necesita el desbloqueo de pago del puerto serie de Paradox.

!!! note "Nota"
    Esta conexión requiere el firmware del comunicador 1.21 o posterior.

Al conectar el comunicador al bus del teclado y a los terminales TIP/RING del panel de control, debe realizar las siguientes configuraciones para el comunicador GT+:

1.  Seleccione “**AUTO**”.

2.  Seleccione el modelo de panel de control “**7. Paradox SP+/MG+ series KeyBus**”.

3.  Seleccione “**Control directo**” si desea que los usuarios puedan controlar el panel usando la aplicación Protegus2 usando su propio código de teclado.
1.  Para controlar directamente el panel de control, ingrese la “**Contraseña de descarga de PC**”. Debe coincidir con la contraseña ingresada en el panel de control.

<img alt="TrikdisConfig, ventana Configuración del panel. Las llamadas señalan Protocolo de comunicación: 2. AUTO; Tipo de panel: 7. PARADOX SP+/MG+; Control directo marcado; y el campo Contraseña de descarga de PC." src="./image24.webp" style="width:7.086614173228346in;height:1.9881889763779528in" />

El panel de control Paradox debe programarse para transmitir eventos a la CRA y para control remoto desde la aplicación Protegus2, como se describe en la sección 4.1.2 "PARADOX".

#### CADDX

<img class="wiring-diagram" alt="Diagrama de conexión: bus de datos del panel CADDX al GT+. POS a +DC, COM a -DC y DATA a DATA; TIP, RING y CLK quedan sin conectar." src="./wiring-caddx.webp" width="535" height="479" />

#### TEXECOM

<img class="wiring-diagram" alt="Diagrama de conexión: puerto serial del panel TEXECOM al GT+ mediante el cable EX-CRP4. Hilo rojo (R) a +DC, negro (B) a -DC, azul (BL) a CLK y blanco (W) a DATA." src="./wiring-texecom.webp" width="661" height="483" />

#### INNERRANGE INCEPTION

<img class="wiring-diagram" alt="Diagrama de conexión: INNERRANGE INCEPTION con GT+. VOUT + (+12V) a +DC y VOUT 0V a -DC; desde el puerto USB del panel, mediante el cable Inner Range 993030USB: el cable Negro a la línea 0V/-DC, el Verde a CLK y el Blanco a DATA." src="./wiring-innerrange-inception.webp" width="634" height="479" />

#### INNERRANGE INTEGRITI

<img class="wiring-diagram" alt="Diagrama de conexión: puerto 0 de INNERRANGE INTEGRITI con GT+ mediante el cable Inner Range INTG-996795. +DET (+13V) a +DC, GND 5 a -DC, Rx 3 a CLK y Tx 2 a DATA." src="./wiring-innerrange-integriti.webp" width="563" height="461" />

#### Honeywell Vista-15, Vista-20, Vista-48

<img class="wiring-diagram" alt="Diagrama de conexión: bus de datos del panel Honeywell Vista-15, Vista-20 o Vista-48 con GT+. Terminal 5 a +DC (+12V), terminal 4 a -DC, terminal 7 a CLK y terminal 6 a DATA." src="./wiring-honeywell-vista.webp" width="577" height="480" />

#### Panel de control (comunicador telefónico, TIP/RING)

<img class="wiring-diagram" alt="Diagrama de conexión: panel de control con GT+. +AUX a +DC (+12 V), -AUX a -DC, TIP a TIP y RING a RING (terminales de la línea telefónica del comunicador)." src="./wiring-control-panel-tip-ring.webp" width="749" height="480" />

### Diagramas de conexión para control el panel de control a través de la zona de keyswitch 

Siga este esquema si el panel de control se armará/desarmará con una salida PGM del GT+, que activa/desactiva la zona keyswitch del panel de control.

!!! note "Nota"
    El comunicador GT+ tiene 2 terminales de entrada/salida universales que
    se pueden configurar en el modo de salida OUT (PGM). Las salidas (OUT)
    pueden controlar dos áreas del sistema de seguridad. Si quiere
    controlar el sistema de esta forma, desmarque la casilla
    "**Control directo**" en la ventana "**Configuración del panel**" de
    TrikdisConfig. En la aplicación Protegus2 realice los ajustes descritos
    en la sección 5.2 "Configuraciones adicionales para armar/desarmar el
    sistema con la zona keyswitch".

El comunicador está conectado al bus del teclado o al bus serie del panel de control. / El Armado/Desarmado del panel de control se realiza a través de la zona del interruptor (keyswitch).

<img alt="Diagrama de conexión: terminales del panel de control con GT+, con armado mediante las zonas de interruptor de llave. Bus de Datos o Puerto serial: RED (+12V) a +DC, BLK a -DC, YEL a CLK y GRN a DATA. Zonas: 1 Area a 1 I/O y 2 Area a 2 I/O. Los terminales TIP, RING, A RS485 y B RS485 de GT+ no están conectados." src="./image25.webp" style="width:3.813340988626422in;height:2.28667104111986in" />

El comunicador está conectado a los terminales TIP/RING del panel de control. / El Armado/Desarmado del panel de control se realiza a través de la zona del interruptor (keyswitch).

<img alt="Diagrama de conexión: panel de control al comunicador GT+. Alimentación: +AUX (+12 V) a + DC, -AUX a - DC. Línea telefónica: TIP a TIP, RING a RING. Zona (interruptor de llave): 1 Area a 1 I/O, 2 Area a 2 I/O. Los terminales CLK, DATA, A RS485 y B RS485 del GT+ quedan sin conexión." src="./image26.webp" style="width:3.806674321959755in;height:2.693338801399825in" />

### Diagramas para la conexión de entrada 

El comunicador tiene 2 terminales de entrada/salida universales que se pueden configurar en el modo de entrada IN. Los circuitos NC, NO, NO/EOL, NC/EOL, NO/DEOL, NC/DEOL pueden conectarse al terminal de entrada. Configuración de entrada de fábrica: 1 I/O – NO (normalmente abierto); 2 I/O – NO (normalmente abierto). El tipo de entrada se puede cambiar en la ventana TrikdisConfig **IN / OUT -> Tipo**.

Conecte la entrada de acuerdo al tipo de entrada seleccionada (NC, NO, NO/EOL, NC/EOL, NO/DEOL, NC/DEOL), como se muestra en los esquemas de abajo:

<img alt="Tres circuitos de entrada entre COM e INx. Izquierda, NA o normalmente abierto: contacto NO; cortocircuito = alarma y circuito abierto = restablecimiento. Centro, NC o normalmente cerrado: contacto NC; cortocircuito = restablecimiento y circuito abierto = alarma. Derecha, contacto NC y resistencia de fin de línea de 2,2 kΩ en serie; cortocircuito o circuito abierto = alarma y 2,2 kΩ = restablecimiento." src="./image27.webp" style="width:4.389763779527559in;height:1.4448818897637796in" />

<img alt="Diagrama de conexión: tres circuitos de entrada entre COM e INx del comunicador GET. Izquierda, circuito normalmente abierto con resistencia 2,2k de fin de línea: resistencia en paralelo con el contacto NO; Short - Alarm; Open - Alarm; 2,2k - Restore. Centro, circuito normalmente abierto con fin de línea y reconocimiento de manipulación: Tamper y una resistencia 2,2k en serie; otra resistencia 2,2k en paralelo con NO; Short - Tamper; Open - Tamper; 2,2k - Alarm; 3,3k-5,5k - Restore. Derecha, circuito normalmente cerrado con fin de línea y reconocimiento de manipulación: Tamper y una resistencia 2,2k en serie; otra resistencia 2,2k en paralelo con NC; Short - Tamper; Open - Tamper; 2,2k - Restore; 3,3k-5,5k - Alarm." src="./image28.webp" style="width:4.397637795275591in;height:2.047244094488189in" />

!!! note "Nota"
    Si necesita que el comunicador tenga más entradas (IN) o salidas (OUT),
    conecte el expansor TRIKDIS iO-8.
### Diagrama de conexión de un relé 

Con los contactos de relé se puede controlar (encender/ apagar) diversos aparatos eléctricos. El terminal de I/O del comunicador debe configurarse en un modo de salida (OUT).

<img alt="Diagrama de conexión: GT+ a Relé. +DC y x I/O se conectan a los dos extremos de la bobina del relé. Los contactos del relé están identificados como NC, C y NO." src="./image29.webp" style="width:2.3200043744531933in;height:0.8850021872265966in" />

### Diagrama de conexión de un módulo expansor iO-8 

Si necesita que el comunicador tenga más entradas IN o salidas OUT, conecte un expansor de entradas/salidas TRIKDIS iO-8 cableado. La configuración del *GT+* con módulos de expansión se describe en la pág. 6.8 “Ventana “RS485 modules”.

<img alt="Diagrama de conexión: panel de control con GT+ y el módulo expansor iO-8. Alimentación (+12 V): +AUX del panel a +DC de GT+ y +DC de iO-8; -AUX del panel a -DC de GT+ y -DC de iO-8. Bus RS485: A RS485 de GT+ a A (RS485) de iO-8; B RS485 de GT+ a B (RS485) de iO-8." src="./image30.webp" style="width:3.6475076552930883in;height:2.0725043744531932in" />

### Encendido del comunicador 

Prenda la fuente de alimentación del panel de control. El indicador de luz LED en el comunicador GT+ debe mostrar:

- El LED de “POWER” se iluminará de color verde cuando se encuentre prendido;

- El LED de “NETWORK” se iluminará de color verde y parpadeará de color amarillo cuando se registre a una red.

!!! note "Nota"
    Nivel de señal 4G suficiente: 3 (la luz indicadora de "NETWORK" deberá
    parpadear de color amarillo tres veces). Si usted ve una indicación LED
    distinta, esto quiere decir que hay algún error. / Si cuenta menos
    destellos amarillos del indicador "NETWORK", entonces el nivel de
    señal de la red GSM es insuficiente. Se recomienda buscar otra ubicación
    para instalar el comunicador o utilizar una antena
    celular más sensible. / Diagnostique y remuévalo siguiendo la información de la
    sección 1.6 "Indicación LED de Operación". / Si el GT+ no se
    ilumina por ninguna circunstancia, revise la fuente de alimentación y
    las conexiones.
## Programando el panel de control para leer eventos y tener control directo 

### Programación de paneles de control cuando el comunicador está conectado al bus de teclado o al puerto serie 

A continuación, se describirá cómo programar los paneles de control para que el comunicador GT+ puede leer eventos del panel y pueda controlarlo de forma remota.

Para habilitar el control remoto del panel de control, debe marcar el campo "**Control directo**" en la ventana del programa "**Configuración del panel**".

#### DSC

**Bus de teclado.** Los paneles DSC no necesitan ser programados.

**Bus de teclado y TIP/RING.** Programe el comunicador telefónico del panel para que envíe los eventos. La tabla corresponde a **DSC PowerSeries PC1616** (**PC1832, PC1864**). Con el teclado conectado al panel, entre en el modo de programación: [\*][8][código de instalador], y luego introduzca el número de sección.

| Sección | Valor |
|---------|-------|
| [301] Primer número de teléfono | Cualquier número de más de cuatro dígitos, sin D al principio (por ejemplo, 5555555). La D hace que el panel espere el tono de marcación; sin ella, el número se marca más rápido. El comunicador responde a todas las llamadas |
| [310] Número de cuenta del sistema | Número de cuenta de cuatro dígitos seguido de FF (por ejemplo, 1234FF). Use HEX A en lugar de cualquier dígito 0 |
| [311] Número de cuenta de la partición 1 | Número de cuenta de cuatro dígitos. Use HEX A en lugar de cualquier dígito 0 |
| [350] Formato del comunicador | 03 (Contact ID) para el número de teléfono 1 |
| [351]–[376] Direcciones de llamada del comunicador | Active los grupos de eventos necesarios para el número de teléfono 1: Alarma/Restauración, Apertura/Cierre, Alarma/Restauración de sabotaje, Mantenimiento del sistema, Transmisiones de prueba. Revise especialmente Apertura/Cierre: en algunos paneles DSC viene desactivado de fábrica |
| [380] Primera opción del comunicador | Opción 1 ON (comunicador habilitado). Opción 3 OFF (marcación DTMF) |
| [381] Segunda opción del comunicador | Opción 7 OFF (los códigos de reporte Contact ID se generan automáticamente) |
| [320]–[349] Códigos de reporte | Cualquier valor distinto de 00 para los eventos que se deben enviar |
| [015] Tercera opción del sistema | Opción 7 OFF (supervisión de la línea telefónica, TLM, desactivada) |

!!! note "Nota"
    Desactive la supervisión de la línea telefónica. Si TLM queda activada, el panel puede indicar un problema de línea telefónica. El retardo del problema de TLM se configura en la sección [377].

!!! note "Nota"
    Los números de sección anteriores corresponden a PC1616, PC1832 y PC1864 (guía de instalación v4.x). Otros modelos DSC pueden usar números de sección distintos; consulte el manual de programación del panel.

#### PARADOX

Los paneles de control de Paradox necesitan ser programados sólo para control directo con Protegus2. No necesita programar los paneles de Paradox para que puedan leer eventos.

Para el control remoto de los paneles de Paradox, usted necesita establecer la contraseña de descarga de la computadora. Esta contraseña debe ser igual a la contraseña que fue establecida en la ventana de “Configuración del panel” de TrikdisConfig, cuando la casilla a un lado de Armado/Desarmado Remoto fue seleccionada.

Para establecer esta contraseña, con el teclado conectado al panel de control:

- Para las series MAGELLAN, SPECTRA: vaya a la celda 911 e ingrese la contraseña de cuatro dígitos de la descarga de computadora.

- Para las series DIGIPLEX EVO: vaya a la celda 3012 e ingrese la contraseña de cuatro dígitos de la descarga de computadora.

**Bus de teclado y TIP/RING (SP/SP+/MG/MG+).** El panel también debe programarse para transmitir eventos a la CRA y para el control remoto desde la aplicación Protegus2:

| **Celda** |    **Datos**     | **Celda** | **Datos** |
|:---------:|:----------------:|:---------:|:---------:|
|    801    | \*\*\*\*\*\*\*\* |    815    |  123456   |
|    811    |       1111       |    911    |   1234    |
|    812    |       2222       |           |           |


#### TEXECOM

Los paneles de control de Texecom necesitan ser programados para leer eventos y tener control remoto.

Usted necesita establecer el código UDL del panel de Texecom. Esta contraseña debe ser igual a la contraseña que fue establecida en la ventana de “Configuración del panel”, cuando la casilla a un lado de Armado/Desarmado remoto fue seleccionada.

El panel de control puede ser programado con el software de Texecom – Wintex. Ingrese el código “**UDL passcode**” (4 dígitos) en la ventana “**Communication Options**”, pestaña “**Options**”.

También, puede programar con el teclado conectado al panel de control:

1.  Ingrese el código de 4 dígitos del instalador y presione el botón de [Menu] para entrar al menú de programación.

2.  Presione el [9] inmediatamente después de esto.

3.  Presione [7][6], y luego [2]. Ingrese el código UDL de 4 dígitos (el código UDL debe ser igual a la “**Contraseña de descarga de PC**” configurada en el comunicador GT+).

4.  Presione [Yes] y salga del modo de programación presionando [Menu].

#### UTC INTERLOGIX (CADDX)

Programar el panel de control desde el teclado del panel:

1.  Presione [\*][8] e ingrese el código del instalador (por defecto es – 9713).

2.  Ingrese el número del dispositivo asignado al comunicador conectado (por defecto – 0)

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

#### INNERRANGE

La versión del panel de control de **Innerrange Inception** debe ser el **2.3.0.3507-r0** o mayor.

El panel de control debe estar conectado al internet. Conéctese con **Innerrange Inception** al ingresar en: <https://skytunnel.com.au/inception/SERIALNUMBER>, donde el **SERIALNUMBER** es el número del controlador que podrá encontrar en la cubierta del panel.

Abra la ventana de **Configuration>General>Alarm Reporting**. En el grupo "**3rd Party Device Configuration**", debe configurar:

<img alt="Inception, ventana Alarm Reporting, sección 3rd Party Device Configuration. Enable 3rd Party Device Reporting está marcada; 3rd Party Device Type tiene el valor Trikdis; Serial Port tiene el valor Serial Port 1 (Plugged In, In Use By 3rd Party Device)." src="./image31.webp" style="width:7.086614173228346in;height:3.437007874015748in" />

1.  **Enable 3rd Party Device Reporting** – seleccione esta casilla.

2.  **3rd Party Device Type** – establezca “Trikdis”.

3.  **Serial port** – establezca “Serial Port 1 (Plugged In, In Use By 3rd Party Device)”.

4.  Guarde la configuración y salga de la aplicación.

#### HONEYWELL ADEMCO VISTA

Siga estos pasos para los paneles **Honeywell Ademco Vista-20 y Honeywell Ademco Vista-48**. **La versión del firmware del panel debe ser V5.3 o superior**. Con un teclado que está conectado al panel:

1.  Ingrese al modo de programación. Ingrese el código de instalador [4][1][1][2] y luego ingrese [8][0][0]. O encienda el panel de control y dentro de los 50 segundos posteriores a encenderlo, presione los botones [\*] y [#] simultáneamente (este método para ingresar al modo de programación se usa cuando salió del modo de programación presionando el botones del teclado [ \*][9][8]).

2.  Active el envío de información de Contacto ID del evento a través de LRR. Presione [\*] [2] [9] [1] [#] en el teclado.

3.  Cuando use la función „Armar/Desarmar Remoto“, permita usar la segunda dirección AUI. En el teclado, presione [\*] [1] [8] [9] [1] [1] [#].

4.  Salga del modo de programación. En el teclado presione [\*] [9] [9].  

### Programación de paneles de control al conectar un comunicador a los terminales TIP/RING del panel de control 

Para que el panel de control envíe eventos a través del comunicador telefónico, debe estar encendido y configurado correctamente. Siguiendo el manual de programación del panel, configure el comunicador telefónico del panel de control:

1.  Active el comunicador telefónico del panel PSTN.

2.  Introduzca el número de teléfono receptor del Centro de Monitoreo (se puede utilizar cualquier número de más de 4 dígitos. El GT+ recogerá y responderá cuando la central llama a cualquier número de teléfono).

3.  Elegir el modo DTMF.

4.  Seleccione el protocolo de comunicación Contact ID.

5.  Introduzca el número de cuenta de 4 dígitos del panel.

Establezca la zona de panel de control, al que está conectada la salida OUT GT+, para utilizarse con el interruptor de llave de zona para activar/ desactivar el panel de control de forma remota.

!!! note "Nota"
    La llave de zona puede ser momentánea (pulso) o nivel. Por defecto, la
    salida controlable del GT+ se establece en modo de pulso por 3
    segundos. Se puede cambiar la duración del impulso o cambiar al modo de
    configuración de nivel en Protegus2. véase el capítulo **5.2
    "Configuraciones adicionales para armar/desarmar el sistema con la zona
    keyswitch"**.
#### PROGRAMACIÓN DE COMUNICADOR TELEFÓNICO DE HONEYWELL VISTA

Usando el teclado del panel de control ingrese a estas secciones y configúrelas como se describe:

- \*41 - introduzca el número de teléfono de receptor de la CRA;

- \*43 - introduzca el número de cuenta del panel de control;

- \*47 - establezca el tono de marcación a [1] e introduzca el número de intentos de llamada;

- \*48 – utilice la configuración predeterminada, \*48 debe ajustarse a 7;

- \*49 - Split/ doble mensaje. \*49 debe ajustarse a 5;

- \*50 – el retardo para el envío de eventos de alarma de robo (opcional). El valor por defecto es [2,0]. Con ella la transmisión de mensajes de evento se retrasa durante 30 segundos. Si desea que el mensaje se envíe de inmediato, ajuste [0,0].

**Salir del modo de programación.**

Después de configurar los parámetros necesarios, salga del modo de programación. Marque [\*][9][9] en el teclado.

#### AJUSTES ESPECIALES PARA PANEL DE HONEYWELL VISTA 48

Si desea utilizar el comunicador GT+ con el panel Honeywell Vista 48, configure las siguientes secciones como se describe:

| **Sección** | **Datos** | **Sección** | **Datos** | **Sección** | **Datos** |
|:--:|----|:--:|:--:|:--:|:--:|
| \* 41 | 1111 (# telefónico receptor) | \* 60 | 1 | \* 69 | 1 |
| \* 42 | 1111 | \* 61 | 1 | \* 70 | 1 |
| \* 43 | 1234 (número de cuenta panel) | \* 62 | 1 | \* 71 | 1 |
| \* 44 | 1234 | \* 63 | 1 | \* 72 | 1 |
| \* 45 | 1111 | \* 64 | 1 | \* 73 | 1 |
| \* 47 | 1 | \*65 | 1 | \* 74 | 1 |
| \* 48 | 7 | \* 66 | 1 | \* 75 | 1 |
| \* 50 | 1 | \* 67 | 1 | \* 76 | 1 |
| \* 59 | 0 | \* 68 | 1 |  |  |

Cuando todos los ajustes necesarios están configurados, es necesario salir del modo de programación. Ingrese [\*][9][9] en el teclado.

#### UTC INTERLOGIX(CADDX)

Programación del panel de control **Interlogix NX-4V2** (**NX-6V2, NX-8V2**) cuando el comunicador está conectado a los terminales TIP/RING del panel de control.

|  | Keypad Entry | Description |
|--|--------------|-------------|
|  | *89713 | Ingrese al modo de programación |
|  | 0# |  |
| Location 0 | 0# |  |
| Location 0 | 1*2*3*4*# |  |
| Location 1 | 1# |  |
| Location 1 | 1*2*3*4*# |  |
| Location 2 | 2# |  |
| Location 2 | 1*# |  |
| Location 4 | 4# | Todos los LED de zonas están encendidos (segment 1) |
| Location 4 | 12345678* | Todos los LED de zonas están encendidos (segment 2) |
| Location 4 | 12345678*# |  |
| Location 23 | 23# | Todos los LED de zonas están encendidos (segment 3) |
| Location 23 | ** | Todos los LED de zonas están encendidos (segment 3) |
| Location 23 | 12345678*# | Todos los LED de zonas están encendidos (segment 3) |
| Location 37 | 37# | Todos los LED de zonas están encendidos (segment 3) |
| Location 37 | ** | Todos los LED de zonas están encendidos (segment 4) |
| Location 37 | 12345678* |  |
| Location 37 | 12345678*# |  |
|  | EXIT EXIT | Salir del modo de programación |

## Сontrol remoto 

### Agregar el sistema de seguridad a la aplicación Protegus2 

Con Protegus2, los usuarios podrán controlar su sistema de alarmas de forma remota. Podrán ver el estado del sistema y recibir notificaciones sobre eventos del sistema.

1.  Descargue y abra la aplicación Protegus2 o utilice la versión de navegador de internet: www.protegus.app:

    <div style="margin: 20px 0; text-align: left;">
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

2. Inicie sesión con su nombre de usuario y contraseña o regístrese para crear una nueva cuenta.

!!! warning "Importante"
    Al agregar GT+ a Protegus2, revise si:
    
    1.  La tarjeta SIM insertada ha sido activada y el código PIN ha sido
        ingresado o deshabilitado;
    
    2.  La servicio Protegus2 está activada. Podrá encontrar
        información sobre como activar la nube en la sección 6.5 Ventana de
        "Informes para Usuario".
    
    3.  La fuente de alimentación está conectada (el LED de "POWER" debe
        iluminarse de color verde);
    
    4.  El comunicador GT+ está conectado a la red móvil (el LED de
        "NETWORK" debe iluminarse de color verde y parpadear de color
        amarillo).
3. De clic en "**Añadir nuevo sistema**" e ingrese el número de GT+ “**IMEI/Unique ID**”. Este número puede ser encontrado en el dispositivo y en la etiqueta del empaque. Haga clic en "**Siguiente**".

![Pantalla Escanear código QR de Protegus2 para añadir un sistema: campo ID único/IMEI vacío, «O», botón Escanear Código QR, el texto «Escanee el código QR o complete el campo de texto.» y un dibujo de la etiqueta del producto con el código QR resaltado. Botones Cancelar y Siguiente.](./protegus-app/gt-plus-add-system-qr-phone.webp){ .trik-mob-img }

4. Ingrese el nombre del sistema. Haga clic en el botón "**Siguiente**".

![Pantalla Añadir nuevo sistema de Protegus2: Nombre GT+, círculo de color Fondo y Zona horaria Europe/Madrid. Botones Cancelar y Siguiente.](./protegus-app/gt-plus-add-system-details-phone.webp){ .trik-mob-img }

### Configuraciones adicionales para armar/desarmar el sistema con la zona keyswitch 

!!! warning "Importante"
    La zona de panel de control, donde la salida del GT+ se encuentra
    conectada, tiene que ser establecida a modo de keyswitch.
Siga las instrucciones de abajo si el panel de control se controlará con la salida PGM del GT+, que activa/desactiva la zona keyswitch del panel de control.

1.  Haga clic en el botón "**Continuar**".

![Pantalla de Protegus2 «El sistema no se controla de forma remota»: dibujo de un comunicador junto a una persona pensativa, «¡Qué necesita saber!» y la indicación de conectar la salida al terminal de entrada del sistema de seguridad y configurar Protegus2 para armar o desarmar el sistema. Botón Continuar.](./protegus-app/gt-plus-add-system-indirect-phone.webp){ .trik-mob-img }

2. Ingrese "**Nombre del área**". Habilite el control de salida PGM mediante la aplicación Protegus2.

3.  Seleccione “**Pulso**” o “**Nivel**”, dependiendo de cómo esté configurado el tipo de zona del interruptor de llave. Si es necesario, puede cambiar el intervalo de pulso.

4.  Haga clic en el botón "**Guardar**".

![Pantalla Agregar nueva área de Protegus2: Número de área 1, Nombre del área Casa, armado automático «No ut…» (texto cortado), desarmado automático desactivado, «Control con Protegus2» activado, Assigned Output PGM1 (sin traducir en la app), Pulso seleccionado con intervalo de 3 segundos, Nivel sin seleccionar. Botones Cancelar y Guardar.](./protegus-app/gt-plus-add-system-area-phone.webp){ .trik-mob-img }

5. Si hay otra sección área, debes hacer clic en “**Haga clic para agregar un área**”. La configuración de la salida PGM es similar a la descrita anteriormente.

6.  Después de completar la configuración, haga clic en el botón "**Saltar**".

![Pantalla Áreas de Protegus2: área Casa, «Controlado con: PGM1», con botón para eliminar; debajo, botón con signo más y «Haga clic para agregar un área». Botones Saltar y Siguiente.](./protegus-app/gt-plus-add-system-area-list-phone.webp){ .trik-mob-img }

### Control del sistema con Protegus2 

1.  Haga clic en el icono de estado del sistema "Desarm".

2.  *Protegus2* recibirá un mensaje sobre el cambio en el estado del sistema de seguridad y el ícono de estado cambiará de estado.

![Pantalla principal del sistema GT+ en Protegus2: En línea, área Casa con estado Desconocido, botones Arm y Desarm, y botón de la salida PGM2.](./protegus-app/gt-plus-add-system-dashboard-phone.webp){ .trik-mob-img }

### Lista de comando SMS 

Asegúrese de que la tarjeta SIM ha sido activada y funciona, antes de usarla.

El comunicador se puede controlar mediante mensajes SMS.

La estructura del mensaje es: Contraseña `[espacio]` Comando `[espacio]` Datos

Utilice el código de administrador (puede ejecutar comandos: INFO, RESET, OUTPUTx) o el código de instalador (puede ejecutar comandos: INFO, OUTPUTx) como contraseña.

#### Lista de comandos SMS

| Comando | Dato | Descripción |
|---------|------|-------------|
| INFO |  | Petición para obtener información sobre el dispositivo. La respuesta será: tipo de comunicador, número IMEI, número serial y versión. / Por ejemplo: 123456 INFO |
| RESET |  | Reinicie el dispositivo. Por ejemplo: 123456 RESET |
| OUTPUTx | ON | Prendiendo la salida, donde “x” identifica el número de salida (1 o 2). / Por ejemplo: 123456 OUTPUT1 ON |
| OUTPUTx | OFF | Apagando la salida, donde “x” identifica el número de salida (1 o 2). / Por ejemplo: 123456 OUTPUT1 OFF |
| OUTPUTx | PULSE=tttt | Prendiendo la salida en modo de impulso, por el intervalo de tiempo especificado (seg). / “x” es el número de la salida, “tttt” es la duración del impulso en segundos, descrita en 4 dígitos. Por ejemplo: 123456 OUTPUT2 PULSE=0005 / (prenda salida OUT2 en modo impulso por 5 segundos.) |

Puede especificar los números de teléfono cuyos comandos recibirá y ejecutará el comunicador. La configuración del comunicador se describe en la sección 6.5 “Ventana de “Informes para usuario””, pestaña “Control por SMS”.

## Descripción de la ventana de TrikdisConfig 

### Barra de Estado 

<img alt="TrikdisConfig, barra de estado. Muestra los campos IMEI/identificador único, Estado: lectura finalizada, Dispositivo: GT+_M150, SN, BL: 1.00, FW: 1.30 y HW: 0.00." src="./image44.webp" style="width:7.086614173228346in;height:0.6023622047244095in" />

**Barra de Estado**

| **Nombre** | **Descripción** |
|----|----|
| IMEI/​Identificador única | Número IMEI del dispositivo |
| Estado | Estado de acción |
| Dispositivo | Tipo de dispositivo (GT+) |
| SN | Número de serie |
| BL | Versión del cargador de arranque |
| FW | Versión de firmware |
| HW | Versión del hardware |
| Estado | Estado de conexión |
| Administrador | Nivel de acceso (aparece después de que sea confirmado el código de acceso) |

Al presionar el botón **Leer [F4]**, el programa TrikdisConfig lee y muestra la configuración del comunicador GT+. Con TrikdisConfig realice los ajustes necesarios como se describe a continuación.

### Ventana de “Ajustes del sistema” 

<img alt="TrikdisConfig, ventana Ajustes del sistema. En General, Número de objeto: 561234 y Tiempo establecido: Primer canal. En Acceso aparecen los campos Código de administrador y Código de instalador; está marcada la opción Sólo un administrador puede restaurar." src="./image45.webp" style="width:7.086614173228346in;height:2.7874015748031495in" />

**Grupo de opciones “General”**

- **Número de objeto** – - si los mensajes se enviarán al CRA, debe especificar el número de objeto (número hexadecimal de 6 dígitos, 0-9, A-F. **No use números de objeto FFFE, FFFF**). , que es proporcionado por el Centro de Monitoreo.

- **ID del módulo** - ingrese "ID" el número del módulo.

- **Tiempo** **de sincronización** – elija qué servidor usar para la sincronización de hora.

**Grupo de opciones de “Acceso”**

Al configurar el comunicador GT+ hay dos niveles de acceso para el administrador e instalador:

- **Código de administrador** – da acceso total a la configuración del comunicador (código de fábrica - 123456).

- **Código de instalador** – brinda acceso limitado a la configuración del comunicador (el código de fábrica es 654321).

- **Sólo un administrador puede restaurar -** al marcar la casilla, será posible restaurar la configuración de fábrica del comunicador solo después de ingresar el código de administrador.

Nota: Si el campo " **Sólo un administrador puede restaurar** " está marcado y no conoce el código del administrador, entonces el fabricante UAB "Trikdis" puede restaurar la configuración de fábrica (este es un servicio pago).

- **Permitir que el instalador cambie** – el administrador establece qué parámetros podrá cambiar el instalador.

### Ventana de “Configuración del panel” 

**Grupo de opciones de “TLC”**

<img alt="TrikdisConfig: ventana «Configuración del panel» de GT+_M150. En «TLC», el desplegable «Protocolo de comunicación» está abierto y muestra «1. DISABLED» seleccionado, «2. AUTO» y «3. MANUAL». En «Bus de Data», «Protocolo de codificación de eventos» indica «CID», «Tipo de panel» indica «1. DISABLED» y las casillas «Control directo» y «Evento» están deshabilitadas. Debajo, «Usar ID de cuenta del panel de control» y «Esperar confirmación de CRA» están desmarcadas; «Frecuencia del tono de marcado» está activada y fijada en 425 Hz." src="./image46.webp" style="width:7.086614173228346in;height:3.468503937007874in" />

El comunicador se conecta a los terminales TIP/RING del panel de control.

- **Protocolo de comunicación** – configurado en "**AUTO**".

- **Primer tono HSK/Segundo tono HSK** – tono de "handshake" del panel de control.

- **Usar ID de cuenta del panel de control** – si el campo está marcado, el comunicador enviará mensajes con el número de objeto ingresado en el panel de control.

- **Esperar confirmación de CRA** – si este campo está marcado, luego de cada mensaje enviado, el comunicador esperará la confirmación del receptor IP de que el mensaje ha sido recibido. Si el comunicador no recibe un reconocimiento, no generará una señal de “kiss-off”. El comunicador telefónico de la central de alarma reenviará el mensaje si no recibe la señal de fin de comunicación.

- **Frecuencia del tono de marcado** - la frecuencia con la que el comunicador GT+ se comunica con el comunicador telefónico del panel de control.

**Grupo de opciones de “Bus de Data”**

<img alt="TrikdisConfig, ventana Configuración del panel. En TLC, Protocolo de comunicación está en 1. DISABLED. En Bus de Data, Protocolo de codificación de eventos está en CID, Tipo de panel muestra 5. PARADOX SP/MG se y Control directo está marcado." src="./image47.webp" style="width:7.086614173228346in;height:1.984251968503937in" />

El comunicador está conectado al bus del teclado o al bus serie del panel de control.

- **Protocolo del panel** - seleccione el protocolo de notificación de eventos (CID o SIA).

- Seleccione el „**Tipo de Panel”** al que está conectado el comunicador.

- **Control directo** – marque la casilla y el comunicador GT+ controlará directamente el panel de control. Este parámetro se muestra para paneles de intrusión con control directo. La sección 4.1 "Programación de paneles de control cuando el comunicador está conectado al bus de teclado o al puerto serie" describe cómo configurar paneles de control con control directo.

- **Event** - marque la casilla para que el comunicador envíe mensajes de eventos a la CRA y a Protegus2.

- **Contraseña de descarga de PC** – para el control directo de los paneles de control de Paradox y Texecom, se debe ingresar un código de PC/UDL. El código debe coincidir con el código ingresado en el panel de control. La programación de paneles de control se describe en la sección 4.1 "Programación de paneles de control cuando el comunicador está conectado al bus de teclado o al puerto serie".

### Ventana de “CRA informes” 

**Pestaña de “CRA ajustes”**

<img alt="TrikdisConfig: ventana «CRA informes», pestaña «CRA ajustes», de GT+_M150. En «Canal de comunicación principal», «Modo» indica «Desactivar», «Clave de encriptación» está configurada, «TCP o UDP» indica «TCP» y «Dominio o IP» y «Puerto» están vacíos. En «Modo del canal de reserva», «Desactivar», «Clave de encriptación» configurada y «TCP o UDP» en «TCP». En «Segundo canal», «Tipo de comunicación» indica «Desactivar»." src="./image48.webp" style="width:7.086614173228346in;height:3.354330708661417in" />

Los eventos pueden ser enviados a través de varios canales de comunicación. Los primeros y segundos canales de comunicación pueden ser operados de forma simultánea y el comunicador puede enviar eventos a dos receptores al mismo tiempo. Se puede asignar un canal de respaldo tanto al canal primario como al paralelo, que se usará cuando se interrumpa la conexión por el canal primario o por el paralelo.

La comunicación está codificada y está protegida por una contraseña. Se requiere un receptor TRIKDIS para recibir la información de los eventos y enviarla al software de monitoreo:

- **Para conectarse a través de IP** – software receptor IPcom Windows/Linux, hardware IP/SMS receptor RL14 o receptor multicanal RM14.

**Grupo de opciones del “Canal de comunicación principal”**

- **Modo** – seleccione el método de comunicación (IP) con el receptor CRA.

- **Protocolo** – seleccione en que tipo de código serán enviados los eventos: **TRK8** (a receptor TRIKDIS), **DC-09_2007** o **DC-09_2012** (a receptores universales), **TL150** (para los receptores de SUR-GARD).

- **Clave de encriptación** – clave de cifrado de mensajes. La clave de cifrado ingresada en el comunicador debe coincidir con la clave de cifrado almacenada en el receptor CRA.

- **Dominio o IP** – ingrese la dirección del dominio o IP del receptor.

- **Puerto** – ingrese el número del puerto de la red.

- **TCP o UDP** – seleccione en que protocolo (TCP o UDP) deberían ser enviados los eventos.

Grupo de opciones de “Modo del canal de reserva”

Habilite el modo de respaldo de canal para enviar eventos a través de canales de respaldo si la conexión se ha perdido. Las opciones de los canales de respaldo son las mismas que las descritas arriba.

**Grupo de opciones de “Segundo canal”**

Los eventos de este canal son transmitidos en paralelo con el primer canal. Cuando el segundo canal es habilitado, los eventos pueden ser enviados de forma simultánea a dos receptores (por ejemplo, CRA local y centralizado). Las opciones del canal paralelo son las mismas que las descritas anteriormente.

**Pestaña de “Ajustes”**

<img alt="TrikdisConfig, ventana «CRA informes», pestaña «Ajustes» (GT+_M150): «Período de prueba» activado, 24 h 0 min; «Período de ping IP» marcado, con los campos atenuados en 0 min 30 s; «Ir al canal de reserva después de» 2 intentos; «Volver a principal después» 1 min 30 s; «Línea Núm.» 1 y «Receptor Núm.» 1." src="./image49.webp" style="width:7.086614173228346in;height:2.5866141732283463in" />

**Grupo de opciones de “Ajustes”**

- **Periodo de prueba** – el período de envío de mensajes de prueba para verificar el canal de comunicación. Los mensajes de prueba se envían mediante códigos Contact ID y se transfieren al software de monitoreo.

- **Periodo de ping IP** – período para enviar señales de ping PING internas. Estos mensajes se envían únicamente por el canal IP. El receptor no envía mensajes PING al software de monitoreo para no sobrecargarlo. El software de monitoreo recibe información solo cuando el receptor no recibe mensajes PING del comunicador dentro de un período de tiempo establecido.

> De manera predeterminada, el receptor enviará un mensaje de "Conexión perdida" al software de monitoreo después de que haya transcurrido tres veces el período de tiempo establecido para el mensaje PING del comunicador. Por ejemplo: si el período PING se establece en 3 minutos. El receptor transmitirá un mensaje de pérdida de comunicación después de 9 minutos.
>
> Juntos, los mensajes PING mantienen una sesión de comunicación activa entre el dispositivo y el receptor. Se requiere una sesión de comunicación activa para la configuración y el control remotos del comunicador. Se recomienda establecer la duración del período PING en no más de 5 minutos.

- **Ir al canal de reserva después de... intentos** – indica el número de intentos fallidos al tratar de enviar el mensaje a través del canal primario. Si es dispositivo falla en la transmisión un número específico de veces, el dispositivo se conectará para transmitir el mensaje a través del canal de Respaldo.

- **Volver a principal después** – ingrese el período de tiempo después del cual el comunicador GT+ intentará restablecer la comunicación y enviar mensajes a través del canal “Principal”.
Los ajustes se muestran cuando el protocolo **DC-09_2007** o **DC-09_2012** está establecido en el campo **Protocolo** del canal de comunicación para enviar eventos a los receptores universales.

- **Linea Núm.** – ingrese el número de línea en el receptor.

- **Receptor Núm.** - ingrese el número del receptor.

### Ventana de “Informes para usuario” 

**Pestaña de “Servicio Protegus”**

<img alt="TrikdisConfig, ventana «Informes para usuario», pestaña «Servicio PROTEGUS» (GT+_M150): «Activar conexión» marcado, campo «Código de acceso a Protegus» rellenado e «Informes paralelos» sin marcar." src="./image50.webp" style="width:7.086614173228346in;height:1.952755905511811in" />

El servicio Protegus permite a los usuarios monitorear y controlar remotamente el comunicador. Puede encontrar más información sobre el servicio de Protegus en [web.protegus.app](https://web.protegus.app).

- **Activar conexión** – marque la casilla para habilitar el servicio Protegus2. El comunicador GT+ podrá intercambiar datos con la aplicación Protegus2. Con el programa TrikdisConfig podrás configurar tu comunicador de forma remota.

- **Código de acceso a Protegus** – aquí puede cambiar la contraseña de 6 dígitos para conectarse al servidor de Protegus2 (por defecto esta es – 123456). Si la contraseña ha sido cambiada usted tendrá que reingresarla cuando agregue el sistema en la app de Protegus2. Esta es una medida de seguridad adicional. Importante: si cambias el código vía TrikdisConfig, también debes cambiarlo en la aplicación Protegus2.

- **Informes paralelos** – marque la casilla para que los mensajes se envíen simultáneamente a través del canal principal (al CRA) y a Protegus2.

**Pestaña de “Informes por SMS y llamadas”**

<img alt="TrikdisConfig, ventana «Informes para usuario», pestaña «Informes por SMS y llamadas» (GT+_M150): «Nombre del objeto» muestra «Account Name» y «Lenguaje SMS» muestra «SPANISH». Hay tablas de números de teléfono, nombres de área (01 «Area 1», 02 «Area 2»), usuarios (001 «User 1», 002 «User 2»), zonas (001 «Zone 1», 002 «Zone 2») y eventos CID, entre ellos E100 «MEDICAL PANIC ALARM», E110 «FIRE PANIC ALARM», E120 «PANIC ALARM», E121 «DURESS ALARM» y E130 con «ALARM» repetido. La lista incluye casillas de SMS y llamadas para «Tel 1» a «Tel 4»." src="./image51.webp" style="width:7.086614173228346in;height:4.066929133858268in" />

Las notificaciones sobre los eventos del sistema pueden ser transmitidas a los celulares de los usuarios a través de mensajes SMS o llamadas telefónicas.

- **Nombre del objeto** – dé un nombre al sistema al cual se encuentra conectado el comunicador. Cada notificación SMS será transmitida con el nombre del objeto.

- **Lenguaje SMS** – seleccione el idioma requerido para las notificaciones SMS (los mensajes SMS pueden ser enviados en diferentes caracteres).

- “**Números telefónicos para informes por SMS/Llamadas**” – ingrese hasta 4 números de teléfono de usuarios para enviar mensajes de eventos o hacer llamadas. Los números de teléfono deben empezar con el código del país, por ejemplo +370xxxxxxxx, 00370xxxxxxxx o 370xxxxxxxx.

- **Tablas “Nombre de área”, “Nombre de usuario”, Nombre de zona”** – cada usuario, zona o área podrían tener un nombre que serán usados en mensajes SMS de evento. Ingrese el número del usuario, zona o área en la tabla apropiada e ingrese el nombre a un lado del número.

- **Tabla de Evento CID** – puede marcar eventos sobre los cuales se informará al usuario mediante mensaje SMS y/o llamada telefónica.

Puede cambiar los textos por mensajes SMS de eventos base, cambiar el código del ID de contacto (CID) e ingresar nuevos eventos con descripciones.

**Pestaña de “Control por SMS”**

<img alt="TrikdisConfig, ventana «Informes para usuario», pestaña «Control por SMS». La tabla «Textos de respuesta SMS» muestra «Orden realizada» → «Command OK», «Contraseña incorrecta» → «Wrong Access Code», «Orden incorrecta» → «Wrong Command» e «Información incorrecta» → «Wrong Data». A la derecha, la tabla «Números de teléfono para el control remoto» contiene las filas «Tel 1» a «Tel 4», cada una con «+» en la columna «Número de teléfono»." src="./image52.webp" style="width:7.086614173228346in;height:1.9763779527559056in" />

Puede enviar comando SMS al comunicador que controlará las funciones básicas del dispositivo.

- “**Texto de Respuesta SMS**” – usted puede cambiar el texto del SMS que el dispositivo enviará cuando recibe un comando.

- “**Números de teléfono para el control remoto**” – usted puede ingresar los números de teléfono desde los cuales el dispositivo aceptará y ejecutará comandos.

!!! note "Nota"
    Si no se ingresó ni un número telefónico, el dispositivo aceptará
    comandos de cualquier número. En cualquier caso, la seguridad es
    garantizada por el requerimiento de ingresar la contraseña del
    administrador o instalador en el comando SMS.
### Ventana de “Configuración de la red” 

!!! warning "Importante"
    1.  Asegúrese de que la tarjeta SIM ha sido activada y funciona, antes
        de usarla.
    
    2.  Si se usará internet móvil para enviar notificaciones a través del
        canal IP o a Protegus2, asegúrese de que el servicio de datos
        móviles esté habilitado.
**Pestaña de “SIM1”**

<img alt="TrikdisConfig, ventana «Configuración de la red», pestaña «SIM1» (GT+_M150): el campo «PIN de la tarjeta SIM» está rellenado y «APN» muestra «internet»; «Usuario», «Contraseña», «SIM ICCID», «DNS 1», «DNS 2» y «Operador preferido» están vacíos. «¡Bloqueo ICCID duro!» está sin marcar." src="./image53.webp" style="width:7.086614173228346in;height:3.062992125984252in" />

**Grupo de opciones de la “Tarjeta SIM”**

- **Pin de la tarjeta SIM** – Ingrese el código PIN de la tarjeta SIM. Este código puede ser deshabilitado al insertar la tarjeta SIM en un teléfono móvil y desactivar la solicitud del código PIN. Si la desactivó, deje el valor predeterminado en este campo.

- **APN** – ingrese el APN (Nombre de Punto de Acceso). Es requerido para conectar el comunicador al internet. El APN puede ser encontrado en el sitio web del operador de la tarjeta SIM (“internet” es universal y funciona en muchas redes de los operadores).

- **Usuario, Contraseña** - contraseña: ingrese el nombre de usuario y la contraseña para APN si es necesario.

- **SIM ICCID** – ingrese el número ICCID de la tarjeta SIM si desea que el communicador funcione solo con esta tarjeta SIM.

- **DNS1/DNS2** - (Domain Name System en inglés) ingrese la dirección IP del servidor DNS. Se usa cuando el campo Dominio o IP especifica un dominio. De forma predeterminada, las direcciones del servidor DNS de Google están configuradas. **Independientemente de su configuración de IP, asegúrese de que sus direcciones DNS coincidan con las admitidas por su ISP.**

- **Preferred operator (Operador preferido)** – después de ingresar el código del operador de la red móvil, el comunicador se conectará solo a la red del operador seleccionado. El código del operador de telefonía móvil consta de códigos MCC y MNS.

- **Hard ICCID lock**! **(Bloqueo del ICCID)** - al marcar el campo y reiniciar el comunicador, estará estrictamente vinculado al código ICCID especificado de la tarjeta SIM.

**Pestaña de “Tipo de conexión”**

<img alt="TrikdisConfig, ventana «Configuración de la red», pestaña «Tipo de conexión» (GT+_M150): «Tipo de conexión» muestra «LTE CAT-M1» y «Seleccionar todo» está marcado. También están marcadas las bandas B1, B2, B3, B4, B5, B8, B12, B13, B18, B19, B20, B25, B26, B27, B28, B66 y B85." src="./image54.webp" style="width:7.086614173228346in;height:3.515748031496063in" />

Esta configuración es válida para comunicadores con módem CAT-M1. Puede especificar las frecuencias en las que funcionará el módem del comunicador.

### Ventana de “IN/OUT“ 

<img alt="TrikdisConfig, ventana «IN/OUT» (GT+_M150): el terminal 1 tiene «Propósito» OUT; el terminal 2 tiene «Propósito» IN y «Tipo» NO. En la tabla de Contact ID, IN2_ALARM tiene incidente CID 130, SIA BA, y restauración CID 130, SIA BH; IN2_TAMPER tiene incidente CID 144, SIA TA, y restauración CID 144, SIA TR. Ambos usan «Part.» 99 y «Zona» 002." src="./image55.webp" style="width:7.086614173228346in;height:2.4645669291338583in" />

El comunicador tiene 2 terminales universales (entrada/salida). La tabla puede configurar el modo de funcionamiento del terminal (Apagado, IN, OUT). La entrada debe especificar el tipo de circuito a conectar NC, NO, NO / EOL, NC / EOL, NO / DEOL, NC / DEOL.

Se pueden conectar sensores adicionales a las entradas del comunicador. Cuando se activa el sensor, el comunicador enviará un mensaje de evento. A la entrada se le asigna un código de Contact ID (SIA), que se enviará a CRA y Protegus2.

- **Activar** – marque los eventos cuyos mensajes se enviarán a la CRA y a Protegus2.

- **E/R** – especifique la condición de envío del evento interno del comunicador (**Evento** o **Restaurar**).

- **CID** – ingrese el código de evento o deje el valor predeterminado. Este código se envía a la CRA y a Protegus2.

- **SIA** – ingrese el código de evento o deje el valor predeterminado. Este código se envía a la CRA y a Protegus2.

- **Part**. – especifique el número de área que se enviará cuando se active/restaurar un evento del comunicador interno.

- **Zona** - especifique el número de la zona que se enviará cuando se active/restaurar un evento del comunicador interno.

### Ventana de “RS485 modules” 

El comunicador se puede conectar a expansores iO-8 (agregando entradas/salidas controladas adicionales). Los módulos conectados deben ser agregados en la tabla "Modules list" (Lista de módulos).

Grupo de opciones de “Modules list”

<img alt="TrikdisConfig, ventana «RS485 modules», pestaña «Modules list» (GT+_M150): los módulos con ID 1, 2 y 3 muestran «No disponible». El desplegable del módulo con ID 4 está abierto y ofrece «No disponible» y «Expansor iO-8»." src="./image56.webp" style="width:7.086614173228346in;height:1.9645669291338583in" />

- **ID** – número del módulo en la lista.

- **Tipo de Módulo** – seleccione el módulo que usted utiliza de la lista de módulos.

- **Serial Núm.** – número de serie obligatorio de 6 dígitos, el cual está indicado en la etiqueta en la caja del módulo y en el paquete.

Vaya a los **RS485 modules** → **Module 1**.

**Pestañas “Module 1”**

Después de añadir el expansor al comunicador como se ha descrito en el párrafo anterior, en la ventana de los “**RS485 modules**” aparecerá una nueva pestaña con los ajustes de este módulo. A la pestaña se le asignará un número. A continuación se describen los ajustes para los expansores de las series iO-8.

#### Ventana de ajustes del expansor iO-8

<img alt="TrikdisConfig, ventana RS485 modules, pestaña Module 1 del Expansor iO-8. Recuento de entrada está ajustado a 3. La tabla muestra los incidentes BUS_FAULT e INPUT1 a INPUT3, con columnas para activar y configurar los códigos CID, particiones y zonas de incidente y restauración." src="./image57.webp" style="width:7.086614173228346in;height:2.547244094488189in" />

El expansor iO-8 tiene 8 contactos de terminal universales (entrada/salida). Se pueden conectar hasta cuatro expansores iO-8.

- **Recuento de entrada -** seleccione el número de contactos de la terminal que deben configurarse en modo de entrada (IN). El resto de los contactos de la terminal se convertirán en salidas (OUT).

Los ajustes para las salidas controlables se establecen directamente en la aplicación Protegus2. Allí se puede asignar una salida para armar/desarmar el sistema de alarma o para el control remoto de los dispositivos.

En la tabla se pueden asignar entradas de eventos de Contacto ID (SIA) y códigos de restauración. Después de que se activa la entrada, el comunicador enviará un evento con el código de evento establecido al receptor en el CRA, a la aplicación Protegus2.

**Código de incidente del ID de contacto:**

- **Activar -** permite la transmisión de mensajes cuando se activa la entrada.

- **E/R -** elija qué tipo de evento se enviará cuando se active la entrada, “**Evento**” o “**Restaurar**”.

- **CID** – asigne a la entrada el código de evento Contact ID.

- **SIA** – asigne a la entrada el código de evento SIA.

- **Part. -** asigne la partición (área) a la entrada. Esta se ajusta automáticamente: si el número de módulo es 1, el área es 91; si el número de módulo es 4, el área es 94.

- **Zona -** establezca el número de zona para la entrada.

**Código de restauración del ID de contacto:**

- **Activar -** permite la transmisión de mensajes cuando se restaura la entrada.

- **E/R -** elija qué tipo de evento se enviará cuando se restaure la entrada, “**Restaurar**” o “**Evento**”.

- **CID** – asigne a la entrada el código de restauración Contact ID.

- **SIA** – asigne a la entrada el código de restauración SIA.

- **Part. -** asigne la partición (área) a la entrada. Esta se ajusta automáticamente: si el número de módulo es 1, el área es 91; si el número de módulo es 4, el área es 94.

- **Zona -** establezca el número de zona para la entrada.

- **Número de objeto** - al IN se le puede asignar un número de objeto, que será diferente del número de objeto del comunicador GT+.

- **Tipo de entrada -** seleccione el tipo de entrada (NO, NC o EOL).

### Ventana de “Resumen del incidente” 

Esta ventana le permitirá prender, apagar y modificar los mensajes internos enviados por su dispositivo. Deshabilitar el mensaje interno en esta ventana prevendrá que sea enviado a pesar de otras opciones.

<img alt="TrikdisConfig, ventana «Resumen del incidente» (GT+_M150): COMMUNICATION tiene incidente CID 350, SIA YC, y restauración CID 350, SIA YK; POWER tiene incidente CID 302, SIA YT, y restauración CID 302, SIA YR; REMOTE_FINISHED tiene CID 412, SIA RS; REMOTE_STARTED tiene CID 411, SIA RB; START tiene CID 700, SIA RR; TEST tiene CID 602, SIA RP. Todos muestran «Part.» 99 y «Zona» 999." src="./image58.webp" style="width:7.086614173228346in;height:2.145669291338583in" />

- **COMMUNICATION** – mensaje de falla de comunicación entre el panel de control y GT+.

- **POWER** – aviso de baja tensión de alimentación.

- **REMOTE_FINISHED** – mensaje sobre desconexión de configuración remota con TrikdisConfig.

- **REMOTE_STARTED** – mensaje de inicio de sesión remoto para configurar GT+ con TrikdisConfig.

- **TEST** – mensaje de prueba periódica.

!!! note "Nota"
    Para habilitar los mensajes de PRUEBA periódicos y establecer el
    período, vaya a la ventana "**CRA informes**" **→ Ajustes → Período de
    prueba.**
- **Activar** – marque la casilla para habilitar el envío de mensajes.

Puede cambiar el código de identificación de contacto para cada evento, así como el número de zona y área que se informará.

### Restablecer la configuración de fábrica 

Para restablecer el comunicador a la configuración de fábrica, presione el botón „**Restaurar**” en ***TrikdisConfig*.**

<img alt="TrikdisConfig, grupo «Ajustes por defecto», con el botón «Restaurar» resaltado para restablecer la configuración de fábrica." src="./image59.webp" style="width:7.086614173228346in;height:0.952755905511811in" />

Otra forma de restaurar la configuración de fábrica.

La fuente de alimentación está conectada al comunicador. Mantenga presionado el botón "RESET" en el tablero del comunicador durante 10 segundos hasta que los indicadores LED ("NETWORK", "POWER", "TROUBLE") se apaguen y el indicador LED "POWER" se encienda. Suelte el botón "RESET". Se han restablecido los ajustes de fábrica del comunicador.

## Configuración Remota 

!!! warning "Importante"
    La configuración remota sólo funcionará si:
    
    1.  La tarjeta SIM insertada ha sido activada y el código PIN ha sido
        ingresado o deshabilitado;
    
    2.  El servicio Protegus2 está activada. Podrá encontrar
        información sobre como activar la nube en la sección 6.5 Ventana de
        "Informes para Usuario";
    
    3.  La fuente de alimentación está conectada (el LED de "POWER" debe
        iluminarse de color verde);
    
    4.  Estar registrado en la red (el LED de "NETWORK" debe iluminarse de
        color verde y parpadear de color amarillo).
1.  En su PC abra el software de configuración de TrikdisConfig.

2.  En la sección de acceso remoto ingrese el **IMEI/ID único**. Este número puede ser encontrado en el dispositivo y en la etiqueta del empaque.

<img alt="TrikdisConfig, pantalla inicial. En Acceso remoto están resaltados el campo ID único y el botón Configuración; a su lado aparece el campo Nombre del sistema." src="./image60.webp" style="width:7.086614173228346in;height:2.2283464566929134in" />

3. (Opcional) en el espacio del „**Nombre de sistema**” ingrese el nombre deseado para el comunicador.

2.  Presione “**Configuración**”.

3.  En la nueva ventana de clic en **Leer [F4].** A petición, ingrese el código del administrador o instalador. Para guardar la contraseña, seleccione “Recordar contraseña” en la ventana principal.

4.  Establezca las opciones deseadas y presione **Escribir [F5]**.

## Desempeño de la Prueba del Comunicador 

Después de que la configuración y la instalación hayan sido completadas, lleve a cabo una prueba de sistema:

1.  Generar un evento:

    - Armando y desarmando el modo de seguridad usando el teclado del panel de control.

    - Activando una alarma de zona cuando el sistema de seguridad esté armado.

2.  Asegúrese de que el evento llegue al CRA y/o sea recibido en la aplicación de Protegus2.

3.  Active la entrada del comunicador y verifique que se reciba el evento correcto.

4.  Active las salidas del comunicador de forma remota y asegúrese de que las salidas se activen y que los usuarios reciban mensajes de eventos.

5.  Si el panel de control será controlado de forma remota, arme/desarme el sistema de seguridad de forma remota al usar la app Protegus2.

6.  Si un panel DSC está conectado al bus de teclado y a los terminales TIP/RING, arme el sistema y active una alarma en una zona de incendio. La CRA debe recibir el evento con el código Contact ID del tipo de zona (por ejemplo, E110), no como alarma general E130.

## Actualización del firmware 

!!! note "Nota"
    Cuando el comunicador esté conectado a TrikdisConfig, el programa
    ofrecerá actualizar el firmware del dispositivo si es que hay alguna
    actualización disponible. Las actualizaciones requieren una conexión el
    internet. / El antivirus, el cortafuegos o una configuración
    estricta del acceso a internet pueden bloquear la actualización
    automática del firmware. En este caso usted debe reconfigurar su software de antivirus.
El firmware del comunicador puede ser actualizado o cambiado de forma manual. Después de una actualización, el comunicador mantendrá cualquier opción establecida. Cuando escriba el firmware de forma manual, este puede ser cambiado a una versión más reciente o antigua. Para actualizar:

1.  Abra ***TrikdisConfig**.*

2.  Conecte el comunicador a través de cable USB a la computadora o conéctese al comunicador de forma remota. Si hay nuevo firmware, TrikdisConfig ofrecerá actualizar el software GT+.

3.  Seleccione la parte de “**Firmware**” del menú.

<img alt="TrikdisConfig, ventana Firmware. Se muestran el campo Abrir el archivo de firmware, el botón Abrir firmware, el botón Actualizar (F12) y la barra de progreso al 0 %." src="./image61.webp" style="width:7.086614173228346in;height:2.52755905511811in" />

4. Presione “**Abrir firmware**” y seleccione el archivo de firmware requerido.

2.  Presione **Actualizar [F12]**.

3.  Espere a que se complete la actualización.

## Requerimientos de Seguridad 

El comunicador deberá ser instalado y mantenido por personal calificado.

Antes de la instalación, por favor lea con cuidado este manual, para poder evitar cualquier error que lleve al mal funcionamiento o incluso daño del equipo.

Desconecte la fuente de alimentación antes de hacer cualquier conexión eléctrica.

<img alt="Símbolo de un contenedor de basura con ruedas tachado (WEEE), que indica que el dispositivo debe desecharse por separado de los residuos domésticos." src="./image2.webp" style="width:0.34375in;height:0.38819444444444445in" />Los cambios, modificaciones o reparaciones no autorizados por el fabricante anulan sus derechos de garantía.

Por favor actúe de acuerdo a sus reglas locales y no se deshaga de su sistema de alarma sin uso o sus componentes con otro desecho normal de su casa.

## Anexo 

El comunicador convierte los códigos Contact ID que recibe del panel de control en códigos SIA.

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
| No más fallo del sistema (300) | R300 | "YQ" |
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
