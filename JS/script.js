// CARGAR LOS PREMIOS DISPONIBLES
const catalogoPremios = [
    "Pantalla Smart TV",
    "Refrigerador",
    "Lavadora",
    "Microondas",
    "Freidora de aire",
    "Bocina portátil",
    "Vale de despensa",
    "Ventilador"
];

const premioInputEl = document.getElementById("premioInput");
const listaPremiosSugeridos = document.getElementById("listaPremiosSugeridos");

let indicePremioActivo = -1;
let sugerenciasActuales = [];

function actualizarResaltadoPremios() {
    if (!listaPremiosSugeridos) return;
    const items = listaPremiosSugeridos.querySelectorAll("li");
    items.forEach((li, idx) => {
        const esActivo = idx === indicePremioActivo;
        li.classList.toggle("activa", esActivo);
        if (esActivo) {
            li.scrollIntoView({ block: "nearest" });
        }
    });
}

function seleccionarPremio(premio) {
    if (!premioInputEl || !listaPremiosSugeridos) return;
    premioInputEl.value = premio;
    indicePremioActivo = -1;
    listaPremiosSugeridos.classList.remove("visible");
}

function mostrarSugerenciasPremios(filtro = "") {
    if (!listaPremiosSugeridos) return;
    const texto = filtro.trim().toLowerCase();
    sugerenciasActuales = catalogoPremios.filter(p =>
        p.toLowerCase().includes(texto)
    );
    indicePremioActivo = -1;

    listaPremiosSugeridos.innerHTML = "";

    if (sugerenciasActuales.length === 0) {
        listaPremiosSugeridos.classList.remove("visible");
        return;
    }

    sugerenciasActuales.forEach((premio, idx) => {
        const li = document.createElement("li");
        li.textContent = premio;
        li.addEventListener("mouseenter", () => {
            indicePremioActivo = idx;
            actualizarResaltadoPremios();
        });
        li.addEventListener("mousedown", (e) => {
            e.preventDefault(); // Evita que el input pierda el foco antes de asignar el valor
            seleccionarPremio(premio);
        });
        listaPremiosSugeridos.appendChild(li);
    });

    listaPremiosSugeridos.classList.add("visible");
}

if (premioInputEl && listaPremiosSugeridos) {
    premioInputEl.addEventListener("focus", () => mostrarSugerenciasPremios(premioInputEl.value));
    premioInputEl.addEventListener("input", () => mostrarSugerenciasPremios(premioInputEl.value));

    premioInputEl.addEventListener("keydown", (e) => {
        const menuVisible = listaPremiosSugeridos.classList.contains("visible");

        if (e.key === "ArrowDown") {
            if (!menuVisible) {
                mostrarSugerenciasPremios(premioInputEl.value);
            }
            if (sugerenciasActuales.length > 0) {
                e.preventDefault();
                indicePremioActivo = (indicePremioActivo + 1) % sugerenciasActuales.length;
                actualizarResaltadoPremios();
            }
            return;
        }

        if (e.key === "ArrowUp") {
            if (menuVisible && sugerenciasActuales.length > 0) {
                e.preventDefault();
                indicePremioActivo =
                    (indicePremioActivo - 1 + sugerenciasActuales.length) % sugerenciasActuales.length;
                actualizarResaltadoPremios();
            }
            return;
        }

        if ((e.key === "Enter" || e.key === "Tab") && menuVisible && indicePremioActivo >= 0) {
            const elegido = sugerenciasActuales[indicePremioActivo];
            if (elegido) {
                e.preventDefault();
                e.stopPropagation(); // Evita que Enter dispare girar() al confirmar la opción
                seleccionarPremio(elegido);
            }
            return;
        }

        if (e.key === "Escape" && menuVisible) {
            indicePremioActivo = -1;
            listaPremiosSugeridos.classList.remove("visible");
        }
    });

    premioInputEl.addEventListener("blur", () => {
        setTimeout(() => {
            indicePremioActivo = -1;
            listaPremiosSugeridos.classList.remove("visible");
        }, 150);
    });
}

// Obtener referencia al elemento HTML donde se mostrarán los ganadores
const listaGanadoresHTML = document.getElementById("listaGanadores");

