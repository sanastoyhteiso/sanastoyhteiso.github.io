const topics = {
'Люди в школе': `koulunkäynninohjaaja|помощник учителя
opettaja|учитель
oppilas|ученик
luokanopettaja|учитель начальных классов
erityisopettaja|специальный педагог
aineenopettaja|учитель-предметник
rehtori|директор школы
huoltaja|законный представитель ребёнка
koulukuraattori|школьный социальный работник
luokkakaveri|одноклассник`,
'Школьный день': `oppitunti|урок
välitunti|перемена
lukujärjestys|расписание уроков
ruokailu|приём пищи
koulumatka|дорога в школу
aamupiiri|утренний круг
iltapäivätoiminta|занятия после уроков
poissaolo|отсутствие на занятиях
myöhästyminen|опоздание
kotitehtävä|домашнее задание`,
'В классе': `kirja|книга
vihko|тетрадь
lyijykynä|простой карандаш
pyyhekumi|ластик
pulpetti|парта
taulu|доска
sakset|ножницы
liima|клей
viivain|линейка
tehtävämoniste|лист с заданиями`,
'Помощь ученику': `auttaa|помогать
ohjata|направлять
kannustaa|подбадривать
selittää|объяснять
näyttää esimerkkiä|показывать пример
keskittyä|сосредоточиться
harjoitella|тренироваться
tukea|поддерживать
pienryhmä|малая группа
kuvatuki|визуальная поддержка`,
'Фразы на уроке': `Tarvitsetko apua?|Тебе нужна помощь?
Tehdään yhdessä.|Давай сделаем вместе.
Avaa kirja.|Открой книгу.
Lue ohje.|Прочитай инструкцию.
Kuuntele tarkasti.|Слушай внимательно.
Viittaa, jos tiedät.|Подними руку, если знаешь.
Odota vuoroasi.|Подожди своей очереди.
Yritä vielä kerran.|Попробуй ещё раз.
Hienosti tehty!|Отличная работа!
Saat jatkaa.|Можешь продолжать.`,
'Перемена и общение': `Mitä tapahtui?|Что случилось?
Onko kaikki hyvin?|Всё в порядке?
Otetaan kaikki mukaan.|Давайте примем всех в игру.
Pue takki päälle.|Надень куртку.
Mennään jonoon.|Давайте встанем в очередь.
Kävellään käytävällä.|По коридору идём шагом.
On aika mennä sisälle.|Пора идти внутрь.
Sovitaan riita.|Давай помиримся.
Kerro aikuiselle.|Расскажи взрослому.
Muista pestä kädet.|Не забудь вымыть руки.`
}

