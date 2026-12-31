# Comunicador GET

<div style="text-align: center;">
  <img src="./image1.webp" alt="Foto del panel frontal del comunicador GET: logotipo TRIKDIS, conector de antena en la parte superior, indicadores etiquetados NETWORK LTE, NETWORK LAN, DATA, POWER, TROUBLE e INTERFACE, y terminales de tornillo etiquetados +12 VDC, -12 VDC, CLK, DATA, 1 I/O, 2 I/O, COM, A 485, B 485, además de bloques de terminales separados para LAN y TIP, RING." width="400">
</div>

## Descripción 

El comunicador está diseñado para transmitir mensajes sobre eventos del panel de control al Centro de Monitoreo y a la aplicación Protegus2.

El comunicador celular GET se puede conectar directamente a los paneles de control (DSC, Paradox, UTC Interlogix (CADDX), Texecom, Innerrange, Honeywell) o a un comunicador telefónico (que admite Contact ID transmitido por tonos DTMF o SIA FSK) del panel de control.

Comunicador funciona con la aplicación Protegus2. Con Protegus2 los usuarios pueden controlar su sistema de alarma de forma remota y recibir notificaciones sobre eventos del sistema de seguridad. La aplicación Protegus2 funciona con todos los paneles de control de seguridad de varios fabricantes a los que está conectado el comunicador GET. El comunicador puede transmitir notificaciones de eventos a la CRA y trabajar con Protegus2 simultáneamente.

**Características**

El comunicador GET se puede conectar al bus serie (Serial bus) o al bus de teclado (Keypad bus) o al comunicador telefónico (TIP/RING) del panel de control.

Los paneles DSC se pueden conectar al mismo tiempo al bus de teclado y a los terminales TIP/RING del panel. El bus de teclado se utiliza para el control y el estado del panel, y los eventos se envían con los códigos Contact ID o SIA propios del panel.

Envía eventos al receptor en una CRA:

- Envía eventos a los receptores de hardware o software TRIKDIS que funcionan con cualquier software de monitoreo.

- Puede enviar información de eventos a SIA DC-09 receptores. El anexo contiene tabla de conversión de los códigos (Contact ID a SIA).

- Puede enviar información de eventos a SUR-GARD receptores.

- Supervisión de la conexión mediante sondeo al receptor de IP cada 30 segundos (o por período definido por el usuario).

- Canal de respaldo, que se utilizará si se pierde la conexión con el canal primario.

- Con canales de comunicación paralelos se pueden enviar eventos a dos receptores al mismo tiempo.

- Cuando el servicio *Protegus2* está habilitado, los eventos se envían primero a CRA, y solo luego se envían a los usuarios de la aplicación.

Funciona con la aplicación Protegus2:

- Notificaciones de sonidos especiales y "Push" que informan sobre eventos.

- Armado/Desarmado de forma remota.

- Control remoto de dispositivos conectados (luces, portones/barreras, sistemas de ventilación, calefacción, aspersores, etc.).

- Diferentes derechos de usuario para administrador, instalador y usuario.


**Informes a los usuarios finales:**

- Los usuarios pueden ser informados con la aplicación Protegus2.

**Salidas y entradas controlables:**

- 2 entradas/salidas universales. Modo de funcionamiento se establece como entrada o salida.

- Salidas controladas por Protegus2.

**Configuración rápida:**

- Las configuraciones pueden guardarse en un archivo y escribirse rápidamente en otros comunicadores.

- Dos niveles de acceso para configurar el dispositivo para el administrador de CRA y para el instalador.

- Configuración remota y actualización de firmware.

### Lista de paneles de Control compatibles 

| Fabricante | Modelo |
|------------|--------|
| DSC® | <u>PC585</u>, <u>PC1404</u>, <u>PC1565</u>, <u>PC1616</u>, <u>PC1832</u>, <u>PC1864</u>, PC5020 |
| PARADOX® | <u>SPECTRA SP4000</u>, <u>SP5500</u>, <u>SP6000</u>, <u>SP7000</u>, <u>SP65</u>, <u>SP5500+</u>, <u>SP6000+</u>, <u>SP7000+</u> |
| PARADOX® | <u>MAGELLAN MG5000</u>, <u>MG5050</u>, <u>MG5050E</u>, <u>MG5050+</u>, <u>MG5075</u> |
| PARADOX® | <u>DIGIPLEX EVO48</u>, <u>EVO192</u>, <u>EVOHD</u>, <u>EVOHD+</u> |
| PARADOX® | SPECTRA 1727, 1728, 1738 |
| PARADOX® | ESPRIT E55 |
| UTC Interlogix® | <u>NetworX (Caddx) NX-4v2</u>, <u>NX-6v2</u>, <u>NX-8v2</u>, <u>NX-8e</u> |
| Texecom® | <u>Premier 24</u>, <u>48</u>, <u>88</u>, <u>168</u>, <u>640</u> /​ <u>Premier Elite 12</u>, <u>24</u>, <u>48</u>, <u>64</u>, <u>88</u>, <u>168</u>, <u>640</u> |
| Innerrange® | Inception, Integriti |
| Honeywell® | <u>Ademco Vista-15</u>, <u>Ademco Vista-20</u>, <u>Ademco Vista-48</u> |

> **<u>Subrayado</u>** - paneles de control controlados directamente por GET. Paneles de control Paradox, que se controlan directamente, debe contener la versión de firmware V.4 o superior.
>
> Los paneles DSC se pueden conectar solo al bus de teclado, o al bus de teclado y a los terminales TIP/RING al mismo tiempo (consulte la sección 3.2.1).
>
> \* Los paneles de control de otros fabricantes se conectan al comunicador GET mediante los terminales TIP RING de la línea telefónica del panel de control.

### Tipos de Comunicador 

Este manual es para comunicadores LTE.

### Especificaciones 

| Parámetro | Descripción |
|-----------|-------------|
| Conexión de red | LTE /​ Ethernet |
| Conexión al panel de control | Bus serie, bus de teclado o TIP RING |
| Entradas /​Salidas universales | 2, se puede establecer ya sea como entrada IN con el tipo: NC, NO, NC con EOL, NO con EOL, NC con DEOL, NO con DEOL (EOL = 2,2 kΩ), o la salida OUT (colector abierto (OC), hasta 0,15 A, 30 V DC máx.) |
| Módem EG915U-EU /​ (Europa) | LTE FDD: B1/​B3/​B5/​B7/​B8/​B20/​B28 |
| Módem EG915U-EU /​ (Europa) | GSM: B2/​B3/​B5/​B8 |
| Módem EG915U-LA /​ (América Latina) | LTE FDD: B2/​B3/​B4/​B5/​B7/​B8/​B28/​B66 |
| Módem EG915U-LA /​ (América Latina) | GSM: B2/​B3/​B5/​B8 |
| Módem BG95-M5 (Cat M1) | LTE-FDD: B1/​B2/​B3/​B4/​B5/​B8/​B12/​B13/​B18/​B19/​B20/​B25/​B26/​B27/​B28/​B66/​B85 |
| Módem BG95-M5 (Cat M1) | EGPRS: 850/​900/​1800/​1900 MHz |
| Voltaje de la fuente de alimentación | 10-18 V DC |
| Consumo de corriente | Hasta 100 mA (en modo espera) /​ Hasta 300 mA (durante el envío de datos) |
| Protocolos de Transmisión | TRK8, DC-09_2007, DC-09_2012, TL150 |
| Encriptación del mensaje | AES 128 |
| Memoria de eventos no enviados | Hasta 60 eventos |
| Modificación de los ajustes | Con el software de configuración TrikdisConfig de forma remota o local a través del puerto USB-C. |
| Entorno de Operación | Temperatura de -10 °C a 50 °C, humedad relativa - hasta 80% a +20 °C |
| Dimensiones del Comunicador | 113 x 70 x 25 mm |
| Peso | 110 g |

### Tablero del Comunicador 

1.  Antena GSM conector SMA.

2.  Luces Indicadoras.

3.  Ranura Frontal de Apertura de la Cubierta.

4.  Terminal para conexiones externas.

5.  Botón de "REINICIO".

6.  Ranura Tarjeta SIM2.

7.  Ranura Tarjeta SIM1.

8.  Puerto USB-C para la programación del comunicador.

9.  Conexión Ethernet zócalo RJ45.

<img alt="Elementos del comunicador GET con referencias numeradas. A la izquierda, la cubierta cerrada: 1 conector SMA de la antena celular, 2 luces indicadoras, 3 ranura frontal para abrir la cubierta. A la derecha, la cubierta abierta con la placa de circuito: 4 terminales para conexiones externas, 5 botón RESET, 6 ranura para tarjeta SIM2, 7 ranura para tarjeta SIM1, 8 puerto USB-C para programación, 9 zócalo Ethernet RJ45." src="./image4.webp" style="width:4.926676509186351in;height:3.24000656167979in" />

### Propósito de las terminales 

| Terminal | Descripción |
|----------|-------------|
| +12 VDC | +10 V/​+18 V fuente de alimentación |
| -12 VDC | 0 V fuente de alimentación |
| CLK | Terminal de bus serial para conexión directa al panel de control |
| I/​O 1 | 1er terminal de entrada/​salida (configuración predeterminada – OUT) |
| I/​O 2 | 2do terminal de entrada/​ salida (configuración predeterminada – OUT) |
| COM | Común (negativo) |
| A 485 | No utilizado |
| LAN | Conector RJ45 para conexión de cable LAN |
| TIP | Terminal para conectar con panel de control TIP terminal |
| RING | Terminal para conectar con panel de control RING terminal |

### LED indicador de operación 

| Indicador | Estado de la luz | Descripción |
|-----------|------------------|-------------|
| NETWORK LTE | Off | Sin conexión a la red celular |
| NETWORK LTE | Amarillo parpadeando | Conectándose a la red celular |
| NETWORK LTE | Verde sólido con parpadeo amarillo | El comunicador está conectado a la red celular. / La potencia de la señal celular suficiente para el nivel 3 de 4G (tres parpadeos amarillos) |
| NETWORK LAN | Off | No conectado a una red de computador |
| NETWORK LAN | Verde sólido | El comunicador está conectado a una red de computador |
| DATA | Off | No hay eventos no enviados |
| DATA | Verde sólido | Los eventos no enviados se almacenan en el búfer |
| DATA | Verde parpadeando | (Modo de configuración) Los datos se transfieren a/desde el comunicador |
| POWER | Off | La fuente de alimentación está apagada o desconectada |
| POWER | Verde sólido | La fuente de alimentación está encendida con suficiente voltaje |
| POWER | Amarillo sólido | La tensión de alimentación es insuficiente (≤11.5V) |
| POWER | Verde sólido y parpadeo amarillo | (Modo de configuración) Comunicador está listo para la configuración |
| POWER | Amarillo sólido | (Modo de configuración) No hay conexión con la computadora |
| TROUBLE | Off | No hay problemas de operación |
| TROUBLE | 1 parpadeo naranja o rojo | Error de conexión en el nivel "físico" (PHY Link status error), revisa el cable LAN |
| TROUBLE | 2 parpadeos naranjas o rojos | Error de tarjeta SIM1 |
| TROUBLE | 3 parpadeos naranjas o rojos | Error de tarjeta SIM2 |
| TROUBLE | 7 parpadeos naranjas o rojos | Conexión perdida con el panel de control (serial bus) |
| INTERFACE | - | No utilizado |

!!! note "Nota"
    El indicador TROUBLE es naranja en las unidades GET anteriores y rojo en las de producción más reciente. El número de parpadeos significa lo mismo en ambos casos.

### Esquema estructural del uso del dispositivo GET 

<img alt="Esquema estructural: el panel de control se conecta al comunicador LTE GET. El comunicador llega a INTERNET por LTE o mediante un ROUTER. Desde INTERNET, el SERVIDOR PROTEGUS se conecta a un teléfono con la app Protegus; un enlace bidireccional conecta INTERNET con el RECEPTOR de la CENTRAL RECEPTORA DE ALARMAS, que alimenta el software de monitoreo Monas MS." src="./image5.webp" style="width:7.0875in;height:2.9in" />

!!! note "Nota"
    Antes de empezar, asegúrese de tener todo lo necesario:
    
    1.  Cable USB-C para la configuración.
    
    2.  Por lo menos 4 alambres para conectar el comunicador con el panel de
        control.
    
    3.  Un cable CRP2.4 para conectarse con el puerto serial del panel de
        Paradox.
    
    4.  Desatornillador de cabeza plana de 2,5 mm.
    
    5.  Antena celular de ganancia suficiente, si la cobertura de la red en la
        zona es deficiente.
    
    6.  Tarjeta SIM activada (la petición por el código PIN puede ser
        desactivada).
    
    7.  Manual de instalación del panel de control de seguridad.
    
    Ordene los componentes necesarios de forma separada de su distribuidor
    local.