// Lista de colaboradores con su fecha de ingreso
const colaboradores = [
    { nombre: "VELAZQUEZ OSUNA LILIA ARMIDA", ingreso: "2025-12-30" },
    { nombre: "RODRIGUEZ CAMARILLO ELISEO", ingreso: "2005-09-26" }, // Elegible
    { nombre: "RIVERA RODRIGUEZ J. GUADALUPE", ingreso: "2026-05-02" },
    { nombre: "RODRIGUEZ GUTIERREZ MONICA", ingreso: "2006-07-16" }, // Elegible
    { nombre: "HERNANDEZ MORALES FRANCISCO EDUARDO", ingreso: "2026-04-01" },
    { nombre: "VALTIERRA VILLAFAÑA SILVIA LUZ", ingreso: "2009-09-16" }, // Elegible
    { nombre: "RAMOS LOPEZ PABLA", ingreso: "2026-01-16" },
    { nombre: "REYES LOPEZ SANDRA GUADALUPE", ingreso: "2026-01-16" },
    { nombre: "AYALA MEJIA ELVIRA", ingreso: "2025-12-30" },
    { nombre: "MEDINA SERRANO VICTOR MANUEL", ingreso: "2025-12-30" },
    { nombre: "CHAVEZ MARTINEZ GERARDO", ingreso: "2025-07-28" },
    { nombre: "MOSQUEDA VAZQUEZ ALEJANDRA", ingreso: "2024-12-16" },
    { nombre: "VILLEDA VILLANUEVA LILIANA", ingreso: "2011-04-16" },
    { nombre: "RAZO GARCIA JESUS MIGUEL", ingreso: "2011-06-16" },
    { nombre: "RAMIREZ FLORES GABRIELA", ingreso: "2012-02-01" },
    { nombre: "YAÑEZ MUÑOZ LAURA", ingreso: "2012-05-16" },
    { nombre: "PEREZ ESCOBEDO LUZ ELENA", ingreso: "2012-08-01" },
    { nombre: "CABRERA FORTANEL DAVID", ingreso: "2013-03-16" },
    { nombre: "VILLA CARRANZA MARIBEL", ingreso: "2013-10-01" },
    { nombre: "SALINAS HERRERA ALFREDO", ingreso: "2025-12-30" },
    { nombre: "PEREZ CARDONA JUAN ALBERTO", ingreso: "2014-05-16" },
    { nombre: "VARGAS MONTERO HUMBERTO", ingreso: "2014-07-01" },
    { nombre: "HERNANDEZ GUZMAN HECTOR", ingreso: "2014-07-16" },
    { nombre: "ZAVALA ESCALERA JUAN LUIS", ingreso: "2025-12-30" },
    { nombre: "PACHECO CERVANTES LESLIE", ingreso: "2014-12-16" },
    { nombre: "DE LA PAZ ESPINOZA BRENDA IRENE", ingreso: "2014-12-16" },
    { nombre: "CAMPOS RODRIGUEZ ARTURO", ingreso: "2025-12-30" },
    { nombre: "ARMENTA HERNANDEZ VIRGINIA", ingreso: "2014-12-16" },
    { nombre: "PEÑA PAZ CARLOS ALBERTO", ingreso: "2015-05-01" },
    { nombre: "SANCHEZ GUTIERREZ ANTONIO", ingreso: "2025-12-30" },
    { nombre: "DIAZ SANDOVAL MARCELA", ingreso: "2015-08-17" },
    { nombre: "REYES UGALDE CENDY DENISSE", ingreso: "2025-12-30" },
    { nombre: "MEDRANO JIMENEZ LAURA CRISTINA", ingreso: "2015-10-01" },
    { nombre: "MURILLO RODRIGUEZ MARIA TERESA", ingreso: "2025-12-30" },
    { nombre: "MARTINEZ ORTIZ GERARDO DE JESUS", ingreso: "2025-12-30" },
    { nombre: "PEREZ MARTINEZ MIGUEL ANGEL", ingreso: "2025-12-30" },
    { nombre: "YEPEZ RAMIREZ JAVIER", ingreso: "2025-12-30" },
    { nombre: "GUTIERREZ ARREGUIN ERIKA ELIZABETH", ingreso: "2025-12-30" },
    { nombre: "LIEVANO SOBERANES JOSUE", ingreso: "2025-12-30" },
    { nombre: "MEDINA FLORES ANDREA DEL CARMEN", ingreso: "2025-12-30" },
    { nombre: "GUTIERREZ REA MERARDO", ingreso: "2025-12-30" },
    { nombre: "JAUREGUI ZAVALA PABLO ANDRES", ingreso: "2025-12-30" },
    { nombre: "RODRIGUEZ ORTIZ GUADALUPE ELIZABETH", ingreso: "2025-12-30" },
    { nombre: "GARCIA LEON MARIA DE LOS ANGELES", ingreso: "2025-12-30" },
    { nombre: "REYES CAMARILLO ANA CRISTINA", ingreso: "2025-12-30" },
    { nombre: "MARIN PARRA OSCAR CUTBERTO", ingreso: "2025-12-30" },
    { nombre: "AMAYA GUERRERO VIRIDIANA DELFINA", ingreso: "2025-12-30" },
    { nombre: "CRUZ RIVERA CRUZ ANGEL", ingreso: "2025-12-30" },
    { nombre: "SAMANO GUTIERREZ PATRICIA GUADALUPE", ingreso: "2025-12-30" },
    { nombre: "CASTILLO FLORES JOCELYN ESTEFANIA", ingreso: "2025-12-30" },
    { nombre: "SALAS SANCHEZ DIANA NAYELI", ingreso: "2025-12-30" },
    { nombre: "GARCIA ANGUIANO JOHAN JARED", ingreso: "2025-12-30" },
    { nombre: "QUEZADA DE LA CRUZ LUIS JAVIER", ingreso: "2025-12-30" },
    { nombre: "MEDRANO RAMIREZ CLARISSA MARCELA", ingreso: "2025-12-30" },
    { nombre: "BOLAÑOS CORONA FRIDA ESTHEFANIA", ingreso: "2025-12-30" },
    { nombre: "SORIANO MARTINEZ ERIK", ingreso: "2025-12-30" },
    { nombre: "COTAYA MOGUEL GUSTAVO EDUARDO", ingreso: "2025-12-30" },
    { nombre: "LEON VILLASEÑOR ISAAC FERNANDO", ingreso: "2025-12-30" },
    { nombre: "GUERRERO TOVAR JESSICA PATRICIA", ingreso: "2025-12-30" },
    { nombre: "ZAMARRIPA MERCADO GABRIELA EDITH", ingreso: "2025-12-30" },
    { nombre: "MACIAS OBLEA ALONDRA SAMANTHA", ingreso: "2025-12-30" },
    { nombre: "TOVAR ZAMAYOA JOSE RICARDO", ingreso: "2025-12-30" },
    { nombre: "SERVIN CRUZ DIEGO ALEJANDRO", ingreso: "2025-12-30" },
    { nombre: "ROJAS NIETO CECILIA", ingreso: "2025-12-30" },
    { nombre: "CANO VENTURA ARMANDO", ingreso: "2025-12-30" },
    { nombre: "RAMIREZ RAZO REY DAVID", ingreso: "2025-12-30" },
    { nombre: "AMEZCUA RAMOS EDUARDO SAMUEL", ingreso: "2025-12-30" },
    { nombre: "AGUILERA GOMEZ JULIO ALFONSO", ingreso: "2025-12-30" },
    { nombre: "HERNANDEZ RODRIGUEZ MARIA GUADALUPE", ingreso: "2025-12-30" },
    { nombre: "DE LA RIVA SALAS MARIA DE LOURDES", ingreso: "2025-12-30" },
    { nombre: "FUENTES SAAVEDRA FRANCISCO JAVIER", ingreso: "2025-12-30" },
    { nombre: "PEREZ ABOYTES ALEJANDRO", ingreso: "2025-12-30" },
    { nombre: "GONZALEZ MARTINEZ TERESA DE JESUS", ingreso: "2025-12-30" },
    { nombre: "ARROYO GUEVARA JUAN ADRIAN", ingreso: "2025-12-30" },
    { nombre: "GOMEZ MOZQUEDA PATRICIA", ingreso: "2025-12-30" },
    { nombre: "ACOSTA QUEZADA ARMANDO", ingreso: "2025-12-30" },
    { nombre: "RAMOS AGUIRRE MA. TERESA", ingreso: "2025-12-30" },
    { nombre: "GOMEZ CAUDILLO MA. JESUS", ingreso: "2025-12-30" },
    { nombre: "PEREZ AGUILERA JUAN GABRIEL", ingreso: "2025-12-30" },
    { nombre: "ELICEA LOPEZ ISMAEL", ingreso: "2025-12-30" },
    { nombre: "ESCOTO CAPETILLO MARCO ALONSO", ingreso: "2016-04-16" },
    { nombre: "BARROSO RIOS SABINA LIZBETH", ingreso: "2016-09-01" },
    { nombre: "CORTES ABARCA LUZ ELENA", ingreso: "2016-11-16" },
    { nombre: "RAMIREZ GAONA MARIA TERESA", ingreso: "2016-12-01" },
    { nombre: "OBRAJERO AGUILAR JOSE ALFREDO", ingreso: "2017-02-01" },
    { nombre: "ARENAS ARREDONDO PATRICIA", ingreso: "2017-06-16" },
    { nombre: "MARTINEZ VARGAS FRANCISCO JAVIER", ingreso: "2017-07-22" },
    { nombre: "SANTANA JIMENEZ ANA MADAHI", ingreso: "2025-12-30" },
    { nombre: "RODRIGUEZ CASTILLO PATRICIA", ingreso: "2017-08-24" },
    { nombre: "LOPEZ BOLAÑOS VALENTE", ingreso: "2017-12-01" },
    { nombre: "GONZALEZ LOYOLA MARIA LORENA", ingreso: "2018-01-08" },
    { nombre: "CAMPOS LUNA MA. TERESA", ingreso: "2018-01-11" },
    { nombre: "MORA GARCIA ANA LILIA", ingreso: "2018-02-28" },
    { nombre: "NUÑEZ CASTILLO MARCO ANTONIO", ingreso: "2025-12-30" },
    { nombre: "CASTRO MORALES JULIO CESAR", ingreso: "2025-12-30" },
    { nombre: "GOMEZ MEDELLIN HILDA MIRIDIA", ingreso: "2018-04-16" },
    { nombre: "CASTAÑEDA PIÑON GIBRAN", ingreso: "2018-05-14" },
    { nombre: "CASTILLO CALVILLO MARTHA RAQUEL", ingreso: "2018-11-01" },
    { nombre: "TORRES PRADO MANUEL", ingreso: "2019-06-16" },
    { nombre: "GONZALEZ GONZALEZ RAUL", ingreso: "2019-07-29" },
    { nombre: "ALCALA DUARTE SERGIO", ingreso: "2025-12-30" },
    { nombre: "RODRIGUEZ HERNANDEZ GUADALUPE", ingreso: "2019-10-01" },
    { nombre: "PATLAN LOPEZ FRANCISCO JAVIER", ingreso: "2019-10-01" },
    { nombre: "GOMEZ GARCIA MAXIMINO", ingreso: "2019-10-18" },
    { nombre: "VIVEROS MARTINEZ ISRAEL", ingreso: "2019-11-16" },
    { nombre: "PRADO BARRON MARTIN", ingreso: "2019-12-03" },
    { nombre: "GARCIA LOPEZ FRANCISCO JAVIER", ingreso: "2020-02-04" },
    { nombre: "RAMIREZ SOLANO ILSE ELENA", ingreso: "2020-02-11" },
    { nombre: "QUIROZ HERNANDEZ DANIELA", ingreso: "2020-03-02" },
    { nombre: "CANO PADILLA MARIA TERESA", ingreso: "2020-03-12" },
    { nombre: "RODRIGUEZ RODRIGUEZ DIANA MARLENE", ingreso: "2025-12-30" },
    { nombre: "MORALES GOMEZ CHRISTIAN ADRIAN", ingreso: "2025-12-30" },
    { nombre: "GARCIA MUÑIZ NANCY ALEJANDRA", ingreso: "2020-08-07" },
    { nombre: "BAÑUELOS SIERRA ALMA JOSEFINA", ingreso: "2025-12-30" },
    { nombre: "DONJUAN SANCHEZ MARISOL", ingreso: "2020-10-06" },
    { nombre: "IBARRA FLORIDO CLAUDIA ALEJANDRA", ingreso: "2021-01-11" },
    { nombre: "HERNANDEZ GALINDO MARIA DE JESUS", ingreso: "2021-01-25" },
    { nombre: "AGUILAR ARREOLA HECTOR MOISES", ingreso: "2021-02-02" },
    { nombre: "CENTENO NAVA MARIA LETICIA", ingreso: "2021-07-12" },
    { nombre: "GONZALEZ CARDIEL MA. DE LOS ANGELES", ingreso: "2021-07-19" },
    { nombre: "REGALADO JURADO VICTOR HUGO", ingreso: "2021-08-02" },
    { nombre: "AYALA ACOSTA ARACELI", ingreso: "2021-08-24" },
    { nombre: "VIDALES SANDOVAL VICTOR MANUEL", ingreso: "2021-09-09" },
    { nombre: "PONCE DURON GABRIELA", ingreso: "2021-11-05" },
    { nombre: "VILLEGAS GARCIA CESAR EMMANUEL", ingreso: "2025-12-30" },
    { nombre: "HERNANDEZ PADILLA KARLA MONICA", ingreso: "2021-12-13" },
    { nombre: "GARCIA MIRELES CARLOS FERNANDO", ingreso: "2022-01-19" },
    { nombre: "GALLARDO SOSA JUAN ALFONSO", ingreso: "2022-01-21" },
    { nombre: "ORIGEL DIAZ NANCY LIZBETH", ingreso: "2022-02-01" },
    { nombre: "RODRIGUEZ MORENO VERONICA", ingreso: "2022-02-04" },
    { nombre: "QUINTANA GAONA MIRIAM PAMELA", ingreso: "2022-03-07" },
    { nombre: "RICO ROCHA JUAN RAMON", ingreso: "2022-04-28" },
    { nombre: "RAMIREZ MARTINEZ JOSE IVAN", ingreso: "2022-05-23" },
    { nombre: "ARELLANO TORRES KARLA ADRIANA", ingreso: "2022-06-04" },
    { nombre: "PEREZ GONZALEZ JACQUELINE SARAI", ingreso: "2022-06-04" },
    { nombre: "GUTIERREZ PEREZ ROBERTO EVAIR", ingreso: "2022-07-05" },
    { nombre: "SANCHEZ RAMOS JENNIFER BERENICE", ingreso: "2022-08-20" },
    { nombre: "BRAVO ZUÑIGA RAMIRO", ingreso: "2022-09-17" },
    { nombre: "LOPEZ ARANA BLANCA ESTELA", ingreso: "2022-10-26" },
    { nombre: "HERNANDEZ MENDOZA FRANCISCO JAVIER", ingreso: "2022-11-01" },
    { nombre: "BERMUDEZ RAMIREZ JESSICA", ingreso: "2022-11-28" },
    { nombre: "FRAUSTO PEREZ SALVADOR", ingreso: "2025-12-30" },
    { nombre: "GONZALEZ SARABIA PEDRO FABIAN", ingreso: "2023-01-05" },
    { nombre: "NEGRETE SANDOVAL CLAUDIA LORENA", ingreso: "2023-02-01" },
    { nombre: "RODRIGUEZ HUERTA DANIA NICOLLE", ingreso: "2023-03-14" },
    { nombre: "LOPEZ VALLEJO DORA SANJUANA", ingreso: "2023-03-27" },
    { nombre: "FRIAS VILLANUEVA JOSE AMADO", ingreso: "2025-12-30" },
    { nombre: "GUERRERO GASCA MIGUEL ANGEL", ingreso: "2025-12-30" },
    { nombre: "GOMEZ BECERRA GRACIELA", ingreso: "2024-10-01" },
    { nombre: "MEDINA GUTIERREZ MARIA DEL CARMEN", ingreso: "2024-10-01" },
    { nombre: "TEJEDA ONTIVEROS PABLO FRANCISCO", ingreso: "2024-10-01" },
    { nombre: "MEJIA OTERO ERIKA YADHIRA", ingreso: "2024-10-07" },
    { nombre: "PARRA SEGOVIANO ALEJANDRA RUBI", ingreso: "2024-10-11" },
    { nombre: "BARRIOS OLMOS PEDRO DANIEL", ingreso: "2024-10-21" },
    { nombre: "PEREZ GARCIA J GUADALUPE", ingreso: "2025-12-30" },
    { nombre: "GOMEZ CARRILLO MIGUEL ANGEL", ingreso: "1993-11-08" },
    { nombre: "MORALES LOPEZ FRANCISCO JAVIER", ingreso: "1996-02-08" },
    { nombre: "LOPEZ CAMARILLO SANTIAGO", ingreso: "1996-06-01" },
    { nombre: "GRANADOS RENTERIA MIGUEL ANGEL", ingreso: "1999-11-01" },
    { nombre: "ALFARO LEDESMA MA. DEL CARMEN", ingreso: "2000-07-17" },
    { nombre: "PALMA ZEPEDA J. GUADALUPE", ingreso: "2005-04-16" },
    { nombre: "TRUJILLO ZAVALA HUGO ENRIQUE", ingreso: "2024-10-21" },
    { nombre: "LEON VALERIO JOHANA NICOLE", ingreso: "2024-11-04" },
    { nombre: "ESCAMILLA CABRERA JOSUE JOSAFAT", ingreso: "2024-11-25" },
    { nombre: "ZAVALA SANCHEZ ANGEL EMMANUEL", ingreso: "2024-11-28" },
    { nombre: "MONTAÑEZ ARANDA JOSE ANTONIO", ingreso: "2024-12-16" },
    { nombre: "MANZANO VEGA MARTHA PATRICIA", ingreso: "2025-01-13" },
    { nombre: "CASTAÑON VILLANUEVA JOSE MANUEL ANDRES", ingreso: "2025-01-16" },
    { nombre: "LEON MANDUJANO CAMILA LISETH", ingreso: "2025-01-20" },
    { nombre: "ZAPATA MARTINEZ LUIS ARMANDO", ingreso: "2025-01-30" },
    { nombre: "ROJAS MEJIA BRANDON ALEJANDRO", ingreso: "2025-02-04" },
    { nombre: "ESCOBAR PEREZ AZUL DARIANA", ingreso: "2025-02-08" },
    { nombre: "LOPEZ CARDENAS CINTHIA VIRIDIANA", ingreso: "2025-12-30" },
    { nombre: "RODRIGUEZ PEÑA J. INES", ingreso: "2025-02-24" },
    { nombre: "MARTINEZ RUVALCABA BENJAMIN", ingreso: "2025-03-03" },
    { nombre: "ALFARO GONZALEZ FERNANDO JESUS", ingreso: "2025-03-07" },
    { nombre: "BAUTISTA HERNANDEZ JESUS ADRIAN", ingreso: "2025-03-07" },
    { nombre: "CASTRO GOMEZ PALOMA CITLALI", ingreso: "2025-03-24" },
    { nombre: "LOPEZ BANDA ALFREDO DE JESUS", ingreso: "2023-04-10" },
    { nombre: "CRUZ MARTINEZ ARMANDO", ingreso: "2023-04-15" },
    { nombre: "TENORIO PEREZ JOSE RICARDO", ingreso: "2023-05-02" },
    { nombre: "BARBOSA HERNANDEZ JOSE MANUEL", ingreso: "2025-12-30" },
    { nombre: "MIRELES VAZQUEZ SISSI", ingreso: "2025-12-30" },
    { nombre: "LOPEZ ZAMORA ANGEL JOSUE", ingreso: "2023-06-19" },
    { nombre: "JUAREZ MANCERA BERNARDO", ingreso: "2023-06-26" },
    { nombre: "MENDEZ MARCELO OSCAR", ingreso: "2025-12-25" },
    { nombre: "VAZQUEZ MARES MARIA FERNANDA", ingreso: "2025-12-30" },
    { nombre: "ARAUJO AVIÑA JORGE ANDRES", ingreso: "2025-12-30" },
    { nombre: "VELAZQUEZ TORRES NORMA JUDITH", ingreso: "2023-09-16" },
    { nombre: "PEÑA ORTIZ FRANCISCO JAVIER", ingreso: "2023-09-20" },
    { nombre: "BRAVO VILLA MAURICIO", ingreso: "2023-09-22" },
    { nombre: "DIAZ ROBLEDO FELIX GERARDO", ingreso: "2023-09-25" },
    { nombre: "SERRANO GONZALEZ FRANCISCO JAVIER", ingreso: "2023-10-17" },
    { nombre: "ARAUJO AVIÑA LUIS ALFREDO", ingreso: "2025-12-30" },
    { nombre: "MARTINEZ FRANCO CANDIDO ADALBERTO", ingreso: "2023-11-14" },
    { nombre: "PRADO CAMACHO CLAUDIA EDITH", ingreso: "2025-12-30" },
    { nombre: "MANCERA PERALES DANIELA YAZMIN", ingreso: "2023-12-22" },
    { nombre: "MEDINA LOPEZ GABRIELA", ingreso: "2024-01-01" },
    { nombre: "FLORES RAMOS ROBERTO ANGEL", ingreso: "2024-01-15" },
    { nombre: "LARA MORALES PAOLA ALEJANDRA", ingreso: "2024-01-16" },
    { nombre: "VELA BRAVO MIGUEL ANGEL", ingreso: "2024-01-26" },
    { nombre: "FLORES BECERRIL GUSTAVO", ingreso: "2024-02-01" },
    { nombre: "TORRES ARROYO MARIA VIRIDIANA", ingreso: "2024-02-07" },
    { nombre: "MORENO JUAREZ JUAN", ingreso: "2025-12-30" },
    { nombre: "VARGAS MARTINEZ EMMANUEL", ingreso: "2024-04-19" },
    { nombre: "FLORES FLORES MARIA FERNANDA", ingreso: "2024-04-23" },
    { nombre: "CAMPOS  ALEJANDRO", ingreso: "2024-04-23" },
    { nombre: "ALVARADO RODRIGUEZ BERENICE", ingreso: "2024-05-16" },
    { nombre: "PEREZ MARTINEZ DANIEL", ingreso: "2024-05-21" },
    { nombre: "URIBE AMBRIZ MA LUISA", ingreso: "2024-05-21" },
    { nombre: "GASPAR OLMOS MARIO ALBERTO", ingreso: "2024-05-22" },
    { nombre: "HERNANDEZ TERAN JUAN LUIS", ingreso: "2024-06-03" },
    { nombre: "JASSO GAVIA EDGAR DE JESUS", ingreso: "2024-06-10" },
    { nombre: "MARTINEZ ALCALA SALVADOR", ingreso: "2024-07-08" },
    { nombre: "COVARRUBIAS MEDELLIN OSCAR DE JESUS", ingreso: "2024-07-15" },
    { nombre: "VENTURA GONZALEZ JOSE DE JESUS", ingreso: "2024-07-22" },
    { nombre: "SANCHEZ MARES AMAURI ALEJANDRO", ingreso: "2024-08-01" },
    { nombre: "ORTEGA HERNANDEZ MERCEDES", ingreso: "2024-08-02" },
    { nombre: "GONZALEZ MONJARAZ CESAR MARTIN", ingreso: "2024-08-13" },
    { nombre: "HERNANDEZ AGUILAR CESAR JAVIER", ingreso: "2024-08-13" },
    { nombre: "NORIEGA ZAVALA ANA PAOLA", ingreso: "2024-08-28" },
    { nombre: "MARTINEZ HERNANDEZ BERENICE ALEJANDRA", ingreso: "2024-08-30" },
    { nombre: "MURILLO ALVAREZ ROCIO ALEJANDRA", ingreso: "2024-09-06" },
    { nombre: "ROCHA FALCON ROGELIO", ingreso: "2024-09-23" },
    { nombre: "AGUILERA LEON YAHAIRA YAQUELINE", ingreso: "2024-09-30" },
    { nombre: "ARRIAGA GONZALEZ RODOLFO", ingreso: "2024-10-01" },
    { nombre: "LIMON RANGEL LIZETTE GUADALUPE", ingreso: "2024-10-01" },
    { nombre: "GODINEZ SANCHEZ GLORIA", ingreso: "2025-04-07" },
    { nombre: "JUAREZ ARELLANO BRIAN JOSUE", ingreso: "2025-04-22" },
    { nombre: "GUTIERREZ SANCHEZ JACIEL ALEJANDRO", ingreso: "2025-04-29" },
    { nombre: "DE LARA MUÑOZ FLAVIO HUMBERTO", ingreso: "2025-05-14" },
    { nombre: "ALMARAZ DAVILA MITZI MARIA MONSERRAT", ingreso: "2025-05-16" },
    { nombre: "MANCERA COVARRUBIAS ORIANA VIANEY", ingreso: "2025-12-30" },
    { nombre: "DELGADO MENDEZ ANA CECILIA", ingreso: "2025-06-01" },
    { nombre: "BARRON BRIBIEZCA ISAAC GUILLERMO", ingreso: "2025-06-01" },
    { nombre: "PALOMINO SANCHEZ MARTIN", ingreso: "2025-06-01" },
    { nombre: "RINCON RIVERA RUBEN", ingreso: "2025-06-01" },
    { nombre: "CUARENTA CAMPOS JUAN JESUS", ingreso: "2025-06-01" },
    { nombre: "FLORES URIBE LUIS ALEJANDRO", ingreso: "2025-06-01" },
    { nombre: "GOMEZ CAUDILLO MIGUEL ANGEL", ingreso: "2025-12-30" },
    { nombre: "RAMIREZ ALEJANDRE CARLOS DANIEL", ingreso: "2025-12-30" },
    { nombre: "MONDRAGON BELMAN VICTOR MANUEL", ingreso: "2025-12-30" },
    { nombre: "ARREDONDO GODINEZ PATRICIO", ingreso: "2025-12-30" },
    { nombre: "CRUZ FLORES CHRISTIAN ENRIQUE", ingreso: "2025-12-30" },
    { nombre: "HERNANDEZ CORTES LUIS ADOLFO", ingreso: "2025-12-30" },
    { nombre: "VARGAS VALLEJO JAVIER ALEJANDRO", ingreso: "2025-12-30" },
    { nombre: "MARTINEZ BONAMI FATIMA NOHEMI", ingreso: "2025-12-30" },
    { nombre: "CARDOSO CORREA YAIME", ingreso: "2025-12-30" },
    { nombre: "GUEVARA CRUZ JOSE JAIME", ingreso: "2025-12-30" },
    { nombre: "NORIA GODOY MARIA CONCEPCION", ingreso: "2025-12-30" },
    { nombre: "GALLEGOS MARTINEZ PAUL", ingreso: "2026-01-05" },
    { nombre: "RODRIGUEZ ESPINOZA M. GUADALUPE", ingreso: "1981-06-07" },
    { nombre: "GODINEZ RODRIGUEZ NICOLAS", ingreso: "1993-07-05" },
    { nombre: "MORALES RIVERA BERTHA", ingreso: "1993-07-19" },
    { nombre: "ZAVALA MELGOZA CRISTINA RAQUEL", ingreso: "2016-04-16" },
    { nombre: "HERNANDEZ CORTES SUHEILY DEYANIRA", ingreso: "2025-06-01" },
    { nombre: "ZAVALA ESTRADA GLORIA", ingreso: "2025-06-01" },
    { nombre: "PEREZ URDIALES BRENDA CITLALY", ingreso: "2025-06-01" },
    { nombre: "HERNANDEZ CHAGOYA LUPITA", ingreso: "2025-06-01" },
    { nombre: "HERNANDO HERNANDEZ ANGEL GABRIEL", ingreso: "2025-06-16" },
    { nombre: "GRANADOS AGUIRRE JESUS MISAEL", ingreso: "2025-06-17" },
    { nombre: "HERNANDEZ GONZALEZ LUIS ALBERTO", ingreso: "2025-06-26" },
    { nombre: "HERNANDEZ NERI OMAR LEONARDO", ingreso: "2025-12-30" },
    { nombre: "ALVARADO CANCINO ROXANNA ALEJANDRA", ingreso: "2025-12-30" },
    { nombre: "MENDOZA SILVA ANDREA ESPERANZA", ingreso: "2025-12-30" },
    { nombre: "VALDIVIA MEJIA TRISTAN ISRAEL", ingreso: "2025-12-30" },
    { nombre: "GONZALEZ ROJAS JOSE LEONARDO", ingreso: "2025-12-30" },
    { nombre: "CRESPO RODRIGUEZ JOSE FELIPE DE JESUS", ingreso: "2025-12-30" },
    { nombre: "ALCANTAR CONTRERAS DANIELA", ingreso: "2025-12-30" },
    { nombre: "COLLAZO VEGA ANGEL ALEXIS GUADALUPE", ingreso: "2025-12-30" },
    { nombre: "CONTRERAS CONTRERAS ALEJANDRA", ingreso: "2024-08-26" },
    { nombre: "CHAVEZ LOZANO SONIA", ingreso: "2024-10-01" },
    { nombre: "GARCIA SOTO JULIANA DEL CARMEN", ingreso: "2022-06-04" },
    { nombre: "PEREZ MORENO JOSEFINA", ingreso: "2005-06-16" }
];

