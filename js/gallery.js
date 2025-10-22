// Datos de imágenes
const images = [
    {src: 'images/gallery/deportive_instalations/sprt_1.jpg', category: 'instalaciones_deportivas', title: 'Obra 1', desc: 'Descripción'},
    {src: 'images/gallery/deportive_instalations/sprt_2.jpg', category: 'instalaciones_deportivas', title: 'Obra 1', desc: 'Descripción'},
    {src: 'images/gallery/deportive_instalations/sprt_3.jpg', category: 'instalaciones_deportivas', title: 'POLIDEPORTIVO DE CIZUR, CIZUR (NAVARRA)', desc: ''},
    {src: 'images/gallery/deportive_instalations/sprt_4.jpg', category: 'instalaciones_deportivas', title: 'POLIDEPORTIVO DE CIZUR, CIZUR (NAVARRA)', desc: 'Descripción'},
    {src: 'images/gallery/deportive_instalations/sprt_5.jpg', category: 'instalaciones_deportivas', title: 'POLIDEPORTIVO DE CIZUR, CIZUR (NAVARRA)', desc: 'Descripción'},
    {src: 'images/gallery/deportive_instalations/sprt_6.jpg', category: 'instalaciones_deportivas', title: 'POLIDEPORTIVO DE CIZUR, CIZUR (NAVARRA)', desc: 'Descripción'},
    {src: 'images/gallery/deportive_instalations/sprt_7.jpg', category: 'instalaciones_deportivas', title: 'POLIDEPORTIVO DE CIZUR, CIZUR (NAVARRA)', desc: 'Descripción'},
    {src: 'images/gallery/deportive_instalations/sprt_8.jpg', category: 'instalaciones_deportivas', title: 'Obra 1', desc: 'Descripción'},
    {src: 'images/gallery/deportive_instalations/sprt_9.jpg', category: 'instalaciones_deportivas', title: 'Obra 1', desc: 'Descripción'},
    {src: 'images/gallery/deportive_instalations/sprt_10.jpg', category: 'instalaciones_deportivas', title: 'Obra 1', desc: 'Descripción'},
    {src: 'images/gallery/deportive_instalations/sprt_11.jpg', category: 'instalaciones_deportivas', title: 'Obra 1', desc: 'Descripción'},
    {src: 'images/gallery/deportive_instalations/sprt_12.jpg', category: 'instalaciones_deportivas', title: 'Obra 1', desc: 'Descripción'},
    {src: 'images/gallery/deportive_instalations/sprt_13.jpg', category: 'instalaciones_deportivas', title: 'Obra 1', desc: 'Descripción'},
    {src: 'images/gallery/deportive_instalations/sprt_14.jpg', category: 'instalaciones_deportivas', title: 'Obra 1', desc: 'Descripción'},
    {src: 'images/gallery/deportive_instalations/sprt_15.jpg', category: 'instalaciones_deportivas', title: 'U.D.C. CHANTREA, PAMPLONA (NAVARRA)', desc: 'Descripción'},
    {src: 'images/gallery/deportive_instalations/sprt_16.jpg', category: 'instalaciones_deportivas', title: 'AQUABOX PISCINA Y BALNEARIO SAN JORGE, (NAVARRA)', desc: 'Descripción'},
    {src: 'images/gallery/deportive_instalations/sprt_17.jpg', category: 'instalaciones_deportivas', title: 'AQUABOX PISCINA Y BALNEARIO SAN JORGE, (NAVARRA)', desc: 'Descripción'},
    {src: 'images/gallery/deportive_instalations/sprt_18.jpg', category: 'instalaciones_deportivas', title: 'AQUABOX PISCINA Y BALNEARIO SAN JORGE, (NAVARRA)', desc: 'Descripción'},
    {src: 'images/gallery/deportive_instalations/sprt_19.jpg', category: 'instalaciones_deportivas', title: 'AQUABOX PISCINA Y BALNEARIO SAN JORGE, (NAVARRA)', desc: 'Descripción'},
    {src: 'images/gallery/deportive_instalations/sprt_20.jpg', category: 'instalaciones_deportivas', title: 'AQUABOX PISCINA Y BALNEARIO SAN JORGE, (NAVARRA)', desc: 'Descripción'},
    {src: 'images/gallery/deportive_instalations/sprt_21.jpg', category: 'instalaciones_deportivas', title: 'Obra 1', desc: 'Descripción'},
    {src: 'images/gallery/deportive_instalations/sprt_22.jpg', category: 'instalaciones_deportivas', title: 'Obra 1', desc: 'Descripción'},
    {src: 'images/gallery/deportive_instalations/sprt_23.jpg', category: 'instalaciones_deportivas', title: 'Obra 1', desc: 'Descripción'},
    {src: 'images/gallery/deportive_instalations/sprt_24.jpg', category: 'instalaciones_deportivas', title: 'Obra 1', desc: 'Descripción'},
    {src: 'images/gallery/deportive_instalations/sprt_25.jpg', category: 'instalaciones_deportivas', title: 'Obra 1', desc: 'Descripción'},
    {src: 'images/gallery/exteriors/ext_1.jpg', category: 'exteriores', title: 'Obra 2', desc: 'Descripción'},
    {src: 'images/gallery/exteriors/ext_2.jpg', category: 'exteriores', title: 'Obra 2', desc: 'Descripción'},
    {src: 'images/gallery/exteriors/ext_3.jpg', category: 'exteriores', title: 'Obra 2', desc: 'Descripción'},
    {src: 'images/gallery/exteriors/ext_4.jpg', category: 'exteriores', title: 'Obra 2', desc: 'Descripción'},
    {src: 'images/gallery/exteriors/ext_5.jpg', category: 'exteriores', title: 'Obra 2', desc: 'Descripción'},
    {src: 'images/gallery/exteriors/ext_6.jpg', category: 'exteriores', title: 'Obra 2', desc: 'Descripción'},
    {src: 'images/gallery/exteriors/ext_7.jpg', category: 'exteriores', title: 'Obra 2', desc: 'Descripción'},
    {src: 'images/gallery/exteriors/ext_8.jpg', category: 'exteriores', title: 'Obra 2', desc: 'Descripción'},
    {src: 'images/gallery/exteriors/ext_9.jpg', category: 'exteriores', title: 'Obra 2', desc: 'Descripción'},
    {src: 'images/gallery/exteriors/ext_10.jpg', category: 'exteriores', title: 'Obra 2', desc: 'Descripción'},
    {src: 'images/gallery/exteriors/ext_11.jpg', category: 'exteriores', title: 'Obra 2', desc: 'Descripción'},
    {src: 'images/gallery/exteriors/ext_12.jpg', category: 'exteriores', title: 'Obra 2', desc: 'Descripción'},
    {src: 'images/gallery/exteriors/ext_13.jpg', category: 'exteriores', title: 'Obra 2', desc: 'Descripción'},
    {src: 'images/gallery/exteriors/ext_14.jpg', category: 'exteriores', title: 'Obra 2', desc: 'Descripción'},
    {src: 'images/gallery/exteriors/ext_15.jpg', category: 'exteriores', title: 'Obra 2', desc: 'Descripción'},
    {src: 'images/gallery/exteriors/ext_16.jpg', category: 'exteriores', title: 'Obra 2', desc: 'Descripción'},
    {src: 'images/gallery/exteriors/ext_17.jpg', category: 'exteriores', title: 'Obra 2', desc: 'Descripción'},
    {src: 'images/gallery/exteriors/ext_18.jpg', category: 'exteriores', title: 'Obra 2', desc: 'Descripción'},
    {src: 'images/gallery/exteriors/ext_19.jpg', category: 'exteriores', title: 'Obra 2', desc: 'Descripción'},
    {src: 'images/gallery/exteriors/ext_20.jpg', category: 'exteriores', title: 'Obra 2', desc: 'Descripción'},
    {src: 'images/gallery/exteriors/ext_21.png', category: 'exteriores', title: 'Obra 2', desc: 'Descripción'},
    {src: 'images/gallery/exteriors/ext_22.png', category: 'exteriores', title: 'Obra 2', desc: 'Descripción'},
    {src: 'images/gallery/exteriors/ext_23.png', category: 'exteriores', title: 'Obra 2', desc: 'Descripción'},
    {src: 'images/gallery/exteriors/ext_24.png', category: 'exteriores', title: 'Obra 2', desc: 'Descripción'},
    {src: 'images/gallery/exteriors/ext_25.png', category: 'exteriores', title: 'Obra 2', desc: 'Descripción'},
    {src: 'images/gallery/exteriors/ext_26.png', category: 'exteriores', title: 'Obra 2', desc: 'Descripción'},
    {src: 'images/gallery/exteriors/ext_27.png', category: 'exteriores', title: 'Obra 2', desc: 'Descripción'},
    {src: 'images/gallery/exteriors/ext_28.png', category: 'exteriores', title: 'Obra 2', desc: 'Descripción'},
    {src: 'images/gallery/industry/ind_1.jpg', category: 'industria', title: 'Obra 3', desc: 'Descripción'},
    {src: 'images/gallery/industry/ind_2.jpg', category: 'industria', title: 'Obra 3', desc: 'Descripción'},
    {src: 'images/gallery/industry/ind_3.jpg', category: 'industria', title: 'Obra 3', desc: 'Descripción'},
    {src: 'images/gallery/industry/ind_4.png', category: 'industria', title: 'Obra 3', desc: 'Descripción'},
    {src: 'images/gallery/interiors/int_1.jpg', category: 'interiores', title: 'ENKOL, ESQUIROZ (NAVARRA)', desc: 'Descripción'},
    {src: 'images/gallery/interiors/int_2.jpg', category: 'interiores', title: 'ENKOL, ESQUIROZ (NAVARRA)', desc: 'Descripción'},
    {src: 'images/gallery/interiors/int_3.jpg', category: 'interiores', title: 'Obra 4', desc: 'Descripción'},
    {src: 'images/gallery/interiors/int_4.jpg', category: 'interiores', title: 'Obra 4', desc: 'Descripción'},
    {src: 'images/gallery/interiors/int_5.png', category: 'interiores', title: 'Obra 4', desc: 'Descripción'},
    {src: 'images/gallery/interiors/int_6.png', category: 'interiores', title: 'Obra 4', desc: 'Descripción'},
    {src: 'images/gallery/interiors/int_7.png', category: 'interiores', title: 'Obra 4', desc: 'Descripción'},
    {src: 'images/gallery/interiors/int_8.png', category: 'interiores', title: 'Obra 4', desc: 'Descripción'},
    {src: 'images/gallery/interiors/int_9.png', category: 'interiores', title: 'Obra 4', desc: 'Descripción'},
    {src: 'images/gallery/interiors/int_10.png', category: 'interiores', title: 'Obra 4', desc: 'Descripción'},
    {src: 'images/gallery/interiors/int_11.png', category: 'interiores', title: 'Obra 4', desc: 'Descripción'},
    {src: 'images/gallery/interiors/int_12.png', category: 'interiores', title: 'Obra 4', desc: 'Descripción'},
    {src: 'images/gallery/interiors/int_13.png', category: 'interiores', title: 'Obra 4', desc: 'Descripción'},
    {src: 'images/gallery/interiors/int_14.png', category: 'interiores', title: 'Obra 4', desc: 'Descripción'},
    {src: 'images/gallery/interiors/int_15.png', category: 'interiores', title: 'Obra 4', desc: 'Descripción'},
    {src: 'images/gallery/interiors/int_16.png', category: 'interiores', title: 'Obra 4', desc: 'Descripción'},
    {src: 'images/gallery/interiors/int_17.png', category: 'interiores', title: 'Obra 4', desc: 'Descripción'},
    {src: 'images/gallery/interiors/int_18.png', category: 'interiores', title: 'Obra 4', desc: 'Descripción'},
    {src: 'images/gallery/interiors/int_19.png', category: 'interiores', title: 'Obra 4', desc: 'Descripción'},
    {src: 'images/gallery/interiors/int_20.png', category: 'interiores', title: 'Obra 4', desc: 'Descripción'},
    {src: 'images/gallery/interiors/int_21.png', category: 'interiores', title: 'Obra 4', desc: 'Descripción'},
    {src: 'images/gallery/interiors/int_22.png', category: 'interiores', title: 'Obra 4', desc: 'Descripción'},
    {src: 'images/gallery/interiors/int_23.png', category: 'interiores', title: 'Obra 4', desc: 'Descripción'},
    {src: 'images/gallery/interiors/int_24.png', category: 'interiores', title: 'Obra 4', desc: 'Descripción'},
    {src: 'images/gallery/interiors/int_25.png', category: 'interiores', title: 'Obra 4', desc: 'Descripción'},
    {src: 'images/gallery/interiors/int_26.png', category: 'interiores', title: 'Obra 4', desc: 'Descripción'},
    {src: 'images/gallery/interiors/int_27.png', category: 'interiores', title: 'Obra 4', desc: 'Descripción'},
    {src: 'images/gallery/interiors/int_28.png', category: 'interiores', title: 'Obra 4', desc: 'Descripción'},
    {src: 'images/gallery/interiors/int_29.png', category: 'interiores', title: 'Obra 4', desc: 'Descripción'},
    {src: 'images/gallery/interiors/int_30.png', category: 'interiores', title: 'Obra 4', desc: 'Descripción'},
    {src: 'images/gallery/interiors/int_31.png', category: 'interiores', title: 'Obra 4', desc: 'Descripción'},
    {src: 'images/gallery/interiors/int_32.png', category: 'interiores', title: 'Obra 4', desc: 'Descripción'},
    {src: 'images/gallery/interiors/int_33.png', category: 'interiores', title: 'Obra 4', desc: 'Descripción'},
    {src: 'images/gallery/interiors/int_34.png', category: 'interiores', title: 'Obra 4', desc: 'Descripción'},
    {src: 'images/gallery/interiors/int_35.png', category: 'interiores', title: 'Obra 4', desc: 'Descripción'},
    {src: 'images/gallery/interiors/int_36.png', category: 'interiores', title: 'Obra 4', desc: 'Descripción'},
    {src: 'images/gallery/interiors/int_37.png', category: 'interiores', title: 'Obra 4', desc: 'Descripción'},
    {src: 'images/gallery/interiors/int_38.png', category: 'interiores', title: 'Obra 4', desc: 'Descripción'},
    {src: 'images/gallery/interiors/int_39.png', category: 'interiores', title: 'Obra 4', desc: 'Descripción'},
    {src: 'images/gallery/interiors/int_40.png', category: 'interiores', title: 'Obra 4', desc: 'Descripción'},
    {src: 'images/gallery/interiors/int_41.png', category: 'interiores', title: 'Obra 4', desc: 'Descripción'},
    {src: 'images/gallery/interiors/int_42.png', category: 'interiores', title: 'Obra 4', desc: 'Descripción'},
    {src: 'images/gallery/interiors/int_43.png', category: 'interiores', title: 'Obra 4', desc: 'Descripción'},
    {src: 'images/gallery/interiors/int_44.png', category: 'interiores', title: 'EL SARIO, AULA 0, PAMPLONA (NAVARRA)', desc: 'Descripción'},
    {src: 'images/gallery/interiors/int_45.png', category: 'interiores', title: 'EL SARIO, AULA 0, PAMPLONA (NAVARRA)', desc: 'Descripción'},
    {src: 'images/gallery/interiors/int_46.png', category: 'interiores', title: 'EL SARIO, AULA 0, PAMPLONA (NAVARRA)', desc: 'Descripción'},
    {src: 'images/gallery/interiors/int_47.png', category: 'interiores', title: 'Obra 4', desc: 'Descripción'},
    {src: 'images/gallery/interiors/int_48.png', category: 'interiores', title: 'Obra 4', desc: 'Descripción'},
    {src: 'images/gallery/interiors/int_49.png', category: 'interiores', title: 'Obra 4', desc: 'Descripción'},
    {src: 'images/gallery/interiors/int_50.png', category: 'interiores', title: 'Obra 4', desc: 'Descripción'},
    {src: 'images/gallery/interiors/int_51.png', category: 'interiores', title: 'Obra 4', desc: 'Descripción'},
    {src: 'images/gallery/interiors/int_52.png', category: 'interiores', title: 'Obra 4', desc: 'Descripción'},
    {src: 'images/gallery/interiors/int_53.png', category: 'interiores', title: 'Obra 4', desc: 'Descripción'},
    {src: 'images/gallery/interiors/int_54.png', category: 'interiores', title: 'Obra 4', desc: 'Descripción'},
    {src: 'images/gallery/interiors/int_55.png', category: 'interiores', title: 'Obra 4', desc: 'Descripción'},
    {src: 'images/gallery/interiors/int_56.png', category: 'interiores', title: 'Obra 4', desc: 'Descripción'},
    {src: 'images/gallery/interiors/int_57.png', category: 'interiores', title: 'Obra 4', desc: 'Descripción'},
    {src: 'images/gallery/interiors/int_58.png', category: 'interiores', title: 'Obra 4', desc: 'Descripción'},
    {src: 'images/gallery/interiors/int_59.png', category: 'interiores', title: 'Obra 4', desc: 'Descripción'},
    {src: 'images/gallery/interiors/int_60.png', category: 'interiores', title: 'Obra 4', desc: 'Descripción'},
    {src: 'images/gallery/interiors/int_61.png', category: 'interiores', title: 'Obra 4', desc: 'Descripción'},
    {src: 'images/gallery/interiors/int_62.png', category: 'interiores', title: 'Obra 4', desc: 'Descripción'},
    {src: 'images/gallery/interiors/int_63.png', category: 'interiores', title: 'Obra 4', desc: 'Descripción'},
    {src: 'images/gallery/interiors/int_64.png', category: 'interiores', title: 'Obra 4', desc: 'Descripción'},
    {src: 'images/gallery/interiors/int_65.png', category: 'interiores', title: 'Obra 4', desc: 'Descripción'},
    {src: 'images/gallery/interiors/int_66.png', category: 'interiores', title: 'Obra 4', desc: 'Descripción'},
    {src: 'images/gallery/interiors/int_67.png', category: 'interiores', title: 'Obra 4', desc: 'Descripción'},
    {src: 'images/gallery/interiors/int_68.png', category: 'interiores', title: 'Obra 4', desc: 'Descripción'},
    {src: 'images/gallery/interiors/int_69.png', category: 'interiores', title: 'Obra 4', desc: 'Descripción'},
    {src: 'images/gallery/interiors/int_70.png', category: 'interiores', title: 'Obra 4', desc: 'Descripción'},
    {src: 'images/gallery/interiors/int_71.png', category: 'interiores', title: 'Obra 4', desc: 'Descripción'},
    {src: 'images/gallery/interiors/int_72.png', category: 'interiores', title: 'Obra 4', desc: 'Descripción'},
    {src: 'images/gallery/interiors/int_73.png', category: 'interiores', title: 'Obra 4', desc: 'Descripción'},
    {src: 'images/gallery/interiors/int_74.png', category: 'interiores', title: 'Obra 4', desc: 'Descripción'},
    {src: 'images/gallery/interiors/int_75.png', category: 'interiores', title: 'Obra 4', desc: 'Descripción'},
    {src: 'images/gallery/interiors/int_76.png', category: 'interiores', title: 'Obra 4', desc: 'Descripción'},
    {src: 'images/gallery/interiors/int_77.png', category: 'interiores', title: 'Obra 4', desc: 'Descripción'},
    {src: 'images/gallery/interiors/int_78.png', category: 'interiores', title: 'Obra 4', desc: 'Descripción'},
    {src: 'images/gallery/interiors/int_79.png', category: 'interiores', title: 'Obra 4', desc: 'Descripción'},
    {src: 'images/gallery/interiors/int_80.png', category: 'interiores', title: 'Obra 4', desc: 'Descripción'},
    {src: 'images/gallery/interiors/int_81.png', category: 'interiores', title: 'Obra 4', desc: 'Descripción'},
    {src: 'images/gallery/interiors/int_82.png', category: 'interiores', title: 'Obra 4', desc: 'Descripción'},
    {src: 'images/gallery/interiors/int_83.png', category: 'interiores', title: 'Obra 4', desc: 'Descripción'},
    {src: 'images/gallery/interiors/int_84.png', category: 'interiores', title: 'Obra 4', desc: 'Descripción'},
    {src: 'images/gallery/interiors/int_85.png', category: 'interiores', title: 'Obra 4', desc: 'Descripción'},
    {src: 'images/gallery/interiors/int_86.png', category: 'interiores', title: 'Obra 4', desc: 'Descripción'},
    {src: 'images/gallery/interiors/int_87.png', category: 'interiores', title: 'Obra 4', desc: 'Descripción'},
    {src: 'images/gallery/interiors/int_88.png', category: 'interiores', title: 'Obra 4', desc: 'Descripción'},
    {src: 'images/gallery/interiors/int_89.png', category: 'interiores', title: 'Obra 4', desc: 'Descripción'},
    {src: 'images/gallery/interiors/int_90.png', category: 'interiores', title: 'Obra 4', desc: 'Descripción'},
    {src: 'images/gallery/interiors/int_91.png', category: 'interiores', title: 'Obra 4', desc: 'Descripción'},
    {src: 'images/gallery/interiors/int_92.png', category: 'interiores', title: 'Obra 4', desc: 'Descripción'},
    {src: 'images/gallery/interiors/int_93.png', category: 'interiores', title: 'Obra 4', desc: 'Descripción'},
    {src: 'images/gallery/interiors/int_94.png', category: 'interiores', title: 'Obra 4', desc: 'Descripción'},
    {src: 'images/gallery/interiors/int_95.png', category: 'interiores', title: 'Obra 4', desc: 'Descripción'},
    {src: 'images/gallery/interiors/int_96.png', category: 'interiores', title: 'Obra 4', desc: 'Descripción'},
    {src: 'images/gallery/interiors/int_97.png', category: 'interiores', title: 'Obra 4', desc: 'Descripción'},
    {src: 'images/gallery/interiors/int_98.png', category: 'interiores', title: 'Obra 4', desc: 'Descripción'},
    {src: 'images/gallery/interiors/int_100.png', category: 'interiores', title: 'Obra 4', desc: 'Descripción'},
    {src: 'images/gallery/interiors/int_101.png', category: 'interiores', title: 'Obra 4', desc: 'Descripción'},
    {src: 'images/gallery/interiors/int_102.png', category: 'interiores', title: 'Obra 4', desc: 'Descripción'},
    {src: 'images/gallery/interiors/int_103.png', category: 'interiores', title: 'Obra 4', desc: 'Descripción'},
    {src: 'images/gallery/interiors/int_104.png', category: 'interiores', title: 'Obra 4', desc: 'Descripción'},
    {src: 'images/gallery/interiors/int_105.png', category: 'interiores', title: 'Obra 4', desc: 'Descripción'},
    {src: 'images/gallery/interiors/int_106.png', category: 'interiores', title: 'Obra 4', desc: 'Descripción'},
    {src: 'images/gallery/interiors/int_107.png', category: 'interiores', title: 'Obra 4', desc: 'Descripción'},
    {src: 'images/gallery/interiors/int_108.png', category: 'interiores', title: 'Obra 4', desc: 'Descripción'},
    {src: 'images/gallery/interiors/int_109.png', category: 'interiores', title: 'Obra 4', desc: 'Descripción'},
    {src: 'images/gallery/interiors/int_110.png', category: 'interiores', title: 'Obra 4', desc: 'Descripción'},
    {src: 'images/gallery/interiors/int_111.png', category: 'interiores', title: 'Obra 4', desc: 'Descripción'},
    {src: 'images/gallery/interiors/int_112.png', category: 'interiores', title: 'Obra 4', desc: 'Descripción'},
    {src: 'images/gallery/interiors/int_113.png', category: 'interiores', title: 'Obra 4', desc: 'Descripción'},
    {src: 'images/gallery/interiors/int_114.png', category: 'interiores', title: 'Obra 4', desc: 'Descripción'},
    {src: 'images/gallery/interiors/int_115.png', category: 'interiores', title: 'Obra 4', desc: 'Descripción'},
    {src: 'images/gallery/public_buildings/pub_1.jpg', category: 'public', title: 'Obra 5', desc: 'Descripción'},
    {src: 'images/gallery/public_buildings/pub_2.jpg', category: 'public', title: 'Obra 5', desc: 'Descripción'},
    {src: 'images/gallery/public_buildings/pub_3.jpg', category: 'public', title: 'Obra 5', desc: 'Descripción'},
    {src: 'images/gallery/public_buildings/pub_4.jpg', category: 'public', title: 'Obra 5', desc: 'Descripción'},
    {src: 'images/gallery/public_buildings/pub_5.jpg', category: 'public', title: 'Obra 5', desc: 'Descripción'},
    {src: 'images/gallery/public_buildings/pub_6.jpg', category: 'public', title: 'Obra 5', desc: 'Descripción'},
    {src: 'images/gallery/public_buildings/pub_7.jpg', category: 'public', title: 'PASARELA DE LABRIT, PAMPLONA (NAVARRA)', desc: 'Descripción'},
    {src: 'images/gallery/public_buildings/pub_8.jpg', category: 'public', title: 'Obra 5', desc: 'Descripción'},
    {src: 'images/gallery/public_buildings/pub_9.jpg', category: 'public', title: 'Obra 5', desc: 'Descripción'},
    {src: 'images/gallery/public_buildings/pub_10.png', category: 'public', title: 'Obra 5', desc: 'Descripción'},
    {src: 'images/gallery/public_buildings/pub_11.png', category: 'public', title: 'Obra 5', desc: 'Descripción'},
    {src: 'images/gallery/public_buildings/pub_12.png', category: 'public', title: 'Obra 5', desc: 'Descripción'},
    {src: 'images/gallery/public_buildings/pub_13.png', category: 'public', title: 'Obra 5', desc: 'Descripción'},
    {src: 'images/gallery/public_buildings/pub_14.png', category: 'public', title: 'Obra 5', desc: 'Descripción'},
    {src: 'images/gallery/public_buildings/pub_15.png', category: 'public', title: 'Obra 5', desc: 'Descripción'},
    {src: 'images/gallery/public_buildings/pub_16.png', category: 'public', title: 'Obra 5', desc: 'Descripción'},
    {src: 'images/gallery/public_buildings/pub_17.png', category: 'public', title: 'Obra 5', desc: 'Descripción'},
    {src: 'images/gallery/public_buildings/pub_18.png', category: 'public', title: 'Obra 5', desc: 'Descripción'},
    {src: 'images/gallery/public_buildings/pub_19.png', category: 'public', title: 'Obra 5', desc: 'Descripción'},
    {src: 'images/gallery/public_buildings/pub_20.png', category: 'public', title: 'Obra 5', desc: 'Descripción'},
    {src: 'images/gallery/public_buildings/pub_21.png', category: 'public', title: 'Obra 5', desc: 'Descripción'},
    {src: 'images/gallery/public_buildings/pub_22.png', category: 'public', title: 'Obra 5', desc: 'Descripción'},
    {src: 'images/gallery/public_buildings/pub_23.png', category: 'public', title: 'Obra 5', desc: 'Descripción'},
];

