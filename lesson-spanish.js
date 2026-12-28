/* Lesson questions and explanations in Spanish. language.js asks here before it does anything else.
   One line for each kind of sentence, English => Spanish.
     #  a number             ~  some math, like 3 + 4 = 7       *  words (looked up in WORDS)
     (s) may be missing      (is|are) either one
   On the Spanish side #, ~ and * come back in the same order. {2} is the second one, and
   {2:paso|pasos} picks the first word when the second one is 1. */
(() => {
  const WORDS = { triangle: 'triángulo', triangles: 'triángulos', square: 'cuadrado', squares: 'cuadrados', pentagon: 'pentágono', pentagons: 'pentágonos', hexagon: 'hexágono', hexagons: 'hexágonos', heptagon: 'heptágono', octagon: 'octágono', nonagon: 'nonágono', decagon: 'decágono', rectangle: 'rectángulo', trapezoid: 'trapecio', rhombus: 'rombo', parallelogram: 'paralelogramo', 'parallelogram without right angles': 'paralelogramo sin ángulos rectos' };
  const LINES = String.raw`
Count them: * How many are there? => Cuéntalos: * ¿Cuántos hay?
A picture has # *. => Un dibujo tiene # *.
How many sides does it have? => ¿Cuántos lados tiene?
How many sides do they have altogether? => ¿Cuántos lados tienen en total?
Which is bigger: # or #? => ¿Cuál es más grande: # o #?
Which (number|decimal) is greater: # or #? => ¿Qué número es mayor: # o #?
Which fraction is greater: ~ or ~? => ¿Qué fracción es mayor: ~ o ~?
What comes next: ~ => ¿Qué sigue? ~
What number comes next: ~ => ¿Qué número sigue? ~
What number is missing: ~ => ¿Qué número falta? ~
What number is missing? => ¿Qué número falta?
Count by #s: ~ => Cuenta de # en #: ~
A box has # apple(s) and # ball(s). => Una caja tiene # {1:manzana|manzanas} y # {2:pelota|pelotas}.
You put only the apples in a basket. => Pones solo las manzanas en una canasta.
How many things are in the basket? => ¿Cuántas cosas hay en la canasta?
There (is|are) # red block(s) and # blue block(s). => Hay # {1:bloque rojo|bloques rojos} y # {2:bloque azul|bloques azules}.
You sort them by color. => Los separas por color.
How many are in the red group? => ¿Cuántos hay en el grupo rojo?
A toy starts at # and moves # step(s) to the right. => Un juguete empieza en # y avanza # {2:paso|pasos} a la derecha.
Where does it land? => ¿Dónde cae?
What number comes (just )?after #? => ¿Qué número viene justo después de #?
What number comes (just )?before #? => ¿Qué número viene justo antes de #?
A group needs # blocks. => Un grupo necesita # bloques.
You have #. => Tienes #.
How many more blocks do you need? => ¿Cuántos bloques más necesitas?
Sort from smallest to biggest: ~. => Ordena de menor a mayor: ~.
Which number is first? => ¿Qué número va primero?
There (is|are) # duck(s). => Hay # {1:pato|patos}.
# (is|are) inside the pond. => # {1:está|están} dentro del estanque.
The rest are outside. => Los demás están afuera.
How many are outside? => ¿Cuántos están afuera?
You are at # on a number line. => Estás en el # en una recta numérica.
Move # step(s) to the right. => Avanza # {1:paso|pasos} a la derecha.
Move # step(s) to the left. => Avanza # {1:paso|pasos} a la izquierda.
Where are you? => ¿Dónde estás?
A ribbon is # block(s) long and another is # block(s) long. => Una cinta mide # {1:bloque|bloques} y otra mide # {2:bloque|bloques}.
How many blocks longer is the second ribbon? => ¿Cuántos bloques más mide la segunda cinta?
A number bond has a total of #. => Una combinación numérica tiene un total de #.
One part is #. => Una parte es #.
What is the missing part? => ¿Cuál es la parte que falta?
A ribbon is # cm long and a string is # cm long. => Una cinta mide # cm y una cuerda mide # cm.
How many cm longer is the ribbon? => ¿Cuántos cm más mide la cinta?
A graph shows # apple(s) and # orange(s). => Una gráfica muestra # {1:manzana|manzanas} y # {2:naranja|naranjas}.
How many more oranges than apples are shown? => ¿Cuántas naranjas más que manzanas hay?
You have # toy(s). => Tienes # {1:juguete|juguetes}.
A friend gives you # more. => Un amigo te da # más.
How many toys do you have now? => ¿Cuántos juguetes tienes ahora?
What number goes with # to make #? => ¿Qué número va con # para formar #?
A frog starts at # on a number line and hops # space(s) forward. => Una rana empieza en el # en una recta numérica y salta # {2:espacio|espacios} hacia adelante.
Sam has # shell(s). => Sam tiene # {1:concha|conchas}.
Mia has # shell(s). => Mia tiene # {1:concha|conchas}.
How many fewer shells does Mia have? => ¿Cuántas conchas menos tiene Mia?
A pencil is # block(s) long. => Un lápiz mide # {1:bloque|bloques}.
A crayon is # block(s) long. => Una crayola mide # {1:bloque|bloques}.
How many blocks longer is the pencil? => ¿Cuántos bloques más mide el lápiz?
In #, what is the value of the tens digit? => En #, ¿cuánto vale la cifra de las decenas?
In #, what is the value of the hundreds digit? => En #, ¿cuánto vale la cifra de las centenas?
In #, what is the value of the tenths digit? => En #, ¿cuánto vale la cifra de las décimas?
In #, what is the value of the hundredths digit? => En #, ¿cuánto vale la cifra de las centésimas?
How many minutes pass from #:# to #:#? => ¿Cuántos minutos pasan de las #:# a las #:#?
A shape is split into # equal parts. => Una figura está dividida en # partes iguales.
# part(s) (is|are) shaded. => # {1:parte está sombreada|partes están sombreadas}.
What fraction is shaded? => ¿Qué fracción está sombreada?
Write it like ~. => Escríbelo así: ~.
A class reads # page(s) on Monday and # page(s) on Tuesday. => Una clase lee # {1:página|páginas} el lunes y # {2:página|páginas} el martes.
How many pages do they read altogether? => ¿Cuántas páginas leen en total?
You have # quarter(s) and # dime(s). => Tienes # {1:moneda|monedas} de 25 centavos y # {2:moneda|monedas} de 10 centavos.
How many cents is that? => ¿Cuántos centavos son?
A chart shows # cat(s) and # dog(s). => Una tabla muestra # {1:gato|gatos} y # {2:perro|perros}.
How many pets are on the chart? => ¿Cuántas mascotas hay en la tabla?
How many tens are in #? => ¿Cuántas decenas hay en #?
How many ones are in the ones place of #? => ¿Cuántas unidades hay en el lugar de las unidades de #?
It is #:#. => Son las #:#.
What time will it be in # hour(s)? => ¿Qué hora será en # {1:hora|horas}?
What time will it be in # minutes? => ¿Qué hora será en # minutos?
There (is|are) # bag(s) with # marble(s) in each bag. => Hay # {1:bolsa|bolsas} con # {2:canica|canicas} en cada bolsa.
How many marbles are there? => ¿Cuántas canicas hay?
# bird(s) (is|are) in a tree. => # {1:pájaro está|pájaros están} en un árbol.
# more bird(s) land(s). => {1:Llega|Llegan} # {1:pájaro|pájaros} más.
How many birds are there now? => ¿Cuántos pájaros hay ahora?
# bag(s) (has|have) # apple(s) each. => # {1:bolsa tiene|bolsas tienen} # {2:manzana|manzanas} cada una.
Then # more apple(s) (is|are) added. => Luego se {1:agrega|agregan} # {1:manzana|manzanas} más.
How many apples are there? => ¿Cuántas manzanas hay?
How many even numbers are there from # through #? => ¿Cuántos números pares hay del # al #?
What number has # hundred(s), # ten(s) and # one(s)? => ¿Qué número tiene # {1:centena|centenas}, # {2:decena|decenas} y # {3:unidad|unidades}?
An array has # row(s) with # dot(s) in each row. => Un arreglo tiene # {1:fila|filas} con # {2:punto|puntos} en cada fila.
How many dots are there? => ¿Cuántos puntos hay?
A leaf starts at # cm on a ruler and ends at # cm. => Una hoja empieza en # cm en una regla y termina en # cm.
How many cm long is it? => ¿Cuántos cm mide?
Leo has $#. => Leo tiene $#.
He buys a book for $#. => Compra un libro por $#.
How many dollars does he have left? => ¿Cuántos dólares le quedan?
Complete the equivalent fraction: ~. => Completa la fracción equivalente: ~.
What number replaces ? => ¿Qué número falta?
A rectangle is # unit(s) long and # unit(s) wide. => Un rectángulo mide # {1:unidad|unidades} de largo y # {2:unidad|unidades} de ancho.
What is its perimeter? => ¿Cuál es su perímetro?
What is its area? => ¿Cuál es su área?
What is its volume? => ¿Cuál es su volumen?
What is its surface area? => ¿Cuál es su área de superficie?
What is the remainder when # is divided by #? => ¿Cuál es el residuo de dividir # entre #?
There (is|are) # sticker(s). => Hay # {1:calcomanía|calcomanías}.
~ of them (is|are) gold. => ~ de ellas son doradas.
How many are gold? => ¿Cuántas son doradas?
Round # to the nearest #. => Redondea # al múltiplo de # más cercano.
A garden is # m long and # m wide. => Un jardín mide # m de largo y # m de ancho.
How many meters of fence go all the way around it? => ¿Cuántos metros de cerca se necesitan para rodearlo?
A line plot shows # piece(s) of string that are each ~ inch long. => Un diagrama de puntos muestra # {1:trozo|trozos} de cuerda de ~ de pulgada cada uno.
How many inches long are they altogether? => ¿Cuántas pulgadas miden en total?
A shop sells # cup(s) on Monday, # on Tuesday and # on Wednesday. => Una tienda vende # {1:taza|tazas} el lunes, # el martes y # el miércoles.
How many cups is that? => ¿Cuántas tazas son?
A straight angle is #°. => Un ángulo llano mide #°.
One angle is #°. => Un ángulo mide #°.
What is the adjacent angle on the straight line? => ¿Cuánto mide el ángulo de al lado sobre la línea recta?
What is the least positive multiple of # that is greater than #? => ¿Cuál es el menor múltiplo positivo de # que es mayor que #?
What is the mean of #, #,? and #? => ¿Cuál es la media de #, # y #?
What is the median of ~? => ¿Cuál es la mediana de ~?
Write ~ as a decimal. => Escribe ~ como decimal.
How many lines of symmetry does an equilateral triangle have? => ¿Cuántos ejes de simetría tiene un triángulo equilátero?
How many lines of symmetry does (a|an) * have? => ¿Cuántos ejes de simetría tiene un *?
How many lines of symmetry does a regular * have? => ¿Cuántos ejes de simetría tiene un * regular?
How many lines of symmetry does a rectangle that is not a square have? => ¿Cuántos ejes de simetría tiene un rectángulo que no es cuadrado?
How many lines of symmetry does an isosceles triangle with only # equal sides have? => ¿Cuántos ejes de simetría tiene un triángulo isósceles con solo # lados iguales?
How many lines of symmetry does a regular * (# sides) have? => ¿Cuántos ejes de simetría tiene un * regular (# lados)?
A ribbon is # feet long. => Una cinta mide # pies.
How many inches long is it? => ¿Cuántas pulgadas mide?
A triangle has angles #°, #° and #°. => Un triángulo tiene ángulos de #°, #° y #°.
Is it acute, right or obtuse? => ¿Es acutángulo (acute), rectángulo (right) u obtusángulo (obtuse)? Escribe la palabra en español o en inglés.
Is it (a|an) * or (a|an) *? => ¿Es un {1e} ({1}) o un {2e} ({2})? Escribe la palabra en español o en inglés.
A shape has # equal sides and # right angles. => Una figura tiene # lados iguales y # ángulos rectos.
A shape has exactly one pair of parallel sides. => Una figura tiene exactamente un par de lados paralelos.
A shape has # right angles, but its sides are not all equal. => Una figura tiene # ángulos rectos, pero no todos sus lados son iguales.
A shape has # equal sides, but no right angles. => Una figura tiene # lados iguales, pero ningún ángulo recto.
A shape has # pairs of parallel sides, no right angles, and sides that are not all equal. => Una figura tiene # pares de lados paralelos, ningún ángulo recto y no todos sus lados son iguales.
A shape has sides ~ and angles ~. => Una figura tiene lados de ~ y ángulos de ~.
A shape has a top and bottom that are parallel, and left and right sides that are not. => Una figura tiene los lados de arriba y abajo paralelos, y los de la izquierda y la derecha no.
There (is|are) # box(es)? with # pen(s) in each. => Hay # {1:caja|cajas} con # {2:bolígrafo|bolígrafos} en cada una.
# pen(s) (is|are) used. => Se {1:usa|usan} # {1:bolígrafo|bolígrafos}.
How many pens are left? => ¿Cuántos bolígrafos quedan?
Give your answer as a decimal. => Da tu respuesta en decimal.
A cube has side length #. => Un cubo tiene lados de #.
Point P is (~). => El punto P es (~).
What is its x-coordinate? => ¿Cuál es su coordenada x?
What is its y-coordinate? => ¿Cuál es su coordenada y?
In an ordered pair (x, y), the second number is the y-coordinate: #. => En un par ordenado (x, y), el segundo número es la coordenada y: #.
Point P is (~) and point Q is (~). => El punto P es (~) y el punto Q es (~).
How many units apart are they? => ¿A cuántas unidades están uno del otro?
The y-coordinates match, so subtract the x-coordinates: # units. => Las coordenadas y son iguales, así que resta las coordenadas x: # unidades.
Which quadrant is it in? => ¿En qué cuadrante está?
Write #, #, # or #. => Escribe #, #, # o #.
x is positive and y is positive, so it is quadrant #. => x es positiva e y es positiva, así que es el cuadrante #.
x is positive and y is negative, so it is quadrant #. => x es positiva e y es negativa, así que es el cuadrante #.
x is negative and y is positive, so it is quadrant #. => x es negativa e y es positiva, así que es el cuadrante #.
x is negative and y is negative, so it is quadrant #. => x es negativa e y es negativa, así que es el cuadrante #.
Start at (0, 0). => Empieza en (0, 0).
Go # units right and # units up. => Avanza # unidades a la derecha y # hacia arriba.
What is the y-coordinate now? => ¿Cuál es ahora la coordenada y?
Going up changes the y-coordinate, so it is #. => Al subir cambia la coordenada y, así que es #.
This line plot shows pencil lengths in cm: ~. => Este diagrama de puntos muestra el largo de unos lápices en cm: ~.
How many pencils are # cm long? => ¿Cuántos lápices miden # cm?
How many pencils are on the line plot? => ¿Cuántos lápices hay en el diagrama?
How many more pencils are # cm long than # cm long? => ¿Cuántos lápices más miden # cm que # cm?
How many pencils are longer than # cm? => ¿Cuántos lápices miden más de # cm?
Which length has the most marks? => ¿Qué largo tiene más marcas?
Count the marks next to #: #. => Cuenta las marcas junto a #: #.
Count every mark: ~ => Cuenta todas las marcas: ~
Subtract the marks: ~ => Resta las marcas: ~
Add the marks after #: ~ => Suma las marcas después de #: ~
The most marks are next to #. => La mayor cantidad de marcas está junto a #.
The data set is ~. => Los datos son ~.
What is its range? => ¿Cuál es su rango?
What is its median? => ¿Cuál es su mediana?
What is its greatest value? => ¿Cuál es su valor más grande?
On a box plot, the box goes from # to # and the whiskers go from # to #. => En un diagrama de caja, la caja va de # a # y los bigotes van de # a #.
What is the interquartile range? => ¿Cuál es el rango intercuartílico?
Subtract the ends of the box: ~ => Resta los extremos de la caja: ~
Range = biggest − smallest: ~ => Rango = mayor − menor: ~
The median is the middle number: #. => La mediana es el número del medio: #.
The greatest value is where the right whisker of a box plot ends: #. => El valor más grande está donde termina el bigote derecho de un diagrama de caja: #.
If ~, what is x? => Si ~, ¿cuánto vale x?
A box is # cm long, # cm wide and # cm tall. => Una caja mide # cm de largo, # cm de ancho y # cm de alto.
What is its volume in cubic cm? => ¿Cuál es su volumen en cm cúbicos?
For every # red beads there are # blue beads. => Por cada # cuentas rojas hay # cuentas azules.
There are # red beads. => Hay # cuentas rojas.
How many blue beads are there? => ¿Cuántas cuentas azules hay?
A triangle has base # and height #. => Un triángulo tiene base # y altura #.
What is #% of (\$?)#? => ¿Cuánto es el #% de {2}{3}?
# notebook(s) cost(s) $#. => # {1:cuaderno cuesta|cuadernos cuestan} $#.
How many dollars does # notebook cost? => ¿Cuántos dólares cuesta # cuaderno?
What is the greatest common factor of # and #? => ¿Cuál es el máximo común divisor de # y #?
What is the least common multiple of # and #? => ¿Cuál es el mínimo común múltiplo de # y #?
On a number line, how far apart are # and #? => En una recta numérica, ¿qué distancia hay entre # y #?
What is y when x = #? => ¿Cuánto vale y cuando x = #?
What is u when x = #? => ¿Cuánto vale u cuando x = #?
What is ~ when x = #? => ¿Cuánto es ~ cuando x = #?
Solve ~. => Resuelve ~.
What is x? => ¿Cuánto vale x?
What is y? => ¿Cuánto vale y?
What is k? => ¿Cuánto vale k?
A circle has radius #. => Un círculo tiene radio #.
Using π ≈ #, what is its circumference to # decimal places? => Con π ≈ #, ¿cuál es su circunferencia con # decimales?
Using π ≈ #, what is its area to # decimal places? => Con π ≈ #, ¿cuál es su área con # decimales?
Using π ≈ #, what is its volume to # decimal places? => Con π ≈ #, ¿cuál es su volumen con # decimales?
# foot is # inches. => # pie tiene # pulgadas.
How many inches are in # feet? => ¿Cuántas pulgadas hay en # pies?
# meter is # centimeters. => # metro tiene # centímetros.
How many centimeters are in # meters? => ¿Cuántos centímetros hay en # metros?
y is proportional to x. => y es proporcional a x.
When x = #, y = #. => Cuando x = #, y = #.
A drawing uses a scale of # cm = # m. => Un dibujo usa una escala de # cm = # m.
What real distance does # cm represent? => ¿Qué distancia real representan # cm?
A bag has # red and # blue counters. => Una bolsa tiene # fichas rojas y # azules.
What is the probability of red, to # decimal places? => ¿Cuál es la probabilidad de sacar una roja, con # decimales?
A price goes up from $# to $#. => Un precio sube de $# a $#.
What is the percent increase? => ¿Cuál es el porcentaje de aumento?
What is the smallest whole number x that makes ~ true? => ¿Cuál es el menor número entero x que cumple ~?
What is the greatest whole number x that makes ~ true? => ¿Cuál es el mayor número entero x que cumple ~?
How many whole numbers x make ~ true? => ¿Cuántos números enteros x cumplen ~?
A factory checks # lamps and finds # broken. => Una fábrica revisa # lámparas y encuentra # {2:rota|rotas}.
About how many would be broken out of # lamps? => ¿Más o menos cuántas estarían rotas de # lámparas?
A line goes through ~ and ~. => Una recta pasa por ~ y ~.
In y = kx, ~ when x = #. => En y = kx, ~ cuando x = #.
A side that is # cm long becomes # cm long in an enlarged copy. => Un lado de # cm pasa a medir # cm en una copia más grande.
What is the scale factor? => ¿Cuál es el factor de escala?
In a random sample of # students, # walk(s)? to school. => En una muestra al azar de # estudiantes, # {2:camina|caminan} a la escuela.
The school has # students. => La escuela tiene # estudiantes.
About how many walk to school? => ¿Más o menos cuántos caminan a la escuela?
A $# jacket is #% off. => Una chaqueta de $# tiene #% de descuento.
Then #% tax is added. => Luego se suma #% de impuesto.
What is the final price in dollars? => ¿Cuál es el precio final en dólares?
A right triangle has legs # and #. => Un triángulo rectángulo tiene catetos de # y #.
What is the hypotenuse to # decimal places? => ¿Cuánto mide la hipotenusa con # decimales?
If ~, what is ~? => Si ~, ¿cuánto es ~?
Rotate point ~ #° counterclockwise around the origin. => Gira el punto ~ #° hacia la izquierda alrededor del origen.
What is the new x-coordinate? => ¿Cuál es la nueva coordenada x?
A scatter plot follows the trend ~. => Un diagrama de dispersión sigue la tendencia ~.
What y-value is predicted when x = #? => ¿Qué valor de y se predice cuando x = #?
~ and ~. => ~ y ~.
A cone has radius # and height #. => Un cono tiene radio # y altura #.
A cylinder has radius # and height #. => Un cilindro tiene radio # y altura #.
A two-way table has # students in one group and # in another. => Una tabla de doble entrada tiene # estudiantes en un grupo y # en otro.
How many students are in both groups altogether? => ¿Cuántos estudiantes hay en los dos grupos en total?
What is the slope of the line through ~ and ~? => ¿Cuál es la pendiente de la recta que pasa por ~ y ~?
What is the slope of ~? => ¿Cuál es la pendiente de ~?
The graph of ~ crosses the y-axis. => La gráfica de ~ cruza el eje y.
What is y there? => ¿Cuánto vale y ahí?
Function A is ~. => La función A es ~.
Function B is ~. => La función B es ~.
Which one grows faster, A or B? => ¿Cuál crece más rápido, A o B?
Write ~ as an ordinary number. => Escribe ~ como un número normal.
Move ~ right #. => Mueve ~ # a la derecha.
Reflect ~ over the y-axis. => Refleja ~ sobre el eje y.
In a data set, y goes up by # each time x goes up by #. => En unos datos, y sube # cada vez que x sube #.
A linear function starts at # when x = # and goes up # for each step of x. => Una función lineal empieza en # cuando x = # y sube # por cada paso de x.
What is its value when x = #? => ¿Cuánto vale cuando x = #?
Similar figures have a scale factor of #. => Unas figuras semejantes tienen un factor de escala de #.
A side on the smaller figure is #. => Un lado de la figura pequeña mide #.
What is the matching larger side? => ¿Cuánto mide el lado correspondiente de la grande?
What is the positive solution of ~? => ¿Cuál es la solución positiva de ~?
Evaluate ~ when x = # => Calcula ~ cuando x = #
The lines ~ and ~ cross at one point. => Las rectas ~ y ~ se cruzan en un punto.
What number goes in front? => ¿Qué número va delante?
There are # cells and the number doubles every hour. => Hay # células y el número se duplica cada hora.
How many are there after # hour(s)? => ¿Cuántas hay después de # {1:hora|horas}?
Triangle ABC is congruent to triangle DEF. => El triángulo ABC es congruente con el triángulo DEF.
Angle A is #° and angle B is #°. => El ángulo A mide #° y el ángulo B mide #°.
How many degrees is angle F? => ¿Cuántos grados mide el ángulo F?
In a two-way table, the Grade # row has a total of # students. => En una tabla de doble entrada, la fila del grado # tiene # estudiantes en total.
# of them ride(s)? the bus. => # de ellos {1:va|van} en autobús.
How many Grade # students do not ride the bus? => ¿Cuántos estudiantes del grado # no van en autobús?
In a right triangle, the side opposite angle A is # and the hypotenuse is #. => En un triángulo rectángulo, el lado opuesto al ángulo A mide # y la hipotenusa mide #.
In a right triangle, the side opposite angle A is # and the side next to it is #. => En un triángulo rectángulo, el lado opuesto al ángulo A mide # y el lado junto a él mide #.
What is sin A to # decimal places? => ¿Cuánto es sin A con # decimales?
What is tan A to # decimal places? => ¿Cuánto es tan A con # decimales?
In a right triangle, what is ~ to # decimal places? => En un triángulo rectángulo, ¿cuánto es ~ con # decimales?
In a triangle, two angles measure #° and #°. => En un triángulo, dos ángulos miden #° y #°.
Using the triangle angle-sum theorem, what is the third angle? => Los ángulos de un triángulo suman 180°. ¿Cuánto mide el tercero?
# students play a sport. => # estudiantes practican un deporte.
# of those # also play(s)? music. => # de esos # también {1:toca|tocan} música.
A student who plays a sport is picked. => Se elige a un estudiante que practica un deporte.
What is the probability they play music, to # decimal places? => ¿Cuál es la probabilidad de que toque música, con # decimales?
What number makes ~ a perfect square? => ¿Qué número hace que ~ sea un cuadrado perfecto?
In a triangle, angle A = #°, angle B = #° and side a = #. => En un triángulo, ángulo A = #°, ángulo B = #° y lado a = #.
Use ~. => Usa ~.
What is side b? => ¿Cuánto mide el lado b?
Two parallel lines are cut by a transversal. => Una recta transversal corta dos rectas paralelas.
One interior angle is #°. => Un ángulo interior mide #°.
How many degrees is the other interior angle on the same side? => ¿Cuántos grados mide el otro ángulo interior del mismo lado?
How many degrees is its alternate interior angle? => ¿Cuántos grados mide su ángulo alterno interno?
What is the y-coordinate of the vertex of ~? => ¿Cuál es la coordenada y del vértice de ~?
What is the x-coordinate of the vertex of ~? => ¿Cuál es la coordenada x del vértice de ~?
What is the real part of ~? => ¿Cuál es la parte real de ~?
What is the greatest value of ~? => ¿Cuál es el valor más grande de ~?
For the ellipse ~, what is the positive x-coordinate of a vertex? => En la elipse ~, ¿cuál es la coordenada x positiva de un vértice?
What is ~ of ~? => ¿Cuánto es ~ de ~?
What is the dot product of ~ and ~? => ¿Cuál es el producto escalar de ~ y ~?
What is the magnitude of vector ~? => ¿Cuál es la magnitud del vector ~?
A sample has #, #,? and # items. => Una muestra tiene #, # y # objetos.
What is the sample mean? => ¿Cuál es la media de la muestra?
On the unit circle, what is ~? => En el círculo unitario, ¿cuánto es ~?
Use a decimal if you need one. => Usa un decimal si lo necesitas.
What is the larger zero of ~? => ¿Cuál es el cero más grande de ~?
What is the radius of the circle ~? => ¿Cuál es el radio del círculo ~?
On a graph, y gets closer to # from both sides as x gets closer to #. => En una gráfica, y se acerca a # por los dos lados cuando x se acerca a #.
What is the limit as x → #? => ¿Cuál es el límite cuando x → #?
How many ways can # runners take 1st and 2nd place? => ¿De cuántas formas pueden # corredores quedar en 1.er y 2.º lugar?
How many ways can you choose a team of # from # people? => ¿De cuántas formas puedes elegir un equipo de # entre # personas?
A sample mean is # and the margin of error is #. => La media de una muestra es # y el margen de error es #.
What is the upper end of the confidence interval? => ¿Cuál es el extremo superior del intervalo de confianza?
What is the lower end of the confidence interval? => ¿Cuál es el extremo inferior del intervalo de confianza?
A linear model is ~. => Un modelo lineal es ~.
What value does it predict when x = #? => ¿Qué valor predice cuando x = #?
The function ~ has its maximum at what x-value? => ¿En qué valor de x tiene su máximo la función ~?
What is x when t = #? => ¿Cuánto vale x cuando t = #?
A game pays $# or $# with equal probability. => Un juego paga $# o $# con la misma probabilidad.
What is the expected payout in dollars? => ¿Cuál es el pago esperado en dólares?
A car’s position is ~. => La posición de un auto es ~.
What is its velocity when t = #? => ¿Cuál es su velocidad cuando t = #?
What is the area under ~ from x = # to x = #? => ¿Cuál es el área bajo ~ de x = # a x = #?
What is the first number of ~? => ¿Cuál es el primer número de ~?
A normal distribution has mean # and standard deviation #. => Una distribución normal tiene media # y desviación estándar #.
What value is # standard deviations above the mean? => ¿Qué valor está # desviaciones estándar por encima de la media?
$# earns #% interest each year, compounded yearly. => $# ganan #% de interés cada año, compuesto anualmente.
How many dollars is it worth after # years? => ¿Cuántos dólares son después de # años?
The corner points are ~, ~ and ~. => Las esquinas son ~, ~ y ~.
What is the greatest value of P? => ¿Cuál es el valor más grande de P?
How many subsets does a set with # element(s) have? => ¿Cuántos subconjuntos tiene un conjunto de # {1:elemento|elementos}?
For an integer k, what is the remainder of ~ when divided by #? => Para un entero k, ¿cuál es el residuo de ~ al dividir entre #?
A proof shows ~. => Una demostración muestra que ~.
What is the sum? => ¿Cuál es la suma?
To find ~, let ~. => Para hallar ~, sea ~.
An infinite geometric series starts at # and each term is half of the one before. => Una serie geométrica infinita empieza en # y cada término es la mitad del anterior.
What does it add up to? => ¿Cuánto suma?
A # × # matrix has # and # on its diagonal and zeros everywhere else. => Una matriz de # × # tiene # y # en la diagonal y ceros en lo demás.
What is its larger eigenvalue? => ¿Cuál es su valor propio más grande?
A filter flags # emails and # of them (is|are) really spam. => Un filtro marca # correos y # de ellos {2:es|son} spam de verdad.
If an email is flagged, what is the probability it is spam, to # decimal places? => Si un correo está marcado, ¿cuál es la probabilidad de que sea spam, con # decimales?
The claimed mean is #, the sample mean is # and the standard error is #. => La media que se afirma es #, la media de la muestra es # y el error estándar es #.
What is the z-score? => ¿Cuál es el puntaje z?
A tank fills so that dV/dt = # liters per minute. => Un tanque se llena de modo que dV/dt = # litros por minuto.
It starts with # liters. => Empieza con # litros.
How many liters are in it after # minute(s)? => ¿Cuántos litros tiene después de # {1:minuto|minutos}?
What is ~? => ¿Cuánto es ~?
Point to each one as you count. => Señala cada uno mientras cuentas.
There (is|are) #. => Hay #.
Each * has # sides. => Cada * tiene # lados.
~ sides. => ~ lados.
# is bigger because it comes later when we count. => # es más grande porque viene después al contar.
Add # each time. => Suma # cada vez.
Add # each time: ~ => Suma # cada vez: ~
Only the apples go in the basket, and there (is|are) #. => Solo las manzanas van en la canasta, y hay #.
The red group has every red block: #. => El grupo rojo tiene todos los bloques rojos: #.
Start at # and count # step(s) to the right: #. => Empieza en # y cuenta # {2:paso|pasos} a la derecha: #.
Count forward one: # then #. => Cuenta uno hacia adelante: # y luego #.
Count forward one: #, then #. => Cuenta uno hacia adelante: # y luego #.
Count forward one from # to get #. => Cuenta uno hacia adelante desde # y llegas a #.
Count back one from # to get #. => Cuenta uno hacia atrás desde # y llegas a #.
# is greater than #. => # es mayor que #.
Count up from # to #: that is # more. => Cuenta de # a #: son # más.
# is the smallest, so it goes first. => # es el más pequeño, así que va primero.
Take away the ducks inside: ~ => Quita los patos que están dentro: ~
Right means bigger numbers: ~ => A la derecha los números son más grandes: ~
Left means smaller numbers: ~ => A la izquierda los números son más pequeños: ~
Start at # and count up #: #. => Empieza en # y cuenta # hacia adelante: #.
Start at # and count back #: #. => Empieza en # y cuenta # hacia atrás: #.
Start at # and move # to the right: #. => Empieza en # y avanza # a la derecha: #.
Subtract the lengths: ~ = 1 block. => Resta las longitudes: ~ = 1 bloque.
Subtract the lengths: ~ block(s). => Resta las longitudes: ~ bloques.
Subtract the lengths: ~ => Resta las longitudes: ~
Subtract the known part from the total: ~ => Resta del total la parte que conoces: ~
Subtract the counts: ~ => Resta las cantidades: ~
Put them together: ~ => Júntalos: ~
Count forward # space(s): ~ => Cuenta # {1:espacio|espacios} hacia adelante: ~
~ = 1 block. => ~ = 1 bloque.
~ block(s). => ~ bloques.
Count in order: ~ => Cuenta en orden: ~
The tens digit tells how many tens: its value is #. => La cifra de las decenas dice cuántas decenas hay: vale #.
The hundreds digit tells how many hundreds: its value is #. => La cifra de las centenas dice cuántas centenas hay: vale #.
Count the minutes between the two times: # minutes. => Cuenta los minutos entre las dos horas: # minutos.
# of the # equal parts (is|are) shaded, so the fraction is ~. => # de las # partes iguales {1:está sombreada|están sombreadas}, así que la fracción es ~.
Add the two days: ~ pages. => Suma los dos días: ~ páginas.
Add the coin values: ~ => Suma el valor de las monedas: ~
Add both rows: ~ => Suma las dos filas: ~
# is # ten(s) and # one(s). => # es # {2:decena|decenas} y # {3:unidad|unidades}.
Count # hour(s) forward from #:# to #:#. => Cuenta # {1:hora|horas} hacia adelante, de las #:# a las #:#.
Half an hour after #:# is #:#. => Media hora después de las #:# son las #:#.
# minutes after #:# is the next hour, #:#. => # minutos después de las #:# es la hora siguiente, las #:#.
Add # a total of # times: ~ => Suma # un total de # veces: ~
Add the birds: ~ => Suma los pájaros: ~
Subtract ones, then subtract tens. => Resta las unidades y luego las decenas.
The sequence increases by # each time. => La sucesión aumenta # cada vez.
First multiply ~. => Primero multiplica ~.
Then add #: ~ => Luego suma #: ~
Then add #. => Luego suma #.
Every pair of counting numbers has one even number. => De cada dos números seguidos, uno es par.
There are ~ even numbers. => Hay ~ números pares.
Add the ones, then the tens, then the hundreds: #. => Suma las unidades, luego las decenas y luego las centenas: #.
Subtract the ones, then the tens, then the hundreds: #. => Resta las unidades, luego las decenas y luego las centenas: #.
# row(s) of # is ~ => # {1:fila|filas} de # es ~
# group(s) of # make(s)? #. => # {1:grupo|grupos} de # {1:forma|forman} #.
Subtract the start from the end: ~ => Resta el inicio del final: ~
Multiply the two factors. => Multiplica los dos factores.
Use equal groups to divide. => Usa grupos iguales para dividir.
Multiply the numerator and denominator of ~ by #. => Multiplica el numerador y el denominador de ~ por #.
Multiply numerator and denominator by #: ~ => Multiplica el numerador y el denominador por #: ~
Perimeter = # × length + # × width = ~ => Perímetro = # × largo + # × ancho = ~
Line up the digits and add each place: #. => Alinea las cifras y suma cada posición: #.
Area = length × width = ~ square units. => Área = largo × ancho = ~ unidades cuadradas.
Each digit moves one place to the left: #. => Cada cifra se mueve una posición a la izquierda: #.
~ and ~. => ~ y ~.
The parts are the same size, and # part(s) is more than #. => Las partes son del mismo tamaño, y # {1:parte es|partes son} más que #.
The parts are the same size, and # part(s) are more than #. => Las partes son del mismo tamaño, y # {1:parte es|partes son} más que #.
Divide by #: ~ => Divide entre #: ~
The ones digit is #, so round down to #. => La cifra de las unidades es #, así que redondea hacia abajo a #.
The ones digit is #, so round up to #. => La cifra de las unidades es #, así que redondea hacia arriba a #.
Add all four sides: ~ => Suma los cuatro lados: ~
Two halves make # inch, so # (half|halves) make(s)? #. => Dos mitades forman # pulgada, así que # mitades forman #.
~, then ~ => ~, luego ~
Multiply by place value: ~ => Multiplica por posición: ~
Angles on a straight line total #°: ~ => Los ángulos sobre una línea recta suman #°: ~
Line up the hundredths places, then add. => Alinea las centésimas y luego suma.
~ and the previous multiple is smaller. => ~ y el múltiplo anterior es menor.
~, and the previous multiple is smaller. => ~, y el múltiplo anterior es menor.
Add the values and divide by #: ~ => Suma los valores y divide entre #: ~
Convert the fraction: ~ => Convierte la fracción: ~
You can fold it in half so both sides match in # way(s). => Puedes doblarla por la mitad para que los dos lados coincidan de # {1:forma|formas}.
Add them: #. => Súmalos: #.
# is the same as #, which is more than #. => # es lo mismo que #, que es más que #.
Keep the denominator and add the tops: ~, so ~. => Deja el denominador y suma los números de arriba: ~, así que ~.
Keep the denominator and subtract the tops: ~, so ~. => Deja el denominador y resta los números de arriba: ~, así que ~.
There are # inches in each foot: ~ inches. => Hay # pulgadas en cada pie: ~ pulgadas.
One angle is exactly #°, so it is right. => Un ángulo mide exactamente #°, así que es rectángulo (right).
#° is more than #°, so it is obtuse. => #° es más que #°, así que es obtusángulo (obtuse).
Every angle is less than #°, so it is acute. => Todos los ángulos miden menos de #°, así que es acutángulo (acute).
Multiply the numerators and denominators: ~ => Multiplica los numeradores y los denominadores: ~
Cube volume is side³: ~ cubic units. => El volumen de un cubo es lado³: ~ unidades cúbicas.
In an ordered pair (x, y), the first number is the x-coordinate: #. => En un par ordenado (x, y), el primer número es la coordenada x: #.
The tenths digit is worth ~ and the hundredths digit is worth ~. => La cifra de las décimas vale ~ y la de las centésimas vale ~.
Subtract the constant, then divide by the coefficient. => Resta la constante y luego divide entre el coeficiente.
Line up the decimal points, then subtract. => Alinea los puntos decimales y luego resta.
Line up the decimal points before adding. => Alinea los puntos decimales antes de sumar.
Multiply first: ~ => Primero multiplica: ~
Then ~ => Luego ~
Two decimal places in total gives #. => Dos decimales en total dan #.
Use # as the common denominator: ~ => Usa # como denominador común: ~
Divide the top by the bottom: ~ => Divide el de arriba entre el de abajo: ~
Parentheses first: ~ => Primero los paréntesis: ~
Volume = length × width × height = ~ => Volumen = largo × ancho × alto = ~
A four-sided shape like this is a *. => Una figura de cuatro lados así es un {1e} ({1}).
~ groups, and ~ => ~ grupos, y ~
Area = base × height ÷ # = ~ => Área = base × altura ÷ # = ~
Twenty-five percent is one fourth. => Veinticinco por ciento es un cuarto.
A negative times a positive is negative: #. => Un negativo por un positivo es negativo: #.
A cube has # square faces: ~ square units. => Un cubo tiene # caras cuadradas: ~ unidades cuadradas.
Flip the second fraction and multiply: ~ => Voltea la segunda fracción y multiplica: ~
# is the largest number that divides both # and #. => # es el número más grande que divide a # y a #.
# is the first number in both the # times table and the # times table. => # es el primer número que está en la tabla del # y en la del #.
Distance is the difference: ~ => La distancia es la diferencia: ~
Put # in for x: ~ => Pon # en lugar de x: ~
Put # in for t: ~ => Pon # en lugar de t: ~
Subtract # from both sides: ~ => Resta # en los dos lados: ~
Divide both sides by #: ~ => Divide los dos lados entre #: ~
Circumference = ~ => Circunferencia = ~
In order: ~ => En orden: ~
The middle one is #. => El del medio es #.
~, so ~ => ~, así que ~
# is closer to zero, so it is greater. => # está más cerca de cero, así que es mayor.
Multiply the drawing length by the scale: ~ => Multiplica la longitud del dibujo por la escala: ~
Probability = favorable outcomes ÷ total outcomes = ~ => Probabilidad = resultados favorables ÷ resultados totales = ~
The change is $#. => El cambio es $#.
~,? which is #%. => ~, que es #%.
x must be more than ~, so the smallest is #. => x debe ser mayor que ~, así que el menor es #.
# is # times #, so ~ => # es # veces #, así que ~
The signs are different, so subtract the sizes and keep the sign of the bigger one: #. => Los signos son distintos, así que resta los tamaños y deja el signo del más grande: #.
~, and a negative times a positive is negative. => ~, y un negativo por un positivo es negativo.
Area = ~ => Área = ~
#% off: $#. => #% de descuento: $#.
Add #%: ~ => Suma #%: ~
Use ~ => Usa ~
A #° counterclockwise rotation maps ~ to ~, so the new x-coordinate is ~. => Un giro de #° hacia la izquierda lleva ~ a ~, así que la nueva coordenada x es ~.
Use the trend line: ~ => Usa la línea de tendencia: ~
Add the equations: ~, so ~ => Suma las ecuaciones: ~, así que ~
Replace y with ~: ~, so ~ => Cambia y por ~: ~, así que ~
Multiply # by itself # times: ~ => Multiplica # por sí mismo # veces: ~
Volume = ~ => Volumen = ~
Add the two table counts: ~ => Suma las dos cantidades de la tabla: ~
Slope = change in y ÷ change in x = ~ => Pendiente = cambio en y ÷ cambio en x = ~
On the y-axis x = #, so y = #. => En el eje y, x = #, así que y = #.
On the y-axis, x = #, so y = #. => En el eje y, x = #, así que y = #.
Compare the slopes: # and #. => Compara las pendientes: # y #.
The bigger slope grows faster. => La pendiente más grande crece más rápido.
Move the decimal point # places to the right: #. => Mueve el punto decimal # posiciones a la derecha: #.
Moving right adds to x: ~ => Mover a la derecha suma a x: ~
Reflecting over the y-axis changes the sign of x: #. => Reflejar sobre el eje y cambia el signo de x: #.
x goes up #, so y goes up ~ => x sube #, así que y sube ~
The principal square root is the positive number whose square is #: #. => La raíz cuadrada principal es el número positivo cuyo cuadrado es #: #.
Multiply by the scale factor: ~ => Multiplica por el factor de escala: ~
Take the positive square root of both sides. => Saca la raíz cuadrada positiva de los dos lados.
Subtract # and divide by #: x < #, so the greatest is #. => Resta # y divide entre #: x < #, así que el mayor es #.
Substitute x = #, then combine the values. => Pon x = # y luego junta los valores.
Set them equal: ~, so ~ => Iguálalas: ~, así que ~
The two numbers add to # and multiply to #: # and #. => Los dos números suman # y multiplicados dan #: # y #.
In y = mx + b, the slope is the number with x: #. => En y = mx + b, la pendiente es el número junto a x: #.
Angle F matches angle C: ~ => El ángulo F coincide con el ángulo C: ~
Subtract from the row total: ~ => Resta del total de la fila: ~
Count from # to #: # number(s). => Cuenta de # a #: # {3:número|números}.
sin A = opposite ÷ hypotenuse = ~ => sin A = opuesto ÷ hipotenusa = ~
tan A = opposite ÷ adjacent = ~ => tan A = opuesto ÷ adyacente = ~
Triangle angles total #°: ~ => Los ángulos de un triángulo suman #°: ~
Look only at the # who play a sport: ~ => Mira solo a los # que practican un deporte: ~
~, so it simplifies to ~ => ~, así que se simplifica a ~
Sine is opposite ÷ hypotenuse. => El seno es opuesto ÷ hipotenusa.
Half of # is # and ~ => La mitad de # es # y ~
Half of # is #, and ~ => La mitad de # es #, y ~
The power ~ means square root: ~ => El exponente ~ significa raíz cuadrada: ~
The power ~ means cube root: ~ => El exponente ~ significa raíz cúbica: ~
Same-side interior angles add to #°: ~ => Los ángulos interiores del mismo lado suman #°: ~
Alternate interior angles are equal when the lines are parallel. => Los ángulos alternos internos son iguales cuando las rectas son paralelas.
Multiply by # each time: ~ => Multiplica por # cada vez: ~
The graph of y = x² moved up #. => La gráfica de y = x² subió #.
The graph of y = x² moved right #. => La gráfica de y = x² se movió # a la derecha.
# raised to the power of # makes this number. => # elevado a # da este número.
Add the real parts together. => Suma las partes reales.
sin(x) is never more than #, so the greatest value is ~ => sin(x) nunca es más que #, así que el valor más grande es ~
The x-radius is ~, so the positive x-coordinate is #. => El radio en x es ~, así que la coordenada x positiva es #.
Substitute the input into this continuous expression. => Pon el valor en esta expresión continua.
Multiply matching entries, then add the products. => Multiplica los números que se corresponden y luego suma los productos.
Magnitude = ~ => Magnitud = ~
The sample mean is ~ => La media de la muestra es ~
The log of a product is a sum: ~ => El logaritmo de un producto es una suma: ~
Cosine is the x-coordinate and sine is the y-coordinate of the point, so ~ => El coseno es la coordenada x y el seno es la coordenada y del punto, así que ~
It equals # when x = # or x = #. => Vale # cuando x = # o x = #.
The larger is #. => El mayor es #.
The right side is the radius squared: ~ => El lado derecho es el radio al cuadrado: ~
Both sides approach the same height, so the limit is #. => Los dos lados se acercan a la misma altura, así que el límite es #.
Order matters: ~ => El orden importa: ~
Order does not matter: ~ => El orden no importa: ~
Mean + margin = ~ => Media + margen = ~
The derivative of x² is ~ => La derivada de x² es ~
The antiderivative is ~; then evaluate from # to #. => La antiderivada es ~; luego evalúa de # a #.
Substitute x = #: ~ => Pon x = #: ~
This vertex form reaches its maximum when ~, so ~ => Esta forma llega a su máximo cuando ~, así que ~
Expected value = ~ => Valor esperado = ~
Velocity is ~, so ~ => La velocidad es ~, así que ~
From # to #,? that is ~ => De # a #, eso es ~
Add the first numbers: ~ => Suma los primeros números: ~
Reflect ~ over the x-axis. => Refleja ~ sobre el eje x.
What is the new y-coordinate? => ¿Cuál es la nueva coordenada y?
Add the second numbers: ~ => Suma los segundos números: ~
What is the second number of ~? => ¿Cuál es el segundo número de ~?
A 90° counterclockwise turn changes ~ to ~, so the new x-coordinate is ~. => Un giro de 90° hacia la izquierda cambia ~ a ~, así que la nueva coordenada x es ~.
A flip across the x-axis changes the sign of y: ~ => Reflejar sobre el eje x cambia el signo de y: ~
A flip across the y-axis changes the sign of x: ~ => Reflejar sobre el eje y cambia el signo de x: ~
Moving right adds to x: ~ => Ir a la derecha suma a x: ~
Put # in place of x: ~ => Pon # en lugar de x: ~
The line has no breaks, so put # in place of x: ~ => La recta no tiene cortes, así que pon # en lugar de x: ~
Subtract # from both sides: ~ => Resta # a los dos lados: ~
Add # to both sides: ~ => Suma # a los dos lados: ~
Take ~ from both sides: ~ => Quita ~ a los dos lados: ~
Then divide by #: ~ => Luego divide entre #: ~
Then ~, so ~ => Luego ~, así que ~
~, and a negative times a negative is positive. => ~, y negativo por negativo da positivo.
~, and a negative divided by a positive is negative. => ~, y negativo entre positivo da negativo.
Flip the second fraction and multiply: ~ => Voltea la segunda fracción y multiplica: ~
Multiply the tops and multiply the bottoms: ~ and ~ => Multiplica los de arriba y multiplica los de abajo: ~ y ~
In simplest form, ~ => En su forma más simple, ~
Combine like terms: ~ => Junta los términos semejantes: ~
With x = #, that is ~ => Con x = #, eso es ~
The squared part is never less than 0, so f is biggest when ~ => La parte al cuadrado nunca es menor que 0, así que f es mayor cuando ~
That is ~ => Eso es ~
Try each corner: #, # and #. => Prueba cada esquina: #, # y #.
The greatest is #. => El mayor es #.
A set with n elements has 2ⁿ subsets: ~ => Un conjunto de n elementos tiene 2ⁿ subconjuntos: ~
Integrate: ~, so ~ => Integra: ~, así que ~
The two factors are consecutive integers, so one is even. => Los dos factores son enteros consecutivos, así que uno es par.
Their product is divisible by #. => Su producto es divisible entre #.
The first # odd numbers add to ~ => Los primeros # números impares suman ~
Sum = first term ÷ (# − ratio) = ~ => Suma = primer término ÷ (# − razón) = ~
The eigenvalues of a diagonal matrix are its diagonal numbers: # and #. => Los valores propios de una matriz diagonal son los números de la diagonal: # y #.
P(spam | flagged) = ~ => P(spam | marcado) = ~
`;
  const NUMBER = '([−-]?\\d+(?:,\\d{3})*(?:\\.\\d+)?)', THING = `([^A-Za-z]+?|${Object.keys(WORDS).sort((a, b) => b.length - a.length).join('|')})`, MATH = '((?:(?![A-Za-zÀ-ÿ]{2}).|sin|cos|tan|log|lim|cm|dx|dy|dV|dt|ABC)+?)';
  const byStart = new Map();
  LINES.trim().split('\n').forEach(line => {
    const [en, es] = line.split(' => ');
    const kinds = [];
    // `( ... )?` and `(\$?)` are already patterns; everything else is plain text.
    const pattern = en.replace(/\((?:just |es|s)\)\?(?!$)|\(\\\$\?\)|\(s\)|\(\w+(?: \w+)?(?:\|\w+(?: \w+)?)+\)|,\?|[#~*]|[.+?^${}()|[\]\\]/g, part => {
      if (part === '#') { kinds.push('#'); return NUMBER; }
      if (part === '~') { kinds.push('~'); return MATH; }
      if (part === '*') { kinds.push('*'); return THING; }
      if (part === '(s)') return 's?';
      if (part === ',?') return ',?';
      if (part === '(\\$?)') { kinds.push('$'); return part; }
      if (/^\(.*\)\?$/.test(part)) return `(?:${part.slice(1, -2)})?`;
      if (/^\(.*\|.*\)$/.test(part) && part.length > 1) return `(?:${part.slice(1, -1)})`;
      return `\\${part}`;
    });
    const start = /^[A-Za-z]+(?=[ :,])/.exec(en)?.[0] || '';
    if (!byStart.has(start)) byStart.set(start, []);
    byStart.get(start).push({ test: new RegExp(`^${pattern}$`), kinds, es });
  });

  const word = text => WORDS[text] || text;
  function sentence(text) {
    // Only math, like "7 + 4 = 11."
    if (!/[A-Za-zÀ-ÿ]{2}/.test(text.replace(/\b(sin|cos|tan|log|lim|cm|dx|dy)\b/g, ''))) return text;
    const start = /^[A-Za-z]+(?=[ :,])/.exec(text)?.[0] || '';
    for (const { test, kinds, es } of [...(byStart.get(start) || []), ...(start ? byStart.get('') : [])]) {
      const found = test.exec(text);
      if (!found) continue;
      const parts = found.slice(1);
      const left = { '#': [], '~': [], '*': [] };
      parts.forEach((part, i) => left[kinds[i]]?.push(kinds[i] === '*' ? word(part) : part));
      const at = { '#': 0, '~': 0, '*': 0 };
      return es
        .replace(/\{(\d+):([^|}]*)\|([^}]*)\}/g, (all, n, one, many) => `\u0001${parts[n - 1] === '1' ? one : many}\u0001`)
        .replace(/\{(\d+)e\}/g, (all, n) => `\u0001${word(parts[n - 1])}\u0001`).replace(/\{(\d+)\}/g, (all, n) => `\u0001${parts[n - 1]}\u0001`)
        // "Cuenta de 5 en 5" uses the same number twice.
        .replace(/[#~*]/g, mark => left[mark][Math.min(at[mark]++, left[mark].length - 1)] ?? mark).replace(/\u0001/g, '')
        // "o ocho" and "y i griega" are said "u ocho" and "e i griega".
        .replace(/ o (?=8|11(?!\d))/g, ' u ').replace(/ y (?=y(?: =|\())/g, ' e ');
    }
    return null;
  }

  // Buttons and labels around a lesson. Signs before and after the words are kept.
  const PAGE = {
    'Answer:': 'Respuesta:', Home: 'Inicio', Games: 'Juegos', Menu: 'Menú', More: 'Más', Top: 'Arriba', 'Stop reading': 'Parar', 'Today’s plan': 'Plan de hoy', 'Practice queue': 'Lista de práctica', 'Theme studio': 'Estudio de temas', 'Numora messages': 'Mensajes de Numora',
    Practice: 'Práctica', 'Focus time': 'Tiempo de estudio', 'Start timer': 'Iniciar', 'Pause timer': 'Pausar', Copy: 'Copiar', Keypad: 'Teclado', 'Queue & skip': 'Guardar y saltar', Nudge: 'Pista rápida', Formulas: 'Fórmulas', 'Study aids': 'Ayudas', 'Peek 1st digit': 'Ver la 1.ª cifra', 'Focus dim': 'Atenuar', 'Un-dim': 'Quitar atenuado',
    'Notes for this lesson': 'Notas de esta lección', 'Saved to your account automatically.': 'Se guarda en tu cuenta automáticamente.', 'Ask Numora AI about this': 'Pregúntale a Numora AI', 'Tip: Use the Scratchpad or Number Pad if you want to work step by step.': 'Consejo: usa el borrador o el teclado si quieres trabajar paso a paso.',
    Clear: 'Borrar', Fractions: 'Fracciones', Geometry: 'Geometría', Primes: 'Primos', Squares: 'Cuadrados', Units: 'Unidades', Angles: 'Ángulos', Divisibility: 'Divisibilidad'
  };
  const COUNTS = [
    [/^(\d+) more questions? today$/, 'Faltan $1 preguntas hoy'], [/^(\d+)% accuracy$/, '$1% de aciertos'], [/^Free hint · (\d+) left today$/, 'Pista gratis · quedan $1 hoy'], [/^Hint · (\d+) XP$/, 'Pista · $1 XP']
  ];
  let names = null;
  function lessonName(name) {
    names ||= new Map(Object.values(window.gradeSkillNames || {}).flat().map(lesson => [lesson.toUpperCase(), lesson]));
    const lesson = names.get(name.toUpperCase());
    if (!lesson) return null;
    const es = window.numoraTranslate?.(lesson) || lesson;
    return name === lesson ? es : es.toUpperCase();
  }
  const GRADES = { 'PRE-K': 'Preescolar', KINDERGARTEN: 'Kínder', COLLEGE: 'Universidad' };
  const gradeName = name => { const es = GRADES[name.toUpperCase()] || name.replace(/^grade/i, 'Grado'); return name === name.toUpperCase() ? es.toUpperCase() : es; };
  function pageWords(text) {
    const [, before, words, after] = /^([^\p{L}\d]*)(.*?)([^\p{L}\d.!?:]*)$/u.exec(text) || [];
    if (!words) return null;
    let es = Object.hasOwn(PAGE, words) ? PAGE[words] : null;
    for (const [pattern, line] of COUNTS) if (!es && pattern.test(words)) es = words.replace(pattern, line);
    const title = !es && /^(Watch: )?(Pre-K|Kindergarten|Grade \d+|College) · (.+)$/i.exec(words);
    if (title) { const lesson = lessonName(title[3]); if (lesson) es = `${title[1] ? 'Mira: ' : ''}${gradeName(title[2])} · ${lesson}`; }
    const level = !es && /^(Warm-up|Easy|Medium|Core|Challenge|Advanced) · (Pre-K|Kindergarten|Grade \d+|College)$/.exec(words);
    if (level) es = `${{ 'Warm-up': 'Calentamiento', Easy: 'Fácil', Medium: 'Medio', Core: 'Básico', Challenge: 'Reto', Advanced: 'Avanzado' }[level[1]]} · ${gradeName(level[2])}`;
    if (!es && words.length > 5 && words === words.toUpperCase()) es = lessonName(words);
    return es ? before + es + after : null;
  }

  const known = new Map();
  // The whole question in Spanish, or null when any part of it isn't known.
  window.numoraLessonSpanish = text => {
    const plain = String(text).replace(/\s+/g, ' ').trim();
    if (plain.length < 3 || plain.length > 600) return null;
    if (known.has(plain)) return known.get(plain);
    const page = pageWords(plain);
    if (page) return page;
    if (plain.length < 6) return null;
    let done = sentence(plain);
    if (done === null || done === plain) {
      const parts = plain.split(/(?<=[^.\s][.!?])\s+(?=[A-Z0-9(√x∫]|sin|cos|tan)/).map(sentence);
      done = parts.includes(null) ? null : parts.join(' ');
    }
    if (done === plain) done = null;
    if (known.size > 3000) known.clear();
    known.set(plain, done);
    return done;
  };
})();