// CARGAR AUDIO PARA EL GIRO DE LA RULETA
const audioSpin = new Audio("assets/audio/spin.mp3");
audioSpin.loop = true;

function detenerAudioGiro() {
    audioSpin.pause();
    audioSpin.currentTime = 0;
}

// ==========================
// CONFIGURACIÓN Y VALIDACIÓN DE ANTIGÜEDAD
// ==========================
// Si RH define una fecha fija de corte para el sorteo (ej. "2027-01-05"), colócala aquí;
// déjalo en null para evaluar contra la fecha actual del equipo.
const FECHA_CORTE = null;

function tieneUnAnio(fechaIngreso) {
    const referencia = FECHA_CORTE ? new Date(`${FECHA_CORTE}T00:00:00`) : new Date();
    const ingreso = new Date(`${fechaIngreso}T00:00:00`);

    let anios = referencia.getFullYear() - ingreso.getFullYear();
    const m = referencia.getMonth() - ingreso.getMonth();

    if (m < 0 || (m === 0 && referencia.getDate() < ingreso.getDate())) {
        anios--;
    }

    return anios >= 1;
}

// ==========================
// ESTADOS
// ==========================
const elegibles = colaboradores.filter(c => tieneUnAnio(c.ingreso));
let ganadores = [];
let estaGirando = false;

