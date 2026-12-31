# Comunicador Ethernet E16T

<div style="text-align: center;">
  <img src="./image1.webp" alt="Parte frontal del comunicador TRIKDIS E16T, con los indicadores NETWORK, DATA, POWER, TROUBLE y LINE. Los terminales inferiores están etiquetados + DC, - DC, TIP, RING, T-1 / IN1, R-1 / IN2, OUT, COM, A 485 y B 485; la etiqueta de alimentación indica 10-18 V, 0.5 A Max." width="400">
</div>

## Descripción 

E16T es un comunicador y se conecta a cualquier panel de alarma que tenga un comunicador telefónico y soporta el envio de los eventos en protocolo Contacto ID en tonos DTMF.

El comunicador puede transmitir información completa del evento al receptor de una Central de Recepción de Alarmas (CRA).

El comunicador funciona con la aplicación Protegus. Los usuarios pueden controlar su sistema de alarma de forma remota y recibir notificaciones acerca de eventos. Protegus aplicación, funciona con todos los paneles de control de distintos fabricantes, a la que está conectado el comunicador. El comunicador puede transmitir notificaciones de eventos a la Central Receptora de Alarmas y trabajar con Protegus simultáneamente.

**Características**

Conexión al comunicador telefónico del panel de control:

• Se conecta al comunicador telefónico del panel de control con 2 o 4 cables.

- La conexión con 4 cables monitoreará la línea telefónica entre el panel de control y el comunicador..

Envía eventos al receptor en una CRA:

- Envía eventos a los receptores de hardware o software TRIKDIS que funcionan con cualquier software de monitoreo.

- Puede enviar información de eventos a SIA DC-09 receptores.

- Supervisión de la conexión mediante sondeo al receptor de IP cada 30 segundos (o por período definido por el usuario).

- Canal de respaldo, que se utilizará si se pierde la conexión con el canal primario.

- Con canales de comunicación paralelos se pueden enviar eventos a dos receptores al mismo tiempo.

- Cuando el servicio Protegus está habilitado, los eventos se envían primero a CRA, y solo luego se envían a los usuarios de la aplicación.

Funciona con la aplicación Protegus:

- Notificaciones de "Push" que informan sobre eventos.


- Armado/Desarmado de forma remota.

- Control remoto de dispositivos conectados (luces, portones/barreras, sistemas de ventilación, calefacción, aspersores, etc.).

- Monitorización remota de la temperatura (con los expansores iO y iO-WL).

- Diferentes derechos de usuario para administrador, instalador y usuario.

**Informes a los usuarios finales:**

- Los usuarios pueden ser informados sobre eventos con aplicación Protegus.

**Salidas y entradas controlables:**

- 1 salida, controlada a través de:

  - app Protegus.

- 2 entradas, tipo seleccionable: NC; NO; EOL.

**Configuración rápida:**

- Las configuraciones pueden guardarse en un archivo y escribirse rápidamente en otros comunicadores.

- Dos niveles de acceso para configurar el dispositivo para el administrador de CRA y para el instalador.

- Configuración remota y actualizaciones de firmware.

### Especificaciones 

| Parámetro | Descripción |
|:---|----|
| Voltage de la fuente de alimentación | 10 - 15 VDC |
| Consumo máximo de corriente | 70 mA |
| Conexión Ethernet | Toma de corriente IEEE 802.3, 10 Base-T, RJ45 |
| Contenido del paquete de datos | Códigos de formato de Contact ID |
| Longitud del bus RS485 (para uso futuro) | Par trenzado CAT5, hasta 100 m |
| Memoria | Hasta 100 mensajes |
| Entradas | 2 tipos seleccionables: NC /​ NO /​ EOL-2,2 kΩ |
| Salida | 1 x tipo OC, conmutación 30 V, 500 mA |
| Entorno operativo | De -10 °C a 50 °C, con una humedad relativa del aire del 80% cuando +20 °C |
| Dimensiones | 88 x 62 x 25 mm |

### Tablero del Comunicador 

1.  Indicaciones de la Luz.

2.  Ranura para abrir la carcasa.

3.  Terminal para conexiones externas.

4.  Puerto USB Mini-B para la configuración.

5.  Conexión Ethernet zócalo RJ45.

<img alt="Dos vistas del comunicador E16T. En la foto izquierda, 1: Indicaciones de la Luz; 2: Ranura para abrir la carcasa. En la foto derecha, 3: Terminal para conexiones externas; 4: Puerto USB Mini-B para la configuración; 5: Conexión Ethernet zócalo RJ45." src="./image4.webp" style="width:4.724409448818897in;height:2.838582677165354in" />

### Propósito de las terminales 

