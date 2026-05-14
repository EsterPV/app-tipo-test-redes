import React, { useMemo, useState } from "react";
import { CheckCircle2, XCircle, RotateCcw, Trophy, BookOpen, ArrowRight, ArrowLeft } from "lucide-react";

const exams = {
  "Tema 1.2": {
    title: "Tema 1.2 - Dispositivos de Interconexión de Redes",
    questions: [
      { q: "¿Cuál es la función principal de los dispositivos de interconexión en una red?", options: ["Almacenar datos de los usuarios", "Permitir la comunicación entre diferentes dispositivos y redes", "Ejecutar aplicaciones en los servidores", "Gestionar el sistema operativo de los equipos"], answer: 1 },
      { q: "¿En qué capa del modelo OSI trabajan los repetidores?", options: ["Capa de enlace de datos", "Capa de red", "Capa física", "Capa de aplicación"], answer: 2 },
      { q: "¿Qué característica distingue principalmente a un hub frente a un switch?", options: ["El hub filtra tráfico por direcciones MAC", "El hub envía los datos a todos los puertos", "El hub utiliza direcciones IP", "El hub trabaja en la capa de red"], answer: 1 },
      { q: "¿Cuál es una desventaja importante de los hubs?", options: ["No permiten conectar dispositivos", "Generan colisiones frecuentes en la red", "Son demasiado complejos de configurar", "Solo funcionan con redes inalámbricas"], answer: 1 },
      { q: "¿Qué función realiza un repetidor en una red?", options: ["Almacenar paquetes", "Amplificar la señal para extender la distancia de transmisión", "Asignar direcciones IP", "Cifrar el tráfico de red"], answer: 1 },
      { q: "¿Qué tipo de dirección utiliza un switch para reenviar paquetes dentro de una red local?", options: ["Dirección IP", "Dirección MAC", "Dirección DNS", "Dirección URL"], answer: 1 },
      { q: "¿Cuál es una característica de los switches modernos frente a los hubs?", options: ["Todos los dispositivos comparten el mismo ancho de banda", "Cada puerto puede tener su propio ancho de banda", "Funcionan únicamente en redes inalámbricas", "No permiten segmentar redes"], answer: 1 },
      { q: "¿Cuál es la principal función de un puente o bridge?", options: ["Conectar redes inalámbricas", "Filtrar tráfico basándose en direcciones MAC", "Asignar direcciones IP automáticamente", "Gestionar servidores de red"], answer: 1 },
      { q: "¿Cuál de los siguientes dispositivos opera en la capa de red del modelo OSI?", options: ["Hub", "Switch", "Router", "Repetidor"], answer: 2 },
      { q: "¿Qué dispositivo permite la comunicación entre diferentes redes?", options: ["Switch", "Hub", "Router", "Bridge"], answer: 2 },
      { q: "¿Qué información utiliza un router para tomar decisiones de enrutamiento?", options: ["Direcciones MAC", "Direcciones IP", "Direcciones físicas de hardware", "Direcciones DNS"], answer: 1 },
      { q: "¿Qué elemento contiene las rutas que utiliza un router para enviar paquetes?", options: ["Tabla ARP", "Tabla de enrutamiento", "Tabla NAT", "Tabla de VLAN"], answer: 1 },
      { q: "¿Qué protocolo de enrutamiento utiliza el número de saltos como métrica?", options: ["OSPF", "BGP", "RIP", "MPLS"], answer: 2 },
      { q: "¿Cuál de los siguientes protocolos es utilizado para el enrutamiento entre sistemas autónomos en Internet?", options: ["RIP", "OSPF", "BGP", "ICMP"], answer: 2 },
      { q: "¿Qué característica distingue a OSPF frente a RIP?", options: ["Utiliza direcciones MAC", "Utiliza información del estado de los enlaces", "Solo funciona en redes pequeñas", "Utiliza únicamente rutas estáticas"], answer: 1 },
      { q: "¿Cuál es la función principal de un firewall?", options: ["Conectar redes inalámbricas", "Controlar el tráfico que entra y sale de la red", "Gestionar el almacenamiento de datos", "Asignar direcciones IP"], answer: 1 },
      { q: "¿Qué tecnología permite establecer conexiones seguras a través de Internet?", options: ["VPN", "FTP", "HTTP", "DNS"], answer: 0 },
      { q: "¿Cuál es la función de un IDS?", options: ["Bloquear automáticamente ataques", "Detectar actividades sospechosas en la red", "Encriptar el tráfico", "Configurar direcciones IP"], answer: 1 },
      { q: "¿Qué diferencia principal existe entre IDS e IPS?", options: ["IPS solo detecta ataques", "IDS bloquea automáticamente ataques", "IPS puede detectar y bloquear ataques", "IDS funciona únicamente en redes inalámbricas"], answer: 2 },
      { q: "¿Qué significa QoS en redes?", options: ["Quality of Software", "Quality of Security", "Quality of Service", "Quantity of Service"], answer: 2 },
      { q: "¿Cuál es el objetivo de QoS?", options: ["Reducir la velocidad de la red", "Priorizar determinados tipos de tráfico", "Eliminar dispositivos de la red", "Configurar direcciones MAC"], answer: 1 },
      { q: "¿Qué permite una VLAN en una red?", options: ["Crear redes físicas separadas", "Crear redes lógicas dentro de la misma red física", "Aumentar la velocidad de Internet", "Convertir redes cableadas en inalámbricas"], answer: 1 },
      { q: "¿Cuál es uno de los beneficios de utilizar VLANs?", options: ["Eliminar routers", "Reducir el tráfico de difusión", "Aumentar el consumo de red", "Sustituir switches"], answer: 1 },
      { q: "¿Qué dispositivo proporciona conectividad inalámbrica a una red?", options: ["Router", "Hub", "Punto de acceso", "Bridge"], answer: 2 },
      { q: "¿Qué estándar pertenece a las redes WiFi?", options: ["IEEE 802.3", "IEEE 802.11", "IEEE 802.1Q", "IEEE 802.15"], answer: 1 },
      { q: "¿Cuál es el protocolo de seguridad inalámbrica más avanzado actualmente?", options: ["WEP", "WPA", "WPA2", "WPA3"], answer: 3 },
      { q: "¿Cuál es la principal ventaja de IPv6 frente a IPv4?", options: ["Menor consumo energético", "Mayor espacio de direcciones", "Mayor velocidad de Internet", "Menor latencia de red"], answer: 1 },
      { q: "¿Qué técnica permite usar IPv4 e IPv6 simultáneamente?", options: ["NAT", "VLAN", "Dual Stack", "DNS"], answer: 2 },
      { q: "¿Qué significa SDN en redes?", options: ["Secure Digital Network", "Software Defined Networking", "System Data Network", "Server Data Node"], answer: 1 },
      { q: "¿Qué tecnología emergente se está utilizando para optimizar el rendimiento de las redes?", options: ["Blockchain", "Inteligencia Artificial", "Realidad Virtual", "Computación Cuántica"], answer: 1 },
    ],
  },
  "Tema 1.3": {
    title: "Tema 1.3 - Pasarelas, QoS y Configuración de Red",
    questions: [
      { q: "¿Cuál es la función principal de una pasarela (gateway) en una red?", options: ["Conectar dispositivos dentro de la misma red", "Traducir protocolos entre redes diferentes", "Almacenar datos de red", "Aumentar la velocidad de transmisión"], answer: 1 },
      { q: "¿En qué capas del modelo OSI pueden operar las pasarelas?", options: ["Solo en la capa física", "Solo en la capa de red", "En múltiples capas del modelo OSI", "Solo en la capa de transporte"], answer: 2 },
      { q: "¿Qué tecnología permite que varios dispositivos de una red privada utilicen una sola IP pública?", options: ["DNS", "DHCP", "NAT", "ARP"], answer: 2 },
      { q: "¿Qué significa QoS en redes?", options: ["Quantity of Service", "Quality of Security", "Quality of Service", "Query of System"], answer: 2 },
      { q: "¿Qué parámetro de QoS mide el tiempo que tarda un paquete en llegar al destino?", options: ["Jitter", "Latencia", "Throughput", "Segmentación"], answer: 1 },
      { q: "¿Qué parámetro de red representa la variación en el tiempo de llegada de los paquetes?", options: ["Latencia", "Jitter", "Ancho de banda", "Routing"], answer: 1 },
      { q: "¿Qué mide el ancho de banda en una red?", options: ["El número de dispositivos conectados", "La velocidad de procesamiento del router", "La cantidad de datos transmitidos por unidad de tiempo", "La distancia entre nodos"], answer: 2 },
      { q: "¿Cuál de las siguientes aplicaciones requiere baja latencia?", options: ["Descarga de archivos", "Videoconferencia", "Correo electrónico", "Copia de seguridad"], answer: 1 },
      { q: "¿Qué protocolo se utiliza para asignar automáticamente direcciones IP?", options: ["DHCP", "DNS", "TCP", "FTP"], answer: 0 },
      { q: "¿Cuál es la función de la puerta de enlace en una red?", options: ["Almacenar información de red", "Conectar la red local con otras redes", "Controlar el tráfico interno", "Asignar direcciones IP"], answer: 1 },
      { q: "¿Qué función tiene el DNS?", options: ["Convertir direcciones IP en protocolos", "Convertir nombres de dominio en direcciones IP", "Controlar el tráfico de red", "Asignar puertos"], answer: 1 },
      { q: "¿Cuál es el comando utilizado para comprobar la conectividad entre dos dispositivos?", options: ["ipconfig", "ping", "netstat", "route"], answer: 1 },
      { q: "¿Qué comando permite visualizar la configuración IP de un dispositivo en Windows?", options: ["tracert", "ipconfig", "ping", "nslookup"], answer: 1 },
      { q: "¿Qué comando permite identificar la ruta que siguen los paquetes en la red?", options: ["ping", "tracert", "ipconfig", "arp"], answer: 1 },
      { q: "¿Qué tipo de dirección IP se asigna manualmente a un dispositivo?", options: ["IP dinámica", "IP privada", "IP pública", "IP estática"], answer: 3 },
      { q: "¿Cuál es el tamaño de una dirección IPv4?", options: ["16 bits", "32 bits", "64 bits", "128 bits"], answer: 1 },
      { q: "¿Cuál es el tamaño de una dirección IPv6?", options: ["32 bits", "64 bits", "128 bits", "256 bits"], answer: 2 },
      { q: "¿Cuál de los siguientes protocolos es orientado a conexión?", options: ["UDP", "TCP", "IP", "ICMP"], answer: 1 },
      { q: "¿Cuál de los siguientes protocolos es sin conexión?", options: ["TCP", "UDP", "FTP", "HTTP"], answer: 1 },
      { q: "¿Qué protocolo de enrutamiento se utiliza principalmente en Internet entre sistemas autónomos?", options: ["RIP", "OSPF", "BGP", "ARP"], answer: 2 },
      { q: "¿Qué protocolo de enrutamiento utiliza el algoritmo de vector de distancia?", options: ["BGP", "OSPF", "RIP", "MPLS"], answer: 2 },
      { q: "¿Qué protocolo de enrutamiento utiliza el algoritmo de estado de enlace?", options: ["OSPF", "RIP", "BGP", "ARP"], answer: 0 },
      { q: "¿Qué es una subred?", options: ["Una red virtual sin direcciones IP", "Una división lógica de una red más grande", "Un protocolo de comunicación", "Un servidor de red"], answer: 1 },
      { q: "¿Qué función cumple la máscara de subred?", options: ["Cifrar paquetes", "Determinar la parte de red y host de una IP", "Aumentar la velocidad de red", "Convertir direcciones IP"], answer: 1 },
      { q: "¿Qué tecnología permite crear redes virtuales dentro de una red física?", options: ["VPN", "VLAN", "DHCP", "NAT"], answer: 1 },
      { q: "¿Cuál es la función principal de un firewall?", options: ["Aumentar el ancho de banda", "Traducir direcciones IP", "Filtrar el tráfico de red", "Asignar direcciones IP"], answer: 2 },
      { q: "¿Qué sistema detecta actividades sospechosas dentro de una red?", options: ["IDS", "DHCP", "DNS", "FTP"], answer: 0 },
      { q: "¿Qué tecnología permite establecer conexiones seguras a través de Internet?", options: ["VLAN", "VPN", "DHCP", "NAT"], answer: 1 },
      { q: "¿Qué tecnología permite distribuir el tráfico entre varios servidores?", options: ["NAT", "Balanceo de carga", "DHCP", "ARP"], answer: 1 },
      { q: "¿Qué tecnología permite controlar la red mediante software separando el plano de control del plano de datos?", options: ["NFV", "SDN", "MPLS", "VLAN"], answer: 1 },
    ],
  },
  "Tema 2.1": {
    title: "Tema 2.1 - Redes LAN",
    questions: [
      { q: "¿Cuál es la principal característica de una red LAN?", options: ["Cobertura global", "Alta latencia", "Área geográfica limitada", "Uso exclusivo de satélite"], answer: 2 },
      { q: "¿Qué elemento permite segmentar una red en múltiples redes lógicas?", options: ["Router", "Switch", "VLAN", "Firewall"], answer: 2 },
      { q: "¿Qué topología es la más utilizada actualmente en redes LAN?", options: ["Bus", "Anillo", "Estrella", "Malla completa"], answer: 2 },
      { q: "¿Qué dispositivo opera principalmente en capa 2 del modelo OSI?", options: ["Router", "Switch", "Firewall", "Servidor"], answer: 1 },
      { q: "¿Qué ventaja principal tienen las redes cableadas?", options: ["Mayor movilidad", "Mayor latencia", "Mayor estabilidad", "Menor seguridad"], answer: 2 },
      { q: "¿Qué protocolo se utilizaba en Ethernet tradicional para gestionar colisiones?", options: ["CSMA/CA", "Token Passing", "CSMA/CD", "ALOHA"], answer: 2 },
      { q: "¿Qué tecnología es típica de redes PAN?", options: ["Ethernet", "MPLS", "Bluetooth", "BGP"], answer: 2 },
      { q: "¿Qué red tiene un alcance de ciudad?", options: ["LAN", "WAN", "PAN", "MAN"], answer: 3 },
      { q: "¿Qué significa QoS?", options: ["Quality of Service", "Quantity of Signals", "Query of Systems", "Queue of Services"], answer: 0 },
      { q: "¿Qué problema resuelve el protocolo CSMA/CA?", options: ["Detectar colisiones", "Evitar colisiones", "Aumentar velocidad", "Reducir latencia"], answer: 1 },
      { q: "¿Cuál es una característica de WiFi frente a Ethernet?", options: ["Menor latencia", "Mayor estabilidad", "Mayor movilidad", "Mayor seguridad"], answer: 2 },
      { q: "¿Qué tecnología permite alimentar dispositivos a través del cable de red?", options: ["VLAN", "PoE", "NAT", "DNS"], answer: 1 },
      { q: "¿Qué tipo de red conecta dispositivos personales cercanos?", options: ["WAN", "LAN", "MAN", "PAN"], answer: 3 },
      { q: "¿Qué estándar define WiFi?", options: ["IEEE 802.3", "IEEE 802.11", "IEEE 802.1Q", "IEEE 802.15"], answer: 1 },
      { q: "¿Qué ocurre en una colisión de red?", options: ["Se mejora el rendimiento", "Se pierden datos", "Se aumenta el ancho de banda", "Se mejora la seguridad"], answer: 1 },
      { q: "¿Qué tecnología permite redes en malla en IoT?", options: ["Ethernet", "Zigbee", "MPLS", "FTP"], answer: 1 },
      { q: "¿Qué capa del modelo OSI trabaja con direcciones MAC?", options: ["Capa 1", "Capa 2", "Capa 3", "Capa 4"], answer: 1 },
      { q: "¿Qué es una VLAN?", options: ["Una red física", "Una red lógica", "Un protocolo", "Un dispositivo"], answer: 1 },
      { q: "¿Qué tipo de red es Internet?", options: ["LAN", "PAN", "WAN", "MAN"], answer: 2 },
      { q: "¿Qué dispositivo conecta diferentes redes?", options: ["Switch", "Router", "Hub", "Access Point"], answer: 1 },
      { q: "¿Qué problema presenta WiFi respecto a Ethernet?", options: ["Mayor velocidad", "Interferencias", "Mejor seguridad", "Menor coste"], answer: 1 },
      { q: "¿Qué modelo de seguridad moderno se utiliza en redes?", options: ["Perimetral clásico", "Zero Trust", "Firewall básico", "NAT"], answer: 1 },
      { q: "¿Qué arquitectura divide la red en acceso, distribución y núcleo?", options: ["Modelo plano", "Modelo jerárquico", "Modelo mesh", "Modelo cloud"], answer: 1 },
      { q: "¿Qué protocolo permite reservar el medio en WiFi?", options: ["ARP", "DNS", "RTS/CTS", "DHCP"], answer: 2 },
      { q: "¿Qué tecnología mejora WiFi en entornos con muchos dispositivos?", options: ["FTP", "OFDMA", "HTTP", "SMTP"], answer: 1 },
      { q: "¿Qué significa SDN?", options: ["Software Defined Network", "System Data Network", "Secure Data Node", "Signal Data Network"], answer: 0 },
      { q: "¿Qué tipo de topología ofrece mayor redundancia?", options: ["Bus", "Estrella", "Malla", "Anillo"], answer: 2 },
      { q: "¿Qué protocolo es determinístico?", options: ["CSMA/CD", "ALOHA", "Token Ring", "CSMA/CA"], answer: 2 },
      { q: "¿Qué red tiene menor latencia normalmente?", options: ["WAN", "MAN", "LAN", "Internet"], answer: 2 },
      { q: "¿Qué tecnología sustituye a los hubs para mejorar rendimiento?", options: ["Routers", "Switches", "Firewalls", "Access Points"], answer: 1 },
    ],
  },
  "Tema 2.2": {
    title: "Tema 2.2 - Redes Informáticas",
    questions: [
      { q: "¿Qué estándar define Ethernet?", options: ["IEEE 802.11", "IEEE 802.3", "IEEE 802.1", "IEEE 802.15"], answer: 1 },
      { q: "¿Qué velocidad ofrece 100BASE-TX?", options: ["10 Mbps", "100 Mbps", "1 Gbps", "10 Gbps"], answer: 1 },
      { q: "¿Qué técnica utiliza Ethernet para evitar colisiones en redes antiguas?", options: ["OFDMA", "CSMA/CD", "MIMO", "VLAN"], answer: 1 },
      { q: "¿Qué significa “full-duplex”?", options: ["Transmisión solo en una dirección", "Transmisión simultánea en ambas direcciones", "Uso de dos cables", "Comunicación inalámbrica"], answer: 1 },
      { q: "¿Cuál es la velocidad típica de Gigabit Ethernet?", options: ["100 Mbps", "1 Gbps", "10 Gbps", "400 Gbps"], answer: 1 },
      { q: "¿Qué tipo de cable se usa en 10BASE-T?", options: ["Fibra óptica", "Cable coaxial", "Par trenzado", "Cable HDMI"], answer: 2 },
      { q: "¿Cuál es la distancia máxima típica en Ethernet sobre cobre?", options: ["10 m", "50 m", "100 m", "500 m"], answer: 2 },
      { q: "¿Qué tecnología permite velocidades de 400 Gbps?", options: ["Fast Ethernet", "Gigabit Ethernet", "400GbE", "WiFi 6"], answer: 2 },
      { q: "¿Qué banda utiliza Bluetooth?", options: ["5 GHz", "2.4 GHz", "6 GHz", "900 MHz"], answer: 1 },
      { q: "¿Cuál es el alcance típico de Bluetooth Clase 2?", options: ["1 m", "10 m", "100 m", "1 km"], answer: 1 },
      { q: "¿Qué arquitectura utiliza Bluetooth?", options: ["Cliente-servidor", "Maestro-esclavo", "Peer-to-peer", "Cloud"], answer: 1 },
      { q: "¿Qué significa BLE?", options: ["Bluetooth Low Energy", "Basic Link Ethernet", "Binary Link Exchange", "Broadband Low Ethernet"], answer: 0 },
      { q: "¿Qué estándar corresponde a WiFi?", options: ["IEEE 802.3", "IEEE 802.11", "IEEE 802.15", "IEEE 802.16"], answer: 1 },
      { q: "¿Qué banda tiene mayor alcance pero más interferencias?", options: ["6 GHz", "5 GHz", "2.4 GHz", "60 GHz"], answer: 2 },
      { q: "¿Qué tecnología introduce MIMO?", options: ["802.11b", "802.11n", "802.11a", "802.11g"], answer: 1 },
      { q: "¿Qué mejora introduce WiFi 6?", options: ["Menor seguridad", "Mayor latencia", "Mejor eficiencia en entornos densos", "Menor velocidad"], answer: 2 },
      { q: "¿Qué técnica usa WiFi 6 para múltiples usuarios?", options: ["CSMA/CD", "OFDMA", "VLAN", "NAT"], answer: 1 },
      { q: "¿Qué es una red backbone?", options: ["Red doméstica", "Red inalámbrica", "Infraestructura principal de red", "Red Bluetooth"], answer: 2 },
      { q: "¿Qué topología tiene un único punto central?", options: ["Bus", "Anillo", "Estrella", "Malla"], answer: 2 },
      { q: "¿Qué problema tiene la topología bus?", options: ["Alto coste", "Baja velocidad", "Punto único de fallo", "Alta latencia"], answer: 2 },
      { q: "¿Qué capa conecta directamente a los usuarios?", options: ["Core", "Distribución", "Acceso", "Backbone"], answer: 2 },
      { q: "¿Qué tecnología permite múltiples señales en una fibra?", options: ["VLAN", "DWDM", "NAT", "DHCP"], answer: 1 },
      { q: "¿Qué significa QoS?", options: ["Quality of Service", "Quantity of Signal", "Quick Output System", "Queue of Servers"], answer: 0 },
      { q: "¿Qué permite una VLAN?", options: ["Aumentar velocidad", "Dividir la red lógicamente", "Conectar redes físicas", "Reducir latencia"], answer: 1 },
      { q: "¿Qué problema ocurre si no hay segmentación?", options: ["Mayor seguridad", "Menor coste", "Tráfico innecesario", "Mayor velocidad"], answer: 2 },
      { q: "¿Qué es latencia?", options: ["Cantidad de datos", "Tiempo de respuesta", "Tipo de cable", "Frecuencia"], answer: 1 },
      { q: "¿Qué herramienta se usa para monitorizar redes?", options: ["HTML", "SNMP", "CSS", "SQL"], answer: 1 },
      { q: "¿Qué tecnología reduce consumo en WiFi 6?", options: ["MIMO", "TWT", "VLAN", "NAT"], answer: 1 },
      { q: "¿Qué es un cuello de botella?", options: ["Alta velocidad", "Fallo de hardware", "Limitación de capacidad", "Red redundante"], answer: 2 },
      { q: "¿Qué tecnología es mejor para IoT de bajo consumo?", options: ["Ethernet", "WiFi", "Bluetooth BLE", "Fibra óptica"], answer: 2 },
    ],
  },
  "Tema 3.2": {
    title: "Tema 3.2 - Componentes del Cableado Estructurado",
    questions: [
      { q: "¿Qué elemento del cableado estructurado corresponde al espacio donde se ubican los equipos del usuario final?", options: ["Sala de equipos", "Área de trabajo", "Acometida de entrada", "Cableado vertical"], answer: 1 },
      { q: "¿Qué elementos forman parte del área de trabajo?", options: ["Servidores, firewalls y routers centrales", "Rosetas de conexión, latiguillos y adaptadores", "Conductos de entrada y arquetas", "SAIs, PDUs y sistemas de climatización"], answer: 1 },
      { q: "¿Cuál es la longitud máxima recomendada para los latiguillos del área de trabajo?", options: ["2 metros", "5 metros", "10 metros", "90 metros"], answer: 1 },
      { q: "¿Qué especificaciones deben seguir las rosetas de conexión?", options: ["OM3 u OM4", "T568A o T568B", "OS1 u OS2", "IEEE 802.3bt"], answer: 1 },
      { q: "¿Cuántas tomas por puesto de trabajo se recomiendan como mínimo?", options: ["1 toma", "2 tomas", "4 tomas", "6 tomas"], answer: 1 },
      { q: "¿Qué porcentaje adicional de puntos se recomienda contemplar para futuras ampliaciones en el área de trabajo?", options: ["10%", "20%", "35%", "50%"], answer: 1 },
      { q: "¿Cuál es la función principal del cableado horizontal?", options: ["Conectar edificios separados por largas distancias", "Conectar el área de trabajo con la sala de telecomunicaciones", "Interconectar operadores externos con la red interna", "Centralizar servidores y sistemas de almacenamiento"], answer: 1 },
      { q: "¿Cuál es la longitud máxima del cableado horizontal permanente?", options: ["50 metros", "70 metros", "90 metros", "120 metros"], answer: 2 },
      { q: "¿Qué se entiende por “canal de 100 metros”?", options: ["100 metros de fibra óptica entre edificios", "90 metros de cable permanente más 10 metros de latiguillos", "100 metros de cable eléctrico paralelo", "100 metros exclusivamente de cable backbone"], answer: 1 },
      { q: "¿Qué categoría se considera mínimo recomendable para nuevas instalaciones de cableado horizontal?", options: ["Categoría 5", "Categoría 5e", "Categoría 6A", "Categoría 3"], answer: 2 },
      { q: "¿Qué velocidad soporta Categoría 6A hasta 100 metros?", options: ["100 Mbps", "1 Gbps", "10GBASE-T", "40 Gbps siempre hasta 100 metros"], answer: 2 },
      { q: "¿Qué topología debe seguir el cableado horizontal?", options: ["Bus", "Anillo", "Estrella", "Malla completa"], answer: 2 },
      { q: "¿Qué tipo de cable es más económico y fácil de instalar en entornos estándar?", options: ["UTP", "S/FTP", "Fibra monomodo", "Fibra multimodo"], answer: 0 },
      { q: "¿Qué tipo de cable ofrece la máxima protección frente a interferencias externas e internas?", options: ["UTP", "F/UTP", "S/FTP", "Cable coaxial"], answer: 2 },
      { q: "¿Dónde se concentran elementos como patch panels, switches y routers de distribución?", options: ["Área de trabajo", "Sala de telecomunicaciones", "Punto de usuario", "Roseta de conexión"], answer: 1 },
      { q: "¿Cuál es una dimensión mínima recomendada para una sala de telecomunicaciones en plantas de hasta 1000 m²?", options: ["1x1 metros", "2x2 metros", "3x3 metros", "5x5 metros"], answer: 2 },
      { q: "¿Qué temperatura se recomienda para la sala de telecomunicaciones?", options: ["5-10°C", "10-15°C", "18-24°C", "30-40°C"], answer: 2 },
      { q: "¿Qué elemento proporciona alimentación de respaldo ante cortes eléctricos?", options: ["Patch panel", "SAI", "Roseta", "Latiguillo"], answer: 1 },
      { q: "¿Qué caracteriza a la sala de equipos frente a la sala de telecomunicaciones?", options: ["Tiene menos requisitos técnicos", "Solo contiene rosetas de conexión", "Centraliza sistemas críticos de toda la organización", "Se limita únicamente al cableado horizontal"], answer: 2 },
      { q: "¿Qué autonomía mínima se menciona para grupo electrógeno en instalaciones críticas?", options: ["12 horas", "24 horas", "48 horas", "72 horas"], answer: 3 },
      { q: "¿Qué es la acometida de entrada?", options: ["El lugar donde se conecta el usuario final", "El punto donde confluyen redes de proveedores externos con la red interna", "El cable que conecta el ordenador con la roseta", "El armario donde se guardan los latiguillos"], answer: 1 },
      { q: "¿Qué función cumple el punto de demarcación?", options: ["Separa voz y datos", "Delimita la frontera entre red interna y externa", "Ordena los latiguillos del rack", "Mide la pérdida de inserción"], answer: 1 },
      { q: "¿Qué medio es actualmente predominante para el backbone?", options: ["Cable coaxial", "Fibra óptica", "UTP categoría 3", "Cable telefónico convencional"], answer: 1 },
      { q: "¿Por qué se prefiere la fibra óptica en el backbone?", options: ["Porque es más fácil de terminar que el cobre", "Por su ancho de banda, distancia y resistencia a interferencias", "Porque no necesita transceptores", "Porque solo permite velocidades bajas"], answer: 1 },
      { q: "¿Qué tipo de fibra tiene un núcleo aproximado de 9 μm?", options: ["Fibra multimodo", "Fibra monomodo", "UTP", "F/UTP"], answer: 1 },
      { q: "¿Qué tipo de fibra es preferida para campus medianos y edificios corporativos por su relación coste-rendimiento?", options: ["Fibra multimodo OM3/OM4", "Fibra monomodo OS2 exclusivamente", "Cable coaxial", "Cable telefónico"], answer: 0 },
      { q: "¿Qué anchura estándar tienen los racks de telecomunicaciones?", options: ["10 pulgadas", "15 pulgadas", "19 pulgadas", "24 pulgadas"], answer: 2 },
      { q: "¿Cuánto mide una unidad de rack, denominada 1U?", options: ["22,25 mm", "44,45 mm", "60 mm", "100 mm"], answer: 1 },
      { q: "¿Cuál es la función principal de un patch panel?", options: ["Alimentar eléctricamente los switches", "Terminar cables permanentes y permitir conexiones flexibles mediante latiguillos", "Refrigerar los servidores", "Convertir señales ópticas en eléctricas"], answer: 1 },
      { q: "¿Qué sistema permite detectar cambios, desconexiones no autorizadas y parámetros ambientales en infraestructuras inteligentes?", options: ["Cableado coaxial tradicional", "Sistemas de infraestructura inteligente con sensores", "Bridas de plástico convencionales", "Rosetas sin etiquetado"], answer: 1 },
    ],
  },
};