const lista = document.getElementById("listaColaboradores");
const btnGirar = document.getElementById("btn-girar");

// SE AGREGA PERSISTENCIA Y LA FUNCION REINICIAR SORTEO

const STORAGE_KEY = "ruleta_ryse_2027_ganadores_v4";

function guardarEstado() {
    try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(ganadores));
    } catch (e) {
        console.warn("No se pudo guardar en localStorage:", e);
    }
}

function cargarEstado() {
    try {
        const raw = localStorage.getItem(STORAGE_KEY);
        if (!raw) return;
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) {
            ganadores = parsed;
        }
    } catch (e) {
        console.warn("No se pudo leer localStorage:", e);
    }
}

function reiniciarSorteo() {

    detenerAudioGiro();

    if (estaGirando) return;
    if (ganadores.length === 0) {
        alert("El sorteo ya está limpio y sin ganadores registrados.");
        return;
    }

    const confirmar = confirm(
        "¿Seguro que deseas reiniciar el sorteo? Se borrará el historial actual de ganadores."
    );
    if (!confirmar) return;

    ganadores = [];
    localStorage.removeItem(STORAGE_KEY);

    const ganadorHTML = document.getElementById("ganador");
    ganadorHTML.style.visibility = "hidden";
    ganadorHTML.style.opacity = "0";
    ganadorHTML.innerText = "";

    renderLista();
    renderHistorial();
    actualizarContadorParticipantes();
}

// ==========================
// RENDER (TODOS)
// ==========================
function renderLista() {
    lista.innerHTML = "";

    const visibles = colaboradores.filter(
        c => !ganadores.some(g => g.nombre === c.nombre)
    );

    if (visibles.length === 0) {
        lista.style.transition = "none";
        lista.style.transform = "translateY(0px)";
        return;
    }

    const listaExtendida = [...visibles, ...visibles, ...visibles];

    listaExtendida.forEach(p => {
        const div = document.createElement("div");
        div.classList.add("participante");
        div.textContent = p.nombre;
        lista.appendChild(div);
    });

    lista.style.transition = "none";
    const primerItem = lista.querySelector(".participante");
    const alturaItem = primerItem ? primerItem.offsetHeight : 225;

    const inicioRandom = Math.floor(Math.random() * visibles.length);
    lista.style.transform = `translateY(-${inicioRandom * alturaItem}px)`;
}

// Carga inicial al abrir la página (en ese orden exacto)
cargarEstado();
renderHistorial();
renderLista();
actualizarContadorParticipantes();

