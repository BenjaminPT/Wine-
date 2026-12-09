// Английские названия для поиска
window.EN=(()=>{
const countries={fr:'France',it:'Italy',es:'Spain',pt:'Portugal',de:'Germany',at:'Austria',ch:'Switzerland',hu:'Hungary',gr:'Greece',ge:'Georgia Caucasus',md:'Moldova',ro:'Romania',bg:'Bulgaria',si:'Slovenia',hr:'Croatia',am:'Armenia',ua:'Ukraine',ru:'Russia',gb:'England Wales United Kingdom UK Britain',us:'USA United States America',ca:'Canada',mx:'Mexico',ar:'Argentina',cl:'Chile',uy:'Uruguay',br:'Brazil',pe:'Peru',au:'Australia',nz:'New Zealand',za:'South Africa',cn:'China',jp:'Japan',in:'India',il:'Israel',lb:'Lebanon',tr:'Turkey Turkiye',ma:'Morocco'};
const R=`fr|Бордо|Bordeaux
fr|Бургундия и Шабли|Burgundy Bourgogne Chablis Cote d'Or
fr|Божоле|Beaujolais
fr|Шампань|Champagne
fr|Долина Луары|Loire Valley Sancerre
fr|Долина Роны|Rhone Valley Chateauneuf du Pape
fr|Эльзас|Alsace
fr|Прованс|Provence Rose
fr|Лангедок|Languedoc
fr|Руссильон|Roussillon
fr|Юго-Запад|South West France Southwest Cahors Madiran
fr|Юра|Jura
fr|Савойя|Savoy Savoie
fr|Корсика|Corsica
it|Пьемонт|Piedmont Barolo Barbaresco
it|Валле-д’Аоста|Aosta Valley
it|Ломбардия|Lombardy Franciacorta
it|Трентино — Альто-Адидже|Trentino Alto Adige South Tyrol Sudtirol
it|Венето|Veneto Prosecco Amarone Soave
it|Фриули — Венеция-Джулия|Friuli Venezia Giulia
it|Лигурия|Liguria
it|Эмилия-Романья|Emilia Romagna Lambrusco
it|Тоскана|Tuscany Chianti Brunello
it|Умбрия|Umbria
it|Марке|Marche The Marches
it|Лацио|Lazio Latium
it|Абруццо|Abruzzo
it|Молизе|Molise
it|Кампания|Campania
it|Апулия|Apulia Puglia
it|Базиликата|Basilicata
it|Калабрия|Calabria
it|Сицилия|Sicily
it|Сардиния|Sardinia
es|Риоха|Rioja
es|Рибера-дель-Дуэро|Ribera del Duero
es|Приорат|Priorat Priorato
es|Пенедес и кава|Penedes Cava Catalonia
es|Риас-Байшас|Rias Baixas Galicia
es|Бьерсо и Вальдеоррас|Bierzo Valdeorras Galicia
es|Руэда|Rueda
es|Торо|Toro
es|Наварра|Navarra Navarre
es|Херес|Jerez Sherry
es|Ла-Манча и Вальдепеньяс|La Mancha Valdepenas
es|Валенсия, Хумилья, Утьель-Рекена|Valencia Jumilla Utiel Requena Levante
es|Страна Басков|Basque Country Txakoli
es|Канары|Canary Islands
pt|Дору и Порту|Douro Porto Port
pt|Винью-Верде|Vinho Verde Green Wine
pt|Дан|Dao
pt|Байррада|Bairrada
pt|Лиссабон и Тежу|Lisbon Lisboa Tejo
pt|Сетубал|Setubal
pt|Алентежу|Alentejo
pt|Мадейра|Madeira
pt|Азоры|Azores
de|Мозель|Moselle Mosel
de|Рейнгау|Rheingau
de|Пфальц|Palatinate Pfalz
de|Рейнгессен|Rhine Hesse Rheinhessen
de|Баден|Baden
de|Франкония|Franconia Franken
de|Наэ|Nahe
de|Ар|Ahr
de|Вюртемберг|Wurttemberg
de|Миттельрейн|Middle Rhine
de|Гессише Бергштрассе|Hessische Bergstrasse
de|Заале-Унструт|Saale Unstrut
de|Саксония|Saxony Sachsen
at|Нижняя Австрия|Lower Austria Wachau
at|Бургенланд|Burgenland
at|Штирия|Styria
at|Вена|Vienna
ch|Вале|Valais
ch|Во|Vaud Lavaux
ch|Женева и Тичино|Geneva Ticino
ch|Немецкая Швейцария|German Switzerland
hu|Токай|Tokaj Tokay
hu|Эгер|Eger Bulls Blood
hu|Виллань и Сексард|Villany Szekszard
hu|Балатон и Шомло|Balaton Somlo
gr|Санторини|Santorini
gr|Пелопоннес|Peloponnese
gr|Македония|Macedonia
gr|Крит и острова|Crete Islands
ge|Кахетия|Kakheti
ge|Картли|Kartli
ge|Имеретия|Imereti
ge|Рача-Лечхуми|Racha Lechkhumi
md|Кодру|Codru
md|Штефан-Водэ|Stefan Voda
md|Валул-луй-Траян|Valul lui Traian
ro|Молдова (румынская)|Moldavia
ro|Мунтения и Олтения|Muntenia Oltenia Wallachia
ro|Трансильвания|Transylvania
ro|Добруджа|Dobrogea
bg|Фракийская низменность|Thracian Valley Thrace
bg|Дунайская равнина|Danubian Plain
bg|Долина Струмы|Struma Valley Melnik
bg|Черноморье|Black Sea
si|Приморска|Primorska Goriska Brda
si|Подравье|Podravje
si|Посавье|Posavje
hr|Истрия и Кварнер|Istria Kvarner
hr|Далмация|Dalmatia
hr|Славония и Подунавье|Slavonia Danube
am|Вайоц Дзор|Vayots Dzor
am|Арагацотн и Армавир|Aragatsotn Armavir
ua|Одесская область|Odesa Odessa
ua|Николаевская и Херсонская|Mykolaiv Kherson
ua|Закарпатье|Zakarpattia Transcarpathia
ua|Крым|Crimea
ru|Кубань|Kuban Krasnodar
ru|Долина Дона|Don Valley
ru|Дагестан и Ставрополье|Dagestan Stavropol
gb|Сассекс и Хэмпшир|Sussex Hampshire
gb|Кент и Эссекс|Kent Essex
us|Напа|Napa
us|Сонома|Sonoma
us|Центральное побережье|Central Coast
us|Центральная долина и Лодай|Central Valley Lodi
us|Орегон|Oregon Willamette
us|Вашингтон|Washington
us|Нью-Йорк|New York Finger Lakes
us|Вирджиния и Техас|Virginia Texas
ca|Онтарио|Ontario Niagara
ca|Британская Колумбия|British Columbia Okanagan
mx|Нижняя Калифорния|Baja California Valle de Guadalupe
mx|Коауила и Керетаро|Coahuila Queretaro
ar|Мендоса|Mendoza
ar|Сальта|Salta Cafayate
ar|Сан-Хуан и Ла-Риоха|San Juan La Rioja
ar|Патагония|Patagonia
cl|Майпо|Maipo
cl|Кольчагуа и Качапоаль|Colchagua Cachapoal Rapel
cl|Касабланка и Лейда|Casablanca Leyda
cl|Мауле и Итата|Maule Itata
cl|Лимари, Эльки, Аконкагуа|Limari Elqui Aconcagua
uy|Канелонес и Монтевидео|Canelones Montevideo
uy|Мальдонадо|Maldonado
br|Серра-Гауша|Serra Gaucha
br|Долина Сан-Франсиску|Sao Francisco Valley
pe|Ика|Ica
au|Баросса|Barossa
au|Клэр и Иден|Clare Eden Valley
au|Макларен-Вейл и Аделаидские холмы|McLaren Vale Adelaide Hills
au|Кунаварра|Coonawarra
au|Долина Ярры и Морнингтон|Yarra Valley Mornington Peninsula
au|Хантер|Hunter Valley
au|Маргарет-Ривер|Margaret River
au|Тасмания|Tasmania
au|Рутерглен|Rutherglen
nz|Мальборо|Marlborough
nz|Сентрал-Отаго|Central Otago
nz|Хокс-Бей|Hawke's Bay
nz|Мартинборо и Гисборн|Martinborough Wairarapa Gisborne
nz|Нельсон и Северный Кентербери|Nelson Canterbury Waipara
za|Стелленбош|Stellenbosch
za|Свартленд|Swartland
za|Констанция|Constantia
za|Уокер-Бей и Элгин|Walker Bay Elgin Hemel en Aarde
za|Паарль, Франшхук, Робертсон|Paarl Franschhoek Robertson
cn|Нинся|Ningxia
cn|Шаньдун|Shandong
cn|Юньнань и Синьцзян|Yunnan Xinjiang
jp|Яманаси|Yamanashi
jp|Нагано и Хоккайдо|Nagano Hokkaido
in|Насик|Nashik
in|Нанди-Хиллс|Nandi Hills Karnataka
il|Галилея и Голаны|Galilee Golan Heights
il|Иудейские холмы|Judean Hills
lb|Долина Бекаа|Bekaa Valley
tr|Фракия и Эгейский берег|Thrace Aegean
tr|Анатолия|Anatolia Cappadocia
ma|Мекнес|Meknes`;
const regions={};
R.split('\n').forEach(l=>{const[c,n,e]=l.split('|');const co=WINE.countries.find(x=>x.id===c);if(!co||!co.r.find(r=>r.n===n))throw new Error('EN region '+c+' '+n);regions[c+':'+n]=e});
const missing=[];WINE.countries.forEach(c=>c.r.forEach(r=>{if(!regions[c.id+':'+r.n])missing.push(c.id+':'+r.n)}));
// английские слова о стилях
const types={red:'r',white:'w',rose:'p',pink:'p',sparkling:'s',bubbly:'s',sweet:'d',dessert:'d',fortified:'f',orange:'o',красное:'r',белое:'w',розовое:'p',игристое:'s',сладкое:'d',креплёное:'f',оранжевое:'o'};
return{countries,regions,types,missing};
})();
