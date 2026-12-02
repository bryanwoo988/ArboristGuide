const T = (en, zh, ms) => ({ en, zh, ms });

/* Pages 220–225 were blank in the scan (tree protection zones,
   tunneling, grade changes); notes citing them follow the index and are
   flagged “verify”. */
export default {
  n: 13,
  objectives: [
    T('Describe how construction injures or kills trees, directly and indirectly.', '描述工程如何直接或间接伤害、杀死树木。', 'Menghuraikan cara pembinaan mencederakan atau membunuh pokok, secara langsung dan tidak langsung.'),
    T('Explain why arborists must be involved from the planning stage.', '说明为何树艺师必须从规划阶段就参与。', 'Menerangkan mengapa arboris mesti terlibat dari peringkat perancangan.'),
    T('List ways to protect trees during construction and to treat them afterward.', '列出施工期间保护树木与事后处理的方法。', 'Menyenaraikan cara melindungi pokok semasa pembinaan dan merawatnya selepas itu.'),
  ],
  sections: [
    { id: 'damage', h: T('How construction damages trees', '工程如何伤害树木', 'Cara pembinaan merosakkan pokok'), b: [
      ['p', T('Construction damage is one of the most common causes of tree death and decline in urban areas. Unless damage is extreme, trees may not die right away but **decline over years or even decades**, so owners often never connect the loss to the construction. **Early involvement of an arborist in planning is essential.**',
        '施工损害是城市树木死亡与衰退最常见的原因之一。除非损害极其严重，树通常不会马上死亡，而是**在数年甚至数十年间逐渐衰退**，所以业主往往不会把树的死亡与施工联系起来。**树艺师及早参与规划至关重要。**',
        'Kerosakan pembinaan ialah antara punca paling biasa kematian dan kemerosotan pokok di bandar. Melainkan kerosakan melampau, pokok mungkin tidak mati serta-merta tetapi **merosot selama bertahun-tahun atau berdekad-dekad**, jadi pemilik sering tidak mengaitkan kehilangan itu dengan pembinaan. **Penglibatan awal arboris dalam perancangan amat penting.**'), [217]],
      ['list', [
        T('**Mechanical injury** to trunks and crowns from equipment; wounds start decay that can shorten the tree’s useful life.', '机械对树干和树冠造成**机械损伤**；伤口引发腐朽，缩短树的使用寿命。', '**Kecederaan mekanikal** pada batang dan silara daripada jentera; luka memulakan reput yang boleh memendekkan hayat berguna pokok.'),
        T('**Severing roots** by digging, trenching and lowering grade. Roots typically reach **one to three times the branch spread**, and cutting **one major root can remove 15–25%** of the root system.', '挖掘、开沟和降低地面会**切断根系**。根通常延伸到**树冠宽度的一至三倍**，切断**一条主根就可能损失 15–25%** 的根系。', '**Memotong akar** melalui penggalian, parit dan merendahkan paras. Akar biasanya menjangkau **satu hingga tiga kali lebar dahan**, dan memotong **satu akar utama boleh membuang 15–25%** sistem akar.'),
        T('**Compaction** destroys the ~50% pore space roots need.', '**压实**破坏了根所需的约 50% 孔隙。', '**Pemadatan** memusnahkan ~50% ruang liang yang diperlukan akar.'),
        T('**Smothering roots with fill:** up to 90% of fine absorbing roots are in the upper few inches of soil; effects of fill may not show for years. Changes to the water table or drainage can harm trees even away from the work.', '**用填土闷死根系**：多达 90% 的细小吸收根位于土壤表层几英寸；填土的影响可能数年后才显现。地下水位或排水的改变，即使远离施工处也会伤害树木。', '**Melemaskan akar dengan tanah tambun:** sehingga 90% akar penyerap halus berada dalam beberapa inci teratas tanah; kesan tambunan mungkin tidak kelihatan bertahun-tahun. Perubahan aras air bawah tanah atau saliran boleh merosakkan pokok walaupun jauh dari kerja.'),
        T('**Exposure:** forest trees left after clearing have tall, thin trunks with little taper and are suddenly exposed to wind and sun.', '**暴露**：清场后留下的林木树干高而细、尖削度小，突然暴露在风和阳光下。', '**Pendedahan:** pokok hutan yang ditinggalkan selepas pembersihan mempunyai batang tinggi dan nipis dengan sedikit tirus serta tiba-tiba terdedah kepada angin dan matahari.'),
      ], [217, 218, 219]],
      ['key', T('Construction impacts are **cumulative** and can start a spiral of decline that the untrained eye misses until it is too late. Trees must be considered in **every phase** of development.', '施工影响是**累积**的，可能引发衰退螺旋，未经训练的人要到为时已晚才看得出来。开发的**每个阶段**都必须考虑树木。', 'Kesan pembinaan adalah **kumulatif** dan boleh memulakan lingkaran kemerosotan yang tidak disedari mata tidak terlatih sehingga terlambat. Pokok mesti dipertimbangkan dalam **setiap fasa** pembangunan.'), [219]],
    ] },
    { id: 'protect', h: T('Protecting trees', '保护树木', 'Melindungi pokok'), b: [
      ['list', [
        T('Decide early which trees can and should be preserved, based on condition, species tolerance and the design.', '根据树况、树种耐受性与设计，及早决定哪些树能够、也应该保留。', 'Tentukan awal pokok mana boleh dan patut dipelihara, berdasarkan keadaan, toleransi spesies dan reka bentuk.'),
        T('Fence a **tree protection zone (TPZ)** around each tree or group and keep equipment, materials, spoil and vehicles out of it.', '在每棵树或每组树周围用围栏划出**树木保护区（TPZ）**，禁止机具、材料、弃土和车辆进入。', 'Pagar **zon perlindungan pokok (TPZ)** di sekeliling setiap pokok atau kumpulan dan jauhkan jentera, bahan, tanah buangan dan kenderaan.'),
        T('Route utilities around root zones, or **tunnel/bore** under them instead of open trenching.', '让管线绕过根区，或在根区下方**隧道／钻孔**通过，而不是明挖开沟。', 'Halakan utiliti mengelilingi zon akar, atau **terowong/gerek** di bawahnya dan bukan parit terbuka.'),
        T('Plan **grade changes** to protect roots; where traffic must cross a root zone, spread a thick layer of **mulch** to cushion compaction.', '规划**地形高程变化**时要保护根系；车辆必须通过根区时，铺厚厚一层**覆盖物**以缓冲压实。', 'Rancang **perubahan paras** untuk melindungi akar; jika lalu lintas mesti melintasi zon akar, tebarkan lapisan **sungkupan** tebal untuk mengurangkan pemadatan.'),
      ], [221, 222, 223, 224, 225, 'tagConstruction']],
      ['key', T('The **critical root zone (CRZ)** is the part of the root zone essential to the tree’s health and stability; an ISA Certified Arborist should define the **TPZ** early in planning. NC State Extension recommends a TPZ radius of **at least 1.25 ft per inch of trunk diameter** (“good”), with 1.5 ft (“better”) and 2.5 ft (“best”) per inch giving more protection — e.g., a 12-in tree gets 15, 18 or 30 ft. Erect fences, with signs, before clearing and deliveries begin.', '**关键根区（CRZ）**是对树木健康与稳定至关重要的根区部分；规划初期就应由 ISA 认证树艺师划定 **TPZ**。北卡州立大学推广处建议 TPZ 半径**每英寸树干直径至少 1.25 英尺**（「良好」），每英寸 1.5 英尺（「较好」）与 2.5 英尺（「最佳」）保护更多——例如 12 英寸的树分别为 15、18 或 30 英尺。在清场和进料之前就要立好围栏并挂上告示。', '**Zon akar kritikal (CRZ)** ialah bahagian zon akar yang penting untuk kesihatan dan kestabilan pokok; Arboris Bertauliah ISA patut menentukan **TPZ** awal dalam perancangan. Perkhidmatan Lanjutan NC State mengesyorkan jejari TPZ **sekurang-kurangnya 1.25 kaki bagi setiap inci diameter batang** (“baik”), dengan 1.5 kaki (“lebih baik”) dan 2.5 kaki (“terbaik”) setiap inci memberi lebih perlindungan — cth. pokok 12 in mendapat 15, 18 atau 30 kaki. Dirikan pagar, dengan papan tanda, sebelum pembersihan dan penghantaran bermula.'), [221, 222, 'tagConstruction', 'ncsuTPZ']],
      ['fig', 'build'],
      ['p', T('During construction the arborist enforces the TPZ (perhaps the most significant task, because open space on a site attracts storage and parking), monitors and adjusts when plans and field conditions change, treats damage that occurs, and **communicates with the project superintendent**, whose commitment is one of the most critical factors in success.',
        '施工期间，树艺师要执行 TPZ 规定（这可能是最重要的工作，因为工地上的空地常被拿来堆料和停车）、在计划或现场情况改变时监测并调整、处理已发生的损害，并**与工地主任沟通**——工地主任的配合是成功的关键之一。',
        'Semasa pembinaan arboris menguatkuasakan TPZ (mungkin tugas paling penting, kerana ruang terbuka di tapak menarik penyimpanan dan letak kereta), memantau dan melaraskan apabila pelan dan keadaan berubah, merawat kerosakan, dan **berkomunikasi dengan penyelia projek**, yang komitmennya antara faktor paling kritikal untuk kejayaan.'), [227]],
    ] },
    { id: 'after', h: T('After construction', '施工之后', 'Selepas pembinaan'), b: [
      ['p', T('Relieving compaction with vertical mulching has limited effect; **radial trenching** with air excavation tools (out to at least the drip line) causes far less root injury than mechanical digging, which is no longer recommended. Most experts recommend **not fertilizing in the first year** after construction damage; base any fertilization on soil or foliar analysis and use slow-release forms at low rates. Some trees will never recover, and some must be removed. ISA also advises against routinely thinning or reducing the crown to “compensate” for root loss, and notes that quick-release fertilizer salts can draw water out of damaged roots.',
        '用垂直覆盖法缓解压实效果有限；用气动挖掘工具进行**放射状开沟**（至少延伸到滴水线）对根的伤害远小于机械挖掘，后者已不再被建议。多数专家建议施工损伤后**第一年不要施肥**；若要施肥，应依据土壤或叶片分析，并以低用量使用缓释肥。有些树永远无法恢复，有些则必须移除。ISA 也指出，一般不应以疏剪或回缩树冠来「补偿」根损失，而速效肥的盐分可能把水从受损的根中吸出。',
        'Melegakan pemadatan dengan sungkupan menegak kurang berkesan; **parit jejarian** dengan alat penggalian udara (sekurang-kurangnya hingga garis titisan) menyebabkan jauh kurang kecederaan akar berbanding penggalian mekanikal, yang tidak lagi disyorkan. Kebanyakan pakar mengesyorkan **tidak membaja pada tahun pertama** selepas kerosakan pembinaan; asaskan pembajaan pada analisis tanah atau daun dan guna bentuk pelepasan perlahan pada kadar rendah. Sesetengah pokok tidak akan pulih, dan sesetengahnya mesti ditebang. ISA juga menasihatkan agar tidak menjarangkan atau mengurangkan silara secara rutin untuk “mengimbangi” kehilangan akar, dan menyatakan garam baja pelepasan cepat boleh menarik air keluar dari akar yang rosak.'), [226, 'tagTreatConstr']],
    ] },
  ],
  terms: [
    [T('Tree protection zone (TPZ)', '树木保护区（TPZ）', 'Zon perlindungan pokok (TPZ)'), T('Fenced area around a tree kept free of construction activity.', '树周围以围栏隔出、禁止施工活动的区域。', 'Kawasan berpagar di sekeliling pokok yang bebas aktiviti pembinaan.'), [221, 222, 227]],
    [T('Grade change', '地形高程变化', 'Perubahan paras'), T('Raising (fill) or lowering (cut) the soil level near trees.', '在树附近抬高（填土）或降低（挖方）地面。', 'Menaikkan (tambun) atau merendahkan (korek) paras tanah berhampiran pokok.'), [223, 224]],
    [T('Tunneling / boring', '隧道／钻孔', 'Terowong / gerek'), T('Installing utilities under the root zone instead of trenching through it.', '在根区下方安装管线，而不是开沟穿过。', 'Memasang utiliti di bawah zon akar dan bukan menggali parit melaluinya.'), [221]],
    [T('Radial trenching', '放射状开沟', 'Parit jejarian'), T('Narrow trenches radiating through the root zone to relieve compaction.', '在根区呈放射状挖窄沟以缓解压实。', 'Parit sempit yang memancar melalui zon akar untuk melegakan pemadatan.'), [226]],
    [T('Air excavation', '气动挖掘', 'Penggalian udara'), T('Removing soil with compressed air, causing little root injury.', '用压缩空气移除土壤，对根伤害很小。', 'Membuang tanah dengan udara mampat, sedikit kecederaan akar.'), [205, 226]],
    [T('Drip line', '滴水线', 'Garis titisan'), T('Line on the ground below the outer edge of the crown.', '树冠外缘正下方地面上的界线。', 'Garisan di tanah di bawah tepi luar silara.'), [226]],
  ],
  quiz: [
    [T('Tree roots typically extend', '树根通常延伸到', 'Akar pokok biasanya menjangkau'),
      [T('one to three times the branch spread', '树冠宽度的一至三倍', 'satu hingga tiga kali lebar dahan'), T('only to the drip line', '只到滴水线', 'hanya hingga garis titisan'), T('half the branch spread', '树冠宽度的一半', 'separuh lebar dahan'), T('straight down under the trunk', '树干正下方', 'lurus ke bawah batang')], 0,
      T('That is why trenching far from the trunk can still cut roots.', '所以即使在远离树干处开沟也可能切到根。', 'Sebab itu parit jauh dari batang masih boleh memotong akar.'), [218]],
    [T('Severing one major root can remove about', '切断一条主根可能损失约多少根系？', 'Memotong satu akar utama boleh membuang kira-kira'),
      [T('15–25% of the root system', '15–25% 的根系', '15–25% sistem akar'), T('1% of the root system', '1% 的根系', '1% sistem akar'), T('90% of the root system', '90% 的根系', '90% sistem akar'), T('nothing important', '没什么影响', 'tiada yang penting')], 0,
      T('Roots branch, so one large root serves a big share of the system.', '根会分枝，一条大根供应了很大一部分根系。', 'Akar bercabang, jadi satu akar besar melayan sebahagian besar sistem.'), [218]],
    [T('Why may construction damage go unrecognized?', '为何施工损害可能未被察觉？', 'Mengapa kerosakan pembinaan mungkin tidak disedari?'),
      [T('Trees can decline over years or decades', '树可能在数年至数十年间才衰退', 'Pokok boleh merosot selama bertahun-tahun atau berdekad'), T('Trees always die within a week', '树一周内一定会死', 'Pokok sentiasa mati dalam seminggu'), T('Roots regrow immediately', '根会立刻长回来', 'Akar tumbuh semula serta-merta'), T('Damage is always visible on leaves', '损害总会显现在叶片上', 'Kerosakan sentiasa kelihatan pada daun')], 0,
      T('Owners may not connect a tree’s death to work done years before.', '业主可能不会把树的死亡与多年前的施工联系起来。', 'Pemilik mungkin tidak mengaitkan kematian pokok dengan kerja bertahun-tahun sebelumnya.'), [217]],
    [T('After construction damage, most experts recommend', '施工损害后，多数专家建议', 'Selepas kerosakan pembinaan, kebanyakan pakar mengesyorkan'),
      [T('not fertilizing in the first year', '第一年不要施肥', 'tidak membaja pada tahun pertama'), T('heavy quick-release fertilizer', '大量施用速效肥', 'baja pelepasan cepat yang banyak'), T('topping the tree', '截顶', 'memangkas puncak'), T('adding fill soil', '加填土', 'menambah tanah tambun')], 0,
      T('Damaged roots take up water and minerals poorly at first.', '受损的根起初吸收水和矿物质的能力很差。', 'Akar yang rosak menyerap air dan mineral dengan lemah pada mulanya.'), [226]],
    [T('Perhaps the arborist’s most significant task during construction is', '施工期间树艺师最重要的工作可能是', 'Tugas paling penting arboris semasa pembinaan mungkin ialah'),
      [T('enforcing the tree protection zone', '执行树木保护区规定', 'menguatkuasakan zon perlindungan pokok'), T('operating the excavator', '操作挖掘机', 'mengendalikan jengkaut'), T('designing the building', '设计建筑物', 'mereka bentuk bangunan'), T('planting new trees', '种新树', 'menanam pokok baharu')], 0,
      T('Open space inside a TPZ attracts storage and parking.', 'TPZ 内的空地很容易被用来堆料和停车。', 'Ruang terbuka dalam TPZ menarik penyimpanan dan letak kereta.'), [227]],
    [T('Up to what share of fine absorbing roots are in the upper few inches of soil?', '多达多少比例的细小吸收根位于土壤表层几英寸？', 'Sehingga berapa bahagian akar penyerap halus berada dalam beberapa inci teratas tanah?'),
      [T('90%', '90%', '90%'), T('10%', '10%', '10%'), T('30%', '30%', '30%'), T('50%', '50%', '50%')], 0,
      T('So even a few inches of fill can smother roots.', '所以即使只填几英寸的土也可能闷死根。', 'Jadi walaupun beberapa inci tambunan boleh melemaskan akar.'), [219]],
    [T('NC State Extension’s minimum (“good”) TPZ radius for a 16-in diameter tree is about', '依北卡州立大学推广处，直径 16 英寸的树，最低（「良好」）TPZ 半径约为', 'Jejari TPZ minimum (“baik”) NC State untuk pokok berdiameter 16 in ialah kira-kira'),
      [T('20 ft (1.25 ft per inch)', '20 英尺（每英寸 1.25 英尺）', '20 kaki (1.25 kaki setiap inci)'), T('5 ft', '5 英尺', '5 kaki'), T('100 ft', '100 英尺', '100 kaki'), T('the trunk radius only', '只有树干半径', 'jejari batang sahaja')], 0,
      T('1.25 × 16 = 20 ft; 1.5 ft/in (“better”) gives 24 ft and 2.5 ft/in (“best”) 40 ft.', '1.25 × 16 = 20 英尺；每英寸 1.5 英尺（「较好」）为 24 英尺，2.5 英尺（「最佳」）为 40 英尺。', '1.25 × 16 = 20 kaki; 1.5 kaki/in (“lebih baik”) 24 kaki dan 2.5 kaki/in (“terbaik”) 40 kaki.'), [221, 'ncsuTPZ']],
  ],
};