function shuffleArray(array) {
  return [...array].sort(() => Math.random() - 0.5);
}

const styles = {
  page: {
    minHeight: "100vh",
    background: "#f4f6fb",
    color: "#172033",
    fontFamily: "system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
    padding: "24px",
  },
  container: {
    maxWidth: "900px",
    margin: "0 auto",
  },
  header: {
    textAlign: "center",
    marginBottom: "24px",
  },
  badge: {
    display: "inline-flex",
    alignItems: "center",
    gap: "8px",
    background: "white",
    border: "1px solid #e4e7ef",
    borderRadius: "999px",
    padding: "8px 14px",
    color: "#667085",
    fontSize: "14px",
    boxShadow: "0 4px 14px rgba(15, 23, 42, 0.06)",
  },
  title: {
    margin: "14px 0 6px",
    color: "#172033",
    fontSize: "36px",
    lineHeight: 1.1,
  },
  subtitle: {
    margin: 0,
    color: "#667085",
  },
  card: {
    background: "white",
    borderRadius: "24px",
    boxShadow: "0 12px 35px rgba(15, 23, 42, 0.08)",
    marginBottom: "18px",
    overflow: "hidden",
  },
  controls: {
    padding: "18px",
    display: "flex",
    flexWrap: "wrap",
    justifyContent: "space-between",
    gap: "12px",
    alignItems: "center",
  },
  button: {
    border: "0",
    background: "#172033",
    color: "white",
    borderRadius: "14px",
    padding: "10px 15px",
    cursor: "pointer",
    fontWeight: 700,
    display: "inline-flex",
    alignItems: "center",
    gap: "6px",
  },
  outlineButton: {
    border: "1px solid #d0d5dd",
    background: "white",
    color: "#172033",
    borderRadius: "14px",
    padding: "10px 15px",
    cursor: "pointer",
    fontWeight: 700,
    display: "inline-flex",
    alignItems: "center",
    gap: "6px",
  },
  disabledButton: {
    opacity: 0.45,
    cursor: "not-allowed",
  },
  select: {
    border: "1px solid #d0d5dd",
    borderRadius: "14px",
    padding: "10px 12px",
    background: "white",
    color: "#172033",
    fontWeight: 600,
  },
  progressOuter: {
    height: "8px",
    background: "#e4e7ef",
  },
  progressInner: {
    height: "8px",
    background: "#172033",
    transition: "width 0.25s ease",
  },
  content: {
    padding: "26px",
  },
  topRow: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "flex-start",
    gap: "16px",
    flexWrap: "wrap",
  },
  smallText: {
    color: "#667085",
    margin: 0,
    fontWeight: 600,
  },
  questionTitle: {
    margin: "4px 0 0",
    fontSize: "24px",
  },
  score: {
    background: "#f1f3f8",
    borderRadius: "14px",
    padding: "10px 14px",
    fontWeight: 800,
    display: "flex",
    alignItems: "center",
    gap: "8px",
  },
  question: {
    fontSize: "20px",
    color: "#172033",
    fontWeight: 700,
    lineHeight: 1.45,
    margin: "26px 0 18px",
  },
  options: {
    display: "grid",
    gap: "12px",
  },
  option: {
    width: "100%",
    textAlign: "left",
    background: "white",
    color: "#172033",
    border: "1px solid #d0d5dd",
    borderRadius: "18px",
    padding: "16px",
    cursor: "pointer",
    fontSize: "16px",
  },
  optionContent: {
    display: "flex",
    gap: "12px",
    alignItems: "flex-start",
  },
  letter: {
    width: "30px",
    height: "30px",
    borderRadius: "999px",
    background: "#eef1f6",
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    fontWeight: 900,
    flexShrink: 0,
  },
  feedback: {
    borderRadius: "18px",
    padding: "16px",
    marginTop: "18px",
    display: "flex",
    gap: "12px",
    alignItems: "flex-start",
  },
  bottomRow: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    gap: "12px",
    flexWrap: "wrap",
    marginTop: "22px",
  },
  result: {
    textAlign: "center",
    padding: "26px",
  },
};

