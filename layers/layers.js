var wms_layers = [];

var format__0 = new ol.format.GeoJSON();
var features__0 = format__0.readFeatures(json__0, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource__0 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource__0.addFeatures(features__0);
var lyr__0 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource__0, 
                style: style__0,
                popuplayertitle: 'Основной слой',
                interactive: true,
    title: 'Основной слой<br />\
    <img src="styles/legend/_0_0.png" /> 3,8 - 8,9<br />\
    <img src="styles/legend/_0_1.png" /> 8,9 - 14,7<br />\
    <img src="styles/legend/_0_2.png" /> 14,7 - 21,7<br />\
    <img src="styles/legend/_0_3.png" /> 21,7 - 53,6<br />\
    <img src="styles/legend/_0_4.png" /> 53,6 - 82,9<br />\
    <img src="styles/legend/_0_5.png" /> 82,9 - 529,8<br />\
    <img src="styles/legend/_0_6.png" /> 529,8 - 820,5<br />' });

lyr__0.setVisible(true);
var layersList = [lyr__0];
lyr__0.set('fieldAliases', {'fid': 'fid', 'full_id': 'full_id', 'osm_id': 'osm_id', 'osm_type': 'osm_type', 'admin_level': 'admin_level', 'wikipedia': 'wikipedia', 'wikidata': 'wikidata', 'type': 'type', 'official_status': 'official_status', 'official_name': 'official_name', 'name:ru': 'name:ru', 'name:en': 'name:en', 'name': 'Полное имя', 'boundary': 'boundary', 'nizhegorodskaya_density_districts_2025_v4 — Sheet1_rank': 'Ранг', 'nizhegorodskaya_density_districts_2025_v4 — Sheet1_region': 'Регион', 'nizhegorodskaya_density_districts_2025_v4 — Sheet1_year': 'Год', 'nizhegorodskaya_density_districts_2025_v4 — Sheet1_population': 'Население', 'nizhegorodskaya_density_districts_2025_v4 — Sheet1_urban_population': 'Городское население', 'nizhegorodskaya_density_districts_2025_v4 — Sheet1_rural_population': 'Сельское население', 'nizhegorodskaya_density_districts_2025_v4 — Sheet1_area_km2': 'Площадь', 'nizhegorodskaya_density_districts_2025_v4 — Sheet1_density_per_km2': 'Плотность', 'nizhegorodskaya_density_districts_2025_v4 — Sheet1_source': 'Источник', 'nizhegorodskaya_density_districts_2025_v4 — Sheet1_name_short': 'Имя района', });
lyr__0.set('fieldImages', {'fid': 'TextEdit', 'full_id': 'TextEdit', 'osm_id': 'TextEdit', 'osm_type': 'TextEdit', 'admin_level': 'TextEdit', 'wikipedia': 'TextEdit', 'wikidata': 'TextEdit', 'type': 'TextEdit', 'official_status': 'TextEdit', 'official_name': 'TextEdit', 'name:ru': 'TextEdit', 'name:en': 'TextEdit', 'name': 'TextEdit', 'boundary': 'TextEdit', 'nizhegorodskaya_density_districts_2025_v4 — Sheet1_rank': 'Range', 'nizhegorodskaya_density_districts_2025_v4 — Sheet1_region': 'TextEdit', 'nizhegorodskaya_density_districts_2025_v4 — Sheet1_year': 'Range', 'nizhegorodskaya_density_districts_2025_v4 — Sheet1_population': 'Range', 'nizhegorodskaya_density_districts_2025_v4 — Sheet1_urban_population': 'Range', 'nizhegorodskaya_density_districts_2025_v4 — Sheet1_rural_population': 'Range', 'nizhegorodskaya_density_districts_2025_v4 — Sheet1_area_km2': 'TextEdit', 'nizhegorodskaya_density_districts_2025_v4 — Sheet1_density_per_km2': 'TextEdit', 'nizhegorodskaya_density_districts_2025_v4 — Sheet1_source': 'TextEdit', 'nizhegorodskaya_density_districts_2025_v4 — Sheet1_name_short': 'TextEdit', });
lyr__0.set('fieldLabels', {'fid': 'hidden field', 'full_id': 'hidden field', 'osm_id': 'hidden field', 'osm_type': 'hidden field', 'admin_level': 'hidden field', 'wikipedia': 'hidden field', 'wikidata': 'hidden field', 'type': 'hidden field', 'official_status': 'hidden field', 'official_name': 'hidden field', 'name:ru': 'hidden field', 'name:en': 'hidden field', 'name': 'hidden field', 'boundary': 'hidden field', 'nizhegorodskaya_density_districts_2025_v4 — Sheet1_rank': 'hidden field', 'nizhegorodskaya_density_districts_2025_v4 — Sheet1_region': 'inline label - visible with data', 'nizhegorodskaya_density_districts_2025_v4 — Sheet1_year': 'inline label - visible with data', 'nizhegorodskaya_density_districts_2025_v4 — Sheet1_population': 'inline label - visible with data', 'nizhegorodskaya_density_districts_2025_v4 — Sheet1_urban_population': 'inline label - visible with data', 'nizhegorodskaya_density_districts_2025_v4 — Sheet1_rural_population': 'inline label - visible with data', 'nizhegorodskaya_density_districts_2025_v4 — Sheet1_area_km2': 'inline label - visible with data', 'nizhegorodskaya_density_districts_2025_v4 — Sheet1_density_per_km2': 'inline label - visible with data', 'nizhegorodskaya_density_districts_2025_v4 — Sheet1_source': 'hidden field', 'nizhegorodskaya_density_districts_2025_v4 — Sheet1_name_short': 'inline label - visible with data', });
lyr__0.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});