// Datos del catálogo de equipamiento solar.
const productos = [
    {
        "code": "AS-6P-340W",
        "description": "Panel Solar AMERISOLAR- Policristalino AS-6P-340W. Pallet 36 unidades",
        "detail": "AMERISOLAR",
        "category": "PANELES SOLARES",
        "links": [
            "https://drive.google.com/file/d/17ChRdxQRXmQPFD3ons5SAlLbFEYddWFl/view?usp=sharing"
        ]
    },
    {
        "code": "AS-7M108N-BHC-440W",
        "description": "Panel Solar AMERISOLAR- Monocristalino, media celda, TOPCON AS-7M108N-HC-440W. Pallet 36 unidades",
        "detail": "AMERISOLAR",
        "category": "PANELES SOLARES",
        "links": [
            "https://drive.google.com/file/d/1ivDLUWU4cWWuKS0AyB1ewMHAOdHHa1d-/view?usp=sharing"
        ]
    },
    {
        "code": "AS-7M144N-HC-580W",
        "description": "Panel Solar AMERISOLAR- Monocristalino, media celda, TOPCON AS-7M144N-HC-580W. Pallet 36 unidades",
        "detail": "AMERISOLAR",
        "category": "PANELES SOLARES",
        "links": [
            "https://drive.google.com/file/d/1vR6rd4ONpb_aDyZ4NQQVo310bMfUGb7e/view?usp=sharing"
        ]
    },
    {
        "code": "SPDG585-N144M10",
        "description": "Panel Solar SUNPRO Monocristalino, media celda, TOPCON, Bifacial SPDG585-N144M10-585W con Marco Negro. Pallet 37 unidades",
        "detail": "SUNPRO Bifacial",
        "category": "PANELES SOLARES",
        "links": [
            "https://drive.google.com/file/d/1_XFR3iyMfWIHqX2DRiVXHKlH-hDPtDhf/view?usp=sharing"
        ]
    },
    {
        "code": "HTM440DMH5-54NT",
        "description": "Panel Solar HAITAI, Monocristalino, media celda, Anti LID, Bifacial, HTM440DMH5-54NT 440W. Pallet 36 unidades",
        "detail": "HAITAI Bifacial",
        "category": "PANELES SOLARES",
        "links": [
            "https://drive.google.com/file/d/1uPitgLU_QVmX3_xraJ14-bB65BC1JevL/view?usp=sharing"
        ]
    },
    {
        "code": "HTM630DMH5-78NT",
        "description": "Panel Solar HAITAI, Monocristalino, media celda, Anti LID, Bifacial, HTM630DMH5-78NT BIFACIAL 630W. Pallet 36 unidades",
        "detail": "HAITAI Bifacial",
        "category": "PANELES SOLARES",
        "links": [
            "https://drive.google.com/file/d/1_dBzyH5zbLFJYk_GTny5_CksDaH1MxLh/view?usp=sharing"
        ]
    },
    {
        "code": "EC2P60V30MIA",
        "description": "Estructura coplanar 2 paneles 30 mm, 60 m/s marca MIBET",
        "detail": "COPLANAR 2 P",
        "category": "ESTRUCTURA SOPORTE",
        "links": [
            "https://drive.google.com/file/d/10Z7e0SyhcxKsmVU57pb3MHakCIxbCl6H/view?usp=sharing",
            "https://drive.google.com/file/d/1UfvLFoetcDVu-oYGaEGLcGcyZ6wOVCYF/view?usp=drive_link"
        ]
    },
    {
        "code": "EC2P60V30-2400",
        "description": "Estructura coplanar con riel 2400mm para 2 paneles 30 mm, 60 m/s marca MIBET",
        "detail": "COPLANAR 2 P",
        "category": "ESTRUCTURA SOPORTE",
        "links": [
            "https://drive.google.com/file/d/10Z7e0SyhcxKsmVU57pb3MHakCIxbCl6H/view?usp=sharing",
            "https://drive.google.com/file/d/1UfvLFoetcDVu-oYGaEGLcGcyZ6wOVCYF/view?usp=drive_link"
        ]
    },
    {
        "code": "EC4P60V30-2400",
        "description": "Estructura coplanar con riel 2400mm para 4 paneles 30 mm, 60 m/s marca MIBET",
        "detail": "COPLANAR 4 P",
        "category": "ESTRUCTURA SOPORTE",
        "links": [
            "https://drive.google.com/file/d/1UfvLFoetcDVu-oYGaEGLcGcyZ6wOVCYF/view?usp=drive_link"
        ]
    },
    {
        "code": "EC6P60V30-2400",
        "description": "Estructura coplanar con riel 2400mm para 6 paneles 30 mm, 60 m/s marca MIBET",
        "detail": "COPLANAR 6 P",
        "category": "ESTRUCTURA SOPORTE",
        "links": [
            "https://drive.google.com/file/d/1UfvLFoetcDVu-oYGaEGLcGcyZ6wOVCYF/view?usp=drive_link"
        ]
    },
    {
        "code": "EC8P60V30-2400",
        "description": "Estructura coplanar con riel 2400mm para 8 paneles 30 mm, 60 m/s marca MIBET",
        "detail": "COPLANAR 8 P",
        "category": "ESTRUCTURA SOPORTE",
        "links": [
            "https://drive.google.com/file/d/1UfvLFoetcDVu-oYGaEGLcGcyZ6wOVCYF/view?usp=drive_link"
        ]
    },
    {
        "code": "EC10P60V30-2400",
        "description": "Estructura coplanar con riel 2400mm para 10 paneles 30 mm, 60 m/s marca MIBET",
        "detail": "COPLANAR 10 P",
        "category": "ESTRUCTURA SOPORTE",
        "links": [
            "https://drive.google.com/file/d/1UfvLFoetcDVu-oYGaEGLcGcyZ6wOVCYF/view?usp=drive_link"
        ]
    },
    {
        "code": "EC4P60V30-4800",
        "description": "Estructura coplanar con riel 4800mm para 4 paneles 30 mm, 60 m/s marca MIBET",
        "detail": "COPLANAR 4 P",
        "category": "ESTRUCTURA SOPORTE",
        "links": [
            "https://drive.google.com/file/d/1UfvLFoetcDVu-oYGaEGLcGcyZ6wOVCYF/view?usp=drive_link"
        ]
    },
    {
        "code": "EC8P60V30-4800",
        "description": "Estructura coplanar con riel 4800mm para 8 paneles 30 mm, 60 m/s marca MIBET",
        "detail": "COPLANAR 8 P",
        "category": "ESTRUCTURA SOPORTE",
        "links": [
            "https://drive.google.com/file/d/1UfvLFoetcDVu-oYGaEGLcGcyZ6wOVCYF/view?usp=drive_link"
        ]
    },
    {
        "code": "EC12P60V30-4800",
        "description": "Estructura coplanar con riel 4800mm para 12 paneles 30 mm, 60 m/s marca MIBET",
        "detail": "COPLANAR 12 P",
        "category": "ESTRUCTURA SOPORTE",
        "links": [
            "https://drive.google.com/file/d/1UfvLFoetcDVu-oYGaEGLcGcyZ6wOVCYF/view?usp=drive_link"
        ]
    },
    {
        "code": "EC16P60V30-4800",
        "description": "Estructura coplanar con riel 4800mm para 16 paneles 30 mm, 60 m/s marca MIBET",
        "detail": "COPLANAR 16 P",
        "category": "ESTRUCTURA SOPORTE",
        "links": [
            "https://drive.google.com/file/d/1UfvLFoetcDVu-oYGaEGLcGcyZ6wOVCYF/view?usp=drive_link"
        ]
    },
    {
        "code": "EC20P60V30-4800",
        "description": "Estructura coplanar con riel 4800mm para 20 paneles 30 mm, 60 m/s marca MIBET",
        "detail": "COPLANAR 20 P",
        "category": "ESTRUCTURA SOPORTE",
        "links": [
            "https://drive.google.com/file/d/1UfvLFoetcDVu-oYGaEGLcGcyZ6wOVCYF/view?usp=drive_link"
        ]
    },
    {
        "code": "ET2P60V30MIA",
        "description": "Estructura triangular 2 paneles 30 mm, 60 m/s marca MIBET",
        "detail": "TRIANGULAR",
        "category": "ESTRUCTURA SOPORTE",
        "links": [
            "https://drive.google.com/file/d/1wSZNTIBHk3ABpEQiiR3Mz-JZZWg86hGK/view?usp=sharing",
            "https://drive.google.com/file/d/1UfvLFoetcDVu-oYGaEGLcGcyZ6wOVCYF/view?usp=drive_link"
        ]
    },
    {
        "code": "EM2P60V30MIB",
        "description": "Estructura miniriel 2 paneles 40 mm, 60 m/s marca MIBET",
        "detail": "MINI RIEL",
        "category": "ESTRUCTURA SOPORTE",
        "links": [
            "https://drive.google.com/file/d/1a6nkxtOm8SEUAg75l4L30TjJ79aLt1qy/view?usp=sharing",
            "https://drive.google.com/file/d/1vKeViPZgjPuhlUkccBUWSOkH7SFBcBQg/view?usp=drive_link"
        ]
    },
    {
        "code": "ACOPLERIMIA1",
        "description": "Acople riel 100 mm para estructura coplanar y triangular marca MIBET",
        "detail": "ACOPLE",
        "category": "ESTRUCTURA SOPORTE",
        "links": []
    },
    {
        "code": "WEBH0022BL01",
        "description": "Bloque de hormigón de 22 Kg. Alto 200 mm /Largo 255 mm / Ancho 210 mm. Incluye bulón de 3/8 con arandela.",
        "detail": "WEGA ENERGY",
        "category": "ESTRUCTURA SOPORTE",
        "links": [
            "https://drive.google.com/file/d/1B8sDHaOjFlssqzIg6vv6qLkmq1MFMPcF/view?usp=share_link"
        ]
    },
    {
        "code": "WEBH0042BL01",
        "description": "Bloque de hormigón de 42 Kg. Alto 200 mm /Largo 510 mm / Ancho 210 mm. Incluye bulón de 3/8 con arandela.",
        "detail": "WEGA ENERGY",
        "category": "ESTRUCTURA SOPORTE",
        "links": [
            "https://drive.google.com/file/d/1XRDahLfUXGGGoS27H7vjBFDrPpvjO4re/view?usp=share_link"
        ]
    },
    {
        "code": "WESOPTEJAAA1",
        "description": "Soporte para montar estructura en techo de teja. Material: Hierro con terminacion en Pintura Negra epoxi horneada texturada y Pre tratamiento de galvanoplastia.",
        "detail": "WEGA ENERGY",
        "category": "ESTRUCTURA SOPORTE",
        "links": [
            "https://drive.google.com/file/d/11t31CmWAJbas4_1rYJbhy_nwGee8x1uZ/view?usp=sharing"
        ]
    },
    {
        "code": "WEMH-M0K5-12",
        "description": "Microinversor Off Grid onda sinusoidal modificada 500W - 50 HZ - 12V",
        "detail": "500W - 12V",
        "category": "MICRO INVERSORES OFF- GRID",
        "links": [
            "https://drive.google.com/file/d/1aIlhd6JRbkLTtbAFVBs6mXskmYLDPy8Y/view?usp=sharing"
        ]
    },
    {
        "code": "MIC2000TL-X2 (WIFI-X)",
        "description": "Inversor ON-GRID Monofásico Growatt MIC-2000TL-X2, 2000W/VA, MIC2000TL-X2, PV: 1MPPT/1 Ent, PVMax: 3000W/500V/16A. Teclado Táctil de configuración.",
        "detail": "2 kW",
        "category": "INVERSORES ON- GRID GROWATT",
        "links": [
            "https://drive.google.com/file/d/1b55OnR5nXgcGjbz90PELoL6jn9Ka2BEE/view?usp=sharing"
        ]
    },
    {
        "code": "MIC3000TL-X2 (WIFI-X)",
        "description": "Inversor ON-GRID Monofásico Growatt MIC-3000TL-X2, 3000W/VA, MIC3000TL-X2, PV: 1MPPT/1 Ent, PVMax: 4500W/550V/16A. Teclado Táctil de configuración.",
        "detail": "3 kW",
        "category": "INVERSORES ON- GRID GROWATT",
        "links": [
            "https://drive.google.com/file/d/1b55OnR5nXgcGjbz90PELoL6jn9Ka2BEE/view?usp=sharing"
        ]
    },
    {
        "code": "MIN5000TL-X2 (WIFI-X)",
        "description": "Inversor ON-GRID Monofásico 5000W, MIN5000TL-X2, PV: 2 MPPT/1 Ent, Max: 7500W/550V/16A. Teclado Táctil de configuración.",
        "detail": "5 kW",
        "category": "INVERSORES ON- GRID GROWATT",
        "links": [
            "https://drive.google.com/file/d/1S7ERySJxf00mlm0w47W9v99AgzQlC6JY/view?usp=sharing"
        ]
    },
    {
        "code": "MIN6000TL-X2 (WIFI-X)",
        "description": "Inversor ON-GRID Monofásico 6000W, MIN6000TL-X2, PV: 2 MPPT/1 Ent, Max: 9000W/550V/16A. Teclado Táctil de configuración.",
        "detail": "6 kW",
        "category": "INVERSORES ON- GRID GROWATT",
        "links": [
            "https://drive.google.com/file/d/1S7ERySJxf00mlm0w47W9v99AgzQlC6JY/view?usp=sharing"
        ]
    },
    {
        "code": "MOD5000TL3-X (WIFI-X)",
        "description": "Inversor ON-GRID Trifásico 5000W/5500VA, Growatt MOD5000TL3-X, PV: 2 MPPT/1 Ent, Max: 7500W/1100V/13A. Teclado Táctil de configuración. Modulo WIFI X incorporado",
        "detail": "6 kW",
        "category": "INVERSORES ON- GRID GROWATT",
        "links": [
            "https://drive.google.com/file/d/1w_QV_SZc52JsXnuPqoR4U9birU3rd3yn/view?usp=sharing"
        ]
    },
    {
        "code": "MOD6000TL3-X (WIFI-X)",
        "description": "Inversor ON-GRID Trifásico 6000W/6600VA, Growatt MOD6000TL3-X, PV: 2 MPPT/1 Ent, Max: 9000W/1100V/13A. Teclado Táctil de configuración.",
        "detail": "6 kW",
        "category": "INVERSORES ON- GRID GROWATT",
        "links": [
            "https://drive.google.com/file/d/1w_QV_SZc52JsXnuPqoR4U9birU3rd3yn/view?usp=sharing"
        ]
    },
    {
        "code": "MOD10KTL3-X2 PRO (WIFI-X)",
        "description": "Inversor ON-GRID Trifásico 10000W/11000VA, Growatt MOD10KTL3-X, PV: 2 MPPT/1 Ent, Max: 15000W/1100V/13A. Teclado Táctil de configuración.",
        "detail": "10 kW",
        "category": "INVERSORES ON- GRID GROWATT",
        "links": [
            "https://drive.google.com/file/d/1ZnosXClxl_3yxjRLzP17hoDnPpv0A_tD/view?usp=sharing"
        ]
    },
    {
        "code": "MID15KTL3-X (WIFI-X)",
        "description": "Inversor ON-GRID Trifásico 15000W/16600VA, Growatt MID15KTL3-X, PV: 2 MPPT/2 Ent, Max: 22500W/1100V/25A. Teclado Táctil de configuración.",
        "detail": "15 kw",
        "category": "INVERSORES ON- GRID GROWATT",
        "links": [
            "https://drive.google.com/file/d/1ChMyXDlXWdEuC6j0w7vCZSjyZ_oJGPns/view?usp=sharing"
        ]
    },
    {
        "code": "MID20KTL3-X2 (WIFI-X)",
        "description": "Inversor ON-GRID Trifásico 20000W/22200VA, Growatt MID20KTL3-X2, PV: 2 MPPT/2 Ent, PVMax: 30000W/1100V/32A. Teclado Táctil de configuración.",
        "detail": "20 kW",
        "category": "INVERSORES ON- GRID GROWATT",
        "links": [
            "https://drive.google.com/file/d/1npFfDO58a-LMg1-59kLb1S0axw7FoSvc/view?usp=sharing"
        ]
    },
    {
        "code": "MID25KTL3-X2 (WIFI-X)",
        "description": "Inversor ON-GRID Trifásico 25000W/27700VA, Growatt MID25KTL3-X2, PV: 2 MPPT/2 Ent, PVMax: 37500W/1100V/32A. Teclado Táctil de configuración.",
        "detail": "25 kW",
        "category": "INVERSORES ON- GRID GROWATT",
        "links": [
            "https://drive.google.com/file/d/1npFfDO58a-LMg1-59kLb1S0axw7FoSvc/view?usp=sharing"
        ]
    },
    {
        "code": "MID30KTL3-X2 (WIFI-X)",
        "description": "Inversor ON-GRID Trifásico 30000W/33300VA, Growatt MID30KTL3-X2, PV: 2 MPPT/2/3 Ent, Max: 45000W/1100V/32A/48A. Teclado Táctil de configuración.",
        "detail": "30 kW",
        "category": "INVERSORES ON- GRID GROWATT",
        "links": [
            "https://drive.google.com/file/d/1hRYYAAibc-Xg5ojX211V5FQMpTSlDc3Y/view?usp=sharing"
        ]
    },
    {
        "code": "MID40KTL3-X2 (WIFI-X)",
        "description": "Inversor ON-GRID Trifásico 40000W/44400VA, Growatt MID40KTL3-X2, PV: 4 MPPT/2 Ent, Max: 60000W/1100V/32A. Teclado Táctil de configuración.",
        "detail": "40 kW",
        "category": "INVERSORES ON- GRID GROWATT",
        "links": [
            "https://drive.google.com/file/d/1hRYYAAibc-Xg5ojX211V5FQMpTSlDc3Y/view"
        ]
    },
    {
        "code": "MAX50KTL3-LV",
        "description": "Inversor ON-GRID Trifásico 50000W/55500VA, Growatt MAX50KTL3 LV, PV: 6 MPPT/2 Ent, Max: 75000W/1100V/26A. Teclado Táctil de configuración.",
        "detail": "50 kw",
        "category": "INVERSORES ON- GRID GROWATT",
        "links": [
            "https://drive.google.com/file/d/1z5xerRPR5ahU8LhI30N1mSPYGbAGOjjf/view?usp=sharing"
        ]
    },
    {
        "code": "MAX50KTL3 LV(AFCI) (WIFI-X)",
        "description": "Inversor ON-GRID Trifásico 50000W/55500VA, Growatt MAX50KTL3 LV, PV: 6 MPPT/2 Ent, Max: 75000W/1100V/26A. Teclado Táctil de configuración. Protección anti arco",
        "detail": "50 kw",
        "category": "INVERSORES ON- GRID GROWATT",
        "links": [
            "https://drive.google.com/file/d/1z5xerRPR5ahU8LhI30N1mSPYGbAGOjjf/view?usp=sharing"
        ]
    },
    {
        "code": "MAX60KTL3-LV(AFCI) (WIFI-X)",
        "description": "Inversor ON-GRID Trifásico 60000W/66600VA, Growatt MAX60KTL3 LV, PV: 6 MPPT/2 Ent, Max: 90000W/1100V/26A. Teclado Táctil de configuración. Protección anti arco",
        "detail": "60 kW",
        "category": "INVERSORES ON- GRID GROWATT",
        "links": [
            "https://drive.google.com/file/d/1z5xerRPR5ahU8LhI30N1mSPYGbAGOjjf/view?usp=sharing"
        ]
    },
    {
        "code": "MAX80KTL3-LV",
        "description": "Inversor ON-GRID Trifásico 80000W/88000VA, Growatt MAX80KTL3 LV, PV: 7 MPPT/2 Ent, Max: 120000W/600V/26A. Teclado Táctil de configuración.",
        "detail": "80 kW",
        "category": "INVERSORES ON- GRID GROWATT",
        "links": [
            "https://drive.google.com/file/d/12CSVV-LqvUG9omdF14bPCzdWqyxKgE7D/view?usp=sharing"
        ]
    },
    {
        "code": "MAX80KTL3 LV(AFCI) (WIFI-X)",
        "description": "Inversor ON-GRID Trifásico 80000W/88000VA, Growatt MAX80KTL3 LV (AFCI), PV: 7 MPPT/2 Ent, Max: 120000W/600V/26A. Teclado Táctil de configuración. Protección anti arco",
        "detail": "80 kW",
        "category": "INVERSORES ON- GRID GROWATT",
        "links": [
            "https://drive.google.com/file/d/12CSVV-LqvUG9omdF14bPCzdWqyxKgE7D/view?usp=sharing"
        ]
    },
    {
        "code": "MAX110KTL3-X2 LV(AFCI) (WIFI-X)",
        "description": "Inversor ON-GRID Trifásico 110000W/121000VA, Growatt MAX110KTL3-X2 LV, PV: 8 MPPT/2 Ent, Max: 165000W/1100V/45A. Teclado Táctil de configuración. Protección anti arco",
        "detail": "110 kW",
        "category": "INVERSORES ON- GRID GROWATT",
        "links": [
            "https://drive.google.com/file/d/1eppjIcnIFm_4I5nXjYB3FeFuJo6ZmmqU/view?usp=sharing"
        ]
    },
    {
        "code": "MAX125KTL3-X2 LV(AFCI) (WIFI-X)",
        "description": "Inversor ON-GRID Trifásico 125000W/137500VA, Growatt MAX125KTL3-X2 LV, PV: 8 MPPT/2 Ent, Max: 187500W/1100V/45A. Teclado Táctil de configuración. Protección anti arco",
        "detail": "125 kW",
        "category": "INVERSORES ON- GRID GROWATT",
        "links": [
            "https://drive.google.com/file/d/1eppjIcnIFm_4I5nXjYB3FeFuJo6ZmmqU/view?usp=sharing"
        ]
    },
    {
        "code": "SPF3000TL HVM-24 (WIFI-F)",
        "description": "Inversor OFF-GRID/Cargador, Growatt SPF3000TL-HVM-24, Onda Senoidal Pura, 3000W/3000VA; Bat: 24VDC, PV Max: 1 MPPT-1500W/102V. Entrada Aux/Cargador 220VAC. Teclado Táctil de configuración.",
        "detail": "3 kW",
        "category": "INVERSORES  OFF- GRID GROWATT",
        "links": [
            "https://drive.google.com/file/d/1jeYviTnHj2fySZpiyy0zk8SlHDT4r7PR/view?usp=sharing"
        ]
    },
    {
        "code": "SPF3000TL HVM-48 (WIFI-F)",
        "description": "Inversor OFF-GRID/Cargador, Growatt SPF3000TL-HVM-48, Onda Senoidal Pura, 3000W/3000VA; Bat: 48VDC, PV Max: 1 MPPT-1800W/145V. Entrada Aux/Cargador 220VAC. Teclado Táctil de configuración.",
        "detail": "3 kW",
        "category": "INVERSORES  OFF- GRID GROWATT",
        "links": [
            "https://drive.google.com/file/d/1jeYviTnHj2fySZpiyy0zk8SlHDT4r7PR/view?usp=sharing"
        ]
    },
    {
        "code": "SPF3500ES (WIFI-F)",
        "description": "Inversor OFF-GRID/Cargador, Growatt SPF3500ES, Onda Senoidal Pura, 3500W/3500VA; Bat: 48VDC, PV Max: 1 MPPT-4500W/450V. Entrada Aux/Cargador 220VAC. Permite poner 6 unidades iguales en paralelo a la salida. Posibilidad de armar red trifásica. Comparten banco de baterías. Teclado Táctil de configuración.",
        "detail": "3,5 kW",
        "category": "INVERSORES  OFF- GRID GROWATT",
        "links": [
            "https://drive.google.com/file/d/15-JG8mc6eqhgUYfEbnvz0RwQ2nxAzthV/view?usp=sharing"
        ]
    },
    {
        "code": "SPF6000ES PLUS (WIFI-F)",
        "description": "Inversor OFF-GRID/Cargador, Growatt SPF6000ES PLUS, Onda Senoidal Pura, 6000W/6000VA; Bat: 48VDC, PV Max: 2 MPPT-8000W/450V. Entrada Aux/Cargador 220VAC. Permite poner 6 unidades iguales en paralelo a la salida. Posibilidad de armar red trifásica. Comparten banco de baterías.",
        "detail": "6 kW",
        "category": "INVERSORES  OFF- GRID GROWATT",
        "links": [
            "https://drive.google.com/file/d/1OK-Hv2erRGXpmoxf8ZyBUhWZrQz1UWlD/view?usp=sharing"
        ]
    },
    {
        "code": "SPH3000",
        "description": "Inversor Híbrido Monofásico/Cargador, Growatt SPH3000, Onda Senoidal Pura en Off Grid, 3000W/3000VA, 3000W en EPS; Bat: 48VDC, PV: 2 MPPT 1 Ent, Max:  6600W/550V/12A. Menú por botonera para configuración.",
        "detail": "3 kW",
        "category": "INVERSORES HÍBRIDOS GROWATT",
        "links": [
            "https://drive.google.com/file/d/1Aoq3UQG055iM_U3ASG5wNytQSA_M8XzT/view?usp=sharing"
        ]
    },
    {
        "code": "SPH5000",
        "description": "Inversor Híbrido Monofásico/Cargador, Growatt SPH5000, Onda Senoidal Pura en Off Grid, 5000W/5000VA, 3000W en EPS; Bat: 48VDC, PV: 2 MPPT 1 Ent, Max:  8000W/550V/12A. Menú por botonera para configuración.",
        "detail": "5 kW",
        "category": "INVERSORES HÍBRIDOS GROWATT",
        "links": [
            "https://drive.google.com/file/d/1Aoq3UQG055iM_U3ASG5wNytQSA_M8XzT/view?usp=sharing"
        ]
    },
    {
        "code": "SPH10000TL3BH-UP",
        "description": "Inversor Híbrido Trifasico/Cargador, Growatt SPH10000TL3, Onda Senoidal Pura en Off Grid, 10000W/10000VA, 10000W en EPS; Bat: 100~550VDC, PV: 2 MPPT 1 Ent, Max:  13000W/1000V/12A. Menú por botonera para configuración.",
        "detail": "10 kW",
        "category": "INVERSORES HÍBRIDOS GROWATT",
        "links": [
            "https://drive.google.com/file/d/1cAetW62E2iKsWAkYsC4ZgYuvk-6os0MC/view?usp=sharing"
        ]
    },
    {
        "code": "SPI4000",
        "description": "Inversor OFF-GRID trifásico recomendado para bombas de agua de 4 HP",
        "detail": "4 HP",
        "category": "INVERSOR OFF-GRID PARA BOMBA DE AGUA",
        "links": [
            "https://drive.google.com/file/d/1Q3dZLR79lyyeMIykRcEersBqXgOrIE-d/view?usp=sharing"
        ]
    },
    {
        "code": "SPI5500",
        "description": "Inversor OFF-GRID trifásico recomendado para bombas de agua de 5 HP",
        "detail": "5 HP",
        "category": "INVERSOR OFF-GRID PARA BOMBA DE AGUA",
        "links": [
            "https://drive.google.com/file/d/1Q3dZLR79lyyeMIykRcEersBqXgOrIE-d/view?usp=sharing"
        ]
    },
    {
        "code": "SPI7500",
        "description": "Inversor OFF-GRID trifásico recomendado para bombas de agua de 7,5 HP",
        "detail": "7,5 HP",
        "category": "INVERSOR OFF-GRID PARA BOMBA DE AGUA",
        "links": [
            "https://drive.google.com/file/d/1Q3dZLR79lyyeMIykRcEersBqXgOrIE-d/view?usp=sharing"
        ]
    },
    {
        "code": "SPI9200",
        "description": "Inversor OFF-GRID trifásico recomendado para bombas de agua de 10 HP",
        "detail": "10 HP",
        "category": "INVERSOR OFF-GRID PARA BOMBA DE AGUA",
        "links": [
            "https://drive.google.com/file/d/1Q3dZLR79lyyeMIykRcEersBqXgOrIE-d/view?usp=sharing"
        ]
    },
    {
        "code": "SPI 11000",
        "description": "Inversor OFF-GRID trifásico recomendado para bombas de agua de 12,5 HP",
        "detail": "12,5 HP",
        "category": "INVERSOR OFF-GRID PARA BOMBA DE AGUA",
        "links": [
            "https://drive.google.com/file/d/1Q3dZLR79lyyeMIykRcEersBqXgOrIE-d/view?usp=sharing"
        ]
    },
    {
        "code": "SPI 15000",
        "description": "Inversor OFF-GRID trifásico recomendado para bombas de agua de 17,5 HP",
        "detail": "17,5 HP",
        "category": "INVERSOR OFF-GRID PARA BOMBA DE AGUA",
        "links": [
            "https://drive.google.com/file/d/1Q3dZLR79lyyeMIykRcEersBqXgOrIE-d/view?usp=sharing"
        ]
    },
    {
        "code": "SPI 18500",
        "description": "Inversor OFF-GRID trifásico recomendado para bombas de agua de 20 HP",
        "detail": "20 HP",
        "category": "INVERSOR OFF-GRID PARA BOMBA DE AGUA",
        "links": [
            "https://drive.google.com/file/d/1Q3dZLR79lyyeMIykRcEersBqXgOrIE-d/view?usp=sharing"
        ]
    },
    {
        "code": "SPI 22000",
        "description": "Inversor OFF-GRID trifásico recomendado para bombas de agua de 25 HP",
        "detail": "25 HP",
        "category": "INVERSOR OFF-GRID PARA BOMBA DE AGUA",
        "links": [
            "https://drive.google.com/file/d/1Q3dZLR79lyyeMIykRcEersBqXgOrIE-d/view?usp=sharing"
        ]
    },
    {
        "code": "SPM",
        "description": "Unidad Limitador de inyeccion MONOFASICO, Modelo Growatt SPM, (Eastron SD230), protocolo MODBUS por RS485",
        "detail": "SPM",
        "category": "ACCESORIOS GROWATT",
        "links": [
            "https://drive.google.com/file/d/1VslC7BCWlM7ZOZyzUChMCwPmwv7hiX8Z/view?usp=sharing"
        ]
    },
    {
        "code": "TPM",
        "description": "Unidad Limitador de inyeccion TRIFASICO, Modelo Growatt TPM, (Eastron SD630), protocolo MODBUS por RS485",
        "detail": "TPM",
        "category": "ACCESORIOS GROWATT",
        "links": [
            "https://drive.google.com/file/d/1VslC7BCWlM7ZOZyzUChMCwPmwv7hiX8Z/view?usp=sharing"
        ]
    },
    {
        "code": "TPM-CT-E(250A)",
        "description": "Limitador de inyección Growatt TPM-CT-E(250A) trifásico",
        "detail": "TPM",
        "category": "ACCESORIOS GROWATT",
        "links": [
            "https://drive.google.com/file/d/1e-c7tsi60AUZ100w4JviuYb50yNfitxk/view?usp=sharing"
        ]
    },
    {
        "code": "TPM-CT-E (600A)",
        "description": "Limitador de inyección Growatt TPM-CT-E(600A) trifásico",
        "detail": "TPM",
        "category": "ACCESORIOS GROWATT",
        "links": [
            "https://drive.google.com/file/d/1e-c7tsi60AUZ100w4JviuYb50yNfitxk/view?usp=sharing"
        ]
    },
    {
        "code": "Shinemaster",
        "description": "Shinemaster Growatt",
        "detail": "",
        "category": "ACCESORIOS GROWATT",
        "links": [
            "https://drive.google.com/file/d/1sY_lxsFTNu8GS0hODB2mQxrFqi-XPidg/view?usp=sharing"
        ]
    },
    {
        "code": "Shine 4G-X",
        "description": "Shine 4G-X Growatt",
        "detail": "4G",
        "category": "ACCESORIOS GROWATT",
        "links": [
            "https://drive.google.com/file/d/12R8nZrAogmok0W0DLAxkbWIifx7DdWOz/view?usp=sharing"
        ]
    },
    {
        "code": "WESEM300K4WA",
        "description": "Smart energy manager 300kW 3W+N+PE con CT",
        "detail": "SEM",
        "category": "ACCESORIOS GROWATT",
        "links": [
            "https://drive.google.com/file/d/1ol4QAdckLnUgxLTn8RJJL4pd293ig9aU/view?usp=sharing"
        ]
    },
    {
        "code": "WESEM600K4WA",
        "description": "Smart energy manager 600kW 3W+N+PE con CT",
        "detail": "SEM",
        "category": "ACCESORIOS GROWATT",
        "links": [
            "https://drive.google.com/file/d/1ol4QAdckLnUgxLTn8RJJL4pd293ig9aU/view?usp=sharing"
        ]
    },
    {
        "code": "WESEM01MW4WA",
        "description": "Smart energy manager 1MW 3W+N+PE con CT",
        "detail": "SEM",
        "category": "ACCESORIOS GROWATT",
        "links": [
            "https://drive.google.com/file/d/1ol4QAdckLnUgxLTn8RJJL4pd293ig9aU/view?usp=sharing"
        ]
    },
    {
        "code": "WESEM02MW4WA",
        "description": "Smart energy manager 2MW 3W+N+PE con CT",
        "detail": "SEM",
        "category": "ACCESORIOS GROWATT",
        "links": [
            "https://drive.google.com/file/d/1ol4QAdckLnUgxLTn8RJJL4pd293ig9aU/view?usp=sharing"
        ]
    },
    {
        "code": "WIFI-F",
        "description": "Dongle ShineWiFi-F.",
        "detail": "WIFI",
        "category": "ACCESORIOS GROWATT",
        "links": [
            "https://drive.google.com/file/d/1D7LuIDQO4eR7rUscdPZEe9vbPN7XFBdL/view?usp=sharing"
        ]
    },
    {
        "code": "WIFI-X",
        "description": "Dongle ShineWiFi-X.",
        "detail": "WIFI",
        "category": "ACCESORIOS GROWATT",
        "links": [
            "https://drive.google.com/file/d/16pB8dz8c43H2xHzDJVgUnkgO8o9lwetC/view?usp=sharing"
        ]
    },
    {
        "code": "SLAN-X",
        "description": "Dongle ShineLAN-X.",
        "detail": "WIFI",
        "category": "ACCESORIOS GROWATT",
        "links": [
            "https://drive.google.com/file/d/1xdA4Q0NF88CsLozt1E92EyzGz6cTfmsO/view?usp=sharing"
        ]
    },
    {
        "code": "Hope5.0L-B1",
        "description": "Batería de Litio Growatt modelo Hope5.0L-B1. 5,12 kWh, 51,2 V DOD 98% 6000 ciclos,  hasta 48 Baterias en paralelo.",
        "detail": "5,12 kWh",
        "category": "BATERÍAS DE LITIO GROWATT",
        "links": [
            "https://drive.google.com/file/d/1bvmUFEEFg3RA3tHelJIYVFQDPDl1cq03/view?usp=sharing"
        ]
    },
    {
        "code": "Hope5.0L-B1 KIT",
        "description": "Kit de accesorios Growatt Hope5.0L-B1",
        "detail": "",
        "category": "BATERÍAS DE LITIO GROWATT",
        "links": [
            "https://drive.google.com/file/d/1bvmUFEEFg3RA3tHelJIYVFQDPDl1cq03/view?usp=sharing"
        ]
    },
    {
        "code": "HOPE 16.0LM-A1",
        "description": "Batería de Litio Growatt modelo HOPE16.0LM-A1. 16,0 kWh, 51,2 V DOD 95% 6000 ciclos, hasta 48 Baterías en paralelo. Compatible con: SPF3000TLHVM-48/SPF3500ES/SPF5000ES/SPF6000ES PLUS.",
        "detail": "16 kWh",
        "category": "BATERÍAS DE LITIO GROWATT",
        "links": [
            "https://drive.google.com/file/d/1374LJw3FqPP1ISvpwPsOTb8iiCtrXcgj/view?usp=sharing"
        ]
    },
    {
        "code": "HVC 60050-A1",
        "description": "BMS modelo HVC 60050-A1 para batería ARK 2.5H-A1",
        "detail": "",
        "category": "BATERÍAS DE LITIO GROWATT",
        "links": [
            "https://drive.google.com/file/d/1aw2vCcuOJrfQXlj_rRNstIRH6WiP45yg/view?usp=sharing"
        ]
    },
    {
        "code": "ARK 2.5H-A1",
        "description": "Batería de Litio Growatt modelo ARK 2.5H-A1. 2,56 kWh (50 Ah), 153,6 V a 512 V DOD 90% 6000 ciclos, hasta 10 Baterias por torre. Compatible con: SPH10000TL3BH-UP. Comunicación CAN.",
        "detail": "2,56 kWh",
        "category": "BATERÍAS DE LITIO GROWATT",
        "links": [
            "https://drive.google.com/file/d/1aw2vCcuOJrfQXlj_rRNstIRH6WiP45yg/view?usp=sharing"
        ]
    },
    {
        "code": "ARK 2.5H-A1 cable",
        "description": "Set de cables ARK 2.5H-A1 cable",
        "detail": "",
        "category": "BATERÍAS DE LITIO GROWATT",
        "links": []
    },
    {
        "code": "ARK 2.5H-A1 Series cable",
        "description": "Set de cables ARK 2.5H-A1 Series cable",
        "detail": "",
        "category": "BATERÍAS DE LITIO GROWATT",
        "links": []
    },
    {
        "code": "ARK2.5H-A2",
        "description": "Batería de Litio Growatt modelo ARK 2.5H-A2. 2,56 kWh (50 Ah), 153,6 V a 512 V DOD 90% 6000 ciclos, hasta 10 Baterias por torre. Compatible con: SPH10000TL3BH-UP. Comunicación CAN.",
        "detail": "2,56 kWh",
        "category": "BATERÍAS DE LITIO GROWATT",
        "links": [
            "https://drive.google.com/file/d/1K66HH5P8ZNkSOsXnpTfs_GZdp1iFy3wm/view?usp=sharing"
        ]
    },
    {
        "code": "ARK2.5H-A2 CABLE",
        "description": "Set de cables ARK 2.5H-A2 cable",
        "detail": "",
        "category": "BATERÍAS DE LITIO GROWATT",
        "links": []
    },
    {
        "code": "ARK2.5H-A2 CABLE SERIE",
        "description": "Set de cables ARK 2.5H-A2 Series cable",
        "detail": "",
        "category": "BATERÍAS DE LITIO GROWATT",
        "links": []
    },
    {
        "code": "ARK Battery Base",
        "description": "Base para batería ARK",
        "detail": "",
        "category": "BATERÍAS DE LITIO GROWATT",
        "links": []
    },
    {
        "code": "ARK Battery Wall Bracket",
        "description": "Soporte de pared para batería ARK",
        "detail": "",
        "category": "BATERÍAS DE LITIO GROWATT",
        "links": []
    },
    {
        "code": "HOPE5.5L-A1 + HOPE5.5L-A1 KIT",
        "description": "Batería de Litio Growatt modelo HOPE5.5L-A1. 5,5 kWh, 51,2 V DOD 93% 6000 ciclos,  hasta 12 Baterias en paralelo. Compatible con: SPF3000TLHVM-48/SPF3500ES/SPF5000ES/SPF6000ES PLUS.",
        "detail": "5,5 kWh",
        "category": "BATERÍAS DE LITIO GROWATT",
        "links": [
            "https://drive.google.com/file/d/1uqXMarcNwkloVaIHM-hCDNsS1Cprfkhy/view?usp=sharing"
        ]
    },
    {
        "code": "AXE 5.0L-C1",
        "description": "Batería de Litio Growatt modelo AXE 5.0L-C1. 5,0 kWh (100 Ah), 51,2 V DOD 92% 6000 ciclos, 10 Baterias por torre. Compatible con: SPH3000 a 6000 Monofasicos, SPF 3000-5000 HVM 48 y SPF 3500-5000 ES. Comunicación CAN en SPH y CAN y RS485 en SPF.",
        "detail": "5,0 kWh",
        "category": "BATERÍAS DE LITIO GROWATT",
        "links": [
            "https://drive.google.com/file/d/1weX1U_QSU0AO_WFNXyQawrwNSPZuEnzr/view?usp=sharing"
        ]
    },
    {
        "code": "AXE 5.12L Cable",
        "description": "Set de cables AXE 5.12L Cable",
        "detail": "",
        "category": "BATERÍAS DE LITIO GROWATT",
        "links": []
    },
    {
        "code": "AXE 5.12L Base",
        "description": "Base para batería AXE",
        "detail": "",
        "category": "BATERÍAS DE LITIO GROWATT",
        "links": []
    },
    {
        "code": "AXE HUB",
        "description": "Battery Hub compatible con baterías de litio Growatt",
        "detail": "",
        "category": "BATERÍAS DE LITIO GROWATT",
        "links": [
            "https://drive.google.com/file/d/1csryGJoVrYvVmSevbIbkQEsB8ZDQsWW1/view?usp=sharing"
        ]
    },
    {
        "code": "CE-1P6KEG",
        "description": "Inversor On Grid monofásico 6kW, 2MPPTs. Incluye módulo WiFi y CT. 5 Años de garantía.",
        "detail": "6 kW",
        "category": "INVERSORES ON- GRID CHISAGE",
        "links": [
            "https://drive.google.com/file/d/1t-SdjaHymCERo_jP3qpEKovuVAb51C3e/view?usp=sharing"
        ]
    },
    {
        "code": "CE-3P5KEG-Pro",
        "description": "Inversor On Grid trifásico 5kW, 2MPPTs. Incluye módulo WiFi y CT. 5 Años de garantía.",
        "detail": "5 kW",
        "category": "INVERSORES ON- GRID CHISAGE",
        "links": [
            "https://drive.google.com/file/d/1t-SdjaHymCERo_jP3qpEKovuVAb51C3e/view?usp=sharing"
        ]
    },
    {
        "code": "CE-3P6KEG-Pro",
        "description": "Inversor On Grid trifásico 6kW, 2MPPTs. Incluye módulo WiFi y CT. 5 Años de garantía.",
        "detail": "6 kW",
        "category": "INVERSORES ON- GRID CHISAGE",
        "links": [
            "https://drive.google.com/file/d/1zfSuhb0YER_OiPwPDayVHkKEaB8qBmTl/view?usp=sharing"
        ]
    },
    {
        "code": "CE-3P15KEG",
        "description": "Inversor On Grid trifásico 15kW, 3MPPTs. Incluye módulo WiFi y CT. 5 Años de garantía.",
        "detail": "15 kW",
        "category": "INVERSORES ON- GRID CHISAGE",
        "links": [
            "https://drive.google.com/file/d/1LHfCc2u8L5hInO4oHl3GLfWOGceytecd/view?usp=sharing"
        ]
    },
    {
        "code": "CE-3P20KEG",
        "description": "Inversor On Grid trifásico 20kW, 3MPPTs. Incluye módulo WiFi y CT. 5 Años de garantía.",
        "detail": "20 kW",
        "category": "INVERSORES ON- GRID CHISAGE",
        "links": [
            "https://drive.google.com/file/d/1LHfCc2u8L5hInO4oHl3GLfWOGceytecd/view?usp=sharing"
        ]
    },
    {
        "code": "CE-3P75KEG",
        "description": "Inversor On Grid trifásico 75kW, 6MPPTs. Incluye módulo WiFi y CT. 5 Años de garantía.",
        "detail": "75 kW",
        "category": "INVERSORES ON- GRID CHISAGE",
        "links": [
            "https://drive.google.com/file/d/1c4wCJ6kVlPrdwxK8YkYmtEJ98f-YbuDp/view?usp=sharing"
        ]
    },
    {
        "code": "CE-3P110KEG",
        "description": "Inversor On Grid trifásico 110kW, 9MPPTs. Incluye módulo WiFi y CT. 5 Años de garantía.",
        "detail": "110 kW",
        "category": "INVERSORES ON- GRID CHISAGE",
        "links": [
            "https://drive.google.com/file/d/1c4wCJ6kVlPrdwxK8YkYmtEJ98f-YbuDp/view?usp=sharing"
        ]
    },
    {
        "code": "CE2430-EU-80-H",
        "description": "Inversor OFF-GRID, CHISAGE CE2430-EU-80-H, Onda Senoidal Pura, 3300W/6000VA; Bat: 24VDC, PV Max: 1 MPPT-4000W/500V. Tension 220VAC. Incluye dongle WiFi. Garantía 1 año.",
        "detail": "3,3 kW",
        "category": "INVERSORES OFFGRID CHISAGE",
        "links": [
            "https://drive.google.com/file/d/1llAaLILWW3CJg9gvskXgfuU7kkZ4gMkQ/view?usp=sharing"
        ]
    },
    {
        "code": "Cer-4.4G1-LE",
        "description": "Inversor Off Grid, Cer-4.4G1-LE, Onda Senoidal Pura, 4400W; Bat: 24 VDC, PV Max: 1 MPPT-7040W/500V. Tension 220VAC. Paralelizable hasta 20 unidades. Incluye WiFi. IP65. Garantía 5 años.",
        "detail": "5,5 kW",
        "category": "INVERSORES OFFGRID CHISAGE",
        "links": [
            "https://drive.google.com/file/d/1KwHhZm3bNZ4iw5Bnp5zH36NFhdBtX5zy/view?usp=sharing"
        ]
    },
    {
        "code": "CE4850-EU-80-H(220V)",
        "description": "Inversor off-grid, CE4850-EU-80-H(220), Onda Senoidal Pura, 5000W/10000VA; Bat: 48VDC, PV Max: 1 MPPT-5200W/500V. Tension 220VAC. Incluye dongle WiFi. Garantía 1 año.",
        "detail": "5,5 kW",
        "category": "INVERSORES OFFGRID CHISAGE",
        "links": [
            "https://drive.google.com/file/d/1zjIUsK7vRfBiRUWv1V7IqTBS-2BXC0a0/view?usp=sharing"
        ]
    },
    {
        "code": "CEP4850-EU-80-H(220V)",
        "description": "Inversor Off Grid, CEP4850-EU-80-H(220), Onda Senoidal Pura, 5500W; Bat: 48VDC, PV Max: 1 MPPT-5500W/500V. Tension 220VAC. Paralelizable hasta 6 unidades. Incluye dongle WiFi. Garantía 1 año.",
        "detail": "5,5 kW",
        "category": "INVERSORES OFFGRID CHISAGE",
        "links": [
            "https://drive.google.com/file/d/1zjIUsK7vRfBiRUWv1V7IqTBS-2BXC0a0/view?usp=sharing"
        ]
    },
    {
        "code": "Plu-6.6G1-LE",
        "description": "Inversor Off Grid, Plu-6.6G1-LE, Onda Senoidal Pura, 6600W; Bat: 48 VDC, PV Max: 2 MPPT-10600W/500V. Tension 220VAC. Paralelizable hasta 20 unidades. Incluye WiFi. IP65. Garantía 5 años.",
        "detail": "6,6 kW",
        "category": "INVERSORES OFFGRID CHISAGE",
        "links": [
            "https://drive.google.com/file/d/1wO1xqLXUBT1PO-QgxcMJZLOshtsTw8wi/view?usp=sharing"
        ]
    },
    {
        "code": "Ven-5G2-LE",
        "description": "Inversor Hibrido monofásico 5kW, 48V. PV Max: 2 MPPT-7500W/500V. Paralelizable hasta 20 unidades. Incluye módulo WiFi y CT. IP65. 5 Años de garantía.",
        "detail": "5 kW",
        "category": "INVERSORES HÍBRIDOS CHISAGE",
        "links": [
            "https://drive.google.com/file/d/11c010EhOL84IdiOvDuHOB_xET5rYjA7E/view?usp=sharing"
        ]
    },
    {
        "code": "Jup-10G2-LE",
        "description": "Inversor hibrido monofásico 10 kW, 48V. Incluye módulo WiFi y CT. 5 años de garantía.",
        "detail": "10 kW",
        "category": "INVERSORES HÍBRIDOS CHISAGE",
        "links": [
            "https://drive.google.com/file/d/11Ca7ZJrFud2CEG3XbyG761AFJ_O1x_zK/view?usp=sharing"
        ]
    },
    {
        "code": "Mars-6G2-LE",
        "description": "Inversor Hibrido trifásico 6kW, 48V. Incluye módulo WiFi y CT. IP65. 5 Años de garantía.",
        "detail": "6 kW",
        "category": "INVERSORES HÍBRIDOS CHISAGE",
        "links": [
            "https://drive.google.com/file/d/1Bhrie3nCJxImAftstXcV4-VMGYwSiQ9J/view?usp=sharing"
        ]
    },
    {
        "code": "Mars-8G2-LE",
        "description": "Inversor Hibrido trifásico 8kW, 48V. Incluye módulo WiFi y CT. IP65. 5 Años de garantía.",
        "detail": "8 kW",
        "category": "INVERSORES HÍBRIDOS CHISAGE",
        "links": [
            "https://drive.google.com/file/d/1Bhrie3nCJxImAftstXcV4-VMGYwSiQ9J/view?usp=sharing"
        ]
    },
    {
        "code": "Mars-10G2-LE",
        "description": "Inversor Hibrido trifásico 10kW, 48V. Incluye módulo WiFi y CT. IP65. 5 Años de garantía.",
        "detail": "10 kW",
        "category": "INVERSORES HÍBRIDOS CHISAGE",
        "links": [
            "https://drive.google.com/file/d/1Bhrie3nCJxImAftstXcV4-VMGYwSiQ9J/view?usp=sharing"
        ]
    },
    {
        "code": "Mars-14G2-LE",
        "description": "Inversor Hibrido trifásico 14kW, 48V. Incluye módulo WiFi y CT. IP65. 5 Años de garantía.",
        "detail": "14 kW",
        "category": "INVERSORES HÍBRIDOS CHISAGE",
        "links": [
            "https://drive.google.com/file/d/1Bhrie3nCJxImAftstXcV4-VMGYwSiQ9J/view?usp=sharing"
        ]
    },
    {
        "code": "Merc-20G1A-HE",
        "description": "Inversor hibrido trifásico 20 kW. 2 entradas independientes de BMS. Apto para cargas desbalanceadas. Paralelizable hasta 20 unidades. 3 MPPT/6 string . Apto para torre de baterías de litio de alta tensión. Soporta picos de potencia hasta 1,5 veces potencia nominal por 10s. IP65. Wifi  y limitador de inyeccion incluido.  5 años de garantía.",
        "detail": "20 kW HV",
        "category": "INVERSORES HÍBRIDOS CHISAGE",
        "links": [
            "https://drive.google.com/file/d/1yMppYJfTPmJvWtzlwDVIBueJUMvObjB8/view?usp=sharing"
        ]
    },
    {
        "code": "Merc-30G1A-HE",
        "description": "Inversor hibrido trifásico 20 kW. 2 entradas independientes de BMS. Apto para cargas desbalanceadas. Paralelizable hasta 20 unidades. 3 MPPT/6 string . Apto para torre de baterías de litio de alta tensión. Soporta picos de potencia hasta 1,5 veces potencia nominal por 10s. IP65. Wifi  y limitador de inyeccion incluido.  5 años de garantía.",
        "detail": "30 kW HV",
        "category": "INVERSORES HÍBRIDOS CHISAGE",
        "links": [
            "https://drive.google.com/file/d/1yMppYJfTPmJvWtzlwDVIBueJUMvObjB8/view?usp=sharing"
        ]
    },
    {
        "code": "Merc-40G1A-HE",
        "description": "Inversor hibrido trifásico 40 kW. 2 entradas independientes de BMS. Apto para cargas desbalanceadas. Paralelizable hasta 20 unidades. 4 MPPT/8 string . Apto para torre de baterías de litio de alta tensión. Soporta picos de potencia hasta 1,5 veces potencia nominal por 10s. IP65. Wifi  y limitador de inyeccion incluido.  5 años de garantía.",
        "detail": "40 kW HV",
        "category": "INVERSORES HÍBRIDOS CHISAGE",
        "links": [
            "https://drive.google.com/file/d/1yMppYJfTPmJvWtzlwDVIBueJUMvObjB8/view?usp=sharing"
        ]
    },
    {
        "code": "Merc-50G1A-HE",
        "description": "Inversor hibrido trifásico 50 kW. 2 entradas independientes de BMS. Apto para cargas desbalanceadas. Paralelizable hasta 20 unidades. 5 MPPT/10 string . Apto para torre de baterías de litio de alta tensión. Soporta picos de potencia hasta 1,5 veces potencia nominal por 10s. IP65. Wifi  y limitador de inyeccion incluido.  5 años de garantía.",
        "detail": "50 kW HV",
        "category": "INVERSORES HÍBRIDOS CHISAGE",
        "links": [
            "https://drive.google.com/file/d/1yMppYJfTPmJvWtzlwDVIBueJUMvObjB8/view?usp=sharing"
        ]
    },
    {
        "code": "Merc-60G1A-HE",
        "description": "Inversor hibrido trifásico 60 kW. 2 entradas independientes de BMS. Apto para cargas desbalanceadas. Paralelizable hasta 20 unidades. 5 MPPT/10 string . Apto para torre de baterías de litio de alta tensión. Soporta picos de potencia hasta 1,5 veces potencia nominal por 10s. IP65. Wifi  y limitador de inyeccion incluido.  5 años de garantía.",
        "detail": "60 kW HV",
        "category": "INVERSORES HÍBRIDOS CHISAGE",
        "links": [
            "https://drive.google.com/file/d/1yMppYJfTPmJvWtzlwDVIBueJUMvObjB8/view?usp=sharing"
        ]
    },
    {
        "code": "SPM-D-80A-CH",
        "description": "Meter CHINT 80A Directo - DDSU666 Single Phase Smart Meter",
        "detail": "SPM-D-80A-CH",
        "category": "ACCESORIOS CHISAGE",
        "links": [
            "https://drive.google.com/file/d/1cTlvxrLO9zT_Y-5_mr45ehwLD1U1hGBa/view?usp=sharing"
        ]
    },
    {
        "code": "TPM-D-80A-CH",
        "description": "Meter CHINT 80A Directo - DTSU666 Three Phase Smart Meter",
        "detail": "TPM-D-80A-CH",
        "category": "ACCESORIOS CHISAGE",
        "links": [
            "https://drive.google.com/file/d/1105UezD8vgLc3cGyw2XIdoB9H0AS1FF0/view?usp=sharing"
        ]
    },
    {
        "code": "TPM-CT- 250A -CH",
        "description": "Meter CHINT 250A CT - DTSU666-G Splitting Phase 4P Smart Meter 250A 50mA",
        "detail": "TPM-CT- 250A -CH",
        "category": "ACCESORIOS CHISAGE",
        "links": [
            "https://drive.google.com/file/d/1oF_1_NlB6iAtzDgoukWR3MnULAF3lNSD/view?usp=sharing"
        ]
    },
    {
        "code": "Battery Rack Chisage",
        "description": "Rack para 5 baterías MOON5-R o MOON5-R-PRO",
        "detail": "",
        "category": "BATERÍAS DE LITIO CHISAGE",
        "links": [
            "https://drive.google.com/file/d/12ZMsEXo9uDz6xjEzoajYwBLP6KvDQm9I/view?usp=sharing"
        ]
    },
    {
        "code": "Pho5-W",
        "description": "Batería de Litio 5,12 kWh, 25,6V/200Ah, IP21 para montaje sobre pared.. Incluye juego de cables para conexión al inversor. 5 años de garantía.",
        "detail": "5,12 kWh",
        "category": "BATERÍAS DE LITIO CHISAGE",
        "links": [
            "https://drive.google.com/file/d/15hASfzL7J5iig1xSeHXW7h1nJtyF61zl/view?usp=sharing"
        ]
    },
    {
        "code": "MOON5-R",
        "description": "Batería de Litio 5,12 kWh, 51,2V/100Ah, IP21 para montaje en racks. Incluye juego de cables para conexión al inversor. 5 años de garantía",
        "detail": "5,12 kWh",
        "category": "BATERÍAS DE LITIO CHISAGE",
        "links": [
            "https://drive.google.com/file/d/1IqpL0qxnaMTGJ8HF1m54TN4JLmnfqkbd/view?usp=sharing"
        ]
    },
    {
        "code": "MOON5-R-PRO",
        "description": "Batería de Litio 5,12 kWh, 51,2V/100Ah, IP21 para montaje en racks. Interruptor termomagnético. Incluye juego de cables para conexión al inversor. 5 años de garantía",
        "detail": "5,12 kWh",
        "category": "BATERÍAS DE LITIO CHISAGE",
        "links": [
            "https://drive.google.com/file/d/19YFZhhVJcZZF_sq9T_a9EsH2rxC5UPhM/view?usp=sharing"
        ]
    },
    {
        "code": "CE48100-W",
        "description": "Batería de Litio 5,12kWh, 51,2V/100Ah, IP65 para montaje sobre pared. Incluye juego de cables para conexión al inversor y paralelización. 5 años de garantía.",
        "detail": "5,12 kWh",
        "category": "BATERÍAS DE LITIO CHISAGE",
        "links": [
            "https://drive.google.com/file/d/1cAFn6QL3PTz9YvbHC-gyZw0V1FSK8OEL/view?usp=sharing"
        ]
    },
    {
        "code": "CE48200-W",
        "description": "Batería de Litio 10,24kWh, 51,2V/200Ah, IP65 para montaje sobre pared. Incluye juego de cables para conexión al inversor y paralelización. 5 años de garantía.",
        "detail": "10,24 kWh",
        "category": "BATERÍAS DE LITIO CHISAGE",
        "links": [
            "https://drive.google.com/file/d/1DDpX_u0nsS7_DUZf8HvnFkyAtSCZp2yy/view?usp=sharing"
        ]
    },
    {
        "code": "CAL30-RH",
        "description": "Torre de baterías de Alta Tensión 30kW. Iincluye RACK y BMS. Paralelizable hasta 4 torres. IP20. 5 Años de garantía.",
        "detail": "30 kWh",
        "category": "BATERÍAS DE LITIO CHISAGE",
        "links": [
            "https://drive.google.com/file/d/1QxkVYMJCMhxmaUV0Zrlg2SHOj7EZewXk/view?usp=sharing"
        ]
    },
    {
        "code": "CAL40-RH",
        "description": "Torre de baterías de Alta Tensión 40kW. Iincluye RACK y BMS. Paralelizable hasta 4 torres. IP20. 5 Años de garantía.",
        "detail": "40 kWh",
        "category": "BATERÍAS DE LITIO CHISAGE",
        "links": [
            "https://drive.google.com/file/d/1QxkVYMJCMhxmaUV0Zrlg2SHOj7EZewXk/view?usp=sharing"
        ]
    },
    {
        "code": "CAL50-RH",
        "description": "Torre de baterías de Alta Tensión 50kW. Iincluye RACK y BMS. Paralelizable hasta 4 torres. IP20. 5 Años de garantía.",
        "detail": "50 kWh",
        "category": "BATERÍAS DE LITIO CHISAGE",
        "links": [
            "https://drive.google.com/file/d/1QxkVYMJCMhxmaUV0Zrlg2SHOj7EZewXk/view?usp=sharing"
        ]
    },
    {
        "code": "CAL60-RH",
        "description": "Torre de baterías de Alta Tensión 60kW. Iincluye RACK y BMS. Paralelizable hasta 4 torres. IP20. 5 Años de garantía.",
        "detail": "60 kWh",
        "category": "BATERÍAS DE LITIO CHISAGE",
        "links": [
            "https://drive.google.com/file/d/1QxkVYMJCMhxmaUV0Zrlg2SHOj7EZewXk/view?usp=sharing"
        ]
    },
    {
        "code": "GAN30-SH",
        "description": "Sistema de baterías apilables de 30 kWh, IP65 y 8000 ciclos. Garantía 5 años. Sistema de calefacción (opcional) y protección contra incendios (opcional).",
        "detail": "30 kWh",
        "category": "BATERÍAS DE LITIO CHISAGE",
        "links": [
            "https://drive.google.com/file/d/1mJlot0URa_-SLnotbBM1Gf_mHk0l3W07/view?usp=sharing"
        ]
    },
    {
        "code": "GAN38-SH",
        "description": "Sistema de baterías apilable de 38 kWh, IP65 y 8000 ciclos. Garantía 5 años. Sistema de calefacción (opcional) y protección contra incendios (opcional).",
        "detail": "38 kWh",
        "category": "BATERÍAS DE LITIO CHISAGE",
        "links": [
            "https://drive.google.com/file/d/1mJlot0URa_-SLnotbBM1Gf_mHk0l3W07/view?usp=sharing"
        ]
    },
    {
        "code": "GAN46-SH",
        "description": "Sistema de baterías apilable de 46 kWh, IP65 y 8000 ciclos. Garantía 5 años. Sistema de calefacción (opcional) y protección contra incendios (opcional).",
        "detail": "46 kWh",
        "category": "BATERÍAS DE LITIO CHISAGE",
        "links": [
            "https://drive.google.com/file/d/1mJlot0URa_-SLnotbBM1Gf_mHk0l3W07/view?usp=sharing"
        ]
    },
    {
        "code": "GAN53-SH",
        "description": "Sistema de baterías apilable de 53 kWh, IP65 y 8000 ciclos. Garantía 5 años. Sistema de calefacción (opcional) y protección contra incendios (opcional).",
        "detail": "53 kWh",
        "category": "BATERÍAS DE LITIO CHISAGE",
        "links": [
            "https://drive.google.com/file/d/1mJlot0URa_-SLnotbBM1Gf_mHk0l3W07/view?usp=sharing"
        ]
    },
    {
        "code": "GAN61-SH",
        "description": "Sistema de baterías apilable de 61 kWh, IP65 y 8000 ciclos. Garantía 5 años. Sistema de calefacción (opcional) y protección contra incendios (opcional).",
        "detail": "61 kWh",
        "category": "BATERÍAS DE LITIO CHISAGE",
        "links": [
            "https://drive.google.com/file/d/1mJlot0URa_-SLnotbBM1Gf_mHk0l3W07/view?usp=sharing"
        ]
    },
    {
        "code": "GAN69-SH",
        "description": "Sistema de baterías apilable de 69 kWh, IP65 y 8000 ciclos. Garantía 5 años. Sistema de calefacción (opcional) y protección contra incendios (opcional).",
        "detail": "69 kWh",
        "category": "BATERÍAS DE LITIO CHISAGE",
        "links": [
            "https://drive.google.com/file/d/1mJlot0URa_-SLnotbBM1Gf_mHk0l3W07/view?usp=sharing"
        ]
    },
    {
        "code": "OBE70",
        "description": "Torre de baterías de Alta Tensión 69,12kW con BMS. Iincluye gabinete refrigerado, detector de humo y extintor. Paralelizable hasta 8 torres por inversor MERC. IP54. 5 Años de garantía.",
        "detail": "69,12 kWh",
        "category": "BATERÍAS DE LITIO CHISAGE",
        "links": [
            "https://drive.google.com/file/d/1FZWuYuGf2AWxiFpTlO2b_cx2IGkL9LSz/view?usp=sharing"
        ]
    },
    {
        "code": "CAL112-RH",
        "description": "112kWh rack de baterías de alta tensión, 314Ah, 8000 ciclos, 16kWh/batería, 7 baterías+1 HV control box, IP20. Garantía 5 años.",
        "detail": "112 kWh",
        "category": "BATERÍAS DE LITIO CHISAGE",
        "links": [
            "https://drive.google.com/file/d/1JZo4MnFs3B7U2TrFAA5dedLCiNihk5k-/view?usp=sharing"
        ]
    },
    {
        "code": "CAL128-RH",
        "description": "128kWh rack de baterías de alta tensión, 314Ah, 8000 ciclos, 16kWh/batería, 8 baterías+1 HV control box, IP20. Garantía 5 años.",
        "detail": "128 kWh",
        "category": "BATERÍAS DE LITIO CHISAGE",
        "links": [
            "https://drive.google.com/file/d/1JZo4MnFs3B7U2TrFAA5dedLCiNihk5k-/view?usp=sharing"
        ]
    },
    {
        "code": "CAL144-RH",
        "description": "144kWh rack de baterías de alta tensión, 314Ah, 8000 ciclos, 16kWh/batería, 9 baterías+1 HV control box, IP20. Garantía 5 años.",
        "detail": "144 kWh",
        "category": "BATERÍAS DE LITIO CHISAGE",
        "links": [
            "https://drive.google.com/file/d/1JZo4MnFs3B7U2TrFAA5dedLCiNihk5k-/view?usp=sharing"
        ]
    },
    {
        "code": "CAL160-RH",
        "description": "160kWh rack de baterías de alta tensión, 314Ah, 8000 ciclos, 16kWh/batería, 10 baterías+1 HV control box, IP20. Garantía 5 años.",
        "detail": "160 kWh",
        "category": "BATERÍAS DE LITIO CHISAGE",
        "links": [
            "https://drive.google.com/file/d/1JZo4MnFs3B7U2TrFAA5dedLCiNihk5k-/view?usp=sharing"
        ]
    },
    {
        "code": "CAL176-RH",
        "description": "176kWh rack de baterías de alta tensión, 314Ah, 8000 ciclos, 16kWh/batería, 11 baterías+1 HV control box, IP20. Garantía 5 años.",
        "detail": "176 kWh",
        "category": "BATERÍAS DE LITIO CHISAGE",
        "links": [
            "https://drive.google.com/file/d/1JZo4MnFs3B7U2TrFAA5dedLCiNihk5k-/view?usp=sharing"
        ]
    },
    {
        "code": "CAL192-RH",
        "description": "192kWh rack de baterías de alta tensión, 314Ah, 8000 ciclos, 16kWh/batería, 12 baterías+1 HV control box, IP20. Garantía 5 años.",
        "detail": "192 kWh",
        "category": "BATERÍAS DE LITIO CHISAGE",
        "links": [
            "https://drive.google.com/file/d/1JZo4MnFs3B7U2TrFAA5dedLCiNihk5k-/view?usp=sharing"
        ]
    },
    {
        "code": "CAL208-RH",
        "description": "208kWh rack de baterías de alta tensión, 314Ah, 8000 ciclos, 16kWh/batería, 13 baterías+1 HV control box, IP20. Garantía 5 años.",
        "detail": "208 kWh",
        "category": "BATERÍAS DE LITIO CHISAGE",
        "links": [
            "https://drive.google.com/file/d/1JZo4MnFs3B7U2TrFAA5dedLCiNihk5k-/view?usp=sharing"
        ]
    },
    {
        "code": "CAL225-RH",
        "description": "225kWh rack de baterías de alta tensión, 314Ah, 8000 ciclos, 16kWh/batería, 14 baterías+1 HV control box, IP20. Garantía 5 años.",
        "detail": "225 kWh",
        "category": "BATERÍAS DE LITIO CHISAGE",
        "links": [
            "https://drive.google.com/file/d/1JZo4MnFs3B7U2TrFAA5dedLCiNihk5k-/view?usp=sharing"
        ]
    },
    {
        "code": "CAL241-RH",
        "description": "241kWh rack de baterías de alta tensión, 314Ah, 8000 ciclos, 16kWh/batería, 15 baterías+1 HV control box, IP20. Garantía 5 años.",
        "detail": "241 kWh",
        "category": "BATERÍAS DE LITIO CHISAGE",
        "links": [
            "https://drive.google.com/file/d/1JZo4MnFs3B7U2TrFAA5dedLCiNihk5k-/view?usp=sharing"
        ]
    },
    {
        "code": "CAL257-RH",
        "description": "257kWh rack de bateías de alta tensión, 314Ah, 8000 ciclos, 16kWh/batería, 16 baterías+1 HV control box, IP20. Garantía 5 años.",
        "detail": "257 kWh",
        "category": "BATERÍAS DE LITIO CHISAGE",
        "links": [
            "https://drive.google.com/file/d/1JZo4MnFs3B7U2TrFAA5dedLCiNihk5k-/view?usp=sharing"
        ]
    },
    {
        "code": "OBE261-Y",
        "description": "125kW/261kWh Gabinete all in one, Incluye PCS (Power Conversion System), EMS (Energy Management System), BMS (Battery Management System), 2 MPPT, Sistema de refrigeración, Sistema de Extinción de Incendios. Garantía 5 años.",
        "detail": "261 kWh",
        "category": "BATERÍAS DE LITIO CHISAGE",
        "links": [
            "https://drive.google.com/file/d/1rldPPN8e8Qa2KMnUi3iCMFK5nuRiCkgP/view?usp=sharing"
        ]
    },
    {
        "code": "OBE522-Y",
        "description": "250kW/522kWh Gabinete all in one, incluye PCS (Power Conversion System), EMS (Energy Management System), BMS (Battery Management System), Sistema de refrigeración, Sistema de Extinción de Incendios. Garantía 5 años.",
        "detail": "522 kWh",
        "category": "BATERÍAS DE LITIO CHISAGE",
        "links": [
            "https://drive.google.com/file/d/1pktaLOVxz1kjpanP8WG9W1nVGhLobWrn/view?usp=sharing"
        ]
    },
    {
        "code": "WEMIN-MKLX1210",
        "description": "Regulador de carga solar de baterías PWM, automático para baterías de 12V o 24V, hasta 10 amp. PV: 1 Ent, Max: 18V @12V/ 36V @24V. Entradas de paneles, baterías y salida a carga por bornera. 2 Puertos USB Tipo A para carga de Celulares/Tablet. Teclado de configuración de modos de carga, para baterías de Litio, AGM, Gel, Electrolito Líquido",
        "detail": "10 amp",
        "category": "REGULADOR DE CARGA SOLAR DE BATERÍAS",
        "links": []
    },
    {
        "code": "WEMIN-MKLX1230",
        "description": "Regulador de carga solar de baterías PWM, automático para baterías de 12V o 24V, hasta 30 amp. PV: 1 Ent, Max: 18V @12V/ 36V @24V. Entradas de paneles, baterías y salida a carga por bornera. 2 Puertos USB Tipo A para carga de Celulares/Tablet. Teclado de configuración de modos de carga, para baterías de Litio, AGM, Gel, Electrolito Líquido",
        "detail": "30 amp",
        "category": "REGULADOR DE CARGA SOLAR DE BATERÍAS",
        "links": []
    },
    {
        "code": "SUP2H1-3P-PV-1000 V",
        "description": "Dispositivo Protector de sobretensión (DPS) SUNTREE para corriente continua 1000V 20~40kA Tipo 2, 3 polos.",
        "detail": "",
        "category": "SUNTREE",
        "links": [
            "https://drive.google.com/file/d/1VT8zjt2n5h1jNMaVmQyqwI0gim6_8x6O/view?usp=sharing"
        ]
    },
    {
        "code": "SUP2H-2P-PV-500 V",
        "description": "Dispositivo Protector de sobretensión (DPS) SUNTREE para corriente continua 500V 20~40kA Tipo 2, 2 polos.",
        "detail": "",
        "category": "SUNTREE",
        "links": [
            "https://drive.google.com/file/d/1VT8zjt2n5h1jNMaVmQyqwI0gim6_8x6O/view?usp=sharing"
        ]
    },
    {
        "code": "SUP1H-2P-220 V-40",
        "description": "Dispositivo Protector de sobretensión (DPS) SUNTREE para corriente alterna 275V 20~40kA Tipo 2, 2 polos.",
        "detail": "",
        "category": "SUNTREE",
        "links": [
            "https://drive.google.com/file/d/11CTN_XTo28WNtzAo8U-CH6AmUMYHOpKH/view?usp=sharing"
        ]
    },
    {
        "code": "SUP1H-4P-380 V-40",
        "description": "Dispositivo Protector de sobretensión (DPS) SUNTREE para corriente alterna 385V 20~40kA Tipo 2, 4 polos.",
        "detail": "",
        "category": "SUNTREE",
        "links": [
            "https://drive.google.com/file/d/11CTN_XTo28WNtzAo8U-CH6AmUMYHOpKH/view?usp=sharing"
        ]
    },
    {
        "code": "SHLX-PV1-1000 V-BOX",
        "description": "Caja de combinación 1E/1S 1000 Vdc, DPS T2, Interruptor T 32 A, fusible 25 A",
        "detail": "",
        "category": "SUNTREE",
        "links": [
            "https://drive.google.com/file/d/18ZN3c_7en1yACILjTDN4RRjhJ_240G5h/view?usp=sharing"
        ]
    },
    {
        "code": "SHLX-PV1-500 V-BOX",
        "description": "Caja de combinación 1E/1S 500 Vdc, DPS T2, Interruptor T 32 A, fusible 25 A",
        "detail": "",
        "category": "SUNTREE",
        "links": [
            "https://drive.google.com/file/d/1rqtG8-MNAk03MhAYAKp13vGL2qgmcSWd/view?usp=sharing"
        ]
    },
    {
        "code": "SL7N-2P-550V-25A",
        "description": "Interruptor Termomagnético DC 550V 2P 25 A",
        "detail": "",
        "category": "SUNTREE",
        "links": [
            "https://drive.google.com/file/d/1sBYSV2-NHf2hb-RG9H4KvFt83uB60cYc/view?usp=sharing"
        ]
    },
    {
        "code": "SL7N-2P-550V-40A",
        "description": "Interruptor Termomagnético DC 550V 2P 40 A",
        "detail": "",
        "category": "SUNTREE",
        "links": [
            "https://drive.google.com/file/d/1sBYSV2-NHf2hb-RG9H4KvFt83uB60cYc/view?usp=sharing"
        ]
    },
    {
        "code": "SM8-BAT-500V-250A",
        "description": "Seccionador Baterias hasta 500V y 250A",
        "detail": "",
        "category": "SUNTREE",
        "links": [
            "https://drive.google.com/file/d/1oVN2STwY5XbXme1sjBinqMjMABDsiAFd/view?usp=sharing"
        ]
    },
    {
        "code": "PMCN40-MC4",
        "description": "Conector MC4 1500 VDC, 40 A, 6mm2",
        "detail": "",
        "category": "SUNTREE",
        "links": [
            "https://drive.google.com/file/d/1n4ZUOi5ObTIjx-L42gHHZdkmIBMNRRIa/view?usp=sharing"
        ]
    },
    {
        "code": "SRD-30-PORTAF",
        "description": "Porta Fusible 1P 1100 VDC",
        "detail": "",
        "category": "SUNTREE",
        "links": [
            "https://drive.google.com/file/d/1aQJlvzSqJPPqLa5MbMwYGHt3pi0GIYs5/view?usp=sharing"
        ]
    },
    {
        "code": "SRF-30-20A-1000V",
        "description": "Fusible 20 A-1000 Vdc",
        "detail": "",
        "category": "SUNTREE",
        "links": [
            "https://drive.google.com/file/d/1aQJlvzSqJPPqLa5MbMwYGHt3pi0GIYs5/view?usp=sharing"
        ]
    },
    {
        "code": "SRF-30-25A-1000V",
        "description": "Fusible 25 A-1000 Vdc",
        "detail": "",
        "category": "SUNTREE",
        "links": [
            "https://drive.google.com/file/d/1aQJlvzSqJPPqLa5MbMwYGHt3pi0GIYs5/view?usp=sharing"
        ]
    },
    {
        "code": "WLMC42M/H",
        "description": "Juego de conectores MC4  Paralelo 2M/H  - 2H/M x 1000V.",
        "detail": "MC4 paralelo",
        "category": "ACCESORIOS DE INSTALACIÓN",
        "links": []
    },
    {
        "code": "WLCSR-4",
        "description": "Cable solar, rojo, 1 x 4 mm2, cobre estañado, 90C - UV. Marca Conducom. Venta por metro.",
        "detail": "x metro lineal",
        "category": "ACCESORIOS DE INSTALACIÓN",
        "links": []
    },
    {
        "code": "WLCSR-4-100MTS",
        "description": "Cable solar, rojo, 1 x 4 mm2, cobre estañado, 90C - UV. Marca Conducom en rollo de 100 mts.",
        "detail": "Rollo 100 mts",
        "category": "ACCESORIOS DE INSTALACIÓN",
        "links": []
    },
    {
        "code": "WLCSR-4-300MTS",
        "description": "Cable solar, rojo, 1 x 4 mm2, cobre estañado, 90C - UV. Marca Conducom en rollo de 300 mts.",
        "detail": "Rollo 300 mts",
        "category": "ACCESORIOS DE INSTALACIÓN",
        "links": []
    },
    {
        "code": "WLCSR-4-500MTS",
        "description": "Cable solar, rojo, 1 x 4 mm2, cobre estañado, 90C - UV. Marca Conducom en rollo de 500 mts.",
        "detail": "Rollo 500 mts",
        "category": "ACCESORIOS DE INSTALACIÓN",
        "links": []
    },
    {
        "code": "WLCSN-4",
        "description": "Cable solar, Negro, 1 x 4 mm2, cobre estañado, 90C - UV.Marca Conducom. Venta por metro.",
        "detail": "x metro lineal",
        "category": "ACCESORIOS DE INSTALACIÓN",
        "links": []
    },
    {
        "code": "WLCSN-4-100MTS",
        "description": "Cable solar, negro, 1 x 4 mm2, cobre estañado, 90C - UV. Marca Conducom en rollo de 100 mts.",
        "detail": "Rollo 100 mts",
        "category": "ACCESORIOS DE INSTALACIÓN",
        "links": []
    },
    {
        "code": "WLCSN-4-300MTS",
        "description": "Cable solar, negro, 1 x 4 mm2, cobre estañado, 90C - UV. Marca Conducom en rollo de 300 mts.",
        "detail": "Rollo 300 mts",
        "category": "ACCESORIOS DE INSTALACIÓN",
        "links": []
    },
    {
        "code": "WLCSN-4-500MTS",
        "description": "Cable solar, negro, 1 x 4 mm2, cobre estañado, 90C - UV. Marca Conducom en rollo de 500 mts.",
        "detail": "Rollo 500 mts",
        "category": "ACCESORIOS DE INSTALACIÓN",
        "links": []
    },
    {
        "code": "WLCSR-6",
        "description": "Cable solar, rojo, 1 x 6 mm2, cobre estañado, 90C - UV. Marca Conducom. Venta por metro.",
        "detail": "x metro lineal",
        "category": "ACCESORIOS DE INSTALACIÓN",
        "links": []
    },
    {
        "code": "WLCSR-6-100MTS",
        "description": "Cable solar, rojo, 1 x 6 mm2, cobre estañado, 90C - UV. Marca Conducom en rollo de 100 mts.",
        "detail": "Rollo 100 mts",
        "category": "ACCESORIOS DE INSTALACIÓN",
        "links": []
    },
    {
        "code": "WLCSR-6-300MTS",
        "description": "Cable solar, rojo, 1 x 6 mm2, cobre estañado, 90C - UV. Marca Conducom en rollo de 300 mts.",
        "detail": "Rollo 300 mts",
        "category": "ACCESORIOS DE INSTALACIÓN",
        "links": []
    },
    {
        "code": "WLCSR-6-500MTS",
        "description": "Cable solar, rojo, 1 x 6 mm2, cobre estañado, 90C - UV. Marca Conducom en rollo de 500 mts.",
        "detail": "Rollo 500 mts",
        "category": "ACCESORIOS DE INSTALACIÓN",
        "links": []
    },
    {
        "code": "WLCSN-6",
        "description": "Cable solar, Negro, 1 x 6 mm2, cobre estañado, 90C - UV. Marca Conducom. Venta por metro.",
        "detail": "x metro lineal",
        "category": "ACCESORIOS DE INSTALACIÓN",
        "links": []
    },
    {
        "code": "WLCSN-6-100MTS",
        "description": "Cable solar, negro, 1 x 6 mm2, cobre estañado, 90C - UV. Marca Conducom en rollo de 100 mts.",
        "detail": "Rollo 100 mts",
        "category": "ACCESORIOS DE INSTALACIÓN",
        "links": []
    },
    {
        "code": "WLCSN-6-300MTS",
        "description": "Cable solar, negro, 1 x 6 mm2, cobre estañado, 90C - UV. Marca Conducom en rollo de 300 mts.",
        "detail": "Rollo 300 mts",
        "category": "ACCESORIOS DE INSTALACIÓN",
        "links": []
    },
    {
        "code": "WLCSN-6-500MTS",
        "description": "Cable solar, negro, 1 x 6 mm2, cobre estañado, 90C - UV. Marca Conducom en rollo de 500 mts.",
        "detail": "Rollo 500 mts",
        "category": "ACCESORIOS DE INSTALACIÓN",
        "links": []
    },
    {
        "code": "WE-CUR-10",
        "description": "Cable unipolar Rojo 10mm2. Marca Conducom.",
        "detail": "x metro lineal",
        "category": "ACCESORIOS DE INSTALACIÓN",
        "links": []
    },
    {
        "code": "WE-CUN-10",
        "description": "Cable unipolar Negro 10mm2. Marca Conducom.",
        "detail": "x metro lineal",
        "category": "ACCESORIOS DE INSTALACIÓN",
        "links": []
    },
    {
        "code": "WE-SUB-3X2.5",
        "description": "Cable Subterránero 3x2,5 mm2. Marca Conducom.",
        "detail": "x metro lineal",
        "category": "ACCESORIOS DE INSTALACIÓN",
        "links": []
    },
    {
        "code": "WE-SUB-3X4",
        "description": "Cable Subterránero 3x4 mm2. Marca Conducom.",
        "detail": "x metro lineal",
        "category": "ACCESORIOS DE INSTALACIÓN",
        "links": []
    },
    {
        "code": "KAISE-12100",
        "description": "Batería KAISE VRLA 12V 100Ah",
        "detail": "12 Vcc - 100Ah",
        "category": "BATERÍAS KAISE",
        "links": [
            "https://drive.google.com/file/d/18c-2DsFkGVIyEb4mvpHQP_eOJWrlmNzn/view?usp=sharing"
        ]
    },
    {
        "code": "KAISE-12150",
        "description": "Batería KAISE de Gel VRLA 12V 150Ah",
        "detail": "12 Vcc - 150Ah",
        "category": "BATERÍAS KAISE",
        "links": [
            "https://drive.google.com/file/d/1y-D-cPJKPwPcv6PlJsLtSnRwwnvi2ElH/view?usp=sharing"
        ]
    },
    {
        "code": "KAISE-12200",
        "description": "Batería KAISE de Gel VRLA 12V 200Ah",
        "detail": "12 Vcc - 200Ah",
        "category": "BATERÍAS KAISE",
        "links": [
            "https://drive.google.com/file/d/1sVLMRAaQDD1pqDtlB12Pb7B8bz9ovP1T/view?usp=share_link"
        ]
    },
    {
        "code": "KAISE-12250",
        "description": "Batería KAISE de Gel VRLA 12V 250Ah",
        "detail": "12 Vcc - 250Ah",
        "category": "BATERÍAS KAISE",
        "links": [
            "https://drive.google.com/file/d/1B38sW39xpYLX2iD8beUOngj1P2Y0-0gF/view?usp=sharing"
        ]
    },
    {
        "code": "KP500",
        "description": "Batería Portatil de Litio KAISE 500W",
        "detail": "500 W",
        "category": "BATERÍAS KAISE",
        "links": [
            "https://drive.google.com/file/d/1NVHcCDZ8CEpq4swmyoIwRutPXzgEwVYn/view?usp=sharing"
        ]
    },
    {
        "code": "KP1200",
        "description": "Batería Portatil de Litio KAISE 1200W",
        "detail": "1200 W",
        "category": "BATERÍAS KAISE",
        "links": [
            "https://drive.google.com/file/d/1y7jrUfrK6vdGq3V3na6Bta35KjtzL1uc/view?usp=sharing"
        ]
    },
    {
        "code": "KP2000",
        "description": "Batería Portatil de Litio KAISE 2000W",
        "detail": "2000 W",
        "category": "BATERÍAS KAISE",
        "links": [
            "https://drive.google.com/file/d/1mUIkCglI0x13rDysqD_lWiUfYqIeCrh-/view?usp=sharing"
        ]
    },
    {
        "code": "WLSWH150NP",
        "description": "Termotanque solar 150 litros no presurizado Epoxi",
        "detail": "150 L",
        "category": "TERMOTANQUES, COLECTORES Y ACCESORIOS",
        "links": [
            "https://drive.google.com/file/d/1bB0Zm4qIx8_TDWhSRl6Jh1p9fwgLWrbQ/view?usp=sharing"
        ]
    },
    {
        "code": "WLSWH200NP",
        "description": "Termotanque solar 200 litros no presurizado Epoxi",
        "detail": "200 L",
        "category": "TERMOTANQUES, COLECTORES Y ACCESORIOS",
        "links": [
            "https://drive.google.com/file/d/1bB0Zm4qIx8_TDWhSRl6Jh1p9fwgLWrbQ/view?usp=sharing"
        ]
    },
    {
        "code": "WLSWH250NP",
        "description": "Termotanque solar 250 litros no presurizado Epoxi",
        "detail": "250 L",
        "category": "TERMOTANQUES, COLECTORES Y ACCESORIOS",
        "links": [
            "https://drive.google.com/file/d/1bB0Zm4qIx8_TDWhSRl6Jh1p9fwgLWrbQ/view?usp=sharing"
        ]
    },
    {
        "code": "WLSWH300NP",
        "description": "Termotanque solar 300 litros no presurizado Epoxi",
        "detail": "300 L",
        "category": "TERMOTANQUES, COLECTORES Y ACCESORIOS",
        "links": [
            "https://drive.google.com/file/d/1bB0Zm4qIx8_TDWhSRl6Jh1p9fwgLWrbQ/view?usp=sharing"
        ]
    },
    {
        "code": "WLTSI150NP",
        "description": "Termotanque solar 150 litros no presurizado inox",
        "detail": "150 L",
        "category": "TERMOTANQUES, COLECTORES Y ACCESORIOS",
        "links": [
            "https://drive.google.com/file/d/1bB0Zm4qIx8_TDWhSRl6Jh1p9fwgLWrbQ/view?usp=sharing"
        ]
    },
    {
        "code": "WLTSI200NP",
        "description": "Termotanque solar 200 litros no presurizado inox",
        "detail": "200 L",
        "category": "TERMOTANQUES, COLECTORES Y ACCESORIOS",
        "links": [
            "https://drive.google.com/file/d/1bB0Zm4qIx8_TDWhSRl6Jh1p9fwgLWrbQ/view?usp=sharing"
        ]
    },
    {
        "code": "WLTSI250NP",
        "description": "Termotanque solar 250 litros no presurizado inox",
        "detail": "250 L",
        "category": "TERMOTANQUES, COLECTORES Y ACCESORIOS",
        "links": [
            "https://drive.google.com/file/d/1bB0Zm4qIx8_TDWhSRl6Jh1p9fwgLWrbQ/view?usp=sharing"
        ]
    },
    {
        "code": "WLTSI300NP",
        "description": "Termotanque solar 300 litros no presurizado inox",
        "detail": "300 L",
        "category": "TERMOTANQUES, COLECTORES Y ACCESORIOS",
        "links": [
            "https://drive.google.com/file/d/1bB0Zm4qIx8_TDWhSRl6Jh1p9fwgLWrbQ/view?usp=sharing"
        ]
    },
    {
        "code": "WLSWH150HP",
        "description": "Termotanque solar 150 litros heat pipe",
        "detail": "150 L",
        "category": "TERMOTANQUES, COLECTORES Y ACCESORIOS",
        "links": [
            "https://drive.google.com/file/d/1bB0Zm4qIx8_TDWhSRl6Jh1p9fwgLWrbQ/view?usp=sharing."
        ]
    },
    {
        "code": "WLSWH200HP",
        "description": "Termotanque solar 200 litros heat pipe",
        "detail": "200 L",
        "category": "TERMOTANQUES, COLECTORES Y ACCESORIOS",
        "links": [
            "https://drive.google.com/file/d/1bB0Zm4qIx8_TDWhSRl6Jh1p9fwgLWrbQ/view?usp=sharing."
        ]
    },
    {
        "code": "WLSWH300HP",
        "description": "Termotanque solar 300 litros heat pipe",
        "detail": "300 L",
        "category": "TERMOTANQUES, COLECTORES Y ACCESORIOS",
        "links": [
            "https://drive.google.com/file/d/1bB0Zm4qIx8_TDWhSRl6Jh1p9fwgLWrbQ/view?usp=sharing."
        ]
    },
    {
        "code": "WLSWH30TNP",
        "description": "Colector solar NP de 30 tubos",
        "detail": "",
        "category": "TERMOTANQUES, COLECTORES Y ACCESORIOS",
        "links": []
    },
    {
        "code": "WLSWH30THP",
        "description": "Colector solar HP de 30 tubos",
        "detail": "",
        "category": "TERMOTANQUES, COLECTORES Y ACCESORIOS",
        "links": []
    },
    {
        "code": "WLSWHRES2000",
        "description": "Resistencia eléctrica para termotanques de 150 a 200 litros",
        "detail": "2000 W",
        "category": "TERMOTANQUES, COLECTORES Y ACCESORIOS",
        "links": []
    },
    {
        "code": "EX500.06WEA1",
        "description": "Kit para instalación de termotanques en techos con pendiente",
        "detail": "",
        "category": "TERMOTANQUES, COLECTORES Y ACCESORIOS",
        "links": [
            "https://drive.google.com/file/d/16aMqLwEOultYiHUW1yXKFr9x6Vc4GNDW/view?usp=sharing"
        ]
    },
    {
        "code": "WECDSTK8FA01",
        "description": "Controlador de temperatura y nivel digital para termotanque solar TK-8",
        "detail": "",
        "category": "TERMOTANQUES, COLECTORES Y ACCESORIOS",
        "links": [
            "https://drive.google.com/file/d/1ULtlhF9vvnXXVNCpJN0NxkchmzTmUE0R/view?usp=sharing"
        ]
    },
    {
        "code": "WE-TK7Y-A01",
        "description": "Controlador TK7 de temperatura y resistencia calefactora para termotanque HP",
        "detail": "",
        "category": "TERMOTANQUES, COLECTORES Y ACCESORIOS",
        "links": []
    },
    {
        "code": "WLSWHVT34",
        "description": "Válvula mezcladora 3/4'' rosca macho",
        "detail": "",
        "category": "TERMOTANQUES, COLECTORES Y ACCESORIOS",
        "links": [
            "https://drive.google.com/file/d/1DzRWXrYxmmAIf2uVzM2iPhdvA-Ey6Vpt/view?usp=sharing"
        ]
    },
    {
        "code": "WLSWHVT1P",
        "description": "Válvula mezcladora 1''",
        "detail": "",
        "category": "TERMOTANQUES, COLECTORES Y ACCESORIOS",
        "links": [
            "https://drive.google.com/file/d/1rVkCOmv_rWlMqhV9HIhxszVOifbIIWHV/view?usp=sharing"
        ]
    },
    {
        "code": "WLSWHTUBOS1.6MM",
        "description": "Tubo de repuesto NP 58 mm pared 1,60 mm",
        "detail": "",
        "category": "TERMOTANQUES, COLECTORES Y ACCESORIOS",
        "links": []
    },
    {
        "code": "WLSWHTUBOS2MM",
        "description": "Tubo de repuesto NP 58 mm pared 2,00 mm",
        "detail": "",
        "category": "TERMOTANQUES, COLECTORES Y ACCESORIOS",
        "links": []
    },
    {
        "code": "WLSWHTHP",
        "description": "Tubo de repuesto HP 58 mm",
        "detail": "",
        "category": "TERMOTANQUES, COLECTORES Y ACCESORIOS",
        "links": []
    },
    {
        "code": "WLTVPR",
        "description": "Válvula reguladora de presión",
        "detail": "",
        "category": "TERMOTANQUES, COLECTORES Y ACCESORIOS",
        "links": []
    },
    {
        "code": "WLSWHTA8L",
        "description": "Tanque de prellenado de 8 litros",
        "detail": "",
        "category": "TERMOTANQUES, COLECTORES Y ACCESORIOS",
        "links": []
    },
    {
        "code": "WLTSIT8L",
        "description": "Tanque de prellenado de 8 litros inoxidable",
        "detail": "",
        "category": "TERMOTANQUES, COLECTORES Y ACCESORIOS",
        "links": []
    },
    {
        "code": "WLSWHANODOMGROS",
        "description": "Barra de magnesio Roscado",
        "detail": "",
        "category": "TERMOTANQUES, COLECTORES Y ACCESORIOS",
        "links": []
    },
    {
        "code": "WLSWHANODOMG",
        "description": "Barra de magnesio",
        "detail": "",
        "category": "TERMOTANQUES, COLECTORES Y ACCESORIOS",
        "links": []
    },
    {
        "code": "WLSWHORING",
        "description": "O- Ring de silicona para tubos de 58 mm",
        "detail": "",
        "category": "TERMOTANQUES, COLECTORES Y ACCESORIOS",
        "links": []
    },
    {
        "code": "WLSWHGUARDA",
        "description": "Guardapolvo de silicona para tubos de 58 mm",
        "detail": "",
        "category": "TERMOTANQUES, COLECTORES Y ACCESORIOS",
        "links": []
    },
    {
        "code": "WLSWHCAZOLETANP",
        "description": "Cazoleta plástica para apoyo de tubos de 58 mm NP",
        "detail": "",
        "category": "TERMOTANQUES, COLECTORES Y ACCESORIOS",
        "links": []
    },
    {
        "code": "WLSWHCAZOLETAHP",
        "description": "Cazoleta plástica para apoyo de tubos de 58 mm HP",
        "detail": "",
        "category": "TERMOTANQUES, COLECTORES Y ACCESORIOS",
        "links": []
    },
    {
        "code": "WLTAPONNP",
        "description": "tapon de silicona de 58 mm para termo NP",
        "detail": "",
        "category": "TERMOTANQUES, COLECTORES Y ACCESORIOS",
        "links": []
    },
    {
        "code": "WLSWHTAPARES",
        "description": "Tapa plástica para resistencia eléctrica",
        "detail": "",
        "category": "TERMOTANQUES, COLECTORES Y ACCESORIOS",
        "links": []
    },
    {
        "code": "WLSWHBTA8L",
        "description": "Base de goma para tanque de prellenado",
        "detail": "",
        "category": "TERMOTANQUES, COLECTORES Y ACCESORIOS",
        "links": []
    },
    {
        "code": "WLSWHSNORKELL",
        "description": "Snorkel largo 35 cm",
        "detail": "",
        "category": "TERMOTANQUES, COLECTORES Y ACCESORIOS",
        "links": []
    },
    {
        "code": "WLSWHSNORKELC",
        "description": "Snorkel corto 29 cm",
        "detail": "",
        "category": "TERMOTANQUES, COLECTORES Y ACCESORIOS",
        "links": []
    },
    {
        "code": "WLSWHTAPON11/4P",
        "description": "Tapón de plástico rosca macho 1 1/4'' para entrada de resistencia",
        "detail": "",
        "category": "TERMOTANQUES, COLECTORES Y ACCESORIOS",
        "links": []
    },
    {
        "code": "WLSWHTAPON11/4M",
        "description": "Tapón de metálico rosca macho 1 1/4'' para entrada de resistencia",
        "detail": "",
        "category": "TERMOTANQUES, COLECTORES Y ACCESORIOS",
        "links": []
    },
    {
        "code": "WLSWHTAPON3/4",
        "description": "Tapón de bronce rosca hembra 3/4'' para entrada de agua",
        "detail": "",
        "category": "TERMOTANQUES, COLECTORES Y ACCESORIOS",
        "links": []
    },
    {
        "code": "WLSWHVALNP",
        "description": "Válvula anti retorno para Termotanque NP",
        "detail": "",
        "category": "TERMOTANQUES, COLECTORES Y ACCESORIOS",
        "links": []
    },
    {
        "code": "WLSWHVALHP",
        "description": "Válvula anti retorno para Termotanque HP",
        "detail": "",
        "category": "TERMOTANQUES, COLECTORES Y ACCESORIOS",
        "links": []
    },
    {
        "code": "WLSWHVALALIVIO",
        "description": "Válvula de alivio rosca macho para Termotanque HP (99°C-6 bar)",
        "detail": "",
        "category": "TERMOTANQUES, COLECTORES Y ACCESORIOS",
        "links": []
    },
    {
        "code": "WLSWH-FP10",
        "description": "Filtro de polifosfato completo. Incluye cartucho recargable con 1Kg de polifosfato",
        "detail": "",
        "category": "TERMOTANQUES, COLECTORES Y ACCESORIOS",
        "links": [
            "https://drive.google.com/file/d/178oQTYmdkvsIbTa1_ud-L_lTtNOaVuMo/view?usp=sharing"
        ]
    },
    {
        "code": "WEINX100TDA1",
        "description": "Termotanque inoxidable 100 litros placa plana directo",
        "detail": "DIRECTO",
        "category": "TERMOTANQUES Y COLECTORES PLACA PLANA. TANQUES DE ACUMULACIÓN SISTEMA SPLIT.",
        "links": [
            "https://drive.google.com/file/d/1htjKsyzkohXM0HWhj1t5rzrlVgUSl_Np/view?usp=sharing"
        ]
    },
    {
        "code": "WEINX180TDA1",
        "description": "Termotanque inoxidable 180 litros placa plana directo",
        "detail": "DIRECTO",
        "category": "TERMOTANQUES Y COLECTORES PLACA PLANA. TANQUES DE ACUMULACIÓN SISTEMA SPLIT.",
        "links": [
            "https://drive.google.com/file/d/1IUPOflu_MEYgvNiQdLkrzq8dp7AxBGZD/view?usp=sharing"
        ]
    },
    {
        "code": "WEINX100TIA1",
        "description": "Termotanque inoxidable 100 litros placa plana indirecto",
        "detail": "INDIRECTO",
        "category": "TERMOTANQUES Y COLECTORES PLACA PLANA. TANQUES DE ACUMULACIÓN SISTEMA SPLIT.",
        "links": [
            "https://drive.google.com/file/d/1htjKsyzkohXM0HWhj1t5rzrlVgUSl_Np/view?usp=sharing"
        ]
    },
    {
        "code": "WEINX180TIA1",
        "description": "Termotanque inoxidable 180 litros placa plana indirecto",
        "detail": "INDIRECTO",
        "category": "TERMOTANQUES Y COLECTORES PLACA PLANA. TANQUES DE ACUMULACIÓN SISTEMA SPLIT.",
        "links": [
            "https://drive.google.com/file/d/1IUPOflu_MEYgvNiQdLkrzq8dp7AxBGZD/view?usp=sharing"
        ]
    },
    {
        "code": "WEINX2MSCVA1",
        "description": "Colector inoxidable placa plana 2 m2 vertical",
        "detail": "PLACA",
        "category": "TERMOTANQUES Y COLECTORES PLACA PLANA. TANQUES DE ACUMULACIÓN SISTEMA SPLIT.",
        "links": [
            "https://drive.google.com/file/d/1c8vMh49lnuE2s0wneh-EJULnCWNFrekd/view?usp=sharing"
        ]
    },
    {
        "code": "ET100.CVGEA1",
        "description": "Estructura triangular colector inox placa plana 2 m2 vertical",
        "detail": "PLACA",
        "category": "TERMOTANQUES Y COLECTORES PLACA PLANA. TANQUES DE ACUMULACIÓN SISTEMA SPLIT.",
        "links": []
    },
    {
        "code": "WEINX300TAA1",
        "description": "Tanque acumulador de 300L PRESURIZABLE hasta 2.5 BAR para sistemas Split. Tanque interno de acero inoxidable 316 I espesor 1.5 mm y tanque externo de acero inoxidable 430 espesor 0,6 mm. Aislación de 50 mm. Incluye válvula, ánodo de magnesio e intercambiador de calor.",
        "detail": "ACUMULADOR",
        "category": "TERMOTANQUES Y COLECTORES PLACA PLANA. TANQUES DE ACUMULACIÓN SISTEMA SPLIT.",
        "links": [
            "https://drive.google.com/file/d/1c8vMh49lnuE2s0wneh-EJULnCWNFrekd/view?usp=sharing"
        ]
    },
    {
        "code": "WEINX500TAA1",
        "description": "Tanque acumulador de 500L PRESURIZABLE hasta 2.5 BAR para sistemas Split. Tanque interno de acero inoxidable 316 I espesor 1.5 mm y tanque externo de acero inoxidable 430 espesor 0,6 mm. Aislación de 80 mm. Incluye válvula, ánodo de magnesio e intercambiador de calor.",
        "detail": "ACUMULADOR",
        "category": "TERMOTANQUES Y COLECTORES PLACA PLANA. TANQUES DE ACUMULACIÓN SISTEMA SPLIT.",
        "links": [
            "https://drive.google.com/file/d/1c8vMh49lnuE2s0wneh-EJULnCWNFrekd/view?usp=sharing"
        ]
    },
    {
        "code": "WEINX1K0TAA1",
        "description": "Tanque acumulador de 1000L PRESURIZABLE hasta 2.5 BAR para sistemas Split. Tanque interno de acero inoxidable 316 I espesor 3.0 mm y tanque externo de acero inoxidable 430 espesor 0,6 mm. Aislación de 80 mm. Incluye válvula, ánodo de magnesio e intercambiador de calor.",
        "detail": "ACUMULADOR",
        "category": "TERMOTANQUES Y COLECTORES PLACA PLANA. TANQUES DE ACUMULACIÓN SISTEMA SPLIT.",
        "links": [
            "https://drive.google.com/file/d/1c8vMh49lnuE2s0wneh-EJULnCWNFrekd/view?usp=sharing"
        ]
    },
    {
        "code": "WEINX2K0TAA1",
        "description": "Tanque acumulador de 2000L PRESURIZABLE hasta 2.5 BAR para sistemas Split. Tanque interno de acero inoxidable 316 I espesor 3.0 mm y tanque externo de acero inoxidable 430 espesor 0,6 mm. Aislación de 80 mm. Incluye válvula, ánodo de magnesio e intercambiador de calor.",
        "detail": "ACUMULADOR",
        "category": "TERMOTANQUES Y COLECTORES PLACA PLANA. TANQUES DE ACUMULACIÓN SISTEMA SPLIT.",
        "links": [
            "https://drive.google.com/file/d/1c8vMh49lnuE2s0wneh-EJULnCWNFrekd/view?usp=sharing"
        ]
    },
    {
        "code": "WEINPLA12.A1",
        "description": "Intercambiador de calor por placas BL 14x12",
        "detail": "",
        "category": "TERMOTANQUES Y COLECTORES PLACA PLANA. TANQUES DE ACUMULACIÓN SISTEMA SPLIT.",
        "links": []
    },
    {
        "code": "WEINPLA20.A1",
        "description": "Intercambiador de calor por placas BL 14x20",
        "detail": "",
        "category": "TERMOTANQUES Y COLECTORES PLACA PLANA. TANQUES DE ACUMULACIÓN SISTEMA SPLIT.",
        "links": []
    },
    {
        "code": "WECDSR081.A1",
        "description": "Control diferencial de temperatura SR81",
        "detail": "",
        "category": "TERMOTANQUES Y COLECTORES PLACA PLANA. TANQUES DE ACUMULACIÓN SISTEMA SPLIT.",
        "links": []
    },
    {
        "code": "WEREGPPGE.A1",
        "description": "Válvula de temperatura y presión",
        "detail": "",
        "category": "TERMOTANQUES Y COLECTORES PLACA PLANA. TANQUES DE ACUMULACIÓN SISTEMA SPLIT.",
        "links": []
    },
    {
        "code": "WE1LPROGL.A1",
        "description": "Propilenglicol - 1 litro",
        "detail": "",
        "category": "TERMOTANQUES Y COLECTORES PLACA PLANA. TANQUES DE ACUMULACIÓN SISTEMA SPLIT.",
        "links": []
    },
    {
        "code": "WEBC-INVT06",
        "description": "Bomba de Calor WEGA INVERTER 06 - Capacidad de calefacción 6,5 KW",
        "detail": "6,5 KW",
        "category": "BOMBA DE CALOR PARA PISCINA",
        "links": [
            "https://drive.google.com/file/d/1yPo3yiLUJJV9v6mohpHj17lUolc7IeF6/view?usp=sharing"
        ]
    },
    {
        "code": "WEBC-INVT08",
        "description": "Bomba de Calor WEGA INVERTER 08 - Capacidad de calefacción 8,0 KW",
        "detail": "8,0 KW",
        "category": "BOMBA DE CALOR PARA PISCINA",
        "links": [
            "https://drive.google.com/file/d/1yPo3yiLUJJV9v6mohpHj17lUolc7IeF6/view?usp=sharing"
        ]
    },
    {
        "code": "WEBC-INVT13",
        "description": "Bomba de Calor WEGA INVERTER 13 - Capacidad de calefacción 12,5 KW",
        "detail": "12,5 KW",
        "category": "BOMBA DE CALOR PARA PISCINA",
        "links": [
            "https://drive.google.com/file/d/1yPo3yiLUJJV9v6mohpHj17lUolc7IeF6/view?usp=sharing"
        ]
    },
    {
        "code": "WEBC-INVT17",
        "description": "Bomba de Calor WEGA INVERTER 17 - Capacidad de calefacción 17,0 KW",
        "detail": "17 KW",
        "category": "BOMBA DE CALOR PARA PISCINA",
        "links": [
            "https://drive.google.com/file/d/1yPo3yiLUJJV9v6mohpHj17lUolc7IeF6/view?usp=sharing"
        ]
    },
    {
        "code": "WEBC-INVT21",
        "description": "Bomba de Calor WEGA INVERTER 21 - Capacidad de calefacción 20,5 KW",
        "detail": "20,5 KW",
        "category": "BOMBA DE CALOR PARA PISCINA",
        "links": [
            "https://drive.google.com/file/d/1yPo3yiLUJJV9v6mohpHj17lUolc7IeF6/view?usp=sharing"
        ]
    },
    {
        "code": "WEBC-INVT25",
        "description": "Bomba de Calor WEGA INVERTER 25 - Capacidad de calefacción 25,0 KW",
        "detail": "25,0 KW",
        "category": "BOMBA DE CALOR PARA PISCINA",
        "links": [
            "https://drive.google.com/file/d/1yPo3yiLUJJV9v6mohpHj17lUolc7IeF6/view?usp=sharing"
        ]
    },
    {
        "code": "WEBC-SWIFI",
        "description": "Módulo Wi-Fi para Bomba de Calor WEGA INVERTER",
        "detail": "WI-FI",
        "category": "BOMBA DE CALOR PARA PISCINA",
        "links": []
    },
    {
        "code": "WE-CBS-3x2.5",
        "description": "Cable chato para bomba sumergible 3x2,5mm2. Marca Conducom.",
        "detail": "3x2,5mm2",
        "category": "BOMBAS SOLARES SUMERGIBLES",
        "links": []
    },
    {
        "code": "WE-CBS-3x4",
        "description": "Cable chato para bomba sumergible 3x4mm2. Marca Conducom.",
        "detail": "3x4mm2",
        "category": "BOMBAS SOLARES SUMERGIBLES",
        "links": []
    },
    {
        "code": "Anodo 2",
        "description": "Ánodo de magnesio para bomba sumergible solar de 2 pulgadas.",
        "detail": "",
        "category": "BOMBAS SOLARES SUMERGIBLES",
        "links": []
    },
    {
        "code": "Anodo 3-4",
        "description": "Ánodo de magnesio para bomba sumergible solar de 3 y 4 pulgadas.",
        "detail": "",
        "category": "BOMBAS SOLARES SUMERGIBLES",
        "links": []
    },
    {
        "code": "WE2C0500K302",
        "description": "Bomba sumergible solar de Ø2''con impulsor centrífugo de polímero plástico de alta resistencia. Caudal máximo 1,7 m3/h. Altura máxima 55 m. Potencia máxima 300 W. Voltaje de operación 20v—55Vmp（VOCmax=55V). Controlador externo DC.",
        "detail": "300W DC",
        "category": "BOMBAS SOLARES SUMERGIBLES",
        "links": [
            "https://drive.google.com/file/d/1aNNm0ne73ABYxPqtKr9d3YAL9z0VPE23/view?usp=sharing"
        ]
    },
    {
        "code": "WE2C0800K602",
        "description": "Bomba sumergible solar de Ø2''con impulsor centrífugo de polímero plástico de alta resistencia. Caudal máximo 1,7 m3/h. Altura máxima 78 m. Potencia máxima 600 W. Voltaje de operación 40v—76Vmp（VOCmax=110V). Controlador externo DC.",
        "detail": "600W DC",
        "category": "BOMBAS SOLARES SUMERGIBLES",
        "links": [
            "https://drive.google.com/file/d/1AtN4zacSbA3_r6XqVwzSp6FwCAGGrMhc/view?usp=sharing"
        ]
    },
    {
        "code": "WE3C0180K305",
        "description": "Bomba sumergible solar de Ø3''con impulsor centrífugo de polímero plástico de alta resistencia. Caudal máximo 6,3 m3/h. Altura máxima 16 m. Potencia máxima 300 W. Voltaje de operación 18-40Vmp（VOCmax=48V). Controlador externo DC.",
        "detail": "300W DC",
        "category": "BOMBAS SOLARES SUMERGIBLES",
        "links": [
            "https://drive.google.com/file/d/1GG-LjaIKIySMLywZEVLmT1dPpJWAoXrG/view?usp=sharing"
        ]
    },
    {
        "code": "WE3C0400K303",
        "description": "Bomba sumergible solar de Ø3''con impulsor centrífugo de polímero plástico de alta resistencia. Caudal máximo 3,5 m3/h. Altura máxima 40 m. Potencia máxima 300 W. Voltaje de operación 18-40Vmp（VOCmax=48V). Controlador externo DC.",
        "detail": "300 W DC",
        "category": "BOMBAS SOLARES SUMERGIBLES",
        "links": [
            "https://drive.google.com/file/d/1VC0bvJ9-f8OrPA7fgrH3dqJFQ1kHH-il/view?usp=sharing"
        ]
    },
    {
        "code": "WE3C0420K907",
        "description": "Bomba sumergible solar de Ø3''con impulsor centrífugo de polímero plástico de alta resistencia. Caudal máximo 7,7 m3/h. Altura máxima 38 m. Potencia máxima 600 W. Voltaje de operación 60-90Vmp（VOCmax=96V). Controlador externo DC.",
        "detail": "600W DC",
        "category": "BOMBAS SOLARES SUMERGIBLES",
        "links": [
            "https://drive.google.com/file/d/1hnFnsjF7tf0uWXmyezStp8e1UJHvLLEF/view?usp=sharing"
        ]
    },
    {
        "code": "WE3C1001K004",
        "description": "Bomba sumergible solar de Ø3''con impulsor centrífugo de polímero plástico de alta resistencia. Caudal máximo 4 m3/h. Altura máxima 93 m. Potencia máxima 1000 W. Voltaje de operación 60-110Vmp （VOCmax=150V). Controlador externo DC.",
        "detail": "1000W DC",
        "category": "BOMBAS SOLARES SUMERGIBLES",
        "links": [
            "https://drive.google.com/file/d/10n_3-gyc3nRlmYNKC278nyYgkyraobzT/view?usp=sharing"
        ]
    },
    {
        "code": "WE3C0861K204",
        "description": "Bomba sumergible solar de Ø3''con impulsor centrífugo de polímero plástico de alta resistencia. Caudal máximo 4,6 m3/h. Altura máxima 80 m. Potencia máxima 1200 W. Voltaje de operación 80-150Vmp（VOCmax=200V). Controlador externo DC.",
        "detail": "1200W DC",
        "category": "BOMBAS SOLARES SUMERGIBLES",
        "links": [
            "https://drive.google.com/file/d/1mnBmKN5ZiTPGozL3yVcwaG2jhoy651YI/view?usp=sharing"
        ]
    },
    {
        "code": "WE4C0550K606",
        "description": "Bomba sumergible solar de Ø4''con impulsor centrífugo de polímero plástico de alta resistencia. Caudal máximo 5,9 m3/h. Altura máxima 55 m. Potencia máxima 600 W. Voltaje de operación 40v—90Vmp（VOCmax=96V). Controlador externo DC.",
        "detail": "600W DC",
        "category": "BOMBAS SOLARES SUMERGIBLES",
        "links": [
            "https://drive.google.com/file/d/1Bcx-OEIXJIdO0pW1HmIX6ZYSzW2uAxc_/view?usp=sharing"
        ]
    },
    {
        "code": "WE4C1121K005",
        "description": "Bomba sumergible solar de Ø4''con impulsor centrífugo de polímero plástico de alta resistencia. Caudal máximo 4,8 m3/h. Altura máxima 105 m. Potencia máxima 1200 W. Voltaje de operación 80-150Vmp （VOCmax=200V). Controlador externo DC.",
        "detail": "1200W DC",
        "category": "BOMBAS SOLARES SUMERGIBLES",
        "links": [
            "https://drive.google.com/file/d/1Ci9CBiQgUSFfDqQlnYiq4BJMj-S0_FkP/view?usp=sharing"
        ]
    },
    {
        "code": "WE4C1051K809",
        "description": "Bomba sumergible solar de Ø4''con impulsor centrífugo de polímero plástico de alta resistencia. Caudal máximo 9,1 m3/h. Altura máxima 105 m. Potencia máxima 1800 W. Voltaje de operación 60v—380Vmp（VOCmax=450V). Controlador externo DC.",
        "detail": "1800W DC",
        "category": "BOMBAS SOLARES SUMERGIBLES",
        "links": [
            "https://drive.google.com/file/d/1H2pYiiX-vgNutDrgR3Ites3GvX6yrutT/view?usp=sharing"
        ]
    },
    {
        "code": "WE4C0671K817",
        "description": "Bomba sumergible solar de Ø4''con impulsor centrífugo de polímero plástico de alta resistencia. Caudal máximo 17,0 m3/h. Altura máxima 67 m. Potencia máxima 1800 W. Voltaje de operación 60v—380Vmp（VOCmax=450V). Controlador externo DC.",
        "detail": "1800W DC",
        "category": "BOMBAS SOLARES SUMERGIBLES",
        "links": [
            "https://drive.google.com/file/d/1OqFSk3b07_MhRZ7SLQwXi2-yw8AuofX4/view?usp=sharing"
        ]
    },
    {
        "code": "WE4C1082K213",
        "description": "Bomba sumergible solar de Ø4''con impulsor centrífugo de polímero plástico de alta resistencia. Caudal máximo 13,6 m3/h. Altura máxima 108 m. Potencia máxima 2200 W. Voltaje de operación 60-380Vmp（VOCmax=450V). Controlador externo DC.",
        "detail": "2200W DC",
        "category": "BOMBAS SOLARES SUMERGIBLES",
        "links": [
            "https://drive.google.com/file/d/1fgC9d7POtVUIypqYNjPnRml-Z8AG82VE/view?usp=sharing"
        ]
    },
    {
        "code": "WE4C2113K005",
        "description": "Bomba sumergible solar de Ø4''con impulsor centrífugo de polímero plástico de alta resistencia. Caudal máximo 5,5 m3/h. Altura máxima 211 m. Potencia máxima 3000 W. Voltaje de operación 60-380Vmp（VOCmax=450V). Controlador externo DC.",
        "detail": "3000W DC",
        "category": "BOMBAS SOLARES SUMERGIBLES",
        "links": [
            "https://drive.google.com/file/d/1-yWU3jxe1x6Spzd1U74KeC0yvxVec61p/view?usp=sharing"
        ]
    },
    {
        "code": "WE3C1061K006",
        "description": "Bomba sumergible solar de Ø3''con impulsor centrífugo de polímero plástico de alta resistencia. Caudal máximo 5,2 m3/h. Altura máxima 100 m. Potencia máxima 1200 W. Voltaje de operación 80v—150Vmp （VOCmax=200V)  150-240VAC. Controlador externo AC/DC.",
        "detail": "1200W AC/DC",
        "category": "BOMBAS SOLARES SUMERGIBLES",
        "links": [
            "https://drive.google.com/file/d/1MpKznqMzxI35FgWYn9EcowgjHEhU3Ugf/view?usp=sharing"
        ]
    },
    {
        "code": "WE4C0751K005",
        "description": "Bomba sumergible solar de Ø4''con impulsor centrífugo de polímero plástico de alta resistencia. Caudal máximo 5 m3/h. Altura máxima 87 m. Potencia máxima 1000 W. Voltaje de operación 60v-110Vmp （VOCmax=150V)  150-240VAC. Controlador externo AC/DC.",
        "detail": "1000W AC/DC",
        "category": "BOMBAS SOLARES SUMERGIBLES",
        "links": [
            "https://drive.google.com/file/d/1PMPKjY08Boi3IJm90cMQ-fPnWmqMG5gf/view?usp=sharing"
        ]
    },
    {
        "code": "WE4C1342K610",
        "description": "Bomba sumergible solar de Ø4''con impulsor centrífugo de acero inoxidable. Caudal máximo 10,1 m3/h. Altura máxima 138 m. Potencia máxima 2600 W. Voltaje de operación 60v-380Vmp（VOCmax=450V）  90-240VAC. Controlador externo AC/DC.",
        "detail": "2600 W AC/DC",
        "category": "BOMBAS SOLARES SUMERGIBLES",
        "links": [
            "https://drive.google.com/file/d/1J7oBvsZSVFmO-84i_CChbqCtUzDLEltF/view?usp=sharing"
        ]
    },
    {
        "code": "WE4C2201K804",
        "description": "Bomba sumergible solar de Ø4''con impulsor centrífugo de polímero plástico de alta resistencia. Caudal máximo 3,7 m3/h. Altura máxima 191 m. Potencia máxima 1800 W. Voltaje de operación 60v—380Vmp （VOCmax=450V)  150-240VAC. Controlador externo AC/DC.",
        "detail": "1800 W AC/DC",
        "category": "BOMBAS SOLARES SUMERGIBLES",
        "links": [
            "https://drive.google.com/file/d/1c04W019_TqTEFly6kmtzpQ1rW81-HJX-/view?usp=sharing"
        ]
    },
    {
        "code": "WE4C2223K008",
        "description": "Bomba sumergible solar de Ø4''con impulsor centrífugo de polímero plástico de alta resistencia. Caudal máximo 8 m3/h. Altura máxima 164 m. Potencia máxima 3000 W. Voltaje de operación 60v—380Vmp （VOCmax=450V)  150-240VAC. Controlador externo AC/DC.",
        "detail": "3000W AC/DC",
        "category": "BOMBAS SOLARES SUMERGIBLES",
        "links": [
            "https://drive.google.com/file/d/1skHcV5McweSH-cRXnEwiQ06sA_hySfmI/view?usp=sharing"
        ]
    },
    {
        "code": "WE-4C203-1K5",
        "description": "Cuerpo de acero inoxidable de Ø4\". Impulsor centrífugo de acero inoxidable. Salida de 1\" 1/2. Caudal 4,5 m3/h. Altura Máxima 203m. Motor 110V/1500W DC.",
        "detail": "1500W DC",
        "category": "BOMBAS SOLARES SUMERGIBLES",
        "links": [
            "https://drive.google.com/file/d/1nYYSsANz18copOaeFBiChgFcIBVTsO9C/view?usp=sharing"
        ]
    },
    {
        "code": "WE-4C120-2K2",
        "description": "Cuerpo de acero inoxidable de Ø4\". Impulsor centrífugo de acero inoxidable. Salida de 1\" 1/2. Caudal 9 m3/h. Altura Máxima 120m. Motor 300V/2200W DC. Admite entrada de 220VAC de backup. Alimentación Dual.",
        "detail": "2200W AC/DC",
        "category": "BOMBAS SOLARES SUMERGIBLES",
        "links": [
            "https://drive.google.com/file/d/1WNKVTx8B0Nn4KVlPtoXUtlsOEtA7uRw5/view?usp=sharing"
        ]
    },
    {
        "code": "WE-CBS-3x2.5",
        "description": "Cable chato para bomba sumergible 3x2,5mm2. Marca Conducom.",
        "detail": "3x2,5mm2",
        "category": "KIT BOMBAS SOLARES SUMERGIBLES",
        "links": []
    },
    {
        "code": "WE-CBS-3x4",
        "description": "Cable chato para bomba sumergible 3x4mm2. Marca Conducom.",
        "detail": "3x4mm2",
        "category": "KIT BOMBAS SOLARES SUMERGIBLES",
        "links": []
    },
    {
        "code": "WE2C0800K602",
        "description": "BOMBA SUMERGIBLE + 2 PANEL DE 440W Amerisolar",
        "detail": "1",
        "category": "KIT BOMBAS SOLARES SUMERGIBLES",
        "links": [
            "https://drive.google.com/file/d/1VC0bvJ9-f8OrPA7fgrH3dqJFQ1kHH-il/view?usp=sharing"
        ]
    },
    {
        "code": "WE3C0180K305",
        "description": "BOMBA SUMERGIBLE + 1 PANEL DE 440W Amerisolar",
        "detail": "1",
        "category": "KIT BOMBAS SOLARES SUMERGIBLES",
        "links": [
            "https://drive.google.com/file/d/1GG-LjaIKIySMLywZEVLmT1dPpJWAoXrG/view?usp=sharing"
        ]
    },
    {
        "code": "WE3C0400K303",
        "description": "BOMBA SUMERGIBLE + 1 PANEL DE 440W Amerisolar",
        "detail": "1",
        "category": "KIT BOMBAS SOLARES SUMERGIBLES",
        "links": [
            "https://drive.google.com/file/d/1VC0bvJ9-f8OrPA7fgrH3dqJFQ1kHH-il/view?usp=sharing"
        ]
    },
    {
        "code": "WE3C0420K907",
        "description": "BOMBA SUMERGIBLE + 2 PANELES DE 440W Amerisolar",
        "detail": "2",
        "category": "KIT BOMBAS SOLARES SUMERGIBLES",
        "links": [
            "https://drive.google.com/file/d/1hnFnsjF7tf0uWXmyezStp8e1UJHvLLEF/view?usp=sharing"
        ]
    },
    {
        "code": "WE3C1001K004",
        "description": "BOMBA SUMERGIBLE + 3 PANELES DE 440W Amerisolar",
        "detail": "3",
        "category": "KIT BOMBAS SOLARES SUMERGIBLES",
        "links": [
            "https://drive.google.com/file/d/10n_3-gyc3nRlmYNKC278nyYgkyraobzT/view?usp=sharing"
        ]
    },
    {
        "code": "WE3C0861K204",
        "description": "BOMBA SUMERGIBLE + 4 PANELES DE 440W Amerisolar",
        "detail": "4",
        "category": "KIT BOMBAS SOLARES SUMERGIBLES",
        "links": [
            "https://drive.google.com/file/d/1mnBmKN5ZiTPGozL3yVcwaG2jhoy651YI/view?usp=sharing"
        ]
    },
    {
        "code": "WE4C0550K606",
        "description": "BOMBA SUMERGIBLE + 2 PANELES DE 440W Amerisolar",
        "detail": "2",
        "category": "KIT BOMBAS SOLARES SUMERGIBLES",
        "links": [
            "https://drive.google.com/file/d/1Bcx-OEIXJIdO0pW1HmIX6ZYSzW2uAxc_/view?usp=sharing"
        ]
    },
    {
        "code": "WE4C1121K005",
        "description": "BOMBA SUMERGIBLE + 4 PANELES DE 440W Amerisolar",
        "detail": "4",
        "category": "KIT BOMBAS SOLARES SUMERGIBLES",
        "links": [
            "https://drive.google.com/file/d/1Ci9CBiQgUSFfDqQlnYiq4BJMj-S0_FkP/view?usp=sharing"
        ]
    },
    {
        "code": "WE4C1051K809",
        "description": "BOMBA SUMERGIBLE + 6 PANELES DE 440W Amerisolar",
        "detail": "6",
        "category": "KIT BOMBAS SOLARES SUMERGIBLES",
        "links": [
            "https://drive.google.com/file/d/1H2pYiiX-vgNutDrgR3Ites3GvX6yrutT/view?usp=sharing"
        ]
    },
    {
        "code": "WE4C0671K817",
        "description": "BOMBA SUMERGIBLE + 6 PANELES DE 440W Amerisolar",
        "detail": "6",
        "category": "KIT BOMBAS SOLARES SUMERGIBLES",
        "links": [
            "https://drive.google.com/file/d/1OqFSk3b07_MhRZ7SLQwXi2-yw8AuofX4/view?usp=sharing"
        ]
    },
    {
        "code": "WE4C1082K213",
        "description": "BOMBA SUMERGIBLE + 9 PANELES DE 440W Amerisolar",
        "detail": "9",
        "category": "KIT BOMBAS SOLARES SUMERGIBLES",
        "links": [
            "https://drive.google.com/file/d/1fgC9d7POtVUIypqYNjPnRml-Z8AG82VE/view?usp=sharing"
        ]
    },
    {
        "code": "WE4C2113K005",
        "description": "BOMBA SUMERGIBLE + 10 PANELES DE 440W Amerisolar",
        "detail": "10",
        "category": "KIT BOMBAS SOLARES SUMERGIBLES",
        "links": [
            "https://drive.google.com/file/d/1-yWU3jxe1x6Spzd1U74KeC0yvxVec61p/view?usp=sharing"
        ]
    },
    {
        "code": "WE3C1061K006",
        "description": "BOMBA SUMERGIBLE + 4 PANELES DE 440W Amerisolar",
        "detail": "4",
        "category": "KIT BOMBAS SOLARES SUMERGIBLES",
        "links": [
            "https://drive.google.com/file/d/1MpKznqMzxI35FgWYn9EcowgjHEhU3Ugf/view?usp=sharing"
        ]
    },
    {
        "code": "WE4C0751K005",
        "description": "BOMBA SUMERGIBLE + 3 PANELES DE 440W Amerisolar",
        "detail": "3",
        "category": "KIT BOMBAS SOLARES SUMERGIBLES",
        "links": [
            "https://drive.google.com/file/d/1PMPKjY08Boi3IJm90cMQ-fPnWmqMG5gf/view?usp=sharing"
        ]
    },
    {
        "code": "WE4C1342K610",
        "description": "BOMBA SUMERGIBLE + 8 PANELES DE 440W Amerisolar",
        "detail": "8",
        "category": "KIT BOMBAS SOLARES SUMERGIBLES",
        "links": [
            "https://drive.google.com/file/d/1J7oBvsZSVFmO-84i_CChbqCtUzDLEltF/view?usp=sharing"
        ]
    },
    {
        "code": "WE4C2201K804",
        "description": "BOMBA SUMERGIBLE + 6 PANELES DE 440W Amerisolar",
        "detail": "6",
        "category": "KIT BOMBAS SOLARES SUMERGIBLES",
        "links": [
            "https://drive.google.com/file/d/1c04W019_TqTEFly6kmtzpQ1rW81-HJX-/view?usp=sharing"
        ]
    },
    {
        "code": "WE4C2223K008",
        "description": "BOMBA SUMERGIBLE + 10 PANELES DE 440W Amerisolar",
        "detail": "10",
        "category": "KIT BOMBAS SOLARES SUMERGIBLES",
        "links": [
            "https://drive.google.com/file/d/1skHcV5McweSH-cRXnEwiQ06sA_hySfmI/view?usp=sharing"
        ]
    },
    {
        "code": "LS100WPROYECTOR",
        "description": "Proyector solar led de 100W. Carcaza de aluminio.",
        "detail": "100 W",
        "category": "ILUMINACIÓN SOLAR LED",
        "links": [
            "https://drive.google.com/file/d/1AuJ-75RRu49OlYs99L0WMejL7uaCYeGo/view?usp=sharing"
        ]
    },
    {
        "code": "LS200WPROYECTOR",
        "description": "Proyector solar led de 200W. Carcaza de aluminio.",
        "detail": "200 W",
        "category": "ILUMINACIÓN SOLAR LED",
        "links": [
            "https://drive.google.com/file/d/1AuJ-75RRu49OlYs99L0WMejL7uaCYeGo/view?usp=sharing"
        ]
    },
    {
        "code": "LSARM45",
        "description": "Brazo soporte para luminaria de calle de 120W y 150W.",
        "detail": "",
        "category": "ILUMINACIÓN SOLAR LED",
        "links": [
            "https://drive.google.com/file/d/1AuJ-75RRu49OlYs99L0WMejL7uaCYeGo/view?usp=sharing"
        ]
    },
    {
        "code": "LS120WCALLE",
        "description": "Luminaria solar led de calle 120W. Carcaza de ABS.",
        "detail": "120 W",
        "category": "ILUMINACIÓN SOLAR LED",
        "links": [
            "https://drive.google.com/file/d/1AuJ-75RRu49OlYs99L0WMejL7uaCYeGo/view?usp=sharing"
        ]
    },
    {
        "code": "LS150WCALLE",
        "description": "Luminaria solar led de calle 150W. Carcaza de ABS.",
        "detail": "150 W",
        "category": "ILUMINACIÓN SOLAR LED",
        "links": [
            "https://drive.google.com/file/d/1AuJ-75RRu49OlYs99L0WMejL7uaCYeGo/view?usp=sharing"
        ]
    },
    {
        "code": "LS200WCALLE",
        "description": "Luminaria solar led de calle de 200W. Carcaza de aluminio. Incluye soporte para poste.",
        "detail": "200W",
        "category": "ILUMINACIÓN SOLAR LED",
        "links": [
            "https://drive.google.com/file/d/1AuJ-75RRu49OlYs99L0WMejL7uaCYeGo/view?usp=sharing"
        ]
    },
    {
        "code": "LS300WCALLE",
        "description": "Luminaria solar led de calle de 300W. Carcaza de aluminio. Incluye soporte para poste.",
        "detail": "300W",
        "category": "ILUMINACIÓN SOLAR LED",
        "links": [
            "https://drive.google.com/file/d/1AuJ-75RRu49OlYs99L0WMejL7uaCYeGo/view?usp=sharing"
        ]
    },
    {
        "code": "LS400WCALLE",
        "description": "Luminaria solar led de calle de 400W. Carcaza de aluminio. Incluye soporte para poste.",
        "detail": "400W",
        "category": "ILUMINACIÓN SOLAR LED",
        "links": [
            "https://drive.google.com/file/d/1AuJ-75RRu49OlYs99L0WMejL7uaCYeGo/view?usp=sharing"
        ]
    },
    {
        "code": "WEBYS030AG01",
        "description": "Electrificador rural solar para 30 Km marca Agrotronic.",
        "detail": "30 Km",
        "category": "ELECTRIFICADOR RURAL SOLAR",
        "links": [
            "https://drive.google.com/file/d/1AUfDB1RfN2zsocbBsRm4GNOER-FvX4Jb/view?usp=share_link"
        ]
    },
    {
        "code": "WEBYS060AG01",
        "description": "Electrificador rural solar para 60 Km marca Agrotronic.",
        "detail": "60 Km",
        "category": "ELECTRIFICADOR RURAL SOLAR",
        "links": [
            "https://drive.google.com/file/d/1AUfDB1RfN2zsocbBsRm4GNOER-FvX4Jb/view?usp=share_link"
        ]
    },
    {
        "code": "WEBYS120AG01",
        "description": "Electrificador rural solar para 120 Km marca Agrotronic.",
        "detail": "120 Km",
        "category": "ELECTRIFICADOR RURAL SOLAR",
        "links": [
            "https://drive.google.com/file/d/1AUfDB1RfN2zsocbBsRm4GNOER-FvX4Jb/view?usp=share_link"
        ]
    },
    {
        "code": "WEBYS400AG01",
        "description": "Electrificador rural solar para 400 Km marca Agrotronic.",
        "detail": "400 Km",
        "category": "ELECTRIFICADOR RURAL SOLAR",
        "links": [
            "https://drive.google.com/file/d/1AUfDB1RfN2zsocbBsRm4GNOER-FvX4Jb/view?usp=share_link"
        ]
    }
];
