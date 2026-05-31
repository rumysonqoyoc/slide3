import React from 'react'
import DataTable from 'datatables.net-react';
import DT from 'datatables.net-dt';
import 'datatables.net-dt/css/dataTables.dataTables.css'; 
import './pages.css'
DataTable.use(DT);

export const Perfil = () => {
  const columnas = [
  { title: 'certificado', data: 'certificado' },
  { title: 'dni', data: 'dni' },
  { title: 'nombre', data: 'nombre' },
  { title: 'paterno', data: 'paterno' },
  { title: 'materno', data: 'materno' },
  { title: 'nacimiento', data: 'nacimiento' },
  { title: 'direccion', data: 'direccion' },
  { title: 'acciones', data: null,
    render:function(data, type, row){
      return `<button class='btn btn-outline-primary' onClick=alert('hello'+"${row.dni}") data-id="${row.dni}">✏️</button>
      <button class='btn btn-outline-danger'>✖️</button>
      <button class='btn btn btn-outline-secondary'>💉</button>`
      }
    },
  ]


const datos=[
 {
  "certificado": "1002486986",
  "dni": "91152008",
  "nombre": "THALIA",
  "paterno": "DURAN",
  "materno": "ARANZABAL",
  "nacimiento": "22\/01\/2019                         ",
  "direccion": "COMUNIDAD ANCOPACHA"
 },
 {
  "certificado": "1002516932",
  "dni": "91184212",
  "nombre": "SEBASTHIAN ENMANUEL",
  "paterno": "CRUZADO",
  "materno": "CANAL",
  "nacimiento": "13\/02\/2019                         ",
  "direccion": "PACHAR "
 },
 {
  "certificado": "1002519376",
  "dni": "91185976",
  "nombre": "VALENTIN ALDAIR",
  "paterno": "QUISPE",
  "materno": "PAUCAR",
  "nacimiento": "14\/02\/2019                         ",
  "direccion": "PACHAR SN"
 },
 {
  "certificado": "1002529115",
  "dni": "91198568",
  "nombre": "ADRIAN SAVAGE",
  "paterno": "PACHECO",
  "materno": "GUZMAN",
  "nacimiento": "20\/02\/2019                         ",
  "direccion": "ANCOPACHA"
 },
 {
  "certificado": "1002554703",
  "dni": "91226570",
  "nombre": "MIA MAYA ZAREEM",
  "paterno": "ZAPATA",
  "materno": "TTITO",
  "nacimiento": "12\/03\/2019                         ",
  "direccion": "COM.PACHAR SN"
 },
 {
  "certificado": "1002564898",
  "dni": "91245774",
  "nombre": "ELIF BRITANY",
  "paterno": "UÑAPILLCO",
  "materno": "CHALLCO",
  "nacimiento": "19\/03\/2019                         ",
  "direccion": "SECTOR DE ANCOPACHA"
 },
 {
  "certificado": "1002611013",
  "dni": "91287184",
  "nombre": "FERNANDA ALESSANDRA",
  "paterno": "AUCCAPUMA",
  "materno": "ALEGRE",
  "nacimiento": "20\/04\/2019                         ",
  "direccion": "COM.PACHAR SECTOR CHULLARACCAY"
 },
 {
  "certificado": "1002719842",
  "dni": "91409534",
  "nombre": "LIAM ALEXIS",
  "paterno": "TTITO",
  "materno": "MENDOZA",
  "nacimiento": "11\/07\/2019                         ",
  "direccion": "COMUNIDAD PACHAR"
 },
 {
  "certificado": "1002750754",
  "dni": "91441422",
  "nombre": "XUNIOR MIJAEL",
  "paterno": "AYMA",
  "materno": "HUAMAN",
  "nacimiento": "04\/08\/2019                         ",
  "direccion": "ANCOPACHA SN"
 },
 {
  "certificado": "1002787761",
  "dni": "91481307",
  "nombre": "DARWIN NICOLAS",
  "paterno": "GONZALES",
  "materno": "HUAMANI",
  "nacimiento": "31\/08\/2019                         ",
  "direccion": "ANCCOPACHA "
 },
 {
  "certificado": "1002841178",
  "dni": "91538960",
  "nombre": "HERLINDA",
  "paterno": "AYMA",
  "materno": "HUILLCA",
  "nacimiento": "12\/10\/2019                         ",
  "direccion": "COMUNIDAD PACHAR"
 },
 {
  "certificado": "91601944",
  "dni": "91601944",
  "nombre": "JOAQUIN DEYVIS",
  "paterno": "CRUZ",
  "materno": "PEREZ",
  "nacimiento": "20\/11\/2019                         ",
  "direccion": "PACHAR"
 },
 {
  "certificado": "91639862",
  "dni": "91639862",
  "nombre": "LIA ALEXIA ISABELLA",
  "paterno": "HUALLPAR",
  "materno": "PARIONA",
  "nacimiento": "12\/12\/2019                         ",
  "direccion": "PACHAR "
 },
 {
  "certificado": "91789732",
  "dni": "91789732",
  "nombre": "DULCE DANAEE",
  "paterno": "MAMANI",
  "materno": "COLQUE",
  "nacimiento": "25\/03\/2020                         ",
  "direccion": "COMUNIDAD DE ANCOPACHA"
 },
 {
  "certificado": "91948906",
  "dni": "91948906",
  "nombre": "FELIPE LUIS",
  "paterno": "MELGAR",
  "materno": "CRUZ",
  "nacimiento": "28\/07\/2020                         ",
  "direccion": "COMUNID.CAMPESINA PACHAR SN"
 },
 {
  "certificado": "91950712",
  "dni": "91950712",
  "nombre": "DYLAN ALEXANDER",
  "paterno": "REYES",
  "materno": "CAMARGO",
  "nacimiento": "30\/07\/2020                         ",
  "direccion": "ANCOPACHA SN"
 },
 {
  "certificado": "91961138",
  "dni": "91961138",
  "nombre": "DAREN FREDERICK",
  "paterno": "MEJIA",
  "materno": "QUISPE",
  "nacimiento": "06\/08\/2020                         ",
  "direccion": "PACHAR"
 },
 {
  "certificado": "92040834",
  "dni": "92040834",
  "nombre": "LARA YUZUKI",
  "paterno": "GUZMAN",
  "materno": "BASTERES",
  "nacimiento": "30\/09\/2020                         ",
  "direccion": "ANCOPACHA"
 },
 {
  "certificado": "92063008",
  "dni": "92063008",
  "nombre": "EMILY ALEXA",
  "paterno": "CABRERA",
  "materno": "CRUZ",
  "nacimiento": "15\/10\/2020                         ",
  "direccion": " PACHAR"
 },
 {
  "certificado": "92088657",
  "dni": "92088657",
  "nombre": "GAEL PATRICK",
  "paterno": "HUARI",
  "materno": "RAMIREZ",
  "nacimiento": "31\/10\/2020                         ",
  "direccion": " ANCOPACHA"
 },
 {
  "certificado": "92168209",
  "dni": "92168209",
  "nombre": "SHADIA MINERVA",
  "paterno": "CASTAÑEDA",
  "materno": "BRAVO",
  "nacimiento": "25\/12\/2020                         ",
  "direccion": "COM. PACHAR"
 },
 {
  "certificado": "92172598",
  "dni": "92172598",
  "nombre": "MIGUEL JOSUE",
  "paterno": "ACCOSTUPA",
  "materno": "YUCRA",
  "nacimiento": "28\/12\/2020                         ",
  "direccion": "COMUNIDAD DE PACHAR "
 },
 {
  "certificado": "93319688",
  "dni": "93319688",
  "nombre": "DAREK AMIR",
  "paterno": "VALDEZ",
  "materno": "VILCHES",
  "nacimiento": "26\/03\/2023                         ",
  "direccion": "PACHAR SN"
 },
 {
  "certificado": "93353639",
  "dni": "93353639",
  "nombre": "ASIRI GUADALUPE",
  "paterno": "CUBA",
  "materno": "CENTENO",
  "nacimiento": "19\/04\/2023                         ",
  "direccion": "ANCOPACHA SN"
 },
 {
  "certificado": "93355885",
  "dni": "93355885",
  "nombre": "ZEINET ALBA",
  "paterno": "CCOPA",
  "materno": "ORIHUELA",
  "nacimiento": "22\/04\/2023                         ",
  "direccion": "PACHAR SN"
 },
 {
  "certificado": "93408922",
  "dni": "93408922",
  "nombre": "EMMA AITANA",
  "paterno": "QUISPE",
  "materno": "MOYA",
  "nacimiento": "01\/06\/2023                         ",
  "direccion": "PACHAR"
 },
 {
  "certificado": "93516033",
  "dni": "93516033",
  "nombre": "AMIRAH ISABELLA",
  "paterno": "AGUADO",
  "materno": "CHAMPI",
  "nacimiento": "25\/08\/2023                         ",
  "direccion": "ANCOPACHA SN"
 },
 {
  "certificado": "93523287",
  "dni": "93523287",
  "nombre": "ALEJANDRA STEFANY",
  "paterno": "MEZA",
  "materno": "SOLIS",
  "nacimiento": "31\/08\/2023                         ",
  "direccion": "ANCOPACHA"
 },
 {
  "certificado": "93559934",
  "dni": "93559934",
  "nombre": "LUZ BRIANNA",
  "paterno": "HUILLCA",
  "materno": "ZAPATA",
  "nacimiento": "28\/09\/2023                         ",
  "direccion": "PACHAR"
 },
 {
  "certificado": "93589321",
  "dni": "93589321",
  "nombre": "EITHAN MATHEO",
  "paterno": "TTITO",
  "materno": "TINTA",
  "nacimiento": "23\/10\/2023                         ",
  "direccion": "PACHAR SN"
 },
 {
  "certificado": "93663717",
  "dni": "93663717",
  "nombre": "NACIA EVANGELINE",
  "paterno": "PIZARRO",
  "materno": "FLORES",
  "nacimiento": "26\/12\/2023                         ",
  "direccion": "PACHAR SN"
 }
]


  return (
    <>
    <div className="container-fluid shadow-md">
      <div className="shadow-lg">
    <DataTable className='display table-striped compact table-hover table-bordered' data={datos} columns={columnas} options={{
          responsive: true,
          destroy:true,
          pageLength: 15,
          language: {
            search: "Buscar:",
            lengthMenu: "Mostrar _MENU_ registros por página",
            info: "Mostrando _START_ a _END_ de _TOTAL_ registros",
            paginate: {
              first: "<<",
              last: ">>",
              next: ">",
              previous: "<"
            }
          }
        }}/>
        </div>

    <h1>Perfil</h1>
    <p>Lorem ipsum dolor, sit amet consectetur adipisicing elit. Accusamus reprehenderit libero maiores consectetur soluta doloremque perspiciatis atque possimus tempora? Rem ea incidunt fuga consectetur fugiat perferendis! Tenetur nihil perferendis facere?
    Non eos voluptatem fugiat dolore. Eligendi quisquam voluptates nobis dicta, autem distinctio eaque adipisci incidunt dolorem est? Omnis officiis suscipit aliquam architecto, blanditiis nulla fugiat voluptates asperiores amet dolorum quisquam.
    Sapiente impedit, reiciendis fugiat quibusdam voluptate debitis unde fugit, itaque quod eveniet sequi ipsam veritatis nostrum maiores mollitia non accusantium inventore hic dolorum minus! Cum quis accusantium quia aspernatur veniam!
    Nihil unde sint optio accusamus nam! Error cupiditate ipsa, quod ab corrupti sapiente accusantium earum, quibusdam, adipisci similique facere quis doloremque omnis fuga velit eum reprehenderit officia illo eligendi aliquid?
    Optio exercitationem ea maxime reiciendis, fugit, saepe rerum alias, odio libero pariatur voluptates unde nemo dignissimos cum. Rem in nihil itaque harum, inventore sint molestiae totam, ipsa voluptatibus beatae velit.
    Sint nam, provident repellat, recusandae unde aliquam modi nemo illo labore maiores magni expedita quasi quis? Inventore totam, non saepe culpa sapiente quibusdam. Quae delectus natus ex deleniti pariatur! Porro.
    Dolorem error hic aspernatur ipsam odio sint delectus ex quos iusto asperiores, tenetur, illum quae, autem provident aperiam perferendis laudantium. Facere velit rem accusamus quia? Facere beatae dolorum eum enim.
    Pariatur officia, labore repellat dolorum ratione praesentium quam commodi rem fuga beatae possimus voluptas, maiores provident sint? Blanditiis nostrum voluptas laboriosam cumque, eius facere esse! Magnam quod quas aut beatae?
    Blanditiis quibusdam doloremque quasi asperiores! Provident vitae id porro, reprehenderit quisquam a architecto nesciunt deleniti, blanditiis magnam harum nemo quae esse asperiores quam molestias in minus. Obcaecati vel et tenetur?
    Quo rerum cum, atque, exercitationem excepturi dicta sit natus quod non sed incidunt? Fugiat explicabo minus ratione vitae ipsa! Veniam quae cum soluta dignissimos ipsa maxime rem vero facilis laborum.
    Cupiditate fuga recusandae accusamus esse eos temporibus totam, repellat deleniti natus ratione perferendis quibusdam similique? Molestias similique sunt amet obcaecati nam cupiditate delectus libero eos, quibusdam dolorum eius sit autem.
    Temporibus repudiandae consectetur doloribus iusto laudantium dolores ab molestias et ex perspiciatis impedit, sed quam sapiente eaque at nisi. Odio earum amet, suscipit quasi dolorum blanditiis eaque delectus magni ratione?
    Soluta esse nemo ea a quam vitae commodi hic veniam asperiores non, fugiat, possimus recusandae! Officiis, asperiores itaque. Dicta tempora, necessitatibus similique molestias quae repellat. Inventore quis quia ipsa nobis?
    Magni minus perspiciatis repellat animi aperiam autem, veritatis explicabo quibusdam quidem beatae, voluptatum vel dolorum molestias corrupti expedita iure ea excepturi. Doloribus natus iure labore a pariatur autem, rerum facere.
    Fugiat in illo dolorem ipsam eligendi natus odio at numquam accusantium quae impedit ducimus rem, porro pariatur cum magni molestiae iste cumque autem explicabo repudiandae maiores vero labore delectus! Eaque.
    Accusantium, saepe totam hic soluta ullam pariatur? Necessitatibus adipisci aperiam perspiciatis mollitia magni hic quo consectetur iusto voluptatem omnis sint officiis ipsum deserunt, nobis minus soluta esse cum laborum impedit!
    Sint culpa eligendi recusandae aut odio, ducimus aliquam consequatur nihil facere accusantium vel! Voluptates quod consequuntur earum similique et est odio sint officia porro culpa exercitationem repudiandae vel, quas nobis?
    Omnis, dolorum, sunt nemo ex quia similique vero, cupiditate dolorem unde harum molestiae! Explicabo repellendus porro odit molestiae, cupiditate architecto maxime perferendis laboriosam praesentium placeat, quisquam veritatis pariatur, odio deserunt!
    Corrupti rem voluptatum voluptas iure, accusamus doloremque corporis officia minima ipsam laudantium nihil assumenda delectus cupiditate quibusdam. Eum, magni nemo minima porro sit nulla quis ea esse quos unde doloremque!
    Iste pariatur doloremque illum. Deleniti tempora possimus perferendis corrupti cumque repellendus, nisi rem ratione blanditiis perspiciatis sequi inventore itaque, repellat molestiae libero commodi veritatis optio. Fugit nostrum earum pariatur in.
    Velit amet eos ex quia natus corrupti harum nostrum! Dicta maxime numquam itaque minima, provident, nemo quos libero accusantium nostrum reprehenderit molestiae assumenda ad neque ipsum exercitationem voluptas voluptatibus culpa.
    Saepe, suscipit? Fugit, sint? Inventore dicta doloremque voluptatibus odit rem, reprehenderit pariatur incidunt nemo molestias dignissimos? Molestias quo natus nemo numquam repellat iure, iste molestiae. Voluptate perferendis ea maiores aliquid.
    Ipsum, molestias ut ducimus facere dicta quia voluptatem veritatis animi accusamus optio repudiandae perspiciatis totam, alias amet nostrum! Esse praesentium soluta adipisci at sapiente eos ducimus illo modi. Fugiat, fugit!
    Eaque molestias id enim unde nihil maiores nesciunt quas fugit earum laborum quis, velit vitae tenetur possimus eligendi illo alias dignissimos ut iusto culpa accusantium incidunt. Facere deleniti odit doloribus.
    Quae earum tenetur voluptatem molestias repellat odit hic perspiciatis dicta et veritatis ipsam soluta repellendus incidunt eos, amet at placeat veniam vitae delectus dolores optio natus deleniti. Iste, inventore doloribus.
    Magnam itaque reprehenderit praesentium voluptates. Ipsa facere reprehenderit vero voluptatum itaque quo saepe, voluptate libero distinctio eius delectus necessitatibus eum velit iste alias aliquam molestiae quae quasi inventore quas similique.
    Molestias nisi eligendi incidunt ipsa quibusdam voluptates libero commodi harum pariatur rem sunt molestiae dolorum non, necessitatibus eos corporis laboriosam fuga itaque nostrum ea sapiente et explicabo inventore quo! Maiores.
    Molestiae quidem impedit id. Neque consequatur asperiores aspernatur porro odio sit eligendi, nobis vitae maiores reprehenderit adipisci recusandae fugiat autem corrupti repudiandae itaque possimus animi. Impedit ad porro saepe optio.
    Molestias nemo expedita eveniet, voluptatum possimus nostrum praesentium aliquam ad quaerat asperiores nesciunt libero laudantium, beatae non sit nulla. Omnis id dolores perferendis eos blanditiis eum nemo tempore totam amet.
    Tempora nulla aliquid odio! Qui libero sed vero consequatur id unde, expedita maiores quisquam maxime porro pariatur iure quis distinctio ipsa quibusdam labore iste hic non in dolorum amet fugit.
    Perspiciatis possimus dolorem, quae, distinctio fugiat aliquid, nemo omnis vel rem rerum neque ipsum voluptatum. Corrupti velit, repellat mollitia eum nulla, doloribus iste aliquam ducimus enim animi libero odio rerum.
    Ad, quam nemo! Mollitia, obcaecati sunt quod asperiores fugit voluptatum voluptatem ullam porro maiores tenetur, odio corrupti dolorum recusandae incidunt! Mollitia totam reiciendis magnam aspernatur nemo delectus ullam corporis quaerat.
    Dignissimos ullam natus, harum inventore laboriosam ut et quam neque cumque voluptatum quasi earum nulla vero molestiae rerum veniam eaque vel enim laudantium dolores? Reiciendis, ipsam commodi? Corporis, ducimus amet?
    Esse eum quod ipsa dolor praesentium animi est laboriosam explicabo nesciunt, quo, quidem sint ducimus adipisci quae! Tempore, accusamus consectetur quam inventore magnam ipsum dolore iusto suscipit saepe corporis doloribus!
    Accusantium sint, incidunt dolorem facilis perspiciatis consequatur exercitationem suscipit molestiae optio beatae, labore mollitia cumque distinctio saepe nemo quibusdam dicta iste expedita libero ducimus fugiat architecto aliquid in vel. Rem?
    Delectus voluptates voluptatem vero vel, quod iusto sint reiciendis enim, ducimus esse expedita at, magni tempora error veritatis magnam maiores architecto dolores ab laborum necessitatibus placeat repellendus perspiciatis. Voluptate, iure.
    Quisquam ipsam natus nihil a aliquam non, alias distinctio quae laborum consequatur esse iure recusandae corrupti quis, vitae accusantium! Minima dolore perspiciatis eos error a quis hic animi veritatis cupiditate?
    Tempore commodi, voluptatibus minima praesentium dicta neque. Neque eos nobis ut aut illum corporis molestias doloremque animi corrupti, ipsam voluptatibus vero, accusamus sunt provident illo eveniet inventore! Dicta, excepturi consequuntur.
    Eos tempora quis perferendis consequatur! Nisi labore veniam eaque sequi. Ut unde cupiditate dolorem vitae nesciunt, facere rem possimus tempora, excepturi sapiente deserunt blanditiis nam doloribus sint eaque itaque ullam.
    Error, neque. Debitis consequatur facilis deleniti? Quasi nam minima quisquam incidunt ipsam ea sit modi error cum distinctio beatae dignissimos tenetur nemo fuga ipsum ut quaerat iure eligendi, facilis corrupti.
    Hic modi eaque explicabo deserunt amet veniam nobis. Cupiditate, voluptatibus voluptatem? Autem, ab. Molestias minima eligendi delectus dolore tempore. Laborum aperiam nostrum dicta iste vero, maiores saepe! Dignissimos, distinctio ipsam!
    Quisquam libero eaque neque labore aliquid nesciunt ea quae dicta corrupti hic! Non mollitia dolor nulla suscipit, veritatis maxime dolorem doloremque officia quisquam nobis doloribus magnam illum cumque itaque consequuntur.
    Quia quas magnam expedita, facere deserunt optio dolorum quo asperiores? Minima ullam maxime blanditiis rerum consequuntur quas sapiente ad consectetur tenetur aspernatur illo autem, ipsa ipsam obcaecati magnam veniam possimus?
    Alias animi quas molestias et eveniet obcaecati quae laudantium? Veritatis minima cupiditate pariatur excepturi voluptas omnis veniam qui totam velit et quo ullam iure placeat, eveniet laborum aut tempore perferendis?
    Consequatur cum dolore ad dolores officia sapiente atque in debitis provident tenetur porro modi repudiandae vitae aspernatur labore iusto esse dolorem, quo deleniti accusantium, voluptatum quidem. Nihil quo ea ex?
    Dolorem magni delectus necessitatibus ut ducimus molestiae provident accusantium, blanditiis repellat illum? Nihil dolorem, sint a ullam laborum quas, deserunt molestias quaerat, asperiores maxime perspiciatis est praesentium velit veritatis quia.
    Libero quasi aspernatur odio voluptatem repellendus non neque molestias, error aliquam accusamus asperiores magnam repellat voluptates modi atque animi quibusdam sit provident eum tenetur a. Vitae error et perferendis nam.
    Vero, dolore dignissimos. Alias corporis placeat sapiente ea ipsa, pariatur ut beatae asperiores blanditiis, quibusdam a repudiandae voluptatibus tenetur nobis natus dolore minima, explicabo quam architecto recusandae dicta saepe? Dolorum!
    Neque fugit officia atque sit rerum obcaecati ducimus error, nam alias est architecto fugiat molestias soluta, eos dicta laboriosam voluptatibus a numquam qui corrupti iste nihil ab doloribus aperiam. Maxime.
    Saepe nobis quis cupiditate dignissimos error, at vitae iste, voluptatum soluta pariatur corporis? Blanditiis praesentium aliquam repellat, asperiores laudantium ducimus veniam dolorum, accusamus nulla iusto fugiat? Officiis et dolores quae.
    Doloribus distinctio est quam possimus explicabo officia similique aspernatur magni voluptates asperiores nihil tenetur, aliquid modi perspiciatis? Ipsa fugit, dolor praesentium obcaecati, veniam dolores eveniet odit possimus expedita vel earum!
    Accusamus molestias dolore a ipsam. Cum dolore ipsum nesciunt temporibus rerum fugit reiciendis suscipit eum, iste animi eos! Enim quis odio iusto sit officia nostrum esse repellat sint ullam est?
    Laborum quis impedit accusamus aliquid blanditiis sunt animi doloribus veniam! Sint doloremque aspernatur dignissimos aliquam maiores iusto id soluta porro. Veritatis, a laudantium mollitia id quas autem deserunt eaque odit?
    Aperiam commodi praesentium quibusdam modi omnis et vero id quo, mollitia nemo quasi nihil fugiat? Dicta pariatur magni voluptatum iste ipsum rerum explicabo ipsam repudiandae veniam, nulla quo placeat culpa!
    Vel aspernatur perferendis unde eligendi, incidunt perspiciatis quia animi voluptatem cum iure! Quisquam aut saepe minima earum mollitia amet in voluptate, nisi cumque et tempore accusantium ex illo? Iure, delectus.
    Amet architecto nobis vitae praesentium unde neque, sunt minus officia quos numquam iure perferendis, molestiae aperiam est accusamus perspiciatis hic ratione, voluptates earum magnam? Nesciunt officiis dolorem ipsa at voluptatum.
    Perferendis, magni eum accusamus iure nobis facere officia id, odit soluta esse, ipsam ipsum quasi facilis neque asperiores! Voluptatum temporibus error quisquam explicabo quos ullam et officia nesciunt qui esse!
    Doloremque voluptates natus neque atque maiores dolore quos fugit veritatis dolor perferendis? Id consequuntur obcaecati rem voluptatem vel vitae, nisi totam quas perspiciatis, veniam ad repudiandae iste, eligendi eius asperiores.
    Dolores et ad enim voluptatum ea similique velit amet excepturi quia, a sequi ipsam dignissimos, tenetur reprehenderit autem veritatis? Quisquam atque magnam autem ad amet aliquam maiores eveniet, a blanditiis.
    Quisquam nobis impedit magnam earum, ad culpa laboriosam in ratione iusto qui tenetur blanditiis quam ullam dolore inventore doloribus voluptatem enim consequatur sunt esse hic tempora! Fuga, iusto tenetur? Incidunt?
    Repellat, provident odio. Blanditiis minima hic at nam voluptas accusamus cum vel accusantium, quia magni error illo nihil? Aspernatur expedita ab nesciunt repellendus nulla ea quas quaerat soluta atque voluptate.
    Eligendi earum, ab molestiae quidem perspiciatis ratione itaque? Rerum, recusandae voluptatem cum repellendus asperiores impedit maxime fugit tempora hic labore, neque illo quos incidunt quidem natus. Labore neque ex quod.
    Fuga delectus mollitia eligendi assumenda placeat quo ipsam hic earum? Aut culpa recusandae mollitia aperiam sit deleniti rerum vitae quisquam quo sapiente nemo, unde amet nihil quas perspiciatis ad iure.
    Aliquid alias odio, ex cumque maiores vero delectus ratione consequuntur tempore ut beatae voluptatibus ea aliquam dolor quod doloribus, aspernatur perspiciatis quis, iste praesentium! Facere assumenda repudiandae neque itaque error!
    Dicta totam, mollitia modi architecto est quisquam optio fuga officiis sint, nam quam voluptates ipsum sed quas dolor obcaecati eaque consequuntur enim possimus necessitatibus? Dolorum rerum quidem qui aliquid accusamus?
    Exercitationem officiis odio culpa omnis iure, dicta facere ad ducimus illo veritatis illum repellat magnam fugiat maiores, nulla nostrum. Eligendi eveniet nostrum sit tempore suscipit odit nobis id unde numquam?
    Veritatis ad laborum ex recusandae laboriosam, est dolor ratione quam, repellendus similique labore eligendi rerum nobis magni non? Voluptas odit quia ratione, molestias dolor fugit corporis commodi provident? Ipsam, quis.
    Consequatur repudiandae, deleniti, esse tempore recusandae doloribus delectus, voluptatum ea quidem error ex repellat atque. Consectetur eos, omnis velit perferendis, dolor voluptates iusto sapiente doloremque doloribus nulla possimus fugit mollitia.
    Minus numquam voluptate reiciendis expedita. Eius dolores, vero quidem ad assumenda soluta fugit aperiam maiores distinctio cumque, enim eaque nihil fugiat, molestias excepturi. Earum debitis a, quibusdam dolores dignissimos autem.
    Hic officiis quasi modi ab at? Voluptatum, laborum sequi ipsa voluptatem molestias velit laudantium doloribus incidunt! Sequi exercitationem veniam, natus vel itaque voluptas cum quam reiciendis deleniti expedita ex. Aliquid?
    Facilis quia placeat, nam perspiciatis commodi doloremque quasi sequi quibusdam sunt quas eos architecto quos enim modi, ipsum expedita eveniet velit dolorum impedit at ad officia iusto possimus? Repellat, nulla.
    Quis assumenda recusandae optio, quas dolores autem amet doloremque reiciendis laborum consequuntur quae iste nulla repudiandae facere nemo voluptates voluptatum mollitia minima velit nihil incidunt blanditiis inventore? Eum, culpa non?
    Qui maiores magni doloribus? Recusandae suscipit non officia dicta voluptatibus. Ad vitae neque praesentium amet officia nisi delectus explicabo provident veritatis voluptatum nam accusantium, vel quia repellendus. Minus, odit beatae!
    Ratione impedit laboriosam facilis doloremque, deleniti accusantium unde a dolor voluptate necessitatibus itaque tempore sint aut, numquam saepe atque deserunt autem voluptates quaerat quam veritatis ut rerum nam debitis. Laboriosam.
    Animi facilis necessitatibus eligendi incidunt magni! Excepturi debitis, sequi perspiciatis optio placeat aperiam vitae quia voluptate numquam repellendus distinctio tempore nesciunt, inventore nostrum consectetur, corporis ipsam cumque suscipit laborum. Atque.
    Expedita, ratione velit labore enim distinctio suscipit nesciunt debitis nulla maiores omnis! Eum doloribus odio minus alias qui quisquam? Laborum qui quas possimus commodi! Mollitia atque ullam consequatur nobis asperiores?
    Ducimus maxime libero, neque voluptate beatae magni cumque iusto laboriosam voluptates asperiores, ex omnis eaque tempora laudantium dignissimos explicabo doloremque at laborum nemo minus! Voluptatibus aliquam itaque mollitia at vitae.
    Sequi pariatur atque nesciunt quod assumenda, itaque cum voluptatem blanditiis numquam qui voluptatibus odit distinctio adipisci quam esse harum quasi repellendus commodi dolorem, eaque porro rem beatae culpa accusamus? Placeat?
    Beatae nisi repellendus quos ea maiores, voluptatem magnam, harum deserunt suscipit facere consequatur vero facilis cum rem esse neque aperiam voluptates adipisci itaque rerum voluptas dolorem delectus dignissimos optio. Consequuntur?
    Beatae assumenda quos itaque obcaecati est incidunt! Possimus nihil officiis voluptatem recusandae praesentium, labore voluptate aliquid ipsum, optio quaerat libero eos aliquam, laudantium atque cumque consequuntur ipsa sunt commodi. Officia!
    Consequuntur officiis, ullam fugit vero, unde, deserunt animi nihil a aliquid quasi dolorum neque iste ex cum? Voluptatibus assumenda quae in eaque soluta magnam incidunt, perspiciatis perferendis quisquam mollitia atque.
    Quo dolor necessitatibus molestias adipisci commodi laudantium at praesentium dicta! Cumque laboriosam ut, ad fugiat enim id eius amet vero! Minus sint quos accusamus praesentium minima voluptatem omnis illum maxime?
    A perspiciatis asperiores deleniti provident, dolorum ratione consectetur ea corporis incidunt quas unde culpa veritatis praesentium voluptate amet. Quod cum, voluptatem magnam non nobis praesentium molestias et sapiente quae adipisci.
    Nihil, incidunt nesciunt voluptatum architecto ea ducimus magnam soluta doloremque, odit tempora commodi, libero corrupti. Illum rem ratione odit iure quisquam corrupti neque. Ut facere doloremque eum itaque accusantium! Quo?
    Voluptates accusamus officia odit ut cum alias explicabo natus libero, praesentium et tempore similique voluptate accusantium. Illum quisquam quia itaque autem, optio a vero quod reprehenderit enim temporibus, harum ducimus.
    Autem sed, ducimus maiores soluta porro ipsa unde eligendi nisi. Amet ad incidunt laboriosam atque ab. Consequuntur tenetur nostrum ipsam, neque, commodi nam consectetur natus voluptas fugit laborum ex. Nam!
    Similique illum molestias accusantium iusto perspiciatis quaerat voluptas, voluptates placeat itaque non dolores commodi? Quos, repellat? Ipsa magnam mollitia laborum, quod sit, veritatis nobis veniam voluptates ex quae laboriosam saepe.
    Officia qui, voluptas nostrum delectus sit sint at, optio tenetur, libero ea quam similique. Quos qui minus ducimus repudiandae dignissimos debitis et aliquid alias illum. Ea deleniti consectetur quae dolorum!
    Voluptas, modi earum voluptate esse, consequatur blanditiis doloremque sint natus dignissimos nam deleniti illo ut velit laudantium quam enim autem provident fugiat quasi? Facere doloribus possimus in iste distinctio deleniti.
    Eos corrupti quaerat nemo necessitatibus rerum excepturi amet aliquid eum iure provident ipsa fugit nam fuga voluptatem, possimus molestiae odio aliquam? Corrupti, quidem deserunt? Odit cum impedit dolores eveniet neque.
    Eos, assumenda nulla rerum inventore ratione quisquam est deserunt voluptatem! Id eveniet eligendi cupiditate voluptates explicabo! Hic sequi obcaecati ullam similique, consequuntur dignissimos, provident ex laboriosam unde neque totam quia.
    Repellendus aut veniam ipsa enim quam eos libero maiores dolores iste, amet doloremque tempora quas, tempore dolor obcaecati culpa in repellat modi, sequi perferendis illum illo voluptates. Explicabo, nostrum? Dicta!
    Possimus quod repudiandae, quidem fugit voluptas saepe consectetur pariatur ea, esse quasi reprehenderit porro quia rem non. Iste ipsum, repellat, asperiores nisi culpa illo deserunt temporibus sint deleniti, commodi qui.
    Dolorum vel, quae necessitatibus quia consequuntur libero, dolorem obcaecati eos cumque fugiat beatae sit nostrum adipisci quibusdam totam laborum! Pariatur minima quia quam voluptates nemo nobis voluptate provident eos ducimus!
    Assumenda numquam, expedita ut rerum labore eos praesentium. Quam cupiditate delectus deserunt iste eum adipisci explicabo culpa nihil perspiciatis ipsam dolores animi debitis nam corporis, nisi enim blanditiis commodi dolorum.
    Praesentium tempore temporibus officia voluptatem saepe rerum! Animi blanditiis corporis nostrum, quas nam et eligendi unde ullam ipsam perferendis rerum a perspiciatis at dolore sed consequuntur reprehenderit libero illo pariatur.
    Officia ea enim optio ad quae eaque exercitationem beatae cumque fugit illum odit sed impedit dolorem, autem necessitatibus cupiditate aut pariatur laboriosam recusandae dolorum. Id, ducimus. Delectus consequuntur rem officia?
    Rem quis numquam totam illo dicta explicabo velit architecto, exercitationem a commodi id aut quam, repellat ad nisi adipisci voluptas. Culpa, non aspernatur consectetur praesentium hic facere assumenda nihil quisquam!
    Quisquam molestiae possimus ipsum quidem? Delectus iste recusandae commodi praesentium ipsa rerum consequuntur, corrupti debitis voluptatibus, autem nam nobis qui voluptatum suscipit. Tenetur explicabo illo ipsa sed minima eos molestiae.
    Laboriosam harum soluta minima accusantium reprehenderit facilis natus unde voluptas odit placeat velit culpa doloribus ut commodi cum sequi nisi, earum tenetur animi aliquam! Suscipit magni porro recusandae odit. A.</p>
    </div>
    </>

  )
}