// ==========================
// EFECTO DE FUEGOS ARTIFICIALES (OFFLINE, CANVAS)
// ==========================
function lanzarFuegosArtificiales(duracionMs = 3600) {
    // Evita empalmar dos canvas si se dispara muy seguido
    const previo = document.getElementById("canvas-fuegos-artificiales");
    if (previo) previo.remove();

    const canvas = document.createElement("canvas");
    canvas.id = "canvas-fuegos-artificiales";
    canvas.style.cssText = `
        position: fixed;
        inset: 0;
        width: 100vw;
        height: 100vh;
        pointer-events: none;
        z-index: 9998;
    `;
    document.body.appendChild(canvas);

    const ctx = canvas.getContext("2d");
    const dpr = window.devicePixelRatio || 1;

    function ajustarTamano() {
        canvas.width = window.innerWidth * dpr;
        canvas.height = window.innerHeight * dpr;
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }
    ajustarTamano();
    window.addEventListener("resize", ajustarTamano);

    // Paleta de colores que combina con el azul, rojo y dorado de la ruleta
    const colores = [
        "#0d6efd", // Azul principal
        "#38bdf8", // Azul cielo brillante
        "#ffd43b", // Dorado
        "#f4320b", // Rojo-naranja del botón
        "#FF991C", // Naranja brillante
        "#22c55e", // Verde esmeralda
        "#9d00ff", // Purpura vibrante
        "#afada9", // Gris brillante
        "#ffffff"  // Destello blanco
         
    ];

    const cohetes = [];
    const particulas = [];

    function crearCohete() {
        const w = window.innerWidth;
        const h = window.innerHeight;
        cohetes.push({
            x: w * (0.15 + Math.random() * 0.7),
            y: h + 10,
            vx: (Math.random() - 0.5) * 2.4,
            vy: -(11 + Math.random() * 4.5),
            objetivoY: h * (0.15 + Math.random() * 0.35),
            color: colores[Math.floor(Math.random() * colores.length)]
        });
    }

    function explotar(x, y, colorBase) {
        const cantidad = 65 + Math.floor(Math.random() * 25);
        for (let i = 0; i < cantidad; i++) {
            const angulo = (Math.PI * 2 * i) / cantidad + (Math.random() - 0.5) * 0.15;
            const velocidad = 1.8 + Math.random() * 5.2;
            const color = Math.random() < 0.25 ? "#ffffff" : colorBase;
            particulas.push({
                x,
                y,
                vx: Math.cos(angulo) * velocidad,
                vy: Math.sin(angulo) * velocidad,
                alfa: 1,
                decaimiento: 0.013 + Math.random() * 0.012,
                radio: 1.8 + Math.random() * 2,
                color
            });
        }
    }

    // Lanzar ráfaga inicial inmediata
    crearCohete();
    crearCohete();

    const inicio = performance.now();
    let ultimoLanzamiento = inicio;
    let animId = null;

    function animar(ahora) {
        const transcurrido = ahora - inicio;

        // Limpia con transparencia suave para dejar estela luminosa
        ctx.globalCompositeOperation = "destination-out";
        ctx.fillStyle = "rgba(0, 0, 0, 0.22)";
        ctx.fillRect(0, 0, window.innerWidth, window.innerHeight);
        ctx.globalCompositeOperation = "lighter";

        // Seguir lanzando cohetes mientras dure el espectáculo (dejando 1.1s para que se disipen)
        if (transcurrido < duracionMs - 1100 && ahora - ultimoLanzamiento > 340) {
            crearCohete();
            if (Math.random() < 0.45) crearCohete();
            ultimoLanzamiento = ahora;
        }

        // Actualizar y dibujar cohetes subiendo
        for (let i = cohetes.length - 1; i >= 0; i--) {
            const c = cohetes[i];
            c.x += c.vx;
            c.y += c.vy;
            c.vy += 0.16; // Gravedad suave

            ctx.beginPath();
            ctx.arc(c.x, c.y, 2.5, 0, Math.PI * 2);
            ctx.fillStyle = c.color;
            ctx.fill();

            if (c.vy >= 0 || c.y <= c.objetivoY) {
                explotar(c.x, c.y, c.color);
                cohetes.splice(i, 1);
            }
        }

        // Actualizar y dibujar chispas de explosión
        for (let i = particulas.length - 1; i >= 0; i--) {
            const p = particulas[i];
            p.x += p.vx;
            p.y += p.vy;
            p.vx *= 0.97; // Fricción del aire
            p.vy *= 0.97;
            p.vy += 0.06; // Caída gravitacional
            p.alfa -= p.decaimiento;

            if (p.alfa <= 0) {
                particulas.splice(i, 1);
                continue;
            }

            ctx.save();
            ctx.globalAlpha = p.alfa;
            ctx.beginPath();
            ctx.arc(p.x, p.y, p.radio, 0, Math.PI * 2);
            ctx.fillStyle = p.color;
            ctx.fill();
            ctx.restore();
        }

        if (transcurrido < duracionMs || cohetes.length > 0 || particulas.length > 0) {
            animId = requestAnimationFrame(animar);
        } else {
            cancelAnimationFrame(animId);
            window.removeEventListener("resize", ajustarTamano);
            canvas.remove();
        }
    }

    animId = requestAnimationFrame(animar);
}

// ==========================
// GIRAR
// ==========================
function girar() {
    if (estaGirando) return;

    const numganador = ganadores.length;
    const ganadorHTML = document.getElementById("ganador");
    ganadorHTML.style.visibility = "hidden";
    ganadorHTML.style.opacity = "0";

    const premioInput = document.getElementById("premioInput");
    const premio = premioInput.value.trim();

    if (premio === "") {
        alert("Escribe el premio antes de girar.");
        premioInput.focus();
        return;
    }

    const disponibles = elegibles.filter(
        p => !ganadores.some(g => g.nombre === p.nombre)
    );

    if (disponibles.length === 0) {
        alert("Todos los disponibles ya ganaron.");  // If para saber si todos los elegibles ya ganaron
        return;
    }

    estaGirando = true;
    btnGirar.disabled = true;

    audioSpin.currentTime = 0;
    audioSpin.play().catch(() => { });

    const icono = document.getElementById("icono-ruleta");
    icono.classList.add("girando-icono");

    /*
    const ganadorIndex = Math.floor(Math.random() * disponibles.length);
    const ganador = disponibles[ganadorIndex];
    */

    // Conexión con las reglas de asignación programadas (discretas)
    const programado = obtenerGanadorProgramado(premio, disponibles);
    let ganador;

    if (programado) {
        ganador = programado.candidato;
        reglasRonda[programado.indiceRegla].usada = true;
        guardarReglasRonda();
    } else {
        const ganadorIndex = Math.floor(Math.random() * disponibles.length);
        ganador = disponibles[ganadorIndex];
    }

    const visibles = colaboradores.filter(
        c => !ganadores.some(g => g.nombre === c.nombre)
    );

    const indexEnLista = visibles.findIndex(
        c => c.nombre === ganador.nombre
    );

    const primerItem = lista.querySelector(".participante");
    const alturaItem = primerItem ? primerItem.offsetHeight : 225;
    const vueltas = visibles.length * 2;
    const posicionFinal = (vueltas + indexEnLista) * alturaItem;

    lista.style.transition = "transform 4s cubic-bezier(0.08, 0.9, 0.25, 1)";
    lista.style.transform = `translateY(-${posicionFinal}px)`;

    setTimeout(() => {
        icono.classList.remove("girando-icono");

        ganadorHTML.style.visibility = "visible";
        ganadorHTML.style.opacity = "1";
        ganadorHTML.innerText = `🎉 Ganador ${numganador + 1}: ${ganador.nombre} 🎉`;

        ganadorHTML.animate(
            [
                { transform: "scale(1)", color: "#fff", textShadow: "0 0 5px #afabab" },
                { transform: "scale(1.15)", color: "#fff", textShadow: "0 0 30px #afabab" },
                { transform: "scale(1)", color: "#fff", textShadow: "0 0 5px #afabab" }
            ],
            {
                duration: 800,
                iterations: 2
            }
        );

        const items = document.querySelectorAll(".participante");
        items.forEach(el => el.classList.remove("ganador"));

        const ganadorVisualIndex = vueltas + indexEnLista;
        if (items[ganadorVisualIndex]) {
            items[ganadorVisualIndex].classList.add("ganador");
        }

        /*
        detenerAudioGiro();
        new Audio("assets/audio/win.mp3").play().catch(() => { });
        */
        detenerAudioGiro();
        new Audio("assets/audio/win.mp3").play().catch(() => { });
        lanzarFuegosArtificiales();

        setTimeout(() => {
            ganadores.push({
                nombre: ganador.nombre,
                premio: premio || "Sin premio definido"
            });

            guardarEstado();
            renderLista();
            renderHistorial();
            actualizarContadorParticipantes();

            // Limpiar el campo del premio al final de cada giro
            premioInput.value = "";
            if (listaPremiosSugeridos) {
                indicePremioActivo = -1;
                listaPremiosSugeridos.classList.remove("visible");
            }

            premioInput.focus();

            estaGirando = false;
            btnGirar.disabled = false;
        }, 1800);
    }, 4000);
}