| Contacto | Descripción |
|----------|-------------|
| +DC | Terminal de fuente de alimentación + 12V |
| -DC | Terminal de base común |
| TIP | Para conectarse al panel de control de seguridad Terminal de punta |
| RING | Para conectarse al panel de control de seguridad Terminal de anillo |
| T-1/​IN-1 | Terminal de doble propósito: T-1 para uso futuro o entrada de primer tipo seleccionable |
| R-1/​IN-2 | Terminal de doble propósito: R-1 para uso futuro o entrada de segundo tipo seleccionable |
| OUT | Salida controlable de drenaje abierto |
| COM | Común (negativo) |
| A 485 | Contacto RS485 para conectar la entrada iO o expansor de salida u otros aditamentos |

### LED indicador de operación 

| LED | Operación | Descripción |
|-----|-----------|-------------|
| “Network”/”Red” muestra la conexión al estado de la red | Verde ENCENDIDO | Conectado a la red |
| “Data”/”Datos” muestra el proceso de transferencia de datos | Amarillo ENCENDIDO | Los mensajes de evento no enviados están presentes en el búfer |
| “Data”/”Datos” muestra el proceso de transferencia de datos | Verde intermitente | Los mensajes están siendo recibidos del marcador PSTN del panel de control |
| “Power”/”Alimentación” muestra el estado de la fuente de alimentación y el funcionamiento del microprocesador | Verde intermitente | La fuente de alimentación está encendida con suficiente voltaje y el microcontrolador es operativo |
| “Power”/”Alimentación” muestra el estado de la fuente de alimentación y el funcionamiento del microprocesador | Amarillo intermitente | El voltaje de la fuente de alimentación no es suficiente (≤11,5 V) |
| “Trouble”/”Problema” muestra la conexión a un problema de red | Rojo ENCENDIDO | Problema de conexión de red, verificar la conexión del cable |
| “Trouble”/”Problema” muestra la conexión a un problema de red | Rojo APAGADO | El comunicador está conectado a la red |
| “Line”/”Línea” muestra el estado del panel de control cuando se recibe un evento | Verde ENCENDIDO | El panel de control de seguridad ha levantado un auricular descolgado |
| “Line”/”Línea” muestra el estado del panel de control cuando se recibe un evento | Verde ENCENDIDO | El panel de control de seguridad no ha levantado un auricular |

### Esquema estructural del uso del dispositivo E16T 

<img alt="Esquema estructural: del panel de control al comunicador Ethernet E16T, de este al router y después a Internet. Desde Internet, una flecha lleva al servidor Protegus y luego a un teléfono con la app Protegus; otra lleva a un receptor y después al software de monitoreo de la central receptora de alarmas." src="./image5.webp" style="width:7.0875in;height:2.6942683727034122in" />

!!! note "Nota"
    Antes de comenzar, asegúrese de tener lo necesario:
    
    1.  Cable USB (tipo Mini-B, no incluido) para la configuración del
        comunicador E16T.
    
    2.  Cable Ethernet CAT-5 (máximo 100m, no incluido).
    
    3.  Destornillador de cabeza plana.
    
    4.  Al menos 4 cables de alambre para conectar el comunicador al panel
        de control.
    
    5.  Manual de instalación del panel de control de seguridad en
        particular.
    
    Pídalos por separado de su distribuidor local.
<span id="_Toc2770174"></span>

## ¿Cómo configurar el comunicador con el software de TrikdisConfig? 

