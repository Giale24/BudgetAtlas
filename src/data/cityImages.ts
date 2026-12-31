export interface CityPhotoMeta {
  url: string;
  creditUrl: string;
}

/**
 * Verified Wikimedia Commons thumbnails (640px) fetched via the official Wikipedia REST API.
 */
export const CITY_PHOTOS: Record<string, CityPhotoMeta> = {
  'rome': {
    url: 'https://upload.wikimedia.org/wikipedia/commons/thumb/c/c7/Rom_%28IT%29%2C_Kolosseum_--_2024_--_0610.jpg/500px-Rom_%28IT%29%2C_Kolosseum_--_2024_--_0610.jpg',
    creditUrl: 'https://en.wikipedia.org/wiki/Rome',
  },
  'paris': {
    url: 'https://upload.wikimedia.org/wikipedia/commons/thumb/4/4b/La_Tour_Eiffel_vue_de_la_Tour_Saint-Jacques%2C_Paris_ao%C3%BBt_2014_%282%29.jpg/500px-La_Tour_Eiffel_vue_de_la_Tour_Saint-Jacques%2C_Paris_ao%C3%BBt_2014_%282%29.jpg',
    creditUrl: 'https://en.wikipedia.org/wiki/Paris',
  },
  'london': {
    url: 'https://upload.wikimedia.org/wikipedia/commons/thumb/6/67/London_Skyline_%28125508655%29.jpeg/500px-London_Skyline_%28125508655%29.jpeg',
    creditUrl: 'https://en.wikipedia.org/wiki/London',
  },
  'lisbon': {
    url: 'https://upload.wikimedia.org/wikipedia/commons/thumb/4/41/Lisbon_%2836831596786%29_%28cropped%29.jpg/500px-Lisbon_%2836831596786%29_%28cropped%29.jpg',
    creditUrl: 'https://en.wikipedia.org/wiki/Lisbon',
  },
  'barcelona': {
    url: 'https://upload.wikimedia.org/wikipedia/commons/thumb/a/a6/Evening_light_over_Barcelona.jpg/500px-Evening_light_over_Barcelona.jpg',
    creditUrl: 'https://en.wikipedia.org/wiki/Barcelona',
  },
  'amsterdam': {
    url: 'https://upload.wikimedia.org/wikipedia/commons/thumb/5/57/Imagen_de_los_canales_conc%C3%A9ntricos_en_%C3%81msterdam.png/500px-Imagen_de_los_canales_conc%C3%A9ntricos_en_%C3%81msterdam.png',
    creditUrl: 'https://en.wikipedia.org/wiki/Amsterdam',
  },
  'reykjavik': {
    url: 'https://upload.wikimedia.org/wikipedia/commons/thumb/0/04/Reykjav%C3%ADk%2C_view_from_Hallgr%C3%ADmskirkja_%282%29.jpg/500px-Reykjav%C3%ADk%2C_view_from_Hallgr%C3%ADmskirkja_%282%29.jpg',
    creditUrl: 'https://en.wikipedia.org/wiki/Reykjav%C3%ADk',
  },
  'prague': {
    url: 'https://upload.wikimedia.org/wikipedia/commons/thumb/a/a7/Prague_%286365119737%29.jpg/500px-Prague_%286365119737%29.jpg',
    creditUrl: 'https://en.wikipedia.org/wiki/Prague',
  },
  'athens': {
    url: 'https://upload.wikimedia.org/wikipedia/commons/thumb/6/68/Athens_Acropolis_at_Daybreak.jpg/500px-Athens_Acropolis_at_Daybreak.jpg',
    creditUrl: 'https://en.wikipedia.org/wiki/Athens',
  },
  'istanbul': {
    url: 'https://upload.wikimedia.org/wikipedia/commons/thumb/c/cb/Historical_peninsula_and_modern_skyline_of_Istanbul.jpg/500px-Historical_peninsula_and_modern_skyline_of_Istanbul.jpg',
    creditUrl: 'https://en.wikipedia.org/wiki/Istanbul',
  },
  'florence': {
    url: 'https://upload.wikimedia.org/wikipedia/commons/thumb/c/c7/Cattedrale_di_Santa_Maria_del_Fiore_%E2%80%93_Il_Duomo_di_Firenze.jpg/500px-Cattedrale_di_Santa_Maria_del_Fiore_%E2%80%93_Il_Duomo_di_Firenze.jpg',
    creditUrl: 'https://en.wikipedia.org/wiki/Florence_Cathedral',
  },
  'venice': {
    url: 'https://upload.wikimedia.org/wikipedia/commons/thumb/4/4f/Venezia_aerial_view.jpg/500px-Venezia_aerial_view.jpg',
    creditUrl: 'https://en.wikipedia.org/wiki/Venice',
  },
  'vienna': {
    url: 'https://upload.wikimedia.org/wikipedia/commons/thumb/5/55/Palais_Schwarzenberg_Wien_Sept_2020_1.jpg/500px-Palais_Schwarzenberg_Wien_Sept_2020_1.jpg',
    creditUrl: 'https://en.wikipedia.org/wiki/Vienna',
  },
  'porto': {
    url: 'https://upload.wikimedia.org/wikipedia/commons/thumb/e/e5/Puente_Don_Luis_I%2C_Oporto%2C_Portugal%2C_2012-05-09%2C_DD_13.JPG/500px-Puente_Don_Luis_I%2C_Oporto%2C_Portugal%2C_2012-05-09%2C_DD_13.JPG',
    creditUrl: 'https://en.wikipedia.org/wiki/Porto',
  },
  'seville': {
    url: 'https://upload.wikimedia.org/wikipedia/commons/thumb/2/2b/Sevilla_Cathedral_-_Southeast.jpg/500px-Sevilla_Cathedral_-_Southeast.jpg',
    creditUrl: 'https://en.wikipedia.org/wiki/Seville',
  },
  'edinburgh': {
    url: 'https://upload.wikimedia.org/wikipedia/commons/thumb/1/1a/Skyline_of_Edinburgh.jpg/500px-Skyline_of_Edinburgh.jpg',
    creditUrl: 'https://en.wikipedia.org/wiki/Edinburgh',
  },
  'copenhagen': {
    url: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/1/15/2018_-_Christiansborg_from_the_Marble_Bridge.jpg/330px-2018_-_Christiansborg_from_the_Marble_Bridge.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail',
    creditUrl: 'https://en.wikipedia.org/wiki/Copenhagen',
  },
  'budapest': {
    url: 'https://upload.wikimedia.org/wikipedia/commons/thumb/5/53/View_from_Gell%C3%A9rt_Hill_to_the_Danube%2C_Hungary_-_Budapest_%2828493220635%29.jpg/500px-View_from_Gell%C3%A9rt_Hill_to_the_Danube%2C_Hungary_-_Budapest_%2828493220635%29.jpg',
    creditUrl: 'https://en.wikipedia.org/wiki/Budapest',
  },
  'dubrovnik': {
    url: 'https://upload.wikimedia.org/wikipedia/commons/thumb/6/67/The_walls_of_the_fortress_and_View_of_the_old_city._panorama.jpg/500px-The_walls_of_the_fortress_and_View_of_the_old_city._panorama.jpg',
    creditUrl: 'https://en.wikipedia.org/wiki/Dubrovnik',
  },
  'krakow': {
    url: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a3/Krakow_Rynek_Glowny_panorama_2.jpg/330px-Krakow_Rynek_Glowny_panorama_2.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail',
    creditUrl: 'https://en.wikipedia.org/wiki/Krak%C3%B3w',
  },
  'tokyo': {
    url: 'https://upload.wikimedia.org/wikipedia/commons/thumb/b/b2/Skyscrapers_of_Shinjuku_2009_January.jpg/500px-Skyscrapers_of_Shinjuku_2009_January.jpg',
    creditUrl: 'https://en.wikipedia.org/wiki/Tokyo',
  },
  'kyoto': {
    url: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/a/ae/Kiyomizu-dera%2C_Kyoto%2C_November_2016_-02.jpg/330px-Kiyomizu-dera%2C_Kyoto%2C_November_2016_-02.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail',
    creditUrl: 'https://en.wikipedia.org/wiki/Kyoto',
  },
  'seoul': {
    url: 'https://upload.wikimedia.org/wikipedia/commons/thumb/3/30/%EC%A4%91%ED%99%94%EC%A0%84%EC%9D%98_%EB%82%AE.jpg/500px-%EC%A4%91%ED%99%94%EC%A0%84%EC%9D%98_%EB%82%AE.jpg',
    creditUrl: 'https://en.wikipedia.org/wiki/Seoul',
  },
  'taipei': {
    url: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ea/Taipei_Skyline_2022.06.29.jpg/330px-Taipei_Skyline_2022.06.29.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail',
    creditUrl: 'https://en.wikipedia.org/wiki/Taipei',
  },
  'bangkok': {
    url: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7d/4Y1A1159_Bangkok_%2833536795515%29.jpg/330px-4Y1A1159_Bangkok_%2833536795515%29.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail',
    creditUrl: 'https://en.wikipedia.org/wiki/Bangkok',
  },
  'hanoi': {
    url: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8e/Hanoi_skyline_with_Ba_Vi_Mountain.jpg/330px-Hanoi_skyline_with_Ba_Vi_Mountain.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail',
    creditUrl: 'https://en.wikipedia.org/wiki/Hanoi',
  },
  'bali': {
    url: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5d/Ubud_%2849818456887%29.jpg/330px-Ubud_%2849818456887%29.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail',
    creditUrl: 'https://en.wikipedia.org/wiki/Ubud',
  },
  'singapore': {
    url: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c7/Marina_Bay_Sands_%28I%29.jpg/330px-Marina_Bay_Sands_%28I%29.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail',
    creditUrl: 'https://en.wikipedia.org/wiki/Marina_Bay_Sands',
  },
  'siem-reap': {
    url: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/4/41/Angkor_Wat.jpg/330px-Angkor_Wat.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail',
    creditUrl: 'https://en.wikipedia.org/wiki/Angkor_Wat',
  },
  'osaka': {
    url: 'https://upload.wikimedia.org/wikipedia/commons/thumb/c/ca/Osaka_Castle_03bs3200.jpg/500px-Osaka_Castle_03bs3200.jpg',
    creditUrl: 'https://en.wikipedia.org/wiki/Osaka',
  },
  'hong-kong': {
    url: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/6/65/1957_map_of_Victoria_Harbour_by_the_British_War_Office.jpg/330px-1957_map_of_Victoria_Harbour_by_the_British_War_Office.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail',
    creditUrl: 'https://en.wikipedia.org/wiki/Victoria_Harbour',
  },
  'chiang-mai': {
    url: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/8/85/0020-%E0%B8%A7%E0%B8%B1%E0%B8%94%E0%B8%9E%E0%B8%A3%E0%B8%B0%E0%B8%AA%E0%B8%B4%E0%B8%87%E0%B8%AB%E0%B9%8C%E0%B8%A7%E0%B8%A3%E0%B8%A1%E0%B8%AB%E0%B8%B2%E0%B8%A7%E0%B8%B4%E0%B8%AB%E0%B8%B2%E0%B8%A3.jpg/330px-0020-%E0%B8%A7%E0%B8%B1%E0%B8%94%E0%B8%9E%E0%B8%A3%E0%B8%B0%E0%B8%AA%E0%B8%B4%E0%B8%87%E0%B8%AB%E0%B9%8C%E0%B8%A7%E0%B8%A3%E0%B8%A1%E0%B8%AB%E0%B8%B2%E0%B8%A7%E0%B8%B4%E0%B8%AB%E0%B8%B2%E0%B8%A3.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail',
    creditUrl: 'https://en.wikipedia.org/wiki/Chiang_Mai',
  },
  'hoi-an': {
    url: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b8/2024_H%E1%BB%99i_An_-_Japanese_Covered_Bridge_%28Ch%C3%B9a_C%E1%BA%A7u%29_after_renovation_-_img_11.jpg/330px-2024_H%E1%BB%99i_An_-_Japanese_Covered_Bridge_%28Ch%C3%B9a_C%E1%BA%A7u%29_after_renovation_-_img_11.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail',
    creditUrl: 'https://en.wikipedia.org/wiki/Japanese_Bridge',
  },
  'kuala-lumpur': {
    url: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c1/Bukit_Bintang_Junction_in_2023.jpg/330px-Bukit_Bintang_Junction_in_2023.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail',
    creditUrl: 'https://en.wikipedia.org/wiki/Kuala_Lumpur',
  },
  'luang-prabang': {
    url: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f7/Phou_si_Luang_Prabang_Laos_%E3%83%97%E3%83%BC%E3%82%B7%E3%83%BC%E3%81%AE%E4%B8%98_%E3%83%A9%E3%82%AA%E3%82%B9%E3%83%BB%E3%83%AB%E3%82%A2%E3%83%B3%E3%83%97%E3%83%A9%E3%83%90%E3%83%BC%E3%83%B3_DSCF6777.jpg/330px-Phou_si_Luang_Prabang_Laos_%E3%83%97%E3%83%BC%E3%82%B7%E3%83%BC%E3%81%AE%E4%B8%98_%E3%83%A9%E3%82%AA%E3%82%B9%E3%83%BB%E3%83%AB%E3%82%A2%E3%83%B3%E3%83%97%E3%83%A9%E3%83%90%E3%83%BC%E3%83%B3_DSCF6777.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail',
    creditUrl: 'https://en.wikipedia.org/wiki/Luang_Prabang',
  },
  'new-york': {
    url: 'https://upload.wikimedia.org/wikipedia/commons/thumb/7/7a/View_of_Empire_State_Building_from_Rockefeller_Center_New_York_City_dllu_%28cropped%29.jpg/500px-View_of_Empire_State_Building_from_Rockefeller_Center_New_York_City_dllu_%28cropped%29.jpg',
    creditUrl: 'https://en.wikipedia.org/wiki/New_York_City',
  },
  'toronto': {
    url: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8b/Toronto_Skyline_from_Snake_Island%2C_September_11_2026_%2801%29.jpg/330px-Toronto_Skyline_from_Snake_Island%2C_September_11_2026_%2801%29.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail',
    creditUrl: 'https://en.wikipedia.org/wiki/Toronto',
  },
  'mexico-city': {
    url: 'https://upload.wikimedia.org/wikipedia/commons/thumb/4/4f/Sobrevuelos_CDMX_HJ2A4913_%2825514321687%29_%28cropped%29.jpg/500px-Sobrevuelos_CDMX_HJ2A4913_%2825514321687%29_%28cropped%29.jpg',
    creditUrl: 'https://en.wikipedia.org/wiki/Mexico_City',
  },
  'rio-de-janeiro': {
    url: 'https://upload.wikimedia.org/wikipedia/commons/thumb/9/98/Cidade_Maravilhosa.jpg/500px-Cidade_Maravilhosa.jpg',
    creditUrl: 'https://en.wikipedia.org/wiki/Rio_de_Janeiro',
  },
  'buenos-aires': {
    url: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1e/Puerto_Madero%2C_Buenos_Aires_%2840689219792%29_%28cropped%29.jpg/330px-Puerto_Madero%2C_Buenos_Aires_%2840689219792%29_%28cropped%29.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail',
    creditUrl: 'https://en.wikipedia.org/wiki/Buenos_Aires',
  },
  'cusco': {
    url: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/b/bb/Machu_Picchu%2C_2023_%28012%29.jpg/330px-Machu_Picchu%2C_2023_%28012%29.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail',
    creditUrl: 'https://en.wikipedia.org/wiki/Machu_Picchu',
  },
  'cartagena': {
    url: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/3/30/Museo_Naval_del_Caribe.JPG/330px-Museo_Naval_del_Caribe.JPG?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail',
    creditUrl: 'https://en.wikipedia.org/wiki/Cartagena%2C_Colombia',
  },
  'san-francisco': {
    url: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/b/bf/Golden_Gate_Bridge_as_seen_from_Battery_East.jpg/330px-Golden_Gate_Bridge_as_seen_from_Battery_East.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail',
    creditUrl: 'https://en.wikipedia.org/wiki/San_Francisco',
  },
  'montreal': {
    url: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9f/Montreal%2C_Quebec_skyline.jpg/330px-Montreal%2C_Quebec_skyline.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail',
    creditUrl: 'https://en.wikipedia.org/wiki/Montreal',
  },
  'oaxaca': {
    url: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ea/MonteAlbanWest.jpg/330px-MonteAlbanWest.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail',
    creditUrl: 'https://en.wikipedia.org/wiki/Oaxaca_City',
  },
  'medellin': {
    url: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/7/76/Centro_de_Medell%C3%ADn_en_dron_04.jpg/330px-Centro_de_Medell%C3%ADn_en_dron_04.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail',
    creditUrl: 'https://en.wikipedia.org/wiki/Medell%C3%ADn',
  },
  'santiago': {
    url: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/2/21/Palacio_de_La_Moneda_-_miguelreflex.jpg/330px-Palacio_de_La_Moneda_-_miguelreflex.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail',
    creditUrl: 'https://en.wikipedia.org/wiki/Santiago',
  },
  'marrakech': {
    url: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/3/35/%22Ein_lebendiger_Ort%2C_der_von_Touristen_und_Einheimischen_gleicherma%C3%9Fen_gesch%C3%A4tzt_wird%22._08.jpg/330px-%22Ein_lebendiger_Ort%2C_der_von_Touristen_und_Einheimischen_gleicherma%C3%9Fen_gesch%C3%A4tzt_wird%22._08.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail',
    creditUrl: 'https://en.wikipedia.org/wiki/Marrakesh',
  },
  'cairo': {
    url: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e7/Great_Pyramid_of_Giza_-_Pyramid_of_Khufu.jpg/330px-Great_Pyramid_of_Giza_-_Pyramid_of_Khufu.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail',
    creditUrl: 'https://en.wikipedia.org/wiki/Great_Pyramid_of_Giza',
  },
  'cape-town': {
    url: 'https://upload.wikimedia.org/wikipedia/commons/thumb/8/8d/Camps_bay_%2853460319478%29_%28cropped%29.jpg/500px-Camps_bay_%2853460319478%29_%28cropped%29.jpg',
    creditUrl: 'https://en.wikipedia.org/wiki/Cape_Town',
  },
  'petra': {
    url: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e8/Al_Deir_Petra.JPG/330px-Al_Deir_Petra.JPG?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail',
    creditUrl: 'https://en.wikipedia.org/wiki/Petra',
  },
  'dubai': {
    url: 'https://upload.wikimedia.org/wikipedia/en/thumb/c/c7/Burj_Khalifa_2021.jpg/500px-Burj_Khalifa_2021.jpg',
    creditUrl: 'https://en.wikipedia.org/wiki/Dubai',
  },
  'zanzibar': {
    url: 'https://upload.wikimedia.org/wikipedia/commons/thumb/7/73/Zanzibar_sultan_palace.jpg/500px-Zanzibar_sultan_palace.jpg',
    creditUrl: 'https://en.wikipedia.org/wiki/Stone_Town',
  },
  'muscat': {
    url: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/4/44/Al_Alam_Palace.jpg/330px-Al_Alam_Palace.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail',
    creditUrl: 'https://en.wikipedia.org/wiki/Muscat',
  },
  'nairobi': {
    url: 'https://upload.wikimedia.org/wikipedia/commons/thumb/b/be/Nairobi_skyline_from_Gem_Hotel.jpg/500px-Nairobi_skyline_from_Gem_Hotel.jpg',
    creditUrl: 'https://en.wikipedia.org/wiki/Nairobi',
  },
  'sydney': {
    url: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/3/38/Sydney_opera_house_side_view.jpg/330px-Sydney_opera_house_side_view.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail',
    creditUrl: 'https://en.wikipedia.org/wiki/Sydney_Opera_House',
  },
  'melbourne': {
    url: 'https://upload.wikimedia.org/wikipedia/commons/thumb/7/74/Melbourne_skyline_sor.jpg/500px-Melbourne_skyline_sor.jpg',
    creditUrl: 'https://en.wikipedia.org/wiki/Melbourne',
  },
  'queenstown': {
    url: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c9/Queenstown_1_%288168013172%29.jpg/330px-Queenstown_1_%288168013172%29.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail',
    creditUrl: 'https://en.wikipedia.org/wiki/Queenstown%2C_New_Zealand',
  },
  'auckland': {
    url: 'https://upload.wikimedia.org/wikipedia/commons/thumb/c/c9/Auckland_skyline_-_May_2024_%282%29.jpg/500px-Auckland_skyline_-_May_2024_%282%29.jpg',
    creditUrl: 'https://en.wikipedia.org/wiki/Auckland',
  },
  'cairns': {
    url: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4f/ISS-45_StoryOfWater%2C_Great_Barrier_Reef%2C_Australia.jpg/330px-ISS-45_StoryOfWater%2C_Great_Barrier_Reef%2C_Australia.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail',
    creditUrl: 'https://en.wikipedia.org/wiki/Great_Barrier_Reef',
  },
};