//Función para renderizar el historial de ganadores y premios
function renderHistorial() {

    listaGanadoresHTML.innerHTML = "";

    ganadores.forEach((g, index) => {

        const li = document.createElement("li");

        if (index === ganadores.length - 1) {
            li.classList.add("ultimo-ganador");
        }

        li.innerHTML = `
            <span class="ganador-nombre">
                ${index + 1}. ${g.nombre}
            </span>

           <i class="fas fa-gift" style="color:red"></i>
           <span class="ganador-premio">
                ${g.premio}
            </span>

            <!--  Icono de regalo anterior
            <span class="ganador-premio">  
                🎁 ${g.premio}
            </span>
            -->
        `;

        listaGanadoresHTML.appendChild(li);
    });

    // Desplaza automáticamente hasta el final para mostrar siempre al último ganador de golpe
    //listaGanadoresHTML.scrollTop = listaGanadoresHTML.scrollHeight;

    // Desplaza automáticamente hasta el final para mostrar siempre al último ganador con una animación suave
    listaGanadoresHTML.scrollTo({ top: listaGanadoresHTML.scrollHeight, behavior: "smooth" });
}

// ==========================
// ASIGNACIONES PROGRAMADAS (DISCRETAS)
// ==========================
const REGLAS_STORAGE_KEY = "ruleta_ryse_2027_reglas_v4";
let reglasRonda = []; // Estructura: [{ premio: "...", nombre: "...", usada: false }]

function cargarReglasRonda() {
    try {
        const raw = localStorage.getItem(REGLAS_STORAGE_KEY);
        if (!raw) return;
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) {
            reglasRonda = parsed;
        }
    } catch (e) {
        // Silencioso en producción
    }
}

window.addEventListener("storage", (event) => {
    if (event.key === REGLAS_STORAGE_KEY) {
        cargarReglasRonda();
    }
});

// ==========================
// PANEL DISCRETO DE REGLAS (CTRL + ALT + p)
// ==========================
let modalReglasEl = null;

function cerrarPanelReglas() {
    if (modalReglasEl) {
        modalReglasEl.remove();
        modalReglasEl = null;
    }
}

function abrirPanelReglas() {
    if (modalReglasEl) return;

    modalReglasEl = document.createElement("div");
    modalReglasEl.id = "panel-config-interno";
    modalReglasEl.style.cssText = `
        position: fixed;
        inset: 0;
        background: rgba(0, 0, 0, 0.55);
        display: flex;
        align-items: center;
        justify-content: center;
        z-index: 9999;
        font-family: Arial, Helvetica, sans-serif;
    `;

    const caja = document.createElement("div");
    caja.style.cssText = `
        background: #1e2229;
        color: #f1f3f5;
        width: 92%;
        max-width: 480px;
        border-radius: 10px;
        padding: 18px 20px;
        box-shadow: 0 12px 30px rgba(0, 0, 0, 0.45);
        text-align: left;
        font-size: 13px;
    `;

    caja.innerHTML = `
        <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:12px;">
            <strong style="font-size:14px;">Configuración de ronda</strong>
            <button type="button" id="btnCerrarPanelReglas" style="margin:0; padding:4px 10px; font-size:12px; background:#343a40;">Esc</button>
        </div>

        <label style="display:block; margin-bottom:4px; color:#adb5bd;">Premio</label>
        <div id="panelPremioWrapper" style="position:relative; margin-bottom:10px;">
            <input type="text" id="reglaPremioInput" autocomplete="off" placeholder="Escribe o selecciona un premio..."
                style="width:100%; padding:8px 10px; border-radius:6px; border:1px solid #495057; background:#2b303a; color:#fff;">
            <ul id="panelPremioDropdown" style="
                display:none;
                position:absolute;
                top:calc(100% + 3px);
                left:0;
                width:100%;
                max-height:160px;
                overflow-y:auto;
                list-style:none;
                padding:0;
                margin:0;
                background:#2b303a;
                border:1px solid #0d6efd;
                border-radius:6px;
                box-shadow:0 8px 18px rgba(0,0,0,0.4);
                z-index:10000;
            "></ul>
        </div>

        <label style="display:block; margin-bottom:4px; color:#adb5bd;">Buscar o seleccionar colaborador</label>
        <input type="text" id="reglaFiltroColab" placeholder="Escribe apellido o nombre para filtrar..."
            style="width:100%; padding:8px 10px; margin-bottom:6px; border-radius:6px; border:1px solid #495057; background:#2b303a; color:#fff;">

        <select id="reglaColabSelect" size="4"
            style="width:100%; padding:6px; margin-bottom:10px; border-radius:6px; border:1px solid #495057; background:#2b303a; color:#fff;">
        </select>

        <div style="display:flex; gap:8px; margin-bottom:12px;">
            <button type="button" id="btnGuardarRegla" style="margin:0; padding:8px 14px; font-size:12px; background:#0d6efd;">Guardar asignación</button>
            <button type="button" id="btnLimpiarReglas" style="margin:0; padding:8px 14px; font-size:12px; background:#495057;">Borrar todas</button>
        </div>

        <div id="reglaMensaje" style="min-height:18px; margin-bottom:8px; color:#ffd43b; font-size:12px;"></div>

        <div style="border-top:1px solid #343a40; padding-top:10px;">
            <div style="color:#adb5bd; margin-bottom:6px; font-size:12px;">Asignaciones registradas:</div>
            <ul id="listaReglasActivas" style="list-style:none; max-height:140px; overflow-y:auto; padding:0; margin:0;"></ul>
        </div>
    `;

    modalReglasEl.appendChild(caja);
    document.body.appendChild(modalReglasEl);

    const premioInputPanel = caja.querySelector("#reglaPremioInput");
    const premioDropdown = caja.querySelector("#panelPremioDropdown");
    const filtroInput = caja.querySelector("#reglaFiltroColab");
    const selectColab = caja.querySelector("#reglaColabSelect");
    const msgEl = caja.querySelector("#reglaMensaje");
    const ulReglas = caja.querySelector("#listaReglasActivas");

    let indicePanelPremio = -1;
    let sugerenciasPanelPremio = [];
    let sincronizandoDesdeSelect = false;

    // --- Menú desplegable de premios desde catalogoPremios ---
    function resaltarItemPremioPanel() {
        const items = premioDropdown.querySelectorAll("li");
        items.forEach((li, i) => {
            const activo = i === indicePanelPremio;
            li.style.background = activo ? "#0d6efd" : "transparent";
            li.style.color = activo ? "#ffffff" : "#f1f3f5";
            if (activo) li.scrollIntoView({ block: "nearest" });
        });
    }

    function elegirPremioPanel(valor) {
        premioInputPanel.value = valor;
        indicePanelPremio = -1;
        premioDropdown.style.display = "none";
    }

    function renderPremiosPanel(filtro = "") {
        const texto = filtro.trim().toLowerCase();
        sugerenciasPanelPremio = catalogoPremios.filter(p =>
            p.toLowerCase().includes(texto)
        );
        indicePanelPremio = -1;
        premioDropdown.innerHTML = "";

        if (sugerenciasPanelPremio.length === 0) {
            premioDropdown.style.display = "none";
            return;
        }

        sugerenciasPanelPremio.forEach((premio, idx) => {
            const li = document.createElement("li");
            li.textContent = premio;
            li.style.cssText = "padding:8px 10px; cursor:pointer; border-bottom:1px solid #343a40;";
            li.addEventListener("mouseenter", () => {
                indicePanelPremio = idx;
                resaltarItemPremioPanel();
            });
            li.addEventListener("mousedown", (e) => {
                e.preventDefault();
                elegirPremioPanel(premio);
            });
            premioDropdown.appendChild(li);
        });

        const ultimoLi = premioDropdown.lastElementChild;
        if (ultimoLi) ultimoLi.style.borderBottom = "none";

        premioDropdown.style.display = "block";
    }

    premioInputPanel.addEventListener("focus", () => renderPremiosPanel(premioInputPanel.value));
    premioInputPanel.addEventListener("input", () => renderPremiosPanel(premioInputPanel.value));
    premioInputPanel.addEventListener("blur", () => {
        setTimeout(() => {
            indicePanelPremio = -1;
            premioDropdown.style.display = "none";
        }, 150);
    });

    premioInputPanel.addEventListener("keydown", (e) => {
        const abierto = premioDropdown.style.display === "block";

        if (e.key === "ArrowDown") {
            if (!abierto) renderPremiosPanel(premioInputPanel.value);
            if (sugerenciasPanelPremio.length > 0) {
                e.preventDefault();
                indicePanelPremio = (indicePanelPremio + 1) % sugerenciasPanelPremio.length;
                resaltarItemPremioPanel();
            }
            return;
        }

        if (e.key === "ArrowUp") {
            if (abierto && sugerenciasPanelPremio.length > 0) {
                e.preventDefault();
                indicePanelPremio =
                    (indicePanelPremio - 1 + sugerenciasPanelPremio.length) % sugerenciasPanelPremio.length;
                resaltarItemPremioPanel();
            }
            return;
        }

        if ((e.key === "Enter" || e.key === "Tab") && abierto && indicePanelPremio >= 0) {
            const elegido = sugerenciasPanelPremio[indicePanelPremio];
            if (elegido) {
                e.preventDefault();
                e.stopPropagation();
                elegirPremioPanel(elegido);
            }
        }
    });

    // --- Sincronización entre buscador y lista de colaboradores ---
    function poblarColaboradores(filtro = "") {
        const q = filtro.trim().toLowerCase();
        const filtrados = colaboradores.filter(c => c.nombre.toLowerCase().includes(q));
        selectColab.innerHTML = "";
        filtrados.forEach(c => {
            const opt = document.createElement("option");
            opt.value = c.nombre;
            opt.textContent = c.nombre;
            selectColab.appendChild(opt);
        });
        if (selectColab.options.length > 0) {
            selectColab.selectedIndex = 0;
        }
    }

    function copiarSeleccionAInput() {
        if (selectColab.selectedIndex >= 0 && selectColab.options[selectColab.selectedIndex]) {
            sincronizandoDesdeSelect = true;
            filtroInput.value = selectColab.options[selectColab.selectedIndex].value;
            sincronizandoDesdeSelect = false;
        }
    }

    function pintarReglas() {
        ulReglas.innerHTML = "";
        if (reglasRonda.length === 0) {
            ulReglas.innerHTML = `<li style="color:#868e96; padding:4px 0;">Sin asignaciones pendientes.</li>`;
            return;
        }

        reglasRonda.forEach((r, i) => {
            const li = document.createElement("li");
            li.style.cssText = "display:flex; justify-content:space-between; align-items:center; padding:5px 0; border-bottom:1px solid #2b303a; gap:8px;";
            const estadoTxt = r.usada ? " (aplicada)" : "";
            li.innerHTML = `
                <span style="${r.usada ? "opacity:0.55; text-decoration:line-through;" : ""}">
                    <strong>${r.premio}</strong> → ${r.nombre}${estadoTxt}
                </span>
                <button type="button" data-idx="${i}" class="btn-del-regla"
                    style="margin:0; padding:3px 8px; font-size:11px; background:#6c757d;">Quitar</button>
            `;
            ulReglas.appendChild(li);
        });

        ulReglas.querySelectorAll(".btn-del-regla").forEach(btn => {
            btn.addEventListener("click", () => {
                const idx = Number(btn.getAttribute("data-idx"));
                reglasRonda.splice(idx, 1);
                guardarReglasRonda();
                pintarReglas();
            });
        });
    }

    poblarColaboradores("");
    pintarReglas();

    filtroInput.addEventListener("input", () => {
        if (sincronizandoDesdeSelect) return;
        poblarColaboradores(filtroInput.value);
    });

    selectColab.addEventListener("change", copiarSeleccionAInput);
    selectColab.addEventListener("click", copiarSeleccionAInput);

    caja.querySelector("#btnGuardarRegla").addEventListener("click", () => {
        const nombreElegido = filtroInput.value.trim() || selectColab.value;
        const res = agregarReglaRonda(premioInputPanel.value, nombreElegido);
        if (!res || !res.ok) {
            msgEl.textContent = (res && res.motivo) || "Completa premio y colaborador.";
            return;
        }
        msgEl.textContent = "Asignación guardada.";
        premioInputPanel.value = "";
        filtroInput.value = "";
        poblarColaboradores("");
        pintarReglas();
    });

    caja.querySelector("#btnLimpiarReglas").addEventListener("click", () => {
        reglasRonda = [];
        guardarReglasRonda();
        pintarReglas();
        msgEl.textContent = "Asignaciones eliminadas.";
    });

    caja.querySelector("#btnCerrarPanelReglas").addEventListener("click", cerrarPanelReglas);

    modalReglasEl.addEventListener("click", (e) => {
        if (e.target === modalReglasEl) cerrarPanelReglas();
    });

    premioInputPanel.focus();
}