// Variables
const gallery = document.getElementById('gallery');
const filterBtns = document.querySelectorAll('.filter-btn');
const lightbox = document.getElementById('lightbox');
const lightboxImg = document.getElementById('lightbox-img');
const closeBtn = document.querySelector('.close');
const prevBtn = document.querySelector('.prev');
const nextBtn = document.querySelector('.next');

let currentIndex = 0;

// Galería
function loadGallery(category = 'all') {
    gallery.innerHTML = '';
    const filtered = category === 'all' ? images : images.filter(img => img.category === category);
    filtered.forEach((img, index) => {
        const imageEl = document.createElement('img');
        imageEl.src = img.src;
        imageEl.alt = img.title;
        imageEl.dataset.index = images.indexOf(img);
        imageEl.addEventListener('click', () => openLightbox(images.indexOf(img)));
        gallery.appendChild(imageEl);
    });
}

// Filtros
filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        filterBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        loadGallery(btn.dataset.category);
    });
});

// Lightbox
function openLightbox(index) {
    currentIndex = index;
    lightbox.style.display = 'block';
    updateLightbox();
}

function closeLightbox() {
  lightbox.style.display = 'none';
}

function updateLightbox() {
  const img = images[currentIndex];
  lightboxImg.src = img.src;
  lightboxImg.alt = img.title;
}

// Navegación
function showNext() {
    currentIndex = (currentIndex + 1) % images.length;
    updateLightbox();
}

function showPrev() {
    currentIndex = (currentIndex - 1 + images.length) % images.length;
    updateLightbox();
}

// Event listeners
closeBtn.addEventListener('click', closeLightbox);
lightbox.addEventListener('click', (e) => {
    if(e.target === lightbox) closeLightbox();
});
nextBtn.addEventListener('click', (e) => { e.stopPropagation(); showNext(); });
prevBtn.addEventListener('click', (e) => { e.stopPropagation(); showPrev(); });

loadGallery();