Object.assign(topics,{
'Математика · Счёт':`matematiikka|математика
laskeminen|счёт, вычисление
laskea|считать
luku|число
numero|цифра
lukumäärä|количество
lasku|пример на вычисление
esimerkki|пример, образец
laskutoimitus|арифметическое действие
yhteenlasku|сложение
laskea yhteen|сложить
summa|сумма
vähennyslasku|вычитание
vähentää|вычесть
erotus|разность
kertolasku|умножение
kertoa|умножить
kertotaulu|таблица умножения
tulo|произведение
jakolasku|деление
jakaa|разделить
osamäärä|частное
jakojäännös|остаток от деления
plus|плюс
miinus|минус
kertaa|умножить на
jaettuna|разделить на
on yhtä suuri kuin|равно
yhtäsuuruusmerkki|знак равенства
suurempi kuin|больше чем
pienempi kuin|меньше чем
parillinen luku|чётное число
pariton luku|нечётное число
ykköset|единицы разряда
kymmenet|десятки
sadat|сотни
tuhannet|тысячи
lukusuora|числовая прямая
päässälasku|устный счёт
laskin|калькулятор`,
'Математика · Дроби и проценты':`kokonaisluku|целое число
murtoluku|обыкновенная дробь
osoittaja|числитель
nimittäjä|знаменатель
murtoviiva|дробная черта
sekaluku|смешанное число
puolet|половина
kolmasosa|треть
neljäsosa|четверть
supistaa murtoluku|сократить дробь
laventaa murtoluku|умножить числитель и знаменатель на одно и то же число
desimaaliluku|десятичное число
desimaalipilkku|десятичная запятая
kymmenesosa|одна десятая
sadasosa|одна сотая
prosentti|процент
prosenttiyksikkö|процентный пункт
pyöristää|округлить
likiarvo|приближённое значение
keskiarvo|среднее арифметическое`,
'Математика · Алгебра':`algebra|алгебра
yhtälö|уравнение
epäyhtälö|неравенство
lauseke|выражение
muuttuja|переменная
tuntematon|неизвестное
kerroin|коэффициент
vakio|постоянная величина
potenssi|степень числа
eksponentti|показатель степени
juuri|корень
neliöjuuri|квадратный корень
kuutiojuuri|кубический корень
sulkeet|скобки
laskujärjestys|порядок действий
kaava|формула
funktio|функция
kuvaaja|график функции
koordinaatisto|система координат
teoreema|теорема
todistus|доказательство
ratkaisu|решение
todennäköisyys|вероятность
yhtälöpari|система двух уравнений`,
'Математика · Геометрия':`geometria|геометрия
piste|точка
suora|прямая
jana|отрезок
kulma|угол
suora kulma|прямой угол
terävä kulma|острый угол
tylppä kulma|тупой угол
aste|градус
sivu|сторона фигуры
kärki|вершина
kolmio|треугольник
neliö|квадрат
suorakulmio|прямоугольник
ympyrä|окружность
säde|радиус
halkaisija|диаметр
piiri|периметр
pinta-ala|площадь
tilavuus|объём
kuutio|куб
pallo|шар
pituus|длина
leveys|ширина
korkeus|высота
harppi|циркуль
astelevy|транспортир
mittakaava|масштаб`,
'Математика · Речь учителя':`Laske päässä.|Посчитай в уме.
Paljonko on kaksi plus kolme?|Сколько будет два плюс три?
Viisi miinus kaksi on kolme.|Пять минус два равно трём.
Kaksi kertaa kolme on kuusi.|Дважды три — шесть.
Kuusi jaettuna kahdella on kolme.|Шесть разделить на два равно трём.
Kerro luku kolmella.|Умножь число на три.
Jaa luku kahdella.|Раздели число на два.
Vähennä viidestä kaksi.|Вычти два из пяти.
Lisää lukuun yksi.|Прибавь к числу единицу.
Ratkaise yhtälö.|Реши уравнение.
Sievennä lauseke.|Упрости выражение.
Näytä välivaiheet.|Покажи промежуточные действия.
Piirrä kolmio.|Начерти треугольник.
Mittaa kulma.|Измерь угол.
Perustele vastauksesi.|Обоснуй свой ответ.
Tarkista tulos.|Проверь результат.`,
'Физика':`fysiikka|физика
mittaus|измерение
mittayksikkö|единица измерения
suure|физическая величина
aika|время
matka|пройденный путь
liike|движение
nopeus|скорость
kiihtyvyys|ускорение
voima|сила
painovoima|сила тяжести
kitka|трение
massa|масса
tiheys|плотность
paine|давление
energia|энергия
teho|мощность
lämpötila|температура
lämpö|теплота
valo|свет
ääni|звук
aalto|волна
taajuus|частота
sähkö|электричество
sähkövirta|электрический ток
jännite|электрическое напряжение
vastus|резистор
virtapiiri|электрическая цепь
magneetti|магнит
paristo|батарейка
Mittaa lämpötila.|Измерь температуру.
Merkitse yksikkö.|Укажи единицу измерения.`,
'Химия':`kemia|химия
aine|вещество
alkuaine|химический элемент
atomi|атом
molekyyli|молекула
ioni|ион
protoni|протон
neutroni|нейтрон
elektroni|электрон
yhdiste|химическое соединение
seos|смесь
liuos|раствор
liuotin|растворитель
kemiallinen reaktio|химическая реакция
jaksollinen järjestelmä|периодическая система
happi|кислород
vety|водород
hiili|углерод
hiilidioksidi|углекислый газ
vesi|вода
suola|соль
happo|кислота
emäs|основание в химии
metalli|металл
kiinteä aine|твёрдое вещество
neste|жидкость
kaasu|газ
olomuoto|агрегатное состояние
koeputki|пробирка
suojalasit|защитные очки
Pue suojalasit.|Надень защитные очки.
Kirjaa havaintosi.|Запиши свои наблюдения.`
})

Object.assign(topics,{
'Финский язык и литература':`äidinkieli|родной язык
kirjallisuus|литература
kirjain|буква
äänne|звук речи
vokaali|гласный звук
konsonantti|согласный звук
tavu|слог
sana|слово
lause|предложение
kappale|абзац
otsikko|заголовок
substantiivi|существительное
verbi|глагол
adjektiivi|прилагательное
pronomini|местоимение
yksikkö|единственное число
monikko|множественное число
kysymysmerkki|вопросительный знак
Lue ääneen.|Прочитай вслух.
Alleviivaa verbit.|Подчеркни глаголы.`,
'Биология':`biologia|биология
eliö|организм
solu|клетка
laji|вид организмов
kasvi|растение
eläin|животное
sieni|гриб
siemen|семя
lehti|лист растения
kukka|цветок
metsä|лес
elinympäristö|среда обитания
ravintoketju|пищевая цепь
yhteyttäminen|фотосинтез
perinnöllisyys|наследственность
ekosysteemi|экосистема`,
'География':`maantieto|география
kartta|карта
maanosa|часть света
valtio|государство
pääkaupunki|столица
raja|граница
pohjoinen|север
etelä|юг
itä|восток
länsi|запад
järvi|озеро
joki|река
meri|море
vuori|гора
ilmasto|климат
Etsi kartalta Suomi.|Найди Финляндию на карте.`,
'История и обществознание':`historia|история
yhteiskuntaoppi|обществознание
aikajana|лента времени
vuosisata|столетие
vuosikymmen|десятилетие
keskiaika|Средневековье
historiallinen lähde|исторический источник
itsenäisyys|независимость
demokratia|демократия
eduskunta|парламент Финляндии
laki|закон
vaalit|выборы`,
'Рисование и труд':`kuvataide|изобразительное искусство
käsityö|труд, рукоделие
piirtää|рисовать карандашом
maalata|рисовать красками
väri|цвет
sivellin|кисть для рисования
vesivärit|акварельные краски
paperi|бумага
kartonki|картон
taittaa|согнуть
leikata|вырезать
liimata|приклеить`,
'Музыка и физкультура':`musiikki|музыка
nuotti|нота
rytmi|ритм
sävelmä|мелодия
laulaa|петь
soitin|музыкальный инструмент
liikunta|физкультура
liikuntasali|спортивный зал
joukkue|команда
juosta|бежать
hypätä|прыгать
venytellä|делать растяжку`
})