export default function App() {
  const [selectedExam, setSelectedExam] = useState("Tema 1.2");
  const [mode, setMode] = useState("ordered");
  const [roundId, setRoundId] = useState(0);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState(null);
  const [answered, setAnswered] = useState(false);
  const [results, setResults] = useState({});

  const questions = useMemo(() => {
    const base = exams[selectedExam].questions.map((question, index) => ({ ...question, originalIndex: index }));
    return mode === "random" ? shuffleArray(base) : base;
  }, [selectedExam, mode, roundId]);

  const current = questions[currentIndex];
  const totalAnswered = Object.keys(results).length;
  const correctCount = Object.values(results).filter(Boolean).length;
  const progress = Math.round((totalAnswered / questions.length) * 100);
  const isCorrect = answered && selectedOption === current.answer;
  const letters = ["A", "B", "C", "D"];

  const reset = () => {
    setResults({});
    setCurrentIndex(0);
    setSelectedOption(null);
    setAnswered(false);
    setRoundId((id) => id + 1);
  };

  const changeExam = (exam) => {
    setSelectedExam(exam);
    setResults({});
    setCurrentIndex(0);
    setSelectedOption(null);
    setAnswered(false);
    setRoundId((id) => id + 1);
  };

  const checkAnswer = () => {
    if (selectedOption === null) return;
    setAnswered(true);
    setResults((prev) => ({ ...prev, [current.originalIndex]: selectedOption === current.answer }));
  };

  const nextQuestion = () => {
    if (currentIndex < questions.length - 1) {
      setCurrentIndex((index) => index + 1);
      setSelectedOption(null);
      setAnswered(false);
    }
  };

  const previousQuestion = () => {
    if (currentIndex > 0) {
      setCurrentIndex((index) => index - 1);
      setSelectedOption(null);
      setAnswered(false);
    }
  };

  return (
    <main style={styles.page}>
      <div style={styles.container}>
        <header style={styles.header}>
          <div style={styles.badge}>
            <BookOpen size={16} /> App de práctica - Redes
          </div>
          <h1 style={styles.title}>Examen tipo test interactivo</h1>
          <p style={styles.subtitle}>Responde cada pregunta y comprueba al momento si has acertado.</p>
        </header>

        <section style={styles.card}>
          <div style={styles.controls}>
            <div style={{ display: "flex", gap: "8px", flexWrap: "wrap" }}>
              {Object.keys(exams).map((exam) => (
                <button
                  key={exam}
                  style={selectedExam === exam ? styles.button : styles.outlineButton}
                  onClick={() => changeExam(exam)}
                >
                  {exam}
                </button>
              ))}
            </div>

            <select
              style={styles.select}
              value={mode}
              onChange={(event) => {
                setMode(event.target.value);
                reset();
              }}
            >
              <option value="ordered">Orden original</option>
              <option value="random">Preguntas aleatorias</option>
            </select>
          </div>
        </section>

        <section style={styles.card}>
          <div style={styles.progressOuter}>
            <div style={{ ...styles.progressInner, width: `${progress}%` }} />
          </div>

          <div style={styles.content}>
            <div style={styles.topRow}>
              <div>
                <p style={styles.smallText}>{exams[selectedExam].title}</p>
                <h2 style={styles.questionTitle}>Pregunta {currentIndex + 1} de {questions.length}</h2>
              </div>

              <div style={styles.score}>
                <Trophy size={17} /> {correctCount}/{totalAnswered || 0} aciertos
              </div>
            </div>

            <p style={styles.question}>{current.q}</p>

            <div style={styles.options}>
              {current.options.map((option, index) => {
                const selected = selectedOption === index;
                const correct = answered && index === current.answer;
                const wrong = answered && selected && index !== current.answer;

                let optionStyle = { ...styles.option };
                if (selected && !answered) optionStyle = { ...optionStyle, border: "2px solid #172033", background: "#f8fafc" };
                if (correct) optionStyle = { ...optionStyle, border: "2px solid #16a34a", background: "#ecfdf3" };
                if (wrong) optionStyle = { ...optionStyle, border: "2px solid #dc2626", background: "#fef2f2" };
                if (answered) optionStyle = { ...optionStyle, cursor: "not-allowed" };

                return (
                  <button
                    key={option}
                    disabled={answered}
                    onClick={() => setSelectedOption(index)}
                    style={optionStyle}
                  >
                    <span style={styles.optionContent}>
                      <span style={styles.letter}>{letters[index]}</span>
                      <span>{option}</span>
                    </span>
                  </button>
                );
              })}
            </div>

            {answered && (
              <div
                style={{
                  ...styles.feedback,
                  background: isCorrect ? "#ecfdf3" : "#fef2f2",
                  color: isCorrect ? "#166534" : "#991b1b",
                }}
              >
                {isCorrect ? <CheckCircle2 /> : <XCircle />}
                <div>
                  <strong>{isCorrect ? "¡Correcto!" : "No era esa."}</strong>
                  {!isCorrect && (
                    <p style={{ margin: "6px 0 0" }}>
                      La respuesta correcta es {letters[current.answer]}) {current.options[current.answer]}.
                    </p>
                  )}
                </div>
              </div>
            )}

            <div style={styles.bottomRow}>
              <div style={{ display: "flex", gap: "8px", flexWrap: "wrap" }}>
                <button
                  style={{ ...styles.outlineButton, ...(currentIndex === 0 ? styles.disabledButton : {}) }}
                  onClick={previousQuestion}
                  disabled={currentIndex === 0}
                >
                  <ArrowLeft size={16} /> Anterior
                </button>

                <button style={styles.outlineButton} onClick={reset}>
                  <RotateCcw size={16} /> Reiniciar
                </button>
              </div>

              {!answered ? (
                <button
                  style={{ ...styles.button, ...(selectedOption === null ? styles.disabledButton : {}) }}
                  onClick={checkAnswer}
                  disabled={selectedOption === null}
                >
                  Comprobar respuesta
                </button>
              ) : (
                <button
                  style={{ ...styles.button, ...(currentIndex === questions.length - 1 ? styles.disabledButton : {}) }}
                  onClick={nextQuestion}
                  disabled={currentIndex === questions.length - 1}
                >
                  Siguiente <ArrowRight size={16} />
                </button>
              )}
            </div>
          </div>
        </section>

        {totalAnswered === questions.length && (
          <section style={styles.card}>
            <div style={styles.result}>
              <h2>Resultado final</h2>
              <p>Has acertado {correctCount} de {questions.length} preguntas.</p>
              <p>Porcentaje: {Math.round((correctCount / questions.length) * 100)}%</p>
              <button style={styles.button} onClick={reset}>Volver a practicar</button>
            </div>
          </section>
        )}
      </div>
    </main>
  );
}