1.  Descargue el software de TrikdisConfig de [www.trikdis.com/es](http://www.trikdis.com/es) ([descarga directa](https://drive.google.com/uc?export=download&id=1yXhcBs9oGJ6_qNTElp77_pmi1miGmpQV)) e instálelo.

2.  Abra la cubierta del E16T con el desatornillador de cabeza plana como se muestra a continuación:

<img alt="Dos dibujos muestran un desatornillador de cabeza plana introducido en la pequeña ranura del borde superior de la cubierta del E16T. En el primer dibujo aparece una flecha hacia la izquierda y, en el segundo, una flecha hacia abajo junto al desatornillador. Un detalle separado etiqueta el conector USB Mini-B." src="./image6.webp" style="width:5.503937007874016in;height:1.4803149606299213in" />

3.  Usando el cable USB mini-B conecte el E16T a la computadora.

4.  Abra el programa de configuración de TrikdisConfig. El software reconocerá de forma automática el comunicador conectado y abrirá una ventana para su configuración.

5.  De clic en **Leer [F4]** para leer la información sobre los parámetros del comunicador e ingrese el código del Administrador o del Instalador en la ventana saliente.

A continuación, habrá una descripción de las opciones que necesitan ser configurados para el comunicador, para que este empiece a enviar notificaciones al CRA y para permitir que el control de seguridad sea controlado por la app de Protegus.

### Opciones de conexión para la app de Protegus 

**En la ventana de “Ajustes del sistema”:**

<img alt="TrikdisConfig, ventana Ajustes del sistema del E16T. Está resaltado Tipo de panel, seleccionado como INTERFACE DTMF." src="./image7.webp" style="width:7.086614173228346in;height:1.8700787401574803in" />

1.  Seleccione el tipo de panel que será conectado al comunicador.

**Ventana de “Informes”, pestaña de “Servicio Protegus”:**

<img alt="TrikdisConfig E16T, ventana «Informes», pestaña «Servicio PROTEGUS». La llamada 2 señala la casilla marcada «Habilitar conexión»; la llamada 3 señala el campo «Código de servicio», cuyo contenido está oculto." src="./image8.webp" style="width:7.086614173228346in;height:1.7874015748031495in" />

2. Habilitar la conexión al Servicio Protegus.

2.  Cambie **el Código de acceso** de la nube para iniciar sesión con Protegus si usted desea que los usuarios requieran ingresarlo cuando se agrega el sistema a la app de Protegus (contraseña por defecto – 123456).

### Configuración para conectarse con el CRA 

**En la ventana de “Ajustes del sistema”:**

<img alt="TrikdisConfig, ventana Ajustes del sistema del E16T. Están resaltados Núm. de cuenta, con E102, y Tipo de panel, seleccionado como INTERFACE DTMF." src="./image9.webp" style="width:7.086614173228346in;height:1.8818897637795275in" />

1.  Ingrese el número de ID del objeto (**No utilice números de objeto FFFE, FFFF.**).

2.  Seleccione el **Tipo de panel** que será conectado al comunicador.

**En la ventana de opciones de “Informes” para el “Primario”:**

<img alt="TrikdisConfig E16T, ventana «Informes», pestaña «Informes de CRA». Las llamadas 3–8 muestran «Primario»: «Habilitar» marcado, «Host remoto» 0.0.0.0, «Puerto remoto» 0, «TCP o UDP» en TCP, «Tiempo de PING» marcado con valor 30 y «Clave de encriptación» con el contenido oculto. La llamada 9 agrupa los ajustes de «Backup»: «Habilitar» marcado, «Host remoto» 0.0.0.0, «Puerto remoto» 0, TCP, «Tiempo de PING» marcado con valor 30 y «Clave de encriptación» con el contenido oculto. Las llamadas 10–14 muestran «Protocolo TCP» en TRK03, «Habilitar cifrado» sin marcar, «Clave de encriptación DC-09» llena de ceros y los campos «Núm. de receptor DC-09» y «Núm. de línea DC-09» vacíos." src="./image10.webp" style="width:7.086614173228346in;height:4.051181102362205in" />

3.  **Habilitar** — habilitar canal de comunicación principal

4.  **Host remoto** – ingrese la dirección del dominio o IP del receptor.

5.  **Puerto remoto** – ingrese el número de puerto de la red del receptor.

6.  **TCP o UDP** – elija un protocolo de transmisión de evento (TCP o UDP), en donde se transmitirán los eventos.

7.  **Tiempo de PING** —período de transmisión de señal PING.

8.  **Clave de encriptación** – Ingrese la llave de encriptación que está establecida en el receptor.

9.  (Recomendado) Configure las opciones de respaldo del canal primario.

10. **Protocolo TCP** — seleccionar qué protocolo de codificación se utilizará: TRK (para receptores TRIKDIS), DC-09_2007 o DC-09_2012 (para receptores universales).

11. **Habilitar cifrado** - si se selecciona el protocolo TCP SIA DC09_2012, el cifrado puede ser habilitado.

12. **Clave de encriptación DC-09**: introduzca la clave de cifrado establecida en el receptor.

13. **Núm. de receptor DC-09** - introduzca el número del receptor.

14. **Núm. de línea DC-09** — introduzca el número de línea del receptor.

!!! note "Nota"
    Si ha seleccionado la codificación de transmisión de mensajes DC-09,
    además de la ventana "Informes", en la pestaña "Configuración", ingrese
    los números de objeto, línea y receptor.
**Ventana de “Informes”, pestaña de “Servicio Protegus”:**

<img alt="TrikdisConfig E16T, ventana «Informes», pestaña «Servicio PROTEGUS». La llamada 15 señala la casilla marcada «Habilitar conexión»; la llamada 16 señala el campo «Código de servicio», cuyo contenido está oculto." src="./image11.webp" style="width:7.086614173228346in;height:1.7755905511811023in" />

15. Habilitar la conexión al Servicio Protegus.

16. Cambie el **Código de servicio** de la nube para iniciar sesión con Protegus si usted desea que los usuarios requieran ingresarlo cuando se agrega el sistema a la app de Protegus (contraseña por defecto – 123456).

Cuando termine con la configuración, de clic en **Escribir [F5]** y desconecte el cable USB.

!!! note "Nota"
    Para más información sobre otras opciones de E16T en TrikdisConfig
    vea el capitulo 7 de "Descripción de la ventana TrikdisConfig".
## Proceso de Instalación 

### Conectar el comunicador al panel de control utilizando el diagrama de cableado abajo. 

<img alt="Diagrama de conexión: terminales del panel al E16T. Alimentación: AUX+ a + DC, AUX- a - DC. Línea telefónica: RING a RING, TIP a TIP. Control: ZNx, rotulado Interruptor de llave, a OUT; tipo de salida Control remoto. Cable LAN conectado al E16T." src="./image12.webp" style="width:4.0236220472440944in;height:2.5669291338582676in" />

<img alt="Diagrama de conexión: SP231 a E16T. Alimentación: AUX+ a + DC y AUX- a - DC. Conexión RS485 de hasta 100 m: A 485 a A RS485 y B 485 a B RS485. Un cable LAN se conecta al E16T." src="./image13.webp" style="width:3.877952755905512in;height:2.338582677165354in" />

### Conectar sensores (Opcional) 

El comunicador contiene dos terminales de entrada de tipo seleccionable (IN1, IN2) para la conexión de sensores, pueden ser NC, NO o EOL.

#### Normalmente abierto (NA)

<img class="wiring-diagram" alt="Contacto normalmente abierto (NO) entre COM e INx. Cortocircuito: alarma; circuito abierto: restauración." src="./wiring-input-no.webp" width="261" height="252" />

#### Normalmente cerrado (NC)

<img class="wiring-diagram" alt="Contacto normalmente cerrado (NC) entre COM e INx. Cortocircuito: restauración; circuito abierto: alarma." src="./wiring-input-nc.webp" width="262" height="252" />

#### Normalmente cerrado con resistencia de fin de línea de 2,2k (EOL)

<img class="wiring-diagram" alt="Contacto normalmente cerrado (NC) y resistencia de fin de línea de 2,2 kΩ en serie entre COM e INx. Cortocircuito o circuito abierto: alarma; 2,2 kΩ: restauración." src="./wiring-input-nc-eol.webp" width="326" height="320" />

#### Normalmente abierto con resistencia de fin de línea de 2,2k (EOL)

<img class="wiring-diagram" alt="Contacto normalmente abierto (NO) entre COM e INx, con una resistencia de fin de línea de 2,2 kΩ en paralelo. Cortocircuito o circuito abierto: alarma; 2,2 kΩ: restauración." src="./wiring-input-no-eol.webp" width="285" height="409" />

### Conectar el cable LAN 

<img alt="Diagrama: un cable LAN con conector RJ45 apunta hacia el E16T para conectarse al puerto Ethernet. A la izquierda se muestran los terminales + DC, - DC, RING, TIP, T-1/IN1, R-1/IN2, OUT, COM, A RS485 y B RS485." src="./image15.webp" style="width:2.716535433070866in;height:2.3622047244094486in" />

### Esquemas de cableado de un relé 

<img alt="Diagrama de conexión: E16T a un relé. +DC al terminal superior de la bobina; OUT al terminal inferior. Los contactos del relé están marcados NC, C y NO." src="./image16.webp" style="width:2.295275590551181in;height:0.8188976377952756in" />

Con los contactos de relé se puede controlar (encender/ apagar) diversos aparatos electrónicos.

## Configuración del panel de control de seguridad 

Siga el manual de programación del panel de control de seguridad particular y configure su comunicador telefónico:

1.  Habilite el marcador PSTN del panel.

2.  Seleccione el modo de marcación DTMF.

3.  Seleccione el formato de comunicación Contact ID.

4.  Si el comunicador está conectado a un teléfono fijo real, ingrese un número de teléfono - **1234** para marcar, (Si no está conectado a una línea fija, puede usarse cualquier número no inferior a 2 dígitos).

5.  Ingrese un número de cuenta de 4 dígitos en el panel.

### Programación de comunicador telefónico de Honeywell Vista 

Usando el teclado del panel de control ingrese a estas secciones y configúrelas como se describe:

- \*41 - introduzca el número de teléfono de receptor de la CRA;

- \*43 - introduzca el número de cuenta del panel de control;

- \*47 - establezca el tono de marcación a [1] e introduzca el número de intentos de llamada;

- \*48 – utilice la configuración predeterminada, \*48 debe ajustarse a 7;

- \*49 - Spit/ doble mensaje. \*49 debe ajustarse a 5;

- \*50 – el retardo para el envío de eventos de alarma de robo (opcional). El valor por defecto es [2,0]. Con ella la transmisión de mensajes de evento se retrasa durante 30 segundos. Si desea que el mensaje se envíe de inmediato, ajuste [0,0].

**Salir de la programación**

Una vez que todas las secciones están programados, salga del modo de instaladores introduciendo \*99 en el teclado.

### Ajustes especiales para panel de Honeywell Vista 48 

Si desea utilizar el comunicador E16T con el panel Honeywell Vista 48, configure las siguientes secciones como se describe:

| Sección | Datos                         | Sección | Datos | Sección | Datos |
|:-------:|-------------------------------|:-------:|:-----:|:-------:|:-----:|
|  \* 41  | 111 (# telefónico receptor)   |  \* 60  |   1   |  \* 69  |   1   |
|  \* 42  | 1111                          |  \* 61  |   1   |  \* 70  |   1   |
|  \* 43  | 1234 (número de cuenta panel) |  \* 62  |   1   |  \* 71  |   1   |
|  \* 44  | 1234                          |  \* 63  |   1   |  \* 72  |   1   |
|  \* 45  | 1111                          |  \* 64  |   1   |  \* 73  |   1   |
|  \* 47  | 1                             |  \*65   |   1   |  \* 74  |   1   |
|  \* 48  | 7                             |  \* 66  |   1   |  \* 75  |   1   |
|  \* 50  | 1                             |  \* 67  |   1   |  \* 76  |   1   |
|  \* 59  | 0                             |  \* 68  |   1   |         |       |

Cuando todos los ajustes necesarios están configurados, es necesario salir del modo de programación. Ingrese \*99 en el teclado.

## Control remoto 

### Añadiendo el sistema de seguridad a la aplicación Protegus2 

Con Protegus2, los usuarios podrán controlar su sistema de alamas de forma remota. Podrán ver el estado del sistema y recibir notificaciones sobre eventos del sistema. Protegus2 funciona con sistemas de seguridad de otras marcas, que soportan el comunicador E16T.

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
3. De clic en "Añadir nuevo sistema" un nuevo sistema e ingrese la dirección MAC *E16T*. Este número puede ser encontrado en el dispositivo y en la etiqueta del empaque. Haga clic en "Siguiente".

![Pantalla Escanear código QR de Protegus2 para añadir un sistema: campo ID único/IMEI vacío, «O», botón Escanear Código QR, el texto «Escanee el código QR o complete el campo de texto.» y un dibujo de la etiqueta del producto con el código QR resaltado. Botones Cancelar y Siguiente.](./protegus-app/e16t-add-system-qr-phone.webp){ .trik-mob-img }

4.  Ingrese el nombre del sistema. Haga clic en el botón "Siguiente".

![Pantalla Añadir nuevo sistema de Protegus2: Nombre E16T, círculo de color Fondo y Zona horaria Europe/Madrid. Botones Cancelar y Siguiente.](./protegus-app/e16t-add-system-details-phone.webp){ .trik-mob-img }

!!! note "Nota"
    Al agregar E16T a Protegus2, revise si:
    
    1.  La servicio Protegus está activada. Podrá encontrar
        información sobre como activar la nube en la sección 6.4 Ventana de
        "Informes para Usuario".
    
    2.  La fuente de alimentación está conectada (el LED de "POWER" debe
        iluminarse de color verde);
    
    3.  Estar registrado en la red (el LED de "NETWORK de iluminarse de
        color verde).
### Configuraciones adicionales para armar/desarmar el sistema con la zona keyswitch

!!! note "Nota"
    La zona de panel de control, donde la salida del E16T se encuentra
    conectada, tiene que ser establecida a modo de keyswitch.
Siga las instrucciones de abajo si el panel de control no será controlado de forma directa, pero con la salida del E16T PGM, prendiendo/apagando el panel de control de la zona de keyswitch.

1.  Haga clic en el botón "**Continuar**".

![Pantalla de Protegus2 «El sistema no se controla de forma remota»: dibujo de un comunicador junto a una persona pensativa, «¡Qué necesita saber!» y la indicación de conectar la salida al terminal de entrada del sistema de seguridad y configurar Protegus2 para armar o desarmar el sistema. Botón Continuar.](./protegus-app/e16t-add-system-indirect-phone.webp){ .trik-mob-img }

2. Ingrese "**Nombre del área**". Habilite el control de salida PGM mediante la aplicación Protegus2.

3.  Seleccione “**Pulso**” o “**Nivel**”, dependiendo de cómo esté configurado el tipo de zona del interruptor de llave. Si es necesario, puede cambiar el intervalo de pulso.

4.  Haga clic en el botón "**Guardar**".

![Pantalla Agregar nueva área de Protegus2: Número de área 1, Nombre del área Casa, armado automático «No ut…» (texto cortado), desarmado automático desactivado, «Control con Protegus2» activado, Assigned Output PGM1 (sin traducir en la app), Pulso seleccionado con intervalo de 3 segundos, Nivel sin seleccionar. Botones Cancelar y Guardar.](./protegus-app/e16t-add-system-area-phone.webp){ .trik-mob-img }

5. Si hay otra sección de alarmas de seguridad, debes hacer clic en “**Haga clic para agregar un área**”. La configuración de la salida PGM es similar a la descrita anteriormente.

6.  Después de completar la configuración, haga clic en el botón "**Saltar**".

![Pantalla Áreas de Protegus2: área Casa, «Controlado con: PGM1», con botón para eliminar; debajo, botón con signo más y «Haga clic para agregar un área». Botones Saltar y Siguiente.](./protegus-app/e16t-add-system-area-list-phone.webp){ .trik-mob-img }

### Control del sistema con Protegus2 

1.  Haga clic en el icono de estado del sistema "Desarm".

2.  *Protegus2* recibirá un mensaje sobre el cambio en el estado del sistema de seguridad y el ícono de estado cambiará de estado.

![Pantalla principal del sistema E16T en Protegus2: En línea, área Casa con estado Desconocido y botones Arm y Desarm.](./protegus-app/e16t-add-system-dashboard-phone.webp){ .trik-mob-img }

## Configuración remota 

!!! note "Nota"
    La configuración remota funcionará sólo si:
    
    1.  La nube Protegus está habilitada. La forma de habilitar la
        nube se describe en el capítulo **7.3 ventana "Informes";**
    
    2.  Fuente de alimentación está conectada ( "POWER" LED se ilumina en
        verde);
    
    3.  **E16T** conectado a Internet (cable LAN conectado). El indicador
        "RED" se ilumina en verde cuando hay una conexión.
El Communicator E16T puede controlarse de forma remota utilizando el software TrikdisConfig. Para hacerlo, siga los pasos a continuación:

1.  Abra el TrikdisConfig.

2.  En el campo **Acceso remoto**, en el campo **ID único** ingrese la dirección MAC. La dirección MAC es proporcionada en el paquete del producto.

3.  (Opcional) En el campo **Nombre del sistema**, ingrese el nombre deseado para el módulo.

<img alt="Ventana Acceso remoto de TrikdisConfig: campo ID único resaltado para introducir el identificador del módulo y botón Configuración resaltado. También aparecen Nombre del sistema y Control." src="./image28.webp" style="width:7.070866141732283in;height:1.062992125984252in" />

4. Pulse Configurar.

2.  En la nueva ventana abierta haga clic en **Leer [F4].** Si es necesario, introduzca el código de administrador o instalador.

3.  Establecer los ajustes necesarios y cuando termine, haga clic en **Escribir [F5].**

## Descripción de la ventana TrikdisConfig 

### Barra de Estado 

Después de conectar E16T y haciendo clic en **Leer [F4]**, TrikdisConfig proporcionará información sobre el dispositivo conectado en la barra de estado.

<img alt="Barra de estado de TrikdisConfig para E16T: muestra los campos ID único, Estado, Dispositivo, SN, BL, FW, HW y Admin role; Estado indica done." src="./image29.webp" style="width:7.086614173228346in;height:0.7204724409448819in" />

**Barra de Estado**

| Nombre | Descripción |
|----|----|
| Identificación única | Número MAC del dispositivo |
| Estado | Estado de acción |
| Dispositivo | Tipo de dispositivo |
| SN | Número de serie |
| BL | Versión del cargador de arranque |
| FW | Versión de firmware |
| HW | Versión del hardware |
| Estado | Estado de conexión |
| Administración | Nivel de acceso (aparece después de que sea confirmado el código de acceso) |

Después de pulsar **Leér [F4]**, el programa leerá y mostrará los ajustes, que se establecen en E16T. Establecerá los ajustes necesarios de acuerdo con las descripciones de las ventanas del TrikdisConfig las cuales se dan a continuación.

### Ventana de “Ajustes de sistema” 

<img alt="Ventana Ajustes del sistema de TrikdisConfig para E16T: en General, Núm. de cuenta E102, Período de Test 1440 min y Tipo de panel INTERFACE DTMF. En Configuraciones de Ethernet, Usar DHCP está activado. En Salida, Tipo OUT es Control remoto, Modo OUT es Nivel y Tiempo de pulso es 10 s. Acceso muestra los campos Código de administrador y Código de instalador." src="./image30.webp" style="width:7.086614173228346in;height:4.066929133858268in" />

**Configuraciones → General:**

- Escriba un **Número de cuenta** (cuatro - símbolos número hexadecimal).

- Marque la casilla **Usar ID de cuenta** **del panel de control** si los mensajes del panel de control de seguridad deben contener su número de identificación.

- **Período de Test**: establezca con qué frecuencia se deben enviar los mensajes de prueba periódicos.

- **Tipo de panel** - activar/desactivar la interfaz de línea fija DTMF en el comunicador.

**Configuraciones → Configuraciones Ethernet**

- **MAC Interno** es único para cada comunicador Ethernet y no es modificable.

- Cuando se marca la casilla **Usar DHCP**, el comunicador se registrará automáticamente en la red.

  - Si el registro automático no es exitoso, ingrese la dirección **IP interna**, la **máscara (Masc)** de subred y la dirección de la **puerta de enlace (Gateway)** manualmente. El E16T es compatible con el servicio de DNS.

**Configuraciones → Acceso**

- **Código de administrador**: permite el acceso completo a la configuración.

- **Código de instalador**: permite acceso limitado a la configuración, según lo establecido por el administrador. El administrador puede permitir que el instalador cambie:

  - **Número de cuenta**;

  - **Informes**;

  - **Configuraciones de Ethernet**;

  - **Resumen del los eventos**.

**Configuraciones → Salida**

- Seleccione el tipo de operación de salida desde el **Tipo OUT** de la lista.

- Marque la casilla **Invertida** si la función de salida debe ser revertida.

- **Modo OUT:**

  - **Pulso:** se mantendrá un estado durante un período de tiempo como se indica en el campo **Tiempo de pulso** (período en segundos).

  - **Nivel:** un estado cambiará y permanecerá igual hasta el siguiente comando.

### Ventana de presentación de „Informes” 

**Pestaña “Informes de CRA”**

<img alt="Ventana Informes de TrikdisConfig, pestaña Informes de CRA: Primario y Backup tienen Habilitar desactivado, Host remoto 0.0.0.0, Puerto remoto 0, TCP o UDP en TCP y Tiempo de PING 30. En Ajustes, Protocolo TCP es TRK03 y Dirección de MCI es 1; Habilitar cifrado y Usar marca de tiempo están desactivados." src="./image31.webp" style="width:7.086614173228346in;height:4.078740157480315in" />

**Informes → Primario y de respaldo (Backup)**

- Para tener conexión con los canales Primarios y de Respaldo marque las casillas de verificación **Habilitar**.

- Rellene los campos para **Host remoto, Puerto remoto.**

- Elija el protocolo de informes **TCP o UDP**.

- Habilite el **Tiempo de PING** y configure el tiempo entre las señales en segundos (requerido para la monitorización de la comunicación).

- Ingrese la **Clave de encriptación** (número hexadecimal de seis símbolos).

**Informes → Configuraciones**

- Seleccione el **Protocolo TCP** (un protocolo de encriptación para enviar mensajes a la estación de monitoreo).

  - Seleccione TRK03 cuando se use el receptor Trikdis IPcom o el comunicador será conectado al panel de control Trikdis SP231.

  - Seleccione MCI si los mensajes de eventos serán enviados al repetidor.

  - Cuando los mensajes de eventos son enviados al receptor de SIA IP, seleccione SIA_DC09_2012 y configure los ajustes de IP de SIA.

- **Dirección de esclavo MCI:** dirección asignada por el panel de control al comunicador conectado (no modificable).

**Informes → Configuraciones IP SIA**

- Marque la casilla de verificación **Habilitar cifrado** para habilitar el cifrado de mensajes.

- Ingrese la **Clave de cifrado DC-09** (hasta 32 símbolos).

- **Núm. de receptor DC-09:** ingrese el número de receptor.

- **Núm. de línea DC-09:** ingrese el número de línea.

- **Usar marca de tiempo**: marque la casilla de verificación si se requiere marca de tiempo.

El servicio Protegus permite que los usuarios finales monitoreen y controlen remotamente el estado de su sistema de alarma con el comunicador y en las aplicaciones Protegus.

Para obtener más información sobre el servicio PROTEGUS, visite [www.protegus.app](https://www.protegus.app).

- Habilite el servicio en la nube en **Informes →** pestaña **Servicio PROTEGUS.**

<img alt="Ventana Informes de TrikdisConfig, pestaña Servicio PROTEGUS: Habilitar conexión está activado y el campo Código de servicio aparece con el valor oculto." src="./image32.webp" style="width:7.086614173228346in;height:1.7913385826771653in" />

- Ingrese el **Código de servicio** (código predeterminado: 123456), para mayor seguridad cámbielo a <u>código de autenticación de 6 símbolos</u>. Este código es utilizado cuando se agrega un nuevo sistema a la aplicación y se controla de forma remota a través del software TrikdisConfig (para más detalles, consulte [5 „Control remoto”](#6-configuracion-remota) ).

### Ventana „Resumen de los eventos“ 

<img alt="Ventana «Resumen de los eventos» de TrikdisConfig. En «Descripción de entradas», la partición es FF; IN 1 tiene Contact ID 132, zona 001 y tipo NO, e IN 2 tiene Contact ID 132, zona 002 y tipo NO. Alarma y Restaurar están marcados para ambas entradas. En «Descripción de eventos internos» aparecen: fallo de transmisión del mensaje, código 350; informe de test periódico, 602; reinicio de sistema, 305; batería baja, 302; y restauración de batería, 302." src="./image33.webp" style="width:7.086614173228346in;height:3.405511811023622in" />

**Resumen de los Eventos → Descripción de Entradas**

- Describa la entrada rellenando los campos (estos serán enviados si se produce la Alarma/Restauración):

  - **Partición**;

  - **Contact ID**: puede ser personalizado o dejar el valor predeterminado;

  - **Zona Núm**: describe qué zona será controlada con IN 1, IN 2.

- Seleccione el **Tipo** de entrada (NO, NC, EOL).

- Habilitar: informa cuando ocurre un evento **(alarma);** informa cuando la línea de entrada restaurará **(Restaurar).**

**Resumen de los Eventos → Descripción de eventos internos**

- Para describir los eventos internos, seleccione el tipo de evento (Evento o Restauración), ingrese **Particiones** y Números de **Zona.**

- El código de **Contact** **ID** puede ser personalizado.

Después de configurar todos los parámetros, haga clic en **Escribir [F5]** para escribir los parámetros del programa TrikdisConfig en el comunicador.

Para crear un archivo de configuración que contiene nuevos parámetros, haga clic en **Guardar [F9].**

Desconectar el dispositivo:

- Haga clic en **Desconectar** para desconectarse del nivel de acceso (instalador o administrador) mientras el comunicador está conectado mediante un cable USB a una computadora (la indicación de función desaparecerá de la barra de estado).

- Si la configuración se realiza a través de un cable USB, desenchufe el cable USB; haga clic en **Desconectar** para volver a la ventana principal.

###  Restauración de la configuración de fábrica 

Para **Restaurar** la configuración de fábrica del comunicador, es necesario hacer clic en el botón Restaurar en la ventana TrikdisConfig.

<img alt="TrikdisConfig, ventana Configuraciones: botón Restaurar resaltado para restablecer la configuración de fábrica." src="./image34.webp" style="width:7.086614173228346in;height:1.0984251968503937in" />

## Realizar prueba del sistema 

Cuando la configuración y la instalación está completa, realice una comprobación del sistema:

1.  Genere un evento:

- mediante el teclado del panel de control armando/ desarmado el sistema;

- activando una alarma de zona cuando el sistema de seguridad está armado.

1.  Asegúrese de que el evento llega al CRA y o se recibe en la aplicación Protegus.

2.  Para probar la entrada del comunicador, desencadene y asegúrese de recibir el evento correcto.

3.  Para probar las salidas del comunicador, active de forma remota y compruebe su funcionamiento.

4.  Si el panel de control será controlado de forma remota, arme/desarmarme el sistema de seguridad de forma remota mediante el uso de la aplicación Protegus.

## Actualización manual del Firmware 

!!! note "Nota"
    Cuando el comunicador está conectado a TrikdisConfig, el programa
    ofrecerá automáticamente actualizar el firmware del dispositivo si están
    disponibles. Las actualizaciones requieren una conexión a Internet. El
    software antivirus, el firewall o el acceso estricto a la configuración
    de Internet pueden bloquear las actualizaciones automáticas del
    firmware.
El firmware E16T se puede actualizar o cambiar también de forma manual. Después de una actualización, todos los ajustes establecidos previamente permanecerán. Al escribir el firmware de forma manual, se puede cambiar a una versión más reciente o más. Para actualizar:

1.  Ejecutar TrikdisConfig.

2.  Conecte el dispositivo E16T mediante un cable USB Mini-B al ordenador o conéctese al comunicador E16T forma remota.

- Si existe una versión más reciente del firmware, el software ofrecerá a descargar el archivo de la versión de firmware más reciente.

1.  Seleccione el firmware del menú.

2.  Presione **Abrir el firmware** y seleccione el archivo de firmware requerido. Si no tiene el archivo, el archivo de firmware más reciente puede ser descargado por el usuario registrado de [www.trikdis.com/es](http://www.trikdis.com/es) , en virtud de la sección de descargas del comunicador ***E16T*.**

3.  Pulse **Actualizar [F12].**

<img alt="Ventana «Firmware» de TrikdisConfig E16T. Muestra el campo «Abrir el archivo de firmware», el botón «Abrir firmware», la casilla «Guardar la configuración» marcada, el botón «Actualizar (F12)» y la barra de progreso al 0%." src="./image35.webp" style="width:7.086614173228346in;height:3.1023622047244093in" />

4. Espere a que el indicador de actualización se haya completado.

## Requerimientos de Seguridad 

El sistema de alarma de seguridad debe ser instalado y mantenido por personal calificado.

Antes de la instalación, lea cuidadosamente este manual para evitar errores que pueden provocar un mal funcionamiento o incluso daños en el equipo.

Desconecte la energía antes de hacer cualquier conexión eléctrica.

<img alt="Símbolo de un contenedor de basura con ruedas tachado (WEEE), que indica que el dispositivo debe desecharse por separado de los residuos domésticos." src="./image2.webp" style="width:0.3937007874015748in;height:0.4448818897637795in" /> Los cambios, modificaciones o reparaciones no autorizadas por el fabricante anularán sus derechos en virtud de la garantía.

Cumpla con la normativa local y no deseche su sistema de alarma inutilizables o sus componentes con los residuos domésticos.