## ¿Cómo configurar el comunicador con el software de TrikdisConfig? 

A continuación, habrá una descripción de las opciones que necesitan ser configurados para el comunicador, para que este empiece a enviar notificaciones al CRA y para permitir que el control de seguridad sea controlado por la app de Protegus2.

Puede hacer estos ajustes en la aplicación Protegus o en TrikdisConfig; cada sección siguiente indica los pasos para ambas.

=== "Protegus app"

    El comunicador debe estar en línea y agregado a su cuenta de Protegus (consulte [Agregar el comunicador a la aplicación Protegus2](#51-agregar-el-cominicador-a-la-aplicacion-protegus2)). Si todavía no puede conectarse, por ejemplo, porque la tarjeta SIM necesita un código PIN u otro APN, haga primero estos ajustes con TrikdisConfig.

    1.  En la aplicación Protegus, abra el sistema y vaya a **Ajustes → Ajustes avanzados**.

    2.  La primera vez, la aplicación muestra el aviso **Proceda con precaución**. Toque **Acepta el riesgo y continúa**. Marque **No vuelva a mostrar esto.** para que el aviso no aparezca la próxima vez.

        ![Aplicación Protegus, «Ajustes avanzados»: aviso «Proceda con precaución» de que estos ajustes son solo para profesionales, casilla «No vuelva a mostrar esto.» y botón «Acepta el riesgo y continúa».](./protegus-app/get-advanced-intro-phone.webp){ .trik-mob-img }

    3.  La aplicación lee los ajustes del comunicador. Si aparece el campo **Código de acceso al servicio**, ingrese el código de acceso a Protegus Cloud del comunicador (de fábrica, 123456).

    4.  Cambie los ajustes que se describen a continuación y toque **Escribir** para guardarlos en el comunicador.

    !!! note "Nota"
        La aplicación Protegus es compatible con el GET a partir de la versión de firmware 1.08.

=== "TrikdisConfig"

    1.  Descargue el software de TrikdisConfig de [www.trikdis.com/es](http://www.trikdis.com/es) ([descarga directa](https://drive.google.com/uc?export=download&id=1yXhcBs9oGJ6_qNTElp77_pmi1miGmpQV)) e instálelo.

    2.  Abra la cubierta del GET con el desatornillador de cabeza plana como se muestra a continuación:

        <img alt="Dibujo lineal que muestra cómo abrir la cubierta del comunicador con un desatornillador de cabeza plana: introducirlo en la unión superior cerca de la antena y hacer palanca hacia afuera; después, introducirlo en la unión inferior y hacer palanca hacia abajo. Un detalle muestra la ubicación del puerto USB-C en el borde de la placa PCB." src="./image6.webp" style="width:6.543346456692913in;height:1.7866699475065617in" />

    3.  Usando el cable USB-C conecte el GET a la computadora.

    4.  Abra el programa de configuración de TrikdisConfig. El software reconocerá de forma automática el comunicador conectado y abrirá una ventana para su configuración.

    5.  Haga clic en **Leer [F4]** para leer la información sobre los parámetros del comunicador. Si se solicita, ingrese el código de 6 dígitos del Administrador o del Instalador en la ventana emergente.

### Opciones de conexión para la app de Protegus2 

=== "Protegus app"

    En la aplicación Protegus, abra **Ajustes → Ajustes avanzados** y configure:

    1.  **Configuración del panel → TLF** (comunicador conectado a los terminales TIP/RING del panel de control): en **Modelo de panel de seguridad**, seleccione **AUTO**.

    2.  **Configuración del panel → Bus de datos** (comunicador conectado al bus de teclado o al bus serie): en **Modelo de panel de control**, seleccione el modelo de su panel.

    3.  En la misma pantalla, active **Armado/Desarmado remoto** si los usuarios deben poder controlar el panel en la aplicación Protegus con su código de teclado. Este ajuste solo se muestra para los paneles con control directo.

    4.  Para el control directo de los paneles Paradox, ingrese la **Contraseña de descarga de PC**; para los paneles Texecom, la **Contraseña UDL del panel de seguridad**. Debe coincidir con la contraseña ingresada en el panel de control.

    5.  **Informes de usuarios → Nube**: active el interruptor **Activado** y cambie el **Código de acceso a la nube** si desea que se pida a los usuarios cuando agreguen el sistema a la aplicación Protegus (de fábrica, 123456).

    6.  **Configuración de la red → LAN** (comunicador conectado a una red LAN): active **Usar DHCP**.

    7.  **Configuración de la red → SIM** y **SIM2** (para cada tarjeta SIM insertada): ingrese el **PIN de la tarjeta SIM** y el **APN**. Compruebe que **DNS1** y **DNS2** correspondan a los que admite su proveedor de Internet.

    8.  **Reportando al CRA → Configuración de CRA → Modo de informe**: configure **Tipo principal**, **Backup type** y **Backup type 2**, es decir, el orden en que el comunicador usa **LAN**, **SIM** (SIM1) y **SIM2**.

    9.  Toque **Escribir**.

    Si un panel DSC está conectado al bus de teclado y a los terminales TIP/RING, seleccione **AUTO** en **Configuración del panel → TLF → Modelo de panel de seguridad** y elija el modelo del panel DSC en **Configuración del panel → Bus de datos**. Active **Armado/Desarmado remoto** para controlar el panel desde la aplicación Protegus. Consulte la sección 3.2.1.2.

    !!! note "Nota"
        Para que funcione el control directo del panel, usted necesitará cambiar las opciones del panel. El cómo hacer esto está descrito en la sección 4.1 "Programación de paneles de control cuando el comunicador está conectado al bus de teclados o bus serie".

=== "TrikdisConfig"

    En TrikdisConfig, configure:

    **En la ventana de “Configuración del panel”:**

    <img alt="TrikdisConfig 1.66.57, configuración del GET_S170, ventana Configuración del panel. La llamada 1 destaca Communication protocol: 2. AUTO." src="./image7.webp" style="width:7.086614173228346in;height:1.6023622047244095in" />

    1.  Si el comunicador está conectado a los terminales TIP/RING del panel de control, entonces debe configurarse en “**AUTO**”.

    <img alt="TrikdisConfig 1.66.57, configuración del GET_S170, ventana Configuración del panel. Las llamadas destacan Tipo de panel: 6. PARADOX SP+/MG+; Control directo: marcado; y el campo Contraseña de descarga de PC." src="./image8.webp" style="width:7.086614173228346in;height:2.0354330708661417in" />

    2.  Si el comunicador está conectado al bus del teclado o al bus serie del panel de control, seleccione el modelo de panel de control que se conectará al comunicador.

    3.  Marque la casilla “**Control directo**” si desea que el usuario pueda controlar el panel de control con un código (código de usuario del panel de seguridad) y la aplicación Protegus2. Esta configuración se especifica para paneles de seguridad con control directo.

    4.  Para controlar directamente los paneles de control de Paradox y Texecom, ingrese la “**Contraseña de descarga de PC**”. El código debe coincidir con el código ingresado en el panel de control.

    Si un panel DSC está conectado al bus de teclado y a los terminales TIP/RING, configure “**Protocolo de comunicación**” en “**AUTO**” y seleccione el modelo del panel DSC en “**Tipo de panel**”. Marque “**Control directo**” para controlar el panel desde Protegus2. Consulte la sección 3.2.1.2.

    !!! note "Nota"
        Para que funcione el control directo del panel, usted necesitará cambiar
        las opciones del panel. El cómo hacer esto está descrito en el capítulo
        4 "Programación del panel de control". En esta sección usted encontrará
        información de cómo cambiar la "**Contraseña de descarga de PC**".
    **Ventana de “Informes para usuario”, pestaña de “Servicio Protegus”:**

    <img alt="TrikdisConfig, ventana «Informes para usuario», pestaña «Servicio PROTEGUS»: dos controles resaltados, la casilla «Activar conexión» (5) marcada y el campo «Código de acceso a Protegus» (6)." src="./image9.webp" style="width:7.086614173228346in;height:1.9724409448818898in" />

    5. Habilitar la conexión a la “**Servicio *Protegus”***.

    6.  Cambie el “**Código de acceso a Protegus**” si usted desea que los usuarios requieran ingresarlo cuando se agrega el sistema a la app de Protegus2 (contraseña por defecto – 123456). Importante: si cambias el código vía TrikdisConfig, también debes cambiarlo en la aplicación Protegus2.

    **En la ventana de la “Configuración de la red”**

    <img alt="TrikdisConfig, ventana «Configuración de la red», pestaña «LAN», sección «Ajustes de Ethernet»: la casilla «Usar DHCP», resaltada y señalada con el número 7, está marcada." src="./image10.webp" style="width:7.086614173228346in;height:1.7874015748031495in" />

    Estos ajustes deben realizarse si el comunicador está conectado a una red LAN.

    7. Marque la casilla "**Usar DHCP**" para que el comunicador lea automáticamente la configuración de red de la computadora (máscara de subred, puerta de enlace) y asigne una dirección IP.

    <img alt="TrikdisConfig, ventana «Configuración de la red», pestaña «SIM1»: cuatro campos resaltados. «PIN de la tarjeta SIM» (8), «APN» (9) con el valor «internet», «DNS 1» (10) vacío y «DNS 2» (11) vacío." src="./image11.webp" style="width:7.086614173228346in;height:2.8818897637795278in" />

    Si tiene una tarjeta SIM (o dos tarjetas SIM) insertada en su dispositivo, debe realizar las siguientes configuraciones:

    8. Ingrese el código PIN para la tarjeta SIM.

    9.  Cambie el nombre “**APN”**, el “**APN”** puede ser encontrado en el sitio del operador de la tarjeta SIM (“internet” es universal y funciona en muchas redes de los operadores).

    10.  **DNS1** - dirección predeterminada del servidor DNS de Google. **Independientemente de su configuración de IP, asegúrese de que sus direcciones DNS coincidan con las admitidas por su ISP**.

    11.  **DNS2** - dirección predeterminada del servidor DNS de Google. **Independientemente de su configuración de IP, asegúrese de que sus direcciones DNS coincidan con las admitidas por su ISP**.

    **En la ventana de la “CRA informes”**

    <img alt="TrikdisConfig 1.66.57, configuración del GET_S170, ventana CRA informes, pestaña Ajustes. La llamada 12 destaca Modo de informe: Tipo principal LAN, Tipo de reserva SIM1 y Tipo de reserva 2 Desactivar." src="./image12.webp" style="width:7.086614173228346in;height:1.9803149606299213in" />

    12. Se establece el orden preferido para el envío de mensajes a través de los canales de comunicación a la CRA y a Protegus2. Los tipos de canales de comunicación se establecen en orden. Si no es posible establecer una conexión a través del canal de comunicación "**Primario**", se realiza una transición al canal de comunicación "**Respaldo**", etc. Si fue posible enviar un mensaje a través del canal de comunicación "**Respaldo**", luego de un intervalo de tiempo específico, se intentará volver al canal de comunicación "**Primario**".

    Cuando termine con la configuración, haga clic en **Escribir [F5]** y desconecte el cable USB.


!!! note "Nota"
    Para más información sobre otras opciones de comunicador GET en
    TrikdisConfig vea el capítulo 6 de "Configuración con el programa
    TrikdisConfig".
### Configuración para conectarse con el CRA 

=== "Protegus app"

    En la aplicación Protegus, abra **Ajustes → Ajustes avanzados** y configure:

    1.  **Opciones del sistema → Sistema general**: ingrese el **Nº de cuenta** proporcionado por el Centro de Monitoreo (0-9, A-F; **no use FFFE, FFFF**). En la versión de hardware x1x1 con firmware 1.31 o posterior, el número se configura para cada canal: **Reportando al CRA → Configuración de CRA → Canal Principal → ID del objeto principal**. Puede verlo en la pantalla: si **Sistema general** solo muestra **Ajustes de Tiempo**, use el ajuste del canal.

    2.  **Configuración del panel → TLF** (conexión a TIP/RING): en **Modelo de panel de seguridad**, seleccione **AUTO**. O bien **Configuración del panel → Bus de datos** (conexión al bus de teclado o al bus serie): en **Modelo de panel de control**, seleccione el modelo de su panel.

    3.  **Reportando al CRA → Configuración de CRA → Canal Principal**: active el interruptor **Activado** y configure:
        - **Tipo de comunicación**: **IP**.
        - **Dominio o IP** y **Puerto** del receptor.
        - **TCP o UDP**.
        - **Protocolo**: **TRK8** (a receptores TRIKDIS), **DC-09_2007** o **DC-09_2012** (a receptores universales), **TL150** (a receptores SUR-GARD).
        - La clave de cifrado configurada en el receptor: **Clave de cifrado TRK** para los protocolos TRK; para DC-09, active **Habilitar clave de cifrado** e ingrese la **Clave de cifrado DC-09**.

    4.  (Recomendado) Configure del mismo modo el **Canal de Respaldo**.

    5.  **Reportando al CRA → Configuración de CRA → Modo de informe**: configure **Tipo principal**, **Backup type** y **Backup type 2**.

    6.  **Configuración de la red → LAN** (conexión LAN): active **Usar DHCP**. **Configuración de la red → SIM** y **SIM2** (para cada tarjeta SIM): ingrese el **PIN de la tarjeta SIM** y el **APN**, y compruebe **DNS1** y **DNS2**.

    7.  Toque **Escribir**.

=== "TrikdisConfig"

    En TrikdisConfig, configure:

    **En la ventana de “Ajustes del sistema”**

    <img alt="TrikdisConfig 1.66.57, configuración del GET_S170, ventana Ajustes del sistema. La llamada 1 destaca Número de objeto: 561234." src="./image13.webp" style="width:7.086614173228346in;height:1.4173228346456692in" />

    1.  Ingrese el número de ID del objeto proporcionado por el Centro de Monitoreo (caracteres 0-9, A-F. **No utilice números de objeto FFFE, FFFF**).

    **En la ventana de “Configuración del panel”**

    <img alt="TrikdisConfig, ventana «Configuración del panel», sección «TLF»: el desplegable «Communication protocol», resaltado y señalado con el número 2, está configurado en «2. AUTO»." src="./image14.webp" style="width:7.086614173228346in;height:1.594488188976378in" />

    2. Si el comunicador está conectado a los terminales TIP/RING del panel de control, entonces debe configurarse en “**AUTO**”.

    <img alt="TrikdisConfig 1.66.57, configuración del GET_S170, ventana Configuración del panel. La llamada 3 destaca Tipo de panel: 6. PARADOX SP+/MG+." src="./image15.webp" style="width:7.086614173228346in;height:1.984251968503937in" />

    3. Si el comunicador está conectado al bus del teclado o al bus serie del panel de control, seleccione el modelo de panel de control que se conectará al comunicador.

    **En la ventana de “CRA informes”**

    <img alt="TrikdisConfig 1.66.57, configuración del GET_S170, ventana CRA informes, pestaña CRA ajustes. En Canal de comunicación principal, las llamadas 4 a 9 señalan Modo: Desactivar; Protocolo: sin seleccionar; Clave de encriptación: activada; Dominio o IP y Puerto: vacíos; TCP o UDP: TCP. La llamada 10 agrupa los mismos campos del canal de reserva, cuyo modo está en Desactivar." src="./image16.webp" style="width:7.086614173228346in;height:3.358267716535433in" />

    4. **Modo** – seleccione el modo de conexión IP.

    2.  **Protocolo** – seleccione el tipo de protocolo para mensajes de evento: **TRK8** (para los receptores de TRIKDIS), **DC-09_2007** o **DC-09_2012** (a receptores universales), **TL150** (para los receptores de SUR-GARD).

    3.  **Clave de encriptación** – Ingrese la llave de encriptación que está establecida en el receptor.

    4.  **Dominio o IP** – ingrese la dirección del dominio o IP del receptor.

    5.  **Puerto** – ingrese el número de puerto de la red del receptor.

    6.  **TCP o UDP** – elija un protocolo de transmisión de evento (TCP o UDP), en donde se transmitirán los eventos.

    7.  (Recomendado) Configure los ajustes para el “**Modo del canal de reserva**”.

        <img alt="TrikdisConfig 1.66.57, configuración del GET_S170, ventana CRA informes, pestaña Ajustes. La llamada 11 destaca Modo de informe: Tipo principal LAN, Tipo de reserva SIM1 y Tipo de reserva 2 Desactivar." src="./image17.webp" style="width:7.086614173228346in;height:1.9724409448818898in" />

    8.  Se establece el orden preferido para enviar mensajes a través de los canales de comunicación a la CRA y a Protegus2. Los tipos de canales de comunicación se establecen en orden. Si no es posible establecer una conexión a través del canal de comunicación "**Principal**", se realiza una transición al canal de comunicación "**Reserva**", etc. Si fue posible enviar un mensaje a través del canal de comunicación "**Reserva**", luego de un intervalo de tiempo específico, se intentará volver al canal de comunicación "**Principal**".

    **En la ventana de “Configuración de la red”**

    <img alt="TrikdisConfig, ventana «Configuración de la red», pestaña «LAN», sección «Ajustes de Ethernet»: la casilla «Usar DHCP», resaltada y señalada con el número 12, está marcada." src="./image18.webp" style="width:7.086614173228346in;height:1.7992125984251968in" />

    Estos ajustes deben realizarse si el comunicador está conectado a una red LAN.

    12. Marque la casilla "**Usar DHCP**" para que el comunicador lea automáticamente la configuración de red de la computadora (máscara de subred, puerta de enlace) y asigne una dirección IP.

    <img alt="TrikdisConfig, ventana «Configuración de la red», pestaña «SIM1»: cuatro campos resaltados. «PIN de la tarjeta SIM» (13), «APN» (14) con el valor «internet», «DNS 1» (15) vacío y «DNS 2» (16) vacío." src="./image19.webp" style="width:7.086614173228346in;height:2.877952755905512in" />

    Si tiene una tarjeta SIM (o dos tarjetas SIM) insertada en su dispositivo, debe realizar las siguientes configuraciones.

    13. Ingrese el código PIN para la tarjeta SIM.

    14. Cambie el nombre “**APN**”, el “**APN**” puede ser encontrado en el sitio del operador de la tarjeta SIM (“internet” es universal y funciona en muchas redes de los operadores).

    15. **DNS1** - dirección predeterminada del servidor DNS de Google. **Independientemente de su configuración de IP, asegúrese de que sus direcciones DNS coincidan con las admitidas por su ISP**.

    16. **DNS2** - dirección predeterminada del servidor DNS de Google. **Independientemente de su configuración de IP, asegúrese de que sus direcciones DNS coincidan con las admitidas por su ISP**.

    Cuando la configuración esté lista, haga clic en **Escribir [F5]** y desconecte el cable USB.


!!! note "Nota"
    Para más información sobre otras opciones de comunicador GET en
    TrikdisConfig vea el capítulo 6 de "Configuración con el programa
    TrikdisConfig".
## Instalación y cableado 

### Proceso de instalación 

1.  Retire la cubierta superior y extraiga la terminal de contacto.

2.  Retire la placa PCB.

3.  Fije la parte inferior para el lugar adecuado para poner los tornillos.

4.  Coloque la placa PCB de nuevo en la caja, inserte terminal de contacto.

5.  Atornille la antena celular

6.  Inserte la tarjeta nano-SIM.

7.  Cierre la cubierta superior.

8.  Si se utilizará una red LAN para transmitir eventos a la CRA, se debe conectar un cable LAN al comunicador.

<img alt="Dibujo lineal: a la izquierda, la placa dentro de la caja, con un cierre rodeado por un círculo en el borde izquierdo y una flecha hacia la izquierda que indica cómo liberarlo; a la derecha, la parte posterior vacía de la caja con dos orificios para tornillos de montaje rodeados por círculos." src="./image20.webp" style="width:3.937007874015748in;height:2.015748031496063in" />

<img alt="Dibujo lineal de la placa del comunicador GET vista desde arriba que muestra la ubicación de las ranuras para tarjetas SIM: SIM1 cerca del centro y SIM2 en el borde izquierdo, cada una con una flecha que indica la dirección de inserción de la tarjeta." src="./image21.webp" style="width:2.5366721347331582in;height:1.4066699475065616in" />

!!! note "Nota"
    Puede instalar una o dos tarjetas SIM en el comunicador. / Asegúrese de
    que la tarjeta SIM esté activada. / Asegúrese de que el servicio de
    Internet móvil esté habilitado si se utilizará la aplicación
    Protegus2 o la comunicación con la CRA a través del canal IP. / Si
    desea evitar ingresar el código PIN de la tarjeta SIM en
    TrikdisConfig, inserte la tarjeta SIM en el teléfono y desactive
    la función de solicitud de código PIN.

**Instalación en la caja del panel de control**

El comunicador GET debe instalarse dentro de la caja del panel de control, cuya tapa está protegida con un contacto antisabotaje (tamper). Se fija a la superficie interior trasera de la caja con la cinta acrílica de espuma de doble cara de calidad industrial suministrada. Aplique la cinta sobre una superficie limpia y seca y presione con firmeza.

Si la caja del panel no permite una instalación segura como la descrita, el comunicador puede instalarse en una caja separada con contacto antisabotaje.

### Diagramas para conectar un comunicador a paneles de control 

Siguiendo uno de estos diagramas provistos a continuación, conecte el comunicador con el panel de control.

<!-- terminal-label-note -->

!!! note "Nota"
    En los diagramas siguientes, **+DC** y **−DC** son los terminales marcados **+12 VDC** y **−12 VDC** en el comunicador, y **A RS485** / **B RS485** son los terminales marcados **A 485** / **B 485**.

#### DSC

##### Bus de teclado

<img class="wiring-diagram" alt="Diagrama de conexión: bus de datos del panel DSC a GET. RED a +DC (+12V), BLK a -DC, YEL a CLK y GRN a DATA." src="./wiring-dsc.webp" width="503" height="517" />

!!! note "Nota"
    Solo con el bus de teclado, el comunicador recibe del panel los estados generales de las zonas y no puede distinguir el tipo de zona (incendio, robo, fuga de agua, etc.). Todas las alarmas se envían como alarma general, Contact ID E130, y algunas CRA gestionan estos eventos de forma distinta a la del tipo de zona que realmente se activó. Para enviar los eventos con los códigos Contact ID o SIA propios del panel (por ejemplo, E110 para una alarma de incendio), conecte también los terminales TIP/RING; consulte la sección 3.2.1.2.

##### Bus de teclado y TIP/RING

<img class="wiring-diagram" alt="Diagrama de conexión: panel DSC a GET. Bus de datos: RED a +DC (+12V), BLK a -DC, YEL a CLK y GRN a DATA. Terminales del comunicador telefónico: TIP del panel a TIP de GET y RING del panel a RING de GET." src="./wiring-dsc-tip-ring.webp" width="650" height="547" />

El bus de teclado se utiliza para el control y el estado del panel: armado/desarmado remoto y estados de las particiones y las zonas. Los eventos se envían a través del comunicador telefónico del panel conectado a los terminales TIP/RING, por lo que llegan con los códigos Contact ID o SIA propios del panel. Mientras se utiliza TIP/RING, los eventos del bus de teclado no se envían por segunda vez.

Al conectar el comunicador al bus del teclado y a los terminales TIP/RING del panel de control, debe realizar las siguientes configuraciones para el comunicador GET en la ventana “**Configuración del panel**”:

1.  Configure “**Protocolo de comunicación**” en “**AUTO**”.

2.  Seleccione el modelo del panel DSC en “**Tipo de panel**”.

3.  Seleccione “**Control directo**” si desea que los usuarios puedan controlar el panel usando la aplicación Protegus2.

El comunicador telefónico del panel DSC debe programarse para enviar los eventos, como se describe en la sección 4.1.1 "DSC".

#### PARADOX

##### Puerto serie

<img class="wiring-diagram" alt="Diagrama de conexión: puerto serial del panel PARADOX a GET mediante el cable EX-CRP2.4. R (rojo, +12V) a +DC, B (negro) a -DC, Y (amarillo) a CLK y G (verde) a DATA." src="./wiring-paradox.webp" width="655" height="517" />

##### Bus de teclado y TIP/RING (SP/SP+/MG/MG+)

<img class="wiring-diagram" alt="Diagrama de conexión: panel PARADOX SP/SP+/MG/MG+ al GET. Alimentación: +AUX (+12 V) a +DC, -AUX a -DC. Bus de Datos: GRN a DATA, YEL a CLK. Comunicador telefónico: TIP del panel a TIP del GET, RING del panel a RING del GET." src="./image26.webp" width="650" height="579" />

Esta conexión utiliza el bus de teclado del panel en lugar de su puerto serie, por lo que no se necesita el desbloqueo de pago del puerto serie de Paradox.

!!! note "Nota"
    Esta conexión requiere el firmware del comunicador 1.21 o posterior.

Al conectar el comunicador al bus del teclado y a los terminales TIP/RING del panel de control, debe realizar las siguientes configuraciones para el comunicador GET:

1.  Seleccione “**AUTO**”.

2.  Seleccione el modelo de panel de control “**7. Paradox SP+/MG+ series KeyBus**”.

3.  Seleccione “**Control directo**” si desea que los usuarios puedan controlar el panel usando la aplicación Protegus2 usando su propio código de teclado.

4.  Para controlar directamente el panel de seguridad, ingrese la “**Contraseña de descarga de PC**”. Debe coincidir con la contraseña ingresada en el panel de seguridad.

<img alt="TrikdisConfig, ventana «Configuración del panel», con cuatro campos resaltados: «Communication protocol» (1) en «2. AUTO», «Tipo de panel» (2) en «7. PARADOX SP+/MG+», «Control directo» (3) marcado y «Contraseña de descarga de PC» (4)." src="./image27.webp" style="width:7.086614173228346in;height:2.0118110236220472in" />

El panel de control Paradox debe programarse para transmitir eventos a la CRA y para control remoto desde la aplicación Protegus2, como se describe en la sección 4.1.2 "PARADOX".

#### CADDX

<img class="wiring-diagram" alt="Diagrama de conexión: bus de datos del panel CADDX a GET. POS a +DC (+12V), COM a -DC y DATA a DATA; CLK no se utiliza." src="./wiring-caddx.webp" width="492" height="512" />

#### TEXECOM

<img class="wiring-diagram" alt="Diagrama de conexión: puerto serial del panel TEXECOM a GET mediante el cable EX-CRP4. R (rojo, +12V) a +DC, B (negro) a -DC, BL (azul) a CLK y W (blanco) a DATA." src="./wiring-texecom.webp" width="668" height="519" />

#### INNERRANGE INCEPTION

<img class="wiring-diagram" alt="Diagrama de conexión de INNERRANGE INCEPTION con GET. VOUT + (+12 V) va a +DC y VOUT 0V va a -DC. Desde el puerto USB del panel, mediante el cable «Inner Range» número de pieza 993030USB, el conductor negro se une a la línea de 0V/-DC, el verde va a CLK y el blanco a DATA." src="./wiring-innerrange-inception.webp" width="617" height="492" />

#### INNERRANGE INTEGRITI

<img class="wiring-diagram" alt="Diagrama de conexión: Puerto 0 de INNERANGE INTEGRITI a GET mediante el cable Inner Range INTG-996795. +DET (+13V) a +DC, GND 5 a -DC, Rx 3 a CLK y Tx 2 a DATA." src="./wiring-innerrange-integriti.webp" width="545" height="491" />

#### Honeywell Vista-15, Vista-20, Vista-48

<img class="wiring-diagram" alt="Diagrama de conexión: bus de datos del panel Honeywell Vista-15, Vista-20, Vista-48 a GET. Terminal 4 a -DC, terminal 5 a +DC (+12V), terminal 6 a DATA y terminal 7 a CLK." src="./wiring-honeywell-vista.webp" width="561" height="512" />

#### Panel de control (comunicador telefónico, TIP/RING)

<img class="wiring-diagram" alt="Diagrama de conexión: panel de control a GET mediante los terminales de la línea telefónica del comunicador. +AUX a +DC (+12 V) y -AUX a -DC; terminales del comunicador telefónico: TIP del panel a TIP de GET y RING del panel a RING de GET." src="./wiring-control-panel-tip-ring.webp" width="605" height="513" />

### Diagrama de conexión para control el panel de control a través de la zona de keyswitch 

Siga este esquema si el panel de control será controlado, pero no de forma directa, pero con una salida PGM GET para prender/apagar la zona de keyswitch del sistema.

!!! note "Nota"
    El comunicador GET tiene 2 terminales de entrada/salida
    universales que se pueden configurar para que funcionen como SALIDA. Las
    salidas PGM (OUT) pueden controlar dos áreas (secciones) de la alarma de
    seguridad. Para dicho control, es necesario en el programa
    TrikdisConfig en la ventana "**Configuración del panel**"
    desmarcar la casilla "**Control directo**". En la aplicación
    Protegus2, es necesario realizar las configuraciones que se
    describen en el párrafo 5.2 "Configuraciones adicionales para
    armar/desarmar el sistema con la zona keyswitch".
El comunicador está conectado al bus del teclado o al bus serie del panel de control. / El Armado/Desarmado del panel de control se realiza a través de la zona del interruptor (keyswitch).

<img alt="Diagrama de conexión: panel de control al GET. Bus de Datos o Puerto serial: RED (+12V) a +DC, BLK a -DC, YEL a CLK, GRN a DATA. Zona (interruptor de llave): 1-st Area a I/O 1, 2-nd Area a I/O 2." src="./image28.webp" style="width:3.39000656167979in;height:2.4466721347331584in" />

El comunicador está conectado a los terminales TIP/RING del panel de control. / El Armado/Desarmado del panel de control se realiza a través de la zona del interruptor (keyswitch).

<img alt="Diagrama de conexión: panel de control al GET. Alimentación: +AUX (+12 V) a +DC, -AUX a -DC. Terminales de la línea telefónica de comunicador: TIP a TIP, RING a RING. Zona (interruptor de llave): 1-st Area a I/O 1, 2-nd Area a I/O 2." src="./image29.webp" style="width:3.6000076552930884in;height:2.9100054680664917in" />

### Diagramas para la conexión de entrada 

El comunicador tiene dos terminales de E/S universales que se pueden configurar en el modo de operación IN (entrada). El siguiente circuito se puede conectar al terminal de entrada: NC, NO, NO/EOL, NC/EOL, NO/DEOL, NC/DEOL. La configuración de un tipo diferente de entrada se realiza con el programa TrikdisConfig en la ventana "**IN/OUT**" **-> “Tipo”**, o en la aplicación Protegus en **Ajustes avanzados → IN/OUT**, terminal **1** o **2**, **Tipo**.

Diagramas de tipo de circuito de entrada NC, NO, NO/EOL, NC/EOL, NO/DEOL, NC/DEOL:

<img alt="Tres circuitos de entrada entre COM e INx. Izquierda, NA o normalmente abierto: contacto NO; cortocircuito = alarma y circuito abierto = restablecimiento. Centro, NC o normalmente cerrado: contacto NC; cortocircuito = restablecimiento y circuito abierto = alarma. Derecha, contacto NC y resistencia de fin de línea de 2,2 kΩ en serie; cortocircuito o circuito abierto = alarma y 2,2 kΩ = restablecimiento." src="./image30.webp" style="width:4.389763779527559in;height:1.4448818897637796in" />

<img alt="Diagrama de conexión: tres circuitos de entrada entre COM e INx del comunicador GET. Izquierda, circuito normalmente abierto con resistencia 2,2k de fin de línea: resistencia en paralelo con el contacto NO; Short - Alarm; Open - Alarm; 2,2k - Restore. Centro, circuito normalmente abierto con fin de línea y reconocimiento de manipulación: Tamper y una resistencia 2,2k en serie; otra resistencia 2,2k en paralelo con NO; Short - Tamper; Open - Tamper; 2,2k - Alarm; 3,3k-5,5k - Restore. Derecha, circuito normalmente cerrado con fin de línea y reconocimiento de manipulación: Tamper y una resistencia 2,2k en serie; otra resistencia 2,2k en paralelo con NC; Short - Tamper; Open - Tamper; 2,2k - Restore; 3,3k-5,5k - Alarm." src="./image31.webp" style="width:4.397637795275591in;height:2.047244094488189in" />

### Esquema de cableado de un relé 

Con los contactos de relé se puede controlar (encender/ apagar) diversos aparatos eléctricos. El terminal de I/O del comunicador debe configurarse en un modo de salida (OUT).

<img alt="Diagrama de conexión: GET a relé. Bobina: +DC a un terminal de la bobina e I/O x al otro. Contactos del relé para el aparato conectado: NC, C y NO." src="./image32.webp" style="width:2.1133377077865267in;height:0.92333552055993in" />

### Encendido del comunicador 

Prenda la fuente de alimentación del panel de control. El indicador de luz LED en el comunicador GET debe mostrar:

- El LED de “POWER” se iluminará de color verde cuando se encuentre prendido;

- El LED de “NETWORK LTE” se iluminará de color verde y parpadeará de color amarillo cuando se registre en la red móvil.

!!! note "Nota"
    Nivel de señal 4G suficiente - 3 (3 destellos amarillos del indicador
    "NETWORK LTE"). / Si cuenta menos destellos amarillos del indicador
    "NETWORK LTE", entonces la intensidad de la señal de la red móvil es
    insuficiente. Se recomienda buscar otro lugar para instalar el
    comunicador o utilizar una antena celular más sensible. / La indicación luminosa de
    los indicadores del comunicador se describe en la sección 1.6 "LED
    indicador de operación". / Si los LED del comunicador GET no
    están encendidos, verifique la fuente de alimentación y las conexiones
    de cableado.
## Programación de paneles de control 

### Programación de paneles de control cuando el comunicador está conectado al bus de teclados o bus serie

A continuación, se describirá cómo programar los paneles de control para que el comunicador GET puede leer eventos del panel y pueda controlarlo de forma remota.

Para habilitar el control remoto del panel de control, asegúrese que la casilla de Armado/Desarmado Remoto se encuentre seleccionada en la ventana de “**Configuración del panel**” de TrikdisConfig.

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

Para el control remoto de los paneles de Paradox, usted necesita establecer la contraseña de descarga de la computadora. Esta contraseña debe ser igual a la contraseña que fue establecida en la ventana de “**Configuración del panel**” de TrikdisConfig, cuando la casilla a un lado de Armado/Desarmado Remoto fue seleccionada.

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

Usted necesita establecer el código UDL del panel de Texecom. Esta contraseña debe ser igual a la contraseña que fue establecida en la ventana de “**Configuración del panel**”, cuando la casilla a un lado de Armado/Desarmado remoto fue seleccionada.

El panel de control puede ser programado con el software de Texecom – Wintex. Ingrese el código “**UDL passcode**” (4 dígitos) en la ventana “**Communication Options**”, pestaña “**Options**”.

También, puede programar con el teclado conectado al panel de control:

1.  Ingrese el código de 4 dígitos del instalador y presione el botón de [Menu] para entrar al menú de programación.

2.  Presione el [9] inmediatamente después de esto.

3.  Presione [7][6], y luego [2]. Ingrese el código UDL de 4 dígitos (el código UDL debe ser igual a la “**Contraseña de descarga de PC**” configurada en el comunicador GET).

4.  Presione [Yes] y salga del modo de programación presionando [Menu].

#### UTC INTERLOGIX (CADDX)

Con el teclado conectado al panel de control:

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

<img alt="Inception, ventana Alarm Reporting, sección 3rd Party Device Configuration. Enable 3rd Party Device Reporting está marcada; 3rd Party Device Type tiene el valor Trikdis; Serial Port tiene el valor Serial Port 1 (Plugged In, In Use By 3rd Party Device)." src="./image33.webp" style="width:6.625984251968504in;height:3.2125984251968505in" />

1.  **Enable 3rd Party Device Reporting** – seleccione esta casilla.

2.  **3rd Party Device Type** – establezca “Trikdis”.

3.  **Serial port** – establezca “Serial Port 1 (Plugged In, In Use By 3rd Party Device)”.

4.  Guarde la configuración y salga de la aplicación.

#### HONEYWELL ADEMCO VISTA

Siga estos pasos para los paneles **Honeywell Ademco Vista-20 y Honeywell Ademco Vista-48**. La versión del firmware del panel debe ser V5.3 o superior.  Con un teclado que está conectado al panel:

1.  Entrar en el modo de programación. Ingrese el código del instalador [4] [1] [1] [2] y luego [8] [0] [0]. Alternativamente, encienda la fuente de alimentación del panel. En 50 segundos después de encender la fuente de alimentación, presione los botones [\*] y [#] al mismo tiempo (este método puede usarse cuando se salió del modo de programación presionando el teclado [\*] [9] [8]).

2.  Active el envío de información de Contacto ID del evento a través de LRR. Presione [\*] [2] [9] [1] [#] en el teclado.

3.  Cuando use la función „Armar/Desarmar Remoto“, permita usar la segunda dirección AUI. En el teclado, presione [\*] [1] [8] [9] [1] [1] [#].

4.  Salga del modo de programación. En el teclado presione [\*] [9] [9].  

### Programación de paneles de control al conectar un comunicador a los terminales TIP/RING del panel de control 

Para que el panel de control envíe eventos a través del comunicador telefónico, debe estar encendido y configurado correctamente. Siguiendo el manual de programación del panel, configure el comunicador telefónico del panel de control:

1.  Active el comunicador telefónico del panel PSTN.

2.  Introduzca el número de teléfono receptor del Centro de Monitoreo (se puede utilizar cualquier número de más de 4 dígitos. El GET recogerá y responderá cuando la central llama a cualquier número de teléfono).

3.  Elegir el modo DTMF.

4.  Seleccione el protocolo de comunicación Contact ID.

5.  Introduzca el número de cuenta de 4 dígitos del panel.

Establezca la zona de panel de control, al que está conectada la salida OUT GET, para utilizarse con el interruptor de llave de zona para activar/ desactivar el panel de control de forma remota.

!!! note "Nota"
    La llave de zona puede ser momentánea (pulso) o nivel. Por defecto, la
    salida controlable del GET se establece en modo de pulso por 3
    segundos. Se puede cambiar la duración del impulso o cambiar al modo de
    configuración de nivel en Protegus2. véase el capítulo 5.2
    "Configuraciones adicionales para armar/desarmar el sistema con la zona
    keyswitch".
#### PROGRAMACIÓN DE COMUNICADOR TELEFÓNICO DE HONEYWELL VISTA

Usando el teclado del panel de control ingrese a estas secciones y configúrelas como se describe:

- \*41 - introduzca el número de teléfono de receptor de la CRA;

- \*43 - introduzca el número de cuenta del panel de control;

- \*47 - establezca el tono de marcación a [1] e introduzca el número de intentos de llamada;

- \*48 – utilice la configuración predeterminada, \*48 debe ajustarse a 7;

- \*49 - Split/doble mensaje. \*49 debe ajustarse a 5;

- \*50 – el retardo para el envío de eventos de alarma de robo (opcional). El valor por defecto es [2,0]. Con ella la transmisión de mensajes de evento se retrasa durante 30 segundos. Si desea que el mensaje se envíe de inmediato, ajuste [0,0].

Cuando todos los ajustes necesarios están configurados, es necesario salir del modo de programación. Ingrese \*99 en el teclado.

#### AJUSTES ESPECIALES PARA PANEL DE HONEYWELL VISTA 48

Si desea utilizar el comunicador GET con el panel Honeywell Vista 48, configure las siguientes secciones como se describe:

| Sección | Datos                         | Sección | Datos | Sección | Datos |
|:-------:|-------------------------------|:-------:|:-----:|:-------:|:-----:|
|  \* 41  | 1111 (# telefónico receptor)  |  \* 60  |   1   |  \* 69  |   1   |
|  \* 42  | 1111                          |  \* 61  |   1   |  \* 70  |   1   |
|  \* 43  | 1234 (número de cuenta panel) |  \* 62  |   1   |  \* 71  |   1   |
|  \* 44  | 1234                          |  \* 63  |   1   |  \* 72  |   1   |
|  \* 45  | 1111                          |  \* 64  |   1   |  \* 73  |   1   |
|  \* 47  | 1                             |  \*65   |   1   |  \* 74  |   1   |
|  \* 48  | 7                             |  \* 66  |   1   |  \* 75  |   1   |
|  \* 50  | 1                             |  \* 67  |   1   |  \* 76  |   1   |
|  \* 59  | 0                             |  \* 68  |   1   |         |       |

Cuando todos los ajustes necesarios están configurados, es necesario salir del modo de programación. Ingrese \*99 en el teclado.

#### UTC INTERLOGIX(CADDX)

Programación del panel de control **Interlogix NX-4V2** (**NX-6V2**, **NX-8V2**) cuando el comunicador está conectado a los terminales TIP/RING del panel de control.

|  | Entrada con teclado | Descripción |
|--|---------------------|-------------|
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

## Control remoto 

### Agregar el cominicador a la aplicación Protegus2

Con Protegus2, los usuarios podrán controlar su sistema de alarmas de forma remota. Podrán ver el estado del sistema y recibir notificaciones sobre eventos del sistema.

1.  Descargue y abra la aplicación Protegus2 o utilice la versión de navegador de internet: [<u>web.protegus.app</u>](https://web.protegus.app):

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

2.  Inicie sesión con su nombre de usuario y contraseña o regístrese para crear una nueva cuenta.

!!! warning "Importante"
    Al agregar GET a Protegus2, revise si:
    
    1.  La tarjeta SIM insertada ha sido activada y el código PIN ha sido
        ingresado o deshabilitado;
    
    2.  O un cable LAN está conectado;
    
    3.  El servicio Protegus2 está habilitado. Ver párrafo 6.5
        "Ventana "Informes para usuario"";
    
    4.  La fuente de alimentación está conectada (el LED de "POWER" debe
        iluminarse de color verde);
    
    5.  El comunicador GET está conectado a la red móvil (el LED de
        "NETWORK LTE" debe iluminarse de color verde y parpadear de color
        amarillo).
3. Haga clic en "**Añadir nuevo sistema**" e ingrese el número de GET “**IMEI/Unique ID**”. Este número puede ser encontrado en el dispositivo y en la etiqueta del empaque. Haga clic en "**Siguiente**".

![Pantalla Escanear código QR de Protegus2 para añadir un sistema: campo ID único/IMEI vacío, «O», botón Escanear Código QR, el texto «Escanee el código QR o complete el campo de texto.» y un dibujo de la etiqueta del producto con el código QR resaltado. Botones Cancelar y Siguiente.](./protegus-app/get-add-system-qr-phone.webp){ .trik-mob-img }

4. Ingrese el nombre del sistema. Haga clic en el botón "**Siguiente**".

![Pantalla Añadir nuevo sistema de Protegus2: Nombre GET, círculo de color Fondo y Zona horaria Europe/Madrid. Botones Cancelar y Siguiente.](./protegus-app/get-add-system-details-phone.webp){ .trik-mob-img }

### Configuraciones adicionales para armar/desarmar el sistema con la zona keyswitch 

!!! warning "Importante"
    La zona de panel de control, donde la salida del comunicador GET
    se encuentra conectada, tiene que ser establecida a modo de keyswitch.
Siga las instrucciones de abajo si el panel de control se controlará con la salida PGM del GET, que activa/desactiva la zona keyswitch del panel de control.

1.  Haga clic en el botón "**Continuar**".

![Pantalla de Protegus2 «El sistema no se controla de forma remota»: dibujo de un comunicador junto a una persona pensativa, «¡Qué necesita saber!» y la indicación de conectar la salida al terminal de entrada del sistema de seguridad y configurar Protegus2 para armar o desarmar el sistema. Botón Continuar.](./protegus-app/get-add-system-indirect-phone.webp){ .trik-mob-img }

2. Ingrese "**Nombre del área**". Habilite el control de salida PGM mediante la aplicación Protegus2.

3.  Seleccione “**Pulso**” o “**Nivel**”, dependiendo de cómo esté configurado el tipo de zona del interruptor de llave. Si es necesario, puede cambiar el intervalo de pulso.

4.  Haga clic en el botón "**Guardar**".

![Pantalla Agregar nueva área de Protegus2: Número de área 1, Nombre del área Casa, armado automático «No ut…» (texto cortado), desarmado automático desactivado, «Control con Protegus2» activado, Assigned Output PGM1 (sin traducir en la app), Pulso seleccionado con intervalo de 3 segundos, Nivel sin seleccionar. Botones Cancelar y Guardar.](./protegus-app/get-add-system-area-phone.webp){ .trik-mob-img }

5. Si hay otra sección área, debes hacer clic en “**Haga clic para agregar un área**”. La configuración de la salida PGM es similar a la descrita anteriormente.

6.  Después de completar la configuración, haga clic en el botón "**Saltar**".

![Pantalla Áreas de Protegus2: área Casa, «Controlado con: PGM1», con botón para eliminar; debajo, botón con signo más y «Haga clic para agregar un área». Botones Saltar y Siguiente.](./protegus-app/get-add-system-area-list-phone.webp){ .trik-mob-img }

### Control del sistema con Protegus2 

1.  Haga clic en el icono de estado del sistema "Desarm".

2.  *Protegus2* recibirá un mensaje sobre el cambio en el estado del sistema de seguridad y el ícono de estado cambiará de estado.

![Pantalla principal del sistema GET en Protegus2: En línea, área Casa con estado Desconocido, botones Arm y Desarm, y botón de la salida PGM2.](./protegus-app/get-add-system-dashboard-phone.webp){ .trik-mob-img }

## Configuración con el programa TrikdisConfig 

La mayoría de los ajustes del GET descritos a continuación se pueden cambiar en la aplicación Protegus o en TrikdisConfig; los ajustes y acciones disponibles en una sola herramienta están indicados. La función de cada ajuste se describe una sola vez, y cada sección muestra dónde encontrarlo en cada herramienta. Los nombres entre paréntesis son los de la aplicación Protegus cuando difieren de los de TrikdisConfig.

### Barra de Estado 

=== "Protegus app"

    Abra el sistema en la aplicación Protegus y vaya a **Ajustes → Ajustes avanzados** (consulte [Cómo configurar el comunicador](#2-como-configurar-el-comunicador-con-el-software-de-trikdisconfig)). En la parte superior de cada pantalla se muestra el dispositivo conectado: **ID Único** (IMEI), **Serie**, **Firmware** (versión de firmware) y **Boot** (versión del cargador de arranque).

    En el menú, los ajustes están agrupados en **Opciones del sistema**, **Configuración del panel**, **Reportando al CRA**, **Informes de usuarios**, **Configuración de la red**, **IN/OUT** y **Eventos del sistema**. Después de cambiar los ajustes, toque **Escribir** para guardarlos en el comunicador. **Leer** vuelve a cargar los ajustes actuales del comunicador.

    ![Aplicación Protegus, «Ajustes avanzados», GET: tarjeta del dispositivo con ID único, número de serie, Boot 1.03 y Firmware 1.35; botones «Leer» y «Escribir»; opciones de menú «Opciones del sistema», «Configuración del panel», «Reportando al CRA», «Informes de usuarios», «Configuración de la red», «IN/OUT» y «Eventos del sistema».](./protegus-app/get-menu-phone.webp){ .trik-mob-img }

=== "TrikdisConfig"

    Después de conectar el comunicador GET y haciendo clic en **Leer [F4]**, TrikdisConfig proporcionará información sobre el dispositivo conectado en la barra de estado.

    <img alt="Barra de estado de TrikdisConfig después de leer el dispositivo: Estado: lectura finalizada, Dispositivo GET_S170, BL: 1.00, FW:1.15, HW: 0.00 y nivel de acceso Administrador. Los campos se explican en la tabla siguiente." src="./image45.webp" style="width:7.086614173228346in;height:0.6062992125984252in" />

    **Barra de Estado**

    | Nombre | Descripción |
    |----|----|
    | IMEI/​Identificación única | Número IMEI del dispositivo |
    | Estado | Estado de acción |
    | Dispositivo | Tipo de dispositivo (GET) |
    | SN | Número de serie |
    | BL | Versión del cargador de arranque |
    | FW | Versión de firmware |
    | HW | Versión del hardware |
    | Estado | Estado de conexión |
    | Administrador | Nivel de acceso (aparece después de que sea confirmado el código de acceso) |

    Al presionar el botón **Leer [F4]**, el programa TrikdisConfig leerá y mostrará la configuración del comunicador GET. Con TrikdisConfig haga los ajustes necesarios como se describe a continuación.

### Ventana de “Ajustes del sistema” 

=== "Protegus app"

    En la aplicación Protegus: **Ajustes avanzados → Opciones del sistema → Sistema general** (números de cuenta, ajustes de tiempo) y **Opciones del sistema → Acceso** (códigos y permisos del instalador).

    La ubicación de **Nº de cuenta** y **Nº de cuenta del dispositivo** depende de las versiones de hardware y firmware. En la versión de hardware x1x1 con firmware 1.31 o posterior están en **Reportando al CRA → Configuración de CRA → Canal Principal** (**ID del objeto principal**; en el canal paralelo, **ID de objeto paralelo**) y en **Reportando al CRA → Ajustes** (**Nº de cuenta del dispositivo**), y **Sistema general** solo muestra **Ajustes de Tiempo**. En los demás casos están en **Sistema general**.

    <span class="trik-mob-pair">
    <span class="trik-mob-pair__item"><img class="trik-mob-img" alt="Aplicación Protegus, «Opciones del sistema → Sistema general» en un GET con hardware x1x1 y firmware 1.35: solo se muestra «Ajustes de Tiempo», con el valor «Primer canal»; los números de cuenta están en la configuración de CRA." src="./protegus-app/get-systemoptions-general-x1x1-phone.webp" /><span class="trik-mob-pair__caption">Hardware x1x1</span></span>
    <span class="trik-mob-pair__item"><img class="trik-mob-img" alt="Aplicación Protegus, «Opciones del sistema → Sistema general» en un GET con hardware x1x0: Nº de cuenta 561234, Nº de cuenta del dispositivo 0123456789, Ajustes de Tiempo: Primer canal." src="./protegus-app/get-systemoptions-general-x1x0-phone.webp" /><span class="trik-mob-pair__caption">Hardware x1x0</span></span>
    </span>

    ![Aplicación Protegus, «Opciones del sistema → Acceso»: Código de administrador y Código de instalador (ocultos), «Solo Administrador puede restaurar» activado; en «Permitir que el Instalador cambie» está todo activado: Número de cuenta, Informes de CRA, Informes de usuarios, Tarjeta SIM y Resumen del evento.](./protegus-app/get-systemoptions-access-phone.webp){ .trik-mob-img }

=== "TrikdisConfig"

    En TrikdisConfig, abra la ventana **Ajustes del sistema**.

    <img alt="Ventana Ajustes del sistema de TrikdisConfig. Grupo General: campos Número de objeto e ID del módulo y Tiempo establecido en Primer canal. Grupo Acceso: campos Código de administrador y Código de instalador; Sólo un administrador puede restaurar marcado. En Permitir que el instalador cambie, están marcados Número de cuenta, CRA informe, Informes para el usuario, Tarjeta SIM y Resumen del incidente." src="./image46.webp" style="width:7.086614173228346in;height:2.779527559055118in" />

**Grupo de opciones “General”**

- **Número de objeto** (**Nº de cuenta**) - si los mensajes se enviarán al CRA, debe especificar el número de objeto (número hexadecimal de 6 dígitos, 0-9, A-F. **No use números de objeto FFFE, FFFF**), que es proporcionado por el Centro de Monitoreo.

- **ID del módulo** (**Nº de cuenta del dispositivo**) - ingrese el número de identificación del módulo.

- **Tiempo establecido** (**Ajustes de Tiempo**) – elija qué servidor usar para la sincronización de hora.

**Grupo de opciones de “Acceso”**

Al configurar el comunicador GET hay dos niveles de acceso para el administrador e instalador:

- **Código de administrador** – da acceso total a la configuración del comunicador (código de fábrica - 123456).

- **Código de instalador** – brinda acceso limitado a la configuración del comunicador (el código de fábrica es 654321).

- **Sólo un administrador puede restaurar -** al marcar la casilla, será posible restaurar la configuración de fábrica del comunicador solo después de ingresar el código de administrador.

Nota: Si el campo " **Sólo un administrador puede restaurar** " está marcado y no conoce el código del administrador, entonces el fabricante UAB "Trikdis" puede restaurar la configuración de fábrica (este es un servicio pago).

- **Permitir que el instalador cambie** – el administrador establece qué parámetros podrá cambiar el instalador: **Número de cuenta**, **CRA informe** (**Informes de CRA**), **Informes para el usuario** (**Informes de usuarios**), **Tarjeta SIM** y **Resumen del incidente** (**Resumen del evento**).

!!! note "Acceso del instalador en la aplicación Protegus"
    Cuando se accede a los ajustes del comunicador con el código de instalador, la aplicación Protegus oculta **Código de administrador** y **Solo Administrador puede restaurar**, y muestra en modo de solo lectura los ajustes que el administrador no permitió cambiar. En la aplicación, el permiso **Tarjeta SIM** también se aplica a los ajustes de **LAN**, y cuando los números de cuenta están en la configuración de CRA (véase más arriba), dependen del permiso **Informes de CRA**.

!!! note "Nota"
    Los códigos de Administrador y de Instalador deben consistir de 6
    dígitos o caracteres en latín.
### Ventana de “Configuración del panel” 

=== "Protegus app"

    En la aplicación Protegus: **Ajustes avanzados → Configuración del panel → TLF** (conexión a TIP/RING) y **Configuración del panel → Bus de datos** (conexión al bus de teclado o al bus serie).

    ![Aplicación Protegus, «Configuración del panel → TLF»: Modelo de panel de seguridad: 2. AUTO; Primer tono HSK: Dual Tone; Segundo tono HSK: SIA FSK; «Usar ID de cuenta del panel de seguridad» y «Espere el reconocimiento de CRA» desactivados; «Tono de marcación habilitado» activado; Frecuencia del tono de marcación: 425 Hz.](./protegus-app/get-panel-tlf-phone.webp){ .trik-mob-img }

    ![Aplicación Protegus, «Configuración del panel → Bus de datos»: Protocolo: CID; Modelo de panel de control: 6. PARADOX SP+/MG+; «Armado/Desarmado remoto» activado; «Evento» activado, pero atenuado; Contraseña de descarga de PC (oculta).](./protegus-app/get-panel-serial-phone.webp){ .trik-mob-img }

=== "TrikdisConfig"

    En TrikdisConfig, abra la ventana **Configuración del panel**.

    <img alt="Ventana «Configuración del panel» de TrikdisConfig. En «TLF»: «Communication protocol» está en «2. AUTO», Primer tono HSK en «Dual Tone» y Segundo tono HSK en «SIA FSK». Usar ID de cuenta del panel de control y Esperar confirmación de CRA están sin marcar; Frecuencia del tono de marcado está marcada con 425 Hz. En «Bus de Data»: Protocolo del panel muestra «CID» y Tipo de panel «1. DISABLED»; las casillas Control directo y Evento aparecen atenuadas y sin marcar." src="./image47.webp" style="width:7.086614173228346in;height:4.043307086614173in" />

    <img alt="Ventana Configuración del panel de TrikdisConfig. Grupo TLF: Communication protocol en 1. DISABLED. Grupo Bus de Data: Protocolo del panel en CID, Tipo de panel en 6. PARADOX SP+/MG+, Control directo y Evento marcados, y campo Contraseña de descarga de PC." src="./image48.webp" style="width:7.086614173228346in;height:1.968503937007874in" />

**Grupo de opciones “TLF”**

El comunicador se conecta a los terminales TIP RING de la línea telefónica del panel de control.

- **Protocolo de comunicación** (**Modelo de panel de seguridad**) – activa o desactiva la interfaz DTMF de línea telefónica del comunicador. Para activarla, seleccione "**AUTO**".

- **Primer tono HSK/Segundo tono HSK** – tono de "handshake" del panel de control.

- **Usar ID de cuenta del panel de control** (**Usar ID de cuenta del panel de seguridad**) – si el campo está marcado, el comunicador enviará mensajes con el número de objeto ingresado en el panel de control.

- **Esperar confirmación de CRA** (**Espere el reconocimiento de CRA**) – si este campo está marcado, luego de cada mensaje enviado, el comunicador esperará la confirmación del receptor IP de que el mensaje ha sido recibido. Si el comunicador no recibe un reconocimiento, no generará una señal de “kiss-off”. El comunicador telefónico de la central de alarma reenviará el mensaje si no recibe la señal de fin de comunicación.

- **Frecuencia del tono de marcado** (**Frecuencia del tono de marcación**) - la frecuencia con la que el comunicador GET se comunica con el comunicador telefónico del panel de control.

    En la aplicación Protegus, la pantalla **TLF** también tiene **Tono de marcación habilitado**, que activa o desactiva el tono de marcación; **Frecuencia del tono de marcación** solo se puede cambiar cuando está activado.

**Grupo de opciones “Bus de Data”**

El comunicador está conectado al bus del teclado o al bus serie del panel de control.

- **Protocolo del panel** (**Protocolo**) - seleccione el protocolo de notificación de eventos (CID o SIA).

- Seleccione el „**Tipo de Panel”** (**Modelo de panel de control**) al que está conectado el comunicador.

- **Control directo** (**Armado/Desarmado remoto**) – marque la casilla y el comunicador GET controlará directamente el panel de control. Este parámetro se muestra para paneles de intrusión con control directo. La sección 4.1 "Programación de paneles de control cuando el comunicador está conectado al bus de teclados o bus serie " describe cómo configurar paneles de control con control directo.

- **Evento** - marque la casilla para que el comunicador envíe mensajes de eventos a la CRA y a Protegus2. En la aplicación Protegus, este interruptor se muestra, pero no se puede cambiar.

- **Contraseña de descarga de PC** (para Texecom, **Contraseña UDL del panel de seguridad**) – para el control directo de los paneles de control de Paradox y Texecom, se debe ingresar un código de PC/UDL. El código debe coincidir con el código ingresado en el panel de control. La programación de paneles de control se describe en la sección 4.1 "Programación de paneles de control cuando el comunicador está conectado al bus de teclados o bus serie ".

### Ventana de “CRA informes” 

**Pestaña de parámetros “CRA ajustes”**

Los eventos pueden ser enviados a través de varios canales de comunicación. Los primeros y segundos canales de comunicación pueden ser operados de forma simultánea y el comunicador puede enviar eventos a dos receptores al mismo tiempo. Se puede asignar un canal de respaldo tanto al canal primario como al paralelo, que se usará cuando se interrumpa la conexión por el canal primario o por el paralelo.

La comunicación está codificada y está protegida por una contraseña. Con los protocolos TRK, se requiere un receptor TRIKDIS para recibir la información de los eventos y enviarla al software de monitoreo (DC-09 y TL150 son para receptores universales y SUR-GARD, consulte **Protocolo** más abajo).

- **Para conectarse a través de IP** – software receptor IPcom Windows/Linux, receptor de hardware IP/SMS RL14 o receptor multicanal RM14.

=== "Protegus app"

    En la aplicación Protegus: **Ajustes avanzados → Reportando al CRA → Configuración de CRA** y, a continuación, **Canal Principal**, **Canal de Respaldo** o **Canal Paralelo** (**Canal Primario Paralelo**, **Canal de Respaldo Paralelo**). Active el interruptor **Activado** para que se muestren los ajustes del canal.

    ![Aplicación Protegus, «Reportando al CRA → Configuración de CRA»: Modo de informe, Canal Principal, Canal de Respaldo y Canal Paralelo.](./protegus-app/get-reporting-cms-phone.webp){ .trik-mob-img }

    <span class="trik-mob-pair">
    <span class="trik-mob-pair__item"><img class="trik-mob-img" alt="Aplicación Protegus, «Canal Principal» en un GET con hardware x1x1: «Activado» activado, ID del objeto principal 561234, Tipo de comunicación IP, Dominio o IP receiver.example.com, Puerto 55555, TCP o UDP: TCP/IP; Protocolo TRK8, Clave de cifrado TRK (oculta)." src="./protegus-app/get-reporting-cms-primary-x1x1-phone.webp" /><span class="trik-mob-pair__caption">Hardware x1x1</span></span>
    <span class="trik-mob-pair__item"><img class="trik-mob-img" alt="Aplicación Protegus, «Canal Principal» en un GET con hardware x1x0: «Activado» activado, Tipo de comunicación IP, Dominio o IP receiver.example.com, Puerto 55555, TCP o UDP: TCP/IP; Protocolo TRK8, Clave de cifrado TRK (oculta)." src="./protegus-app/get-reporting-cms-primary-x1x0-phone.webp" /><span class="trik-mob-pair__caption">Hardware x1x0</span></span>
    </span>

=== "TrikdisConfig"

    En TrikdisConfig, abra la ventana **CRA informes**, pestaña **CRA ajustes**.

    <img alt="TrikdisConfig para GET_S170, ventana CRA informes, pestaña CRA ajustes. En Canal de comunicación principal, Modo está en Desactivar y TCP o UDP en TCP; en Segundo canal, Tipo de comunicación está en Desactivar; Modo del canal de reserva también está en Desactivar." src="./image49.webp" style="width:7.086614173228346in;height:3.37007874015748in" />

**Grupo de opciones del “Canal de comunicación principal”**

- **Modo** (**Tipo de comunicación**) – seleccione el método de comunicación (IP) con el receptor CRA.

- **Protocolo** – seleccione en que tipo de código serán enviados los eventos: **TRK8** (a receptor TRIKDIS), **DC-09_2007** o **DC-09_2012** (a receptores universales), **TL150** (para los receptores de SUR-GARD).

- **Clave de encriptación** (**Clave de cifrado TRK**; para los protocolos DC-09, **Habilitar clave de cifrado** y **Clave de cifrado DC-09**, con **HEX** para una clave en formato hexadecimal) – clave de cifrado de mensajes. La clave de cifrado ingresada en el comunicador debe coincidir con la clave de cifrado almacenada en el receptor CRA. En la aplicación Protegus, la clave de cifrado TRK admite hasta 6 caracteres, y la clave de cifrado DC-09, hasta 16 (32 en HEX).

- **Dominio o IP** – ingrese la dirección del dominio o IP del receptor.

- **Puerto** – ingrese el número del puerto de la red.

- **TCP o UDP** – seleccione en que protocolo (TCP o UDP) deberían ser enviados los eventos.

Grupo de opciones de “Modo del canal de reserva”

Habilite el modo de enlace de respaldo para que el enlace de respaldo envíe los mensajes cuando falle el enlace principal. La configuración del canal de comunicación de respaldo es similar a la configuración del canal principal.

**Grupo de opciones de “Segundo canal”**

Los eventos de este canal son transmitidos en paralelo con el primer canal. Cuando el segundo canal es habilitado, los eventos pueden ser enviados de forma simultánea a dos receptores (por ejemplo, CRA local y centralizado). Las opciones del canal paralelo son las mismas que las descritas anteriormente.

**Pestaña de “Ajustes”**

=== "Protegus app"

    En la aplicación Protegus: **Ajustes avanzados → Reportando al CRA → Ajustes** (prueba, ping, número de intentos fallidos antes de pasar al canal de respaldo y tiempo para volver de él, números de receptor y de línea) y **Reportando al CRA → Configuración de CRA → Modo de informe** (orden de las conexiones).

    <span class="trik-mob-pair">
    <span class="trik-mob-pair__item"><img class="trik-mob-img" alt="Aplicación Protegus, «Reportando al CRA → Ajustes» en un GET con hardware x1x1: «Habilitar Test» activado, Período de Test 24 h 0 min, «Habilitar Ping» activado, Período de IP ping 3 min 0 s, Informes de copia de seguridad después: 3 intentos, Regresar de copia de seguridad después: 1 min 0 s, Nº de cuenta del dispositivo 0123456789, Nº de receptor 01, Nº de línea 1." src="./protegus-app/get-reporting-settings-x1x1-phone.webp" /><span class="trik-mob-pair__caption">Hardware x1x1</span></span>
    <span class="trik-mob-pair__item"><img class="trik-mob-img" alt="Aplicación Protegus, «Reportando al CRA → Ajustes» en un GET con hardware x1x0: «Habilitar Test» activado, Período de Test 24 h 0 min, «Habilitar Ping» activado, Período de IP ping 3 min 0 s, Informes de copia de seguridad después: 3 intentos, Regresar de copia de seguridad después: 1 min 0 s, Nº de receptor 01, Nº de línea 1." src="./protegus-app/get-reporting-settings-x1x0-phone.webp" /><span class="trik-mob-pair__caption">Hardware x1x0</span></span>
    </span>

    ![Aplicación Protegus, «Configuración de CRA → Modo de informe»: Tipo principal: LAN, Backup type: SIM, Backup type 2: Desactivado, Prueba de ruta de comunicación: 1 día 0 h.](./protegus-app/get-reporting-cms-reportingmode-phone.webp){ .trik-mob-img }

    En la aplicación hay un interruptor junto a cada período: **Habilitar Test** para **Período de Test** y **Habilitar Ping** para **Período de IP ping**. **Prueba de ruta de comunicación** se activa con el interruptor **Activado**, que aparece al tocar este ajuste. En **Modo de informe**, los tipos de conexión se llaman **LAN**, **SIM** (SIM1) y **SIM2**.

=== "TrikdisConfig"

    En TrikdisConfig, abra la ventana **CRA informes**, pestaña **Ajustes**.

    <img alt="TrikdisConfig para GET_S170, ventana CRA informes, pestaña Ajustes. Periodo de prueba: 24 h y 0 min; Periodo de ping IP: 0 min y 30 s; Ir al canal de reserva después de: 2 intentos; Volver a principal después: 1 min y 30 s; Línea Núm. y Receptor Núm.: 1. En Modo de informe, Tipo principal: LAN; Tipo de reserva: SIM1; Tipo de reserva 2: Desactivar." src="./image50.webp" style="width:7.086614173228346in;height:2.543307086614173in" />

**Grupo de opciones “Ajustes”**

- **Periodo de prueba** (**Período de Test**) – el período de envío de mensajes de prueba para verificar el canal de comunicación. Los mensajes de prueba se envían mediante códigos Contact ID y se transfieren al software de monitoreo.

- **Periodo de ping IP** (**Período de IP ping**) – período para enviar señales de ping PING internas. Estos mensajes se envían únicamente por el canal IP. El receptor no envía mensajes PING al software de monitoreo sin sobrecargarlo. El software de monitoreo recibe información solo cuando el receptor no recibe mensajes PING del comunicador dentro de un período de tiempo establecido.

> De manera predeterminada, el receptor enviará un mensaje de "Conexión perdida" al software de monitoreo después de que haya transcurrido tres veces el período de tiempo establecido para el mensaje PING del comunicador. Por ejemplo: si el período PING se establece en 3 minutos. El receptor transmitirá un mensaje de pérdida de comunicación después de 9 minutos.
>
> Juntos, los mensajes PING mantienen una sesión de comunicación activa entre el dispositivo y el receptor. Se requiere una sesión de comunicación activa para la configuración y el control remotos del comunicador. Se recomienda establecer la duración del período PING en no más de 5 minutos.

- **Ir al canal de reserva después de... intentos** (**Informes de copia de seguridad después**) – ingrese el número de intentos fallidos de enviar un mensaje a través del canal de comunicación principal. Después de un intento fallido de transmitir un mensaje la cantidad de veces establecida, el comunicador cambiará para transmitir mensajes a través del enlace de respaldo.

- **Volver a principal después** (**Regresar de copia de seguridad después**) – ingrese el período de tiempo después del cual el comunicador GET intentará restablecer la comunicación y enviar mensajes a través del canal “**Principal**”.
- **Línea Núm.** (**Nº de línea**) – ingrese el número de línea en el receptor.

- **Receptor Núm.** (**Nº de receptor**) - ingrese el número del receptor.

**Grupo de opciones “Modo de informe”**

Se establece el orden preferido de envío de mensajes a través de los canales CRA y al Protegus2. Los tipos de canales de comunicación se establecen en orden. Si no es posible establecer una conexión a través del canal de comunicación “**Principal**”, se realiza la transición al canal de comunicación de “**Respaldo**”, etc. Si el tipo de conexión de “**Respaldo**” logró transmitir el mensaje al CRA, se intentará el tipo de conexión regresar a “**Principal**" después del intervalo de tiempo especificado.

> • **Tipo principal** – selecciona un tipo de conexión (LAN, SIM1, SIM2) con el receptor CRA y Protegus2.
>
> • **Tipo de reserva** (**Backup type**) – selecciona un tipo de conexión (LAN, SIM1, SIM2) con el receptor CRA y Protegus2.
>
> • **Tipo de reserva 2** (**Backup type 2**) – seleccione un tipo de conexión (LAN, SIM1, SIM2) con el receptor CRA y Protegus2.

- **Prueba de conexión** (**Prueba de ruta de comunicación**) - especifique el período de tiempo durante el cual se deben probar los tipos de conexión seleccionados (LAN, SIM1, SIM2).

### Ventana de “Informes para usuario” 

**Pestaña de la “Servicio Protegus”**

El servicio Protegus2 permite a los usuarios monitorear y controlar remotamente el comunicador. Puede encontrar más información sobre el servicio de Protegus2 en [web.protegus.app](https://web.protegus.app).

=== "Protegus app"

    En la aplicación Protegus: **Ajustes avanzados → Informes de usuarios → Nube**.

    ![Aplicación Protegus, «Informes de usuarios → Nube»: «Activado» activado, «Informes paralelos» desactivado, Código de acceso a la nube (oculto).](./protegus-app/get-userreporting-cloud-phone.webp){ .trik-mob-img }

=== "TrikdisConfig"

    En TrikdisConfig, abra la ventana **Informes para usuario**, pestaña **Servicio PROTEGUS**.

    <img alt="Ventana Informes para usuario de TrikdisConfig, pestaña Servicio PROTEGUS: Activar conexión marcado, campo Código de acceso a Protegus y Parallel reporting sin marcar." src="./image51.webp" style="width:7.086614173228346in;height:1.952755905511811in" />

- **Activar conexión** (**Activado**) – marque la casilla para habilitar el servicio Protegus2. El comunicador GET podrá comunicarse con la aplicación Protegus2. Con el programa TrikdisConfig, puede configurar de forma remota su comunicador.

- **Código de acceso a Protegus** (**Código de acceso a la nube**) – código de conexión de 6 dígitos para Protegus2 (código de fábrica - 123456). Si la contraseña ha sido cambiada usted tendrá que reingresarla cuando agregue el sistema en la app de Protegus2. Esta es una medida de seguridad adicional. Importante: si cambias el código vía TrikdisConfig, también debes cambiarlo en la aplicación Protegus2.

- **Informes paralelos** (se muestra en la aplicación si el firmware lo admite) – permite el envío de informes paralelos utilizando el *canal primario* y a Protegus2. Los mensajes a Protegus2 sólo se enviarán después de que los mensajes hayan sido enviados a CRA.

### Ventana de “Configuración de la red” 

**Pestaña de la “LAN”**

**Estos ajustes deben realizarse si el comunicador está conectado a una red LAN.**

=== "Protegus app"

    En la aplicación Protegus: **Ajustes avanzados → Configuración de la red → LAN**. **IP estática**, **Máscara de subred**, **Gateway predeterminado**, **DNS1** y **DNS2** solo se pueden cambiar cuando **Usar DHCP** está desactivado.

    ![Aplicación Protegus, «Configuración de la red → LAN» (pantalla «Ethernet»): «Usar DHCP» activado; atenuados: IP estática 192.168.1.100, Máscara de subred 255.255.255.0, Gateway predeterminado 192.168.1.1, DNS1 8.8.8.8 y DNS2 8.8.4.4.](./protegus-app/get-network-lan-phone.webp){ .trik-mob-img }

=== "TrikdisConfig"

    En TrikdisConfig, abra la ventana **Configuración de la red**, pestaña **LAN**.

    <img alt="Ventana Configuración de la red de TrikdisConfig, pestaña LAN, grupo Ajustes de Ethernet: Usar DHCP marcado, IP estática 0.0.0.0, Máscara de subred 255.255.255.0, Por defecto gateway 0.0.0.0, DNS 1 8.8.8.8 y DNS 2 8.8.4.4." src="./image52.webp" style="width:7.086614173228346in;height:2.322834645669291in" />

**Grupo de opciones de la “Ajustes de Ethernet”**

- **Usar DHCP** – marque la casilla para que el comunicador se conecte automáticamente a la LAN (modo de registro automático). Si la conexión no funcionó automáticamente, debe ingresar (modo de registro manual):
- **IP estática** – dirección IP del comunicador.

- **Máscara de subred** – máscara de subred.

- **Por defecto gateway** (**Gateway predeterminado**) – para conectarse a internet.
- **DNS1, DNS2** – (Sistema de Nombre de Dominio) identifica el servidor que especifica la dirección IP del dominio. Usada cuando el dominio está establecido en el campo de canal de comunicación de Dominio o IP (no dirección IP). Las opciones por defecto son direcciones de servidores DNS establecidas por Google. **Independientemente de su configuración de IP, asegúrese de que sus direcciones DNS coincidan con las admitidas por su ISP.**

**Pestaña de la “SIM1”**

!!! warning "Importante"
    1.  Asegúrese de que la tarjeta SIM ha sido activada y funciona, antes
        de usarla.
    
    2.  Asegúrese de que el servicio de Internet móvil de la tarjeta SIM
        esté activado.

Estos ajustes deben realizarse si se inserta una tarjeta SIM en la ranura SIM1 del comunicador.

=== "Protegus app"

    En la aplicación Protegus: **Ajustes avanzados → Configuración de la red → SIM** (SIM1) o **SIM2**.

    ![Aplicación Protegus, «Configuración de la red → SIM» (pantalla «Tarjeta SIM»): PIN de la tarjeta SIM, APN: internet, Acceso, Contraseña, SIM ICCID, DNS1, DNS2 y «Prohibir la conexión cuando se detecte Roaming» desactivado.](./protegus-app/get-network-sim-phone.webp){ .trik-mob-img }

    La aplicación Protegus no muestra **Preferred operator** para el GET; en su lugar, esta pantalla tiene el interruptor **Prohibir la conexión cuando se detecte Roaming**. En la revisión de hardware M15 con firmware 1.17 o posterior, la pantalla **SIM** también tiene **Generación** y **Bandas**, que limitan la tecnología de red móvil y las bandas de frecuencia que usa el comunicador.

=== "TrikdisConfig"

    En TrikdisConfig, abra la ventana **Configuración de la red**, pestaña **SIM1** o **SIM2**.

    <img alt="Ventana Configuración de la red de TrikdisConfig, pestaña SIM1, grupo Tarjeta SIM: campo PIN de la tarjeta SIM, APN en internet; Usuario, Contraseña, SIM ICCID, DNS 1, DNS 2 y Preferred operator en blanco." src="./image53.webp" style="width:7.086614173228346in;height:2.877952755905512in" />

    <img alt="Ventana Configuración de la red de TrikdisConfig, pestaña SIM2, grupo Tarjeta SIM: campo PIN de la tarjeta SIM, APN en internet; Usuario, Contraseña, SIM ICCID, DNS 1, DNS 2 y Preferred operator en blanco." src="./image54.webp" style="width:7.086614173228346in;height:2.8818897637795278in" />

**Grupo de opciones de la “Tarjeta SIM”**

- **Pin de la tarjeta SIM** – ingrese el código PIN de la tarjeta SIM. Este código puede ser deshabilitado al insertar la tarjeta SIM en un teléfono móvil y desactivar la solicitud del código PIN. Si la desactivó, deje el valor predeterminado en este campo.

- **APN** – ingrese el APN (Nombre de Punto de Acceso). Se requiere APN para conectar el comunicador a Internet. El APN puede ser encontrado en el sitio web del operador de la tarjeta SIM (“internet” es universal y funciona en muchas redes de los operadores).

- **Usuario, Contraseña** (**Acceso**, **Contraseña**) - ingrese el nombre de usuario y la contraseña para APN si es necesario.

- **SIM ICCID** – ingrese el número ICCID de la tarjeta SIM si desea que el comunicador funcione solo con esta tarjeta SIM.

- **DNS1/DNS2** - (Domain Name System en inglés) ingrese la dirección IP del servidor DNS. Se usa cuando el campo Dominio o IP especifica un dominio. De forma predeterminada, las direcciones del servidor DNS de Google están configuradas. **Independientemente de su configuración de IP, asegúrese de que sus direcciones DNS coincidan con las admitidas por su ISP.**

- **Preferred operator** – después de ingresar el código del operador de la red móvil, el comunicador se conectará solo a la red del operador seleccionado. El código del operador de telefonía móvil consta de códigos MCC y MNC. *Solo en TrikdisConfig.*

**Pestaña de la “SIM2”**

Estos ajustes deben realizarse si se inserta una tarjeta SIM en la ranura SIM2 del comunicador.

**Grupo de opciones de la “Tarjeta SIM”**

- **Pin de la tarjeta SIM** – ingrese el código PIN de la tarjeta SIM. Este código puede ser deshabilitado al insertar la tarjeta SIM en un teléfono móvil y desactivar la solicitud del código PIN. Si la desactivó, deje el valor predeterminado en este campo.

- **APN** – ingrese el APN (Nombre de Punto de Acceso). Se requiere APN para conectar el comunicador a Internet. El APN puede ser encontrado en el sitio web del operador de la tarjeta SIM (“internet” es universal y funciona en muchas redes de los operadores).

- **Usuario, Contraseña** (**Acceso**, **Contraseña**) - ingrese el nombre de usuario y la contraseña para APN si es necesario.

- **SIM ICCID** – ingrese el número ICCID de la tarjeta SIM si desea que el comunicador funcione solo con esta tarjeta SIM.

- **DNS1/DNS2** - (Domain Name System en inglés) ingrese la dirección IP del servidor DNS. Se usa cuando el campo Dominio o IP especifica un dominio. De forma predeterminada, las direcciones del servidor DNS de Google están configuradas. **Independientemente de su configuración de IP, asegúrese de que sus direcciones DNS coincidan con las admitidas por su ISP.**

- **Preferred operator** – después de ingresar el código del operador de la red móvil, el comunicador se conectará solo a la red del operador seleccionado. El código del operador de telefonía móvil consta de códigos MCC y MNC. *Solo en TrikdisConfig.*

### Ventana de “IN/OUT“ 

El comunicador tiene 2 terminales universales (entrada/salida). La tabla puede configurar el modo de funcionamiento del terminal (Apagado, IN, OUT). La entrada debe especificar el tipo de circuito a conectar NC, NO, NO / EOL, NC / EOL, NO / DEOL, NC / DEOL.

Se pueden conectar sensores adicionales a las entradas del comunicador. Cuando se activa el sensor, el comunicador enviará un mensaje de evento. A la entrada se le asigna un código de Contact ID (SIA), que se enviará a CRA y Protegus2.

=== "Protegus app"

    En la aplicación Protegus: **Ajustes avanzados → IN/OUT** y, a continuación, seleccione el terminal **1** o **2**. Configure **Función** (**Desactivado**, **IN**, **OUT**) y, para una entrada, **Tipo**. Las secciones **Alarma** y **Antisabotaje** contienen los mensajes de evento y de restauración que se envían cuando se activa la entrada.

    ![Aplicación Protegus, «IN/OUT», terminal 1: Función: IN, Tipo: NO; evento de alarma: «Activado» activado, Clasificador: Evento, CID código 130, Código SIA BA, Número de Partición 99, Número de Zona 001.](./protegus-app/get-inout-terminal-phone.webp){ .trik-mob-img }

=== "TrikdisConfig"

    En TrikdisConfig, abra la ventana **IN/OUT**.

    <img alt="TrikdisConfig para GET_S170, ventana IN/OUT. La tabla muestra el terminal 1 como IN de tipo NO y el terminal 2 como OUT. Para IN1_ALARM e IN1_TAMPER están marcados el incidente y la restauración; sus códigos CID son 130 y 144, y los códigos SIA son BA/BH y TA/TR, respectivamente, con Part. 99 y Zona 001." src="./image55.webp" style="width:7.086614173228346in;height:2.47244094488189in" />

- **Activar** (**Activado**) – marque los eventos cuyos mensajes se enviarán a la CRA y a Protegus2.

- **E/R** (**Clasificador**) – especifique la condición de envío del evento interno del comunicador (**Evento** o **Restaurar**).

- **CID** (**CID código**) – ingrese el código de evento o deje el valor predeterminado. Este código se envía a la CRA y a Protegus2.

- **SIA** (**Código SIA**) – ingrese el código de evento o deje el valor predeterminado. Este código se envía a la CRA y a Protegus2.

- **Part**. (**Número de Partición**) – ingrese el número de área que se enviará cuando ocurra el evento interno y cuando se restablezca.

- **Zona** (**Número de Zona**) - ingrese el número de zona que se enviará cuando ocurra el evento interno y cuando se restablezca.

### Ventana de “Resumen del incidente” 

Esta ventana le permitirá prender, apagar y modificar los mensajes internos enviados por su dispositivo. Deshabilitar el mensaje interno en esta ventana prevendrá que sea enviado a pesar de otras opciones.

=== "Protegus app"

    En la aplicación Protegus: **Ajustes avanzados → Eventos del sistema**. Los eventos aparecen en las listas **Evento** y **Restaurar**; seleccione uno para cambiarlo.

    ![Aplicación Protegus, «Eventos del sistema». Lista «Evento», todo activado: COMMUNICATION E350, LAN_FAILURE E358, POWER E302, REMOTE_FINISHED E412, REMOTE_STARTED E411, SIM1_FAILURE E358, SIM2_FAILURE E358, TEST E602. Lista «Restaurar»: COMMUNICATION R350, LAN_FAILURE R358, POWER R302, SIM1_FAILURE R358, SIM2_FAILURE R358.](./protegus-app/get-events-phone.webp){ .trik-mob-img }

=== "TrikdisConfig"

    En TrikdisConfig, abra la ventana **Resumen del incidente**.

    <img alt="Ventana Resumen del incidente de TrikdisConfig con códigos de incidente y restauración CID/SIA predeterminados, todos con partición 99: COMMUNICATION, incidente 350 YC y restauración 350 YK, zona 999; LAN_FAILURE, incidente 358 YC y restauración 358 YK, zona 903; POWER, incidente 302 YT y restauración 302 YR, zona 999; REMOTE_FINISHED, incidente 412 RS, zona 999, sin restauración; REMOTE_STARTED, incidente 411 RB, zona 999, sin restauración; SIM1_FAILURE, incidente 358 YC y restauración 358 YK, zona 901; SIM2_FAILURE, incidente 358 YC y restauración 358 YK, zona 905; TEST, incidente 602 RP, zona 999, sin restauración." src="./image56.webp" style="width:7.086614173228346in;height:2.15748031496063in" />

- **COMMUNICATION** – mensaje de falla de comunicación entre el panel de control y comunicador GET.

- **LAN_FAILURE** - mensaje de error de comunicación LAN.

- **POWER** – aviso de baja tensión de alimentación.

- **REMOTE_FINISHED** – mensaje sobre desconexión de configuración remota con TrikdisConfig.

- **REMOTE_STARTED** – mensaje de inicio de sesión remoto para configurar comunicador GET con TrikdisConfig.

- **SIM1_FAILURE** - mensaje sobre falla de comunicación en la red móvil.

- **SIM2_FAILURE** - mensaje sobre falla de comunicación en la red móvil.

- **TEST** – mensaje de prueba periódica.

!!! note "Nota"
    Los mensajes de prueba periódicos se configuran en la ventana del
    programa "**CRA informes**" **→ Ajustes → Período de prueba.** En la aplicación Protegus, use **Habilitar Test** y **Período de Test** en **Reportando al CRA → Ajustes**.
- **Activar** (**Activado**) – marque la casilla para habilitar el envío de mensajes.

Puede cambiar el código Contact ID (SIA) de cualquier evento, cambiar el número de “**Partición**” y el número de “**Zona**”, que se indican en el mensaje.

### Restablecer la configuración de fábrica 

La aplicación Protegus no puede restablecer la configuración de fábrica. Use TrikdisConfig o el botón “REINICIO” (RESET).

Para restablecer el comunicador a la configuración de fábrica, presione el botón „**Restaurar”** en ***TrikdisConfig*.**

<img alt="Ventana de TrikdisConfig con el botón «Restaurar» resaltado en «Ajustes por defecto», para restablecer la configuración de fábrica." src="./image57.webp" style="width:7.086614173228346in;height:1.0in" />

Otra forma de restaurar la configuración de fábrica.

La fuente de alimentación está conectada al comunicador. Mantenga presionado el botón "REINICIO" en el tablero del comunicador. Mantenga presionado el botón “REINICIO” durante 10 segundos hasta que los indicadores LED ("NETWORK", "POWER", "TROUBLE") se apaguen y el indicador LED "POWER" se encienda. Suelte el botón "REINICIO". Se han restablecido los ajustes de fábrica del comunicador.

## Configuración Remota 

!!! warning "Importante"
    La configuración remota sólo funcionará si:
    
    1.  La tarjeta SIM insertada ha sido activada y el código PIN ha sido
        ingresado o deshabilitado;
    
    2.  O un cable LAN está conectado;
    
    3.  El servicio Protegus2 está habilitado, consulte la sección 6.5
        Ventana "Informes para usuario";
    
    4.  La fuente de alimentación está conectada (el LED de "**POWER**" debe
        iluminarse de color verde);
    
    5.  El comunicador GET está registrado en la red móvil (el LED de
        "**NETWORK LTE**" debe iluminarse de color verde y parpadear de color
        amarillo).
1.  En su PC abra el software de configuración de TrikdisConfig.

2.  En el campo "**ID único**", ingrese el número IMEI del comunicador GET. Este número puede ser encontrado en el dispositivo y en la etiqueta del empaque.

<img alt="Ventana principal de TrikdisConfig con «Abrir (F8)» activo. En «Configuración USB» aparecen la lista «El programa de configuración» y el botón «OK». Debajo, en «Acceso remoto», están resaltados el campo «ID único» y el botón «Configuración», junto al campo «Nombre del sistema» y el botón «Control»." src="./image58.webp" style="width:7.086614173228346in;height:2.8346456692913384in" />

3. (Opcional) En el campo "**Nombre del sistema**", escriba el nombre del comunicador.

2.  Presione “**Configuración”**.

3.  Se abrirá la ventana de configuración del comunicador GET. Presione el botón **Leer [F4]** para leer la configuración del comunicador. Si aparece una ventana pidiéndole que ingrese el código de administrador o instalador, ingrese el código de administrador o instalador de 6 dígitos. Para guardar la contraseña, marque **Recordar contraseña**.

4.  Realice los ajustes necesarios para el comunicador. Escriba estos cambios en GET presionando el botón **Escribir [F5]**. Haga clic en el botón “**Desconectar**” y salga del programa TrikdisConfig.

## Desempeño de la Prueba del Comunicador 

Después de que la configuración y la instalación hayan sido completadas, lleve a cabo una prueba de sistema:

1.  Generar un evento:

    - Armando y desarmando sistemas de seguridad.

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
    actualización disponible. Las actualizaciones requieren una conexión al
    internet. / El antivirus, el cortafuegos o una configuración
    estricta del acceso a Internet pueden bloquear la actualización
    automática del firmware. En este caso usted debe reconfigurar su software de antivirus.
El firmware del comunicador puede ser actualizado o cambiado de forma manual. Después de una actualización, el comunicador mantendrá cualquier opción establecida. Cuando escriba el firmware de forma manual, este puede ser cambiado a una versión más reciente o antigua. Para actualizar:

1.  Abra ***TrikdisConfig**.*

2.  Conecte el comunicador a través de cable USB a la computadora o conéctese al comunicador de forma remota. Si existe una versión más nueva del firmware, el software ofrecerá descargar el archivo de la versión más nueva del firmware.

3.  Seleccione la parte de „**Firmware**” del menú.

<img alt="TrikdisConfig para GET_S170, ventana Firmware. Aparecen el campo Abrir el archivo de firmware, el botón Abrir firmware, el botón Actualizar (F12) y la barra de progreso en 0%." src="./image59.webp" style="width:7.086614173228346in;height:2.5118110236220472in" />

4. Presione “Abrir firmware” y seleccione el archivo de firmware requerido.

2.  Presione **Actualizar [F12]**.

3.  Espere a que se complete la actualización.

## Requerimientos de Seguridad 

El sistema de alarma de seguridad deberá ser instalado y mantenido por personal calificado.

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