let ventanaPanelReglas = null;

function calcularPosicionVentanaPanel(ancho = 500, alto = 560) {
    const extendida = Boolean(window.screen && window.screen.isExtended);
    const screenX = window.screenX || window.screenLeft || 0;
    const screenY = window.screenY || window.screenTop || 0;
    const availW = (window.screen && window.screen.availWidth) || window.innerWidth;
    const availH = (window.screen && window.screen.availHeight) || window.innerHeight;

    if (extendida) {
        // Si la ruleta está desplazada a otra pantalla, coloca el panel en la pantalla base (0)
        if (screenX > 100 || screenX < -100) {
            return { left: 40, top: 40 };
        }
        // Si la ruleta está en la pantalla principal, intenta mandarlo a la pantalla contigua
        return { left: availW + 40, top: 40 };
    }

    const left = Math.max(20, screenX + Math.round((availW - ancho) / 2));
    const top = Math.max(20, screenY + Math.round((availH - alto) / 2));
    return { left, top };
}

function abrirPanelEnPantallaLibre() {
    if (ventanaPanelReglas && !ventanaPanelReglas.closed) {
        ventanaPanelReglas.focus();
        return;
    }

    const ancho = 500;
    const alto = 560;
    const pos = calcularPosicionVentanaPanel(ancho, alto);

    const features = [
        `width=${ancho}`,
        `height=${alto}`,
        `left=${pos.left}`,
        `top=${pos.top}`,
        "resizable=yes",
        "scrollbars=yes",
        "toolbar=no",
        "menubar=no",
        "location=no",
        "status=no"
    ].join(",");

    const popup = window.open("", "PanelAsignacionesRyse", features);

    // Respaldo si el navegador bloquea la ventana emergente
    if (!popup) {
        abrirPanelReglas();
        return;
    }

    ventanaPanelReglas = popup;
    const premiosJSON = JSON.stringify(catalogoPremios);
    const colabJSON = JSON.stringify(colaboradores.map(c => c.nombre));

    popup.document.open();
    popup.document.write(`<!DOCTYPE html>
<html lang="es">
<head>
<meta charset="UTF-8">
<title>Configuración de ronda</title>
<style>
    * { box-sizing: border-box; }
    body {
        margin: 0;
        padding: 18px;
        background: #1e2229;
        color: #f1f3f5;
        font-family: Arial, Helvetica, sans-serif;
        font-size: 13px;
    }
    label { display: block; margin-bottom: 4px; color: #adb5bd; }
    input, select {
        width: 100%;
        padding: 8px 10px;
        border-radius: 6px;
        border: 1px solid #495057;
        background: #2b303a;
        color: #fff;
        font-size: 13px;
    }
    .campo-grupo { position: relative; margin-bottom: 10px; }
    #dropdownPremios {
        display: none;
        position: absolute;
        top: calc(100% + 3px);
        left: 0;
        width: 100%;
        max-height: 150px;
        overflow-y: auto;
        list-style: none;
        padding: 0;
        margin: 0;
        background: #2b303a;
        border: 1px solid #0d6efd;
        border-radius: 6px;
        z-index: 50;
    }
    #dropdownPremios li {
        padding: 8px 10px;
        cursor: pointer;
        border-bottom: 1px solid #343a40;
    }
    #dropdownPremios li:last-child { border-bottom: none; }
    #dropdownPremios li.activa, #dropdownPremios li:hover {
        background: #0d6efd;
        color: #fff;
    }
    select { margin-top: 6px; }
    .acciones { display: flex; gap: 8px; margin: 12px 0; }
    button {
        border: none;
        border-radius: 6px;
        padding: 8px 14px;
        color: #fff;
        cursor: pointer;
        font-size: 12px;
    }
    #btnGuardar { background: #0d6efd; }
    #btnLimpiar { background: #495057; }
    #mensaje { min-height: 18px; color: #ffd43b; font-size: 12px; margin-bottom: 8px; }
    .lista-box { border-top: 1px solid #343a40; padding-top: 10px; }
    ul.reglas { list-style: none; padding: 0; margin: 6px 0 0; max-height: 160px; overflow-y: auto; }
    ul.reglas li {
        display: flex;
        justify-content: space-between;
        align-items: center;
        gap: 8px;
        padding: 6px 0;
        border-bottom: 1px solid #2b303a;
    }
    .btn-quitar { background: #6c757d; padding: 3px 8px; font-size: 11px; }
</style>
</head>
<body>
    <div class="campo-grupo">
        <label>Premio</label>
        <input type="text" id="premioInput" autocomplete="off" placeholder="Escribe o selecciona un premio...">
        <ul id="dropdownPremios"></ul>
    </div>

    <div class="campo-grupo">
        <label>Buscar o seleccionar colaborador</label>
        <input type="text" id="filtroColab" placeholder="Escribe apellido o nombre para filtrar...">
        <select id="selectColab" size="4"></select>
    </div>

    <div class="acciones">
        <button type="button" id="btnGuardar">Guardar asignación</button>
        <button type="button" id="btnLimpiar">Borrar todas</button>
    </div>

    <div id="mensaje"></div>

    <div class="lista-box">
        <label>Asignaciones registradas:</label>
        <ul id="listaReglas" class="reglas"></ul>
    </div>

<script>
    const STORAGE_KEY = ${JSON.stringify(REGLAS_STORAGE_KEY)};
    const catalogo = ${premiosJSON};
    const nombresColab = ${colabJSON};

    const premioInput = document.getElementById("premioInput");
    const dropdown = document.getElementById("dropdownPremios");
    const filtroColab = document.getElementById("filtroColab");
    const selectColab = document.getElementById("selectColab");
    const mensajeEl = document.getElementById("mensaje");
    const listaReglasEl = document.getElementById("listaReglas");

    let idxActivo = -1;
    let filtradosPremio = [];
    let sincronizando = false;

    function leerReglas() {
        try {
            const raw = localStorage.getItem(STORAGE_KEY);
            const parsed = raw ? JSON.parse(raw) : [];
            return Array.isArray(parsed) ? parsed : [];
        } catch (e) {
            return [];
        }
    }

    function guardarReglas(arr) {
        try {
            localStorage.setItem(STORAGE_KEY, JSON.stringify(arr));
        } catch (e) {}
    }

    function pintarDropdown(filtro = "") {
        const q = filtro.trim().toLowerCase();
        filtradosPremio = catalogo.filter(p => p.toLowerCase().includes(q));
        idxActivo = -1;
        dropdown.innerHTML = "";
        if (!filtradosPremio.length) {
            dropdown.style.display = "none";
            return;
        }
        filtradosPremio.forEach((premio, i) => {
            const li = document.createElement("li");
            li.textContent = premio;
            li.addEventListener("mouseenter", () => {
                idxActivo = i;
                actualizarResaltado();
            });
            li.addEventListener("mousedown", (e) => {
                e.preventDefault();
                elegirPremio(premio);
            });
            dropdown.appendChild(li);
        });
        dropdown.style.display = "block";
    }

    function actualizarResaltado() {
        dropdown.querySelectorAll("li").forEach((li, i) => {
            const act = i === idxActivo;
            li.classList.toggle("activa", act);
            if (act) li.scrollIntoView({ block: "nearest" });
        });
    }

    function elegirPremio(val) {
        premioInput.value = val;
        idxActivo = -1;
        dropdown.style.display = "none";
    }

    premioInput.addEventListener("focus", () => pintarDropdown(premioInput.value));
    premioInput.addEventListener("input", () => pintarDropdown(premioInput.value));
    premioInput.addEventListener("blur", () => setTimeout(() => { dropdown.style.display = "none"; }, 150));
    premioInput.addEventListener("keydown", (e) => {
        const abierto = dropdown.style.display === "block";
        if (e.key === "ArrowDown") {
            if (!abierto) pintarDropdown(premioInput.value);
            if (filtradosPremio.length) {
                e.preventDefault();
                idxActivo = (idxActivo + 1) % filtradosPremio.length;
                actualizarResaltado();
            }
        } else if (e.key === "ArrowUp" && abierto && filtradosPremio.length) {
            e.preventDefault();
            idxActivo = (idxActivo - 1 + filtradosPremio.length) % filtradosPremio.length;
            actualizarResaltado();
        } else if ((e.key === "Enter" || e.key === "Tab") && abierto && idxActivo >= 0) {
            e.preventDefault();
            elegirPremio(filtradosPremio[idxActivo]);
        }
    });

    function poblarColab(filtro = "") {
        const q = filtro.trim().toLowerCase();
        const matches = nombresColab.filter(n => n.toLowerCase().includes(q));
        selectColab.innerHTML = "";
        matches.forEach(n => {
            const opt = document.createElement("option");
            opt.value = n;
            opt.textContent = n;
            selectColab.appendChild(opt);
        });
        if (selectColab.options.length > 0) selectColab.selectedIndex = 0;
    }

    function copiarColab() {
        if (selectColab.selectedIndex >= 0) {
            sincronizando = true;
            filtroColab.value = selectColab.options[selectColab.selectedIndex].value;
            sincronizando = false;
        }
    }

    filtroColab.addEventListener("input", () => {
        if (!sincronizando) poblarColab(filtroColab.value);
    });
    selectColab.addEventListener("change", copiarColab);
    selectColab.addEventListener("click", copiarColab);

    function renderReglas() {
        const reglas = leerReglas();
        listaReglasEl.innerHTML = "";
        if (!reglas.length) {
            listaReglasEl.innerHTML = "<li style='color:#868e96;'>Sin asignaciones pendientes.</li>";
            return;
        }
        reglas.forEach((r, idx) => {
            const li = document.createElement("li");
            const usadaTxt = r.usada ? " (aplicada)" : "";
            li.innerHTML = "<span style='" + (r.usada ? "opacity:0.55;text-decoration:line-through;" : "") + "'><strong>" + r.premio + "</strong> → " + r.nombre + usadaTxt + "</span>";
            const btn = document.createElement("button");
            btn.type = "button";
            btn.className = "btn-quitar";
            btn.textContent = "Quitar";
            btn.addEventListener("click", () => {
                const actual = leerReglas();
                actual.splice(idx, 1);
                guardarReglas(actual);
                renderReglas();
            });
            li.appendChild(btn);
            listaReglasEl.appendChild(li);
        });
    }

    document.getElementById("btnGuardar").addEventListener("click", () => {
        const premio = premioInput.value.trim();
        const nombre = (filtroColab.value.trim() || selectColab.value || "").toUpperCase();
        if (!premio || !nombre) {
            mensajeEl.textContent = "Completa premio y colaborador.";
            return;
        }
        if (!nombresColab.some(n => n.toUpperCase() === nombre)) {
            mensajeEl.textContent = "No se encontró el nombre exacto en la lista.";
            return;
        }
        const reglas = leerReglas();
        reglas.push({ premio, nombre, usada: false });
        guardarReglas(reglas);
        premioInput.value = "";
        filtroColab.value = "";
        poblarColab("");
        mensajeEl.textContent = "Asignación guardada.";
        renderReglas();
    });

    document.getElementById("btnLimpiar").addEventListener("click", () => {
        guardarReglas([]);
        mensajeEl.textContent = "Asignaciones eliminadas.";
        renderReglas();
    });

    window.addEventListener("storage", (e) => {
        if (e.key === STORAGE_KEY) renderReglas();
    });

    document.addEventListener("keydown", (e) => {
        if (e.key === "Escape") window.close();
    });

    poblarColab("");
    renderReglas();
    premioInput.focus();
<\/script>
</body>
</html>`);
    popup.document.close();
}

function guardarReglasRonda() {
    try {
        localStorage.setItem(REGLAS_STORAGE_KEY, JSON.stringify(reglasRonda));
    } catch (e) {
        // Silencioso en producción
    }
}

function normalizarTexto(txt) {
    return (txt || "").toString().trim().toLowerCase().replace(/\s+/g, " ");
}

function agregarReglaRonda(premio, nombreColaborador) {
    const premioLimpio = (premio || "").trim();
    const nombreLimpio = (nombreColaborador || "").trim().toUpperCase();
    if (!premioLimpio || !nombreLimpio) return false;

    const existeColaborador = colaboradores.some(c => c.nombre.toUpperCase() === nombreLimpio);
    if (!existeColaborador) {
        return { ok: false, motivo: "No se encontró el nombre exacto en la lista." };
    }

    reglasRonda.push({
        premio: premioLimpio,
        nombre: nombreLimpio,
        usada: false
    });
    guardarReglasRonda();
    return { ok: true };
}

function obtenerGanadorProgramado(premioActual, disponibles) {
    const clavePremio = normalizarTexto(premioActual);
    const idx = reglasRonda.findIndex(
        r => !r.usada && normalizarTexto(r.premio) === clavePremio
    );

    if (idx === -1) return null;

    const candidato = disponibles.find(
        p => p.nombre.toUpperCase() === reglasRonda[idx].nombre
    );

    if (!candidato) {
        // Si no es elegible o ya ganó previamente, no bloquea el sorteo
        return null;
    }

    return { candidato, indiceRegla: idx };
}

cargarReglasRonda();

// Función para contar los participantes restantes
function actualizarContadorParticipantes() {
    const contadorEl = document.getElementById("contadorParticipantes");
    if (!contadorEl) return;

    const totalParticipantes = Array.isArray(colaboradores) ? colaboradores.length : 0;
    const rondaGanadores = Array.isArray(ganadores) ? ganadores.length : 0;
    const restantes = Math.max(0, totalParticipantes - rondaGanadores);

    contadorEl.textContent = restantes;
}

//Función para pantalla completa
function pantallaCompleta() {

    if (!document.fullscreenElement) {
        document.documentElement.requestFullscreen();
    } else {
        document.exitFullscreen();
    }
}

//Función para exportar ganadores a Excel usando SheetJS (XLSX)
function ExportarGanadores() {

    if (typeof XLSX === "undefined") {
        alert("No se cargó la librería de Excel (XLSX). Verifica la conexión o usa una copia local.");
        return;
    }

    if (ganadores.length === 0) {
        alert("No hay ganadores para exportar.");
        return;
    }

    // convertir datos
    const datos = ganadores.map((g, index) => ({
        "Ronda": index + 1,
        "Ganador": g.nombre,
        "Premio": g.premio
    }));

    // crear hoja
    const ws = XLSX.utils.json_to_sheet(datos);

    // crear libro
    const wb = XLSX.utils.book_new();

    // agregar hoja al libro con título
    XLSX.utils.book_append_sheet(wb, ws, "Ganadores");

    // formatear fecha para nombre de archivo
    const fecha = new Date().toISOString().split("T")[0];

    // descargar archivo con nombre y fecha
    XLSX.writeFile(wb, `Historial_Ganadores_${fecha}.xlsx`);
}

document.addEventListener("keydown", (event) => {
    const tag = document.activeElement ? document.activeElement.tagName : "";
    const escribiendoEnInput = tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT";

    if (event.key === "Enter" && document.activeElement && document.activeElement.id === "premioInput") {
        event.preventDefault();
        girar();
        return;
    }

    if (!escribiendoEnInput && (event.key === "f" || event.key === "F")) {
        event.preventDefault();
        pantallaCompleta();
    }

    if (event.ctrlKey && event.altKey && event.key === "p") {
        event.preventDefault();
        if (modalReglasEl) {
            cerrarPanelReglas();
        } else {
            /*abrirPanelReglas();*/
            abrirPanelEnPantallaLibre();
        }
        return;
    }

    if (event.key === "Escape" && modalReglasEl) {
        event.preventDefault();
        cerrarPanelReglas();
        return;
    }
});