const T = (en, zh, ms) => ({ en, zh, ms });

/* Pages 99–110 were blank in the scan used for this release. Notes citing
   them follow the Guide's index entries and workbook prompts and are
   flagged “verify” in the app. */
export default {
  n: 7,
  objectives: [
    T('Compare nursery stock types and how to handle them.', '比较各类苗木及其处理方式。', 'Membandingkan jenis stok semaian dan cara mengendalikannya.'),
    T('Describe correct planting and transplanting procedures.', '描述正确的种植与移植程序。', 'Menghuraikan prosedur penanaman dan pemindahan yang betul.'),
    T('Explain early care: watering, mulching, staking and pruning at planting.', '说明早期养护：浇水、覆盖、立桩及种植时修剪。', 'Menerangkan penjagaan awal: penyiraman, sungkupan, pancang dan cantasan semasa menanam.'),
  ],
  sections: [
    { id: 'select', h: T('Start with the right plant', '从正确的植株开始', 'Mulakan dengan tumbuhan yang betul'), b: [
      ['p', T('No planting technique will save a tree that is poorly suited to its site. Selecting a species that meets the site’s requirements is one of the most important factors in survival and long-term performance.',
        '种植技术再好，也救不了与场地不相适的树。选择符合场地条件的树种，是影响成活与长期表现最重要的因素之一。',
        'Tiada teknik penanaman yang dapat menyelamatkan pokok yang tidak sesuai dengan tapaknya. Memilih spesies yang memenuhi keperluan tapak ialah antara faktor terpenting untuk kemandirian dan prestasi jangka panjang.'), [97]],
      ['list', [
        T('Inspect roots of bare-root, containerized and container-grown stock: alive, healthy and **not circling the stem**.', '检查裸根苗、临时上盆苗和容器苗的根：要活的、健康的、**没有绕茎盘绕**。', 'Periksa akar stok akar terdedah, dalam bekas dan ditanam dalam bekas: hidup, sihat dan **tidak melingkari batang**.'),
        T('Find the **trunk flare** and make sure it is not buried in the root ball.', '找到**根颈扩展部**，确认它没有被埋在土球里。', 'Cari **pangkal akar** dan pastikan ia tidak tertanam dalam bola akar.'),
        T('Choose good branch structure; trunks are often wrapped to prevent damage in transport.', '选择枝条结构良好的苗木；运输时常会包裹树干以防受伤。', 'Pilih struktur dahan yang baik; batang sering dibalut untuk mengelakkan kerosakan semasa pengangkutan.'),
      ], [97]],
      ['p', T('**Bare-root** trees are planted while dormant. If they cannot be planted at once, store temperate bare-root stock cold, 32–40°F (0–5°C), with moist packing around the roots. Some, held in coolers since autumn digging, need **“sweating”** to break dormancy (e.g., hackberry, birch, honeylocust, sugar maple, most oaks). Not all **containerized** trees are **container-grown**: recently potted stock may not yet have an established root system.',
        '**裸根苗**在休眠期种植。若不能立即种植，温带裸根苗应冷藏于 32–40°F（0–5°C），根部用湿润材料包裹。有些秋天挖起后一直存放在冷库的苗木需要**「催芽」（sweating）**来打破休眠（如朴树、桦木、美国皂荚、糖枫和多数栎树）。**临时上盆**的苗木不一定是**容器培育**的：刚上盆的苗可能还没有形成根系。',
        'Pokok **akar terdedah** ditanam semasa dorman. Jika tidak dapat ditanam segera, simpan stok sejuk pada 32–40°F (0–5°C), dengan bahan pembungkus lembap di sekeliling akar. Sesetengahnya, yang disimpan dalam bilik sejuk sejak digali pada musim luruh, perlu **“diperam”** untuk memecahkan dormansi (cth. hackberry, birch, honeylocust, sugar maple, kebanyakan oak). Tidak semua pokok **dalam bekas** adalah **ditanam dalam bekas**: stok yang baru dipasukan mungkin belum mempunyai sistem akar yang mantap.'), [98]],
    ] },
    { id: 'planting', h: T('Planting', '种植', 'Penanaman'), b: [
      ['p', T('**Do not dig the hole so deep that loose backfill is needed to raise the tree** to the right height; loose soil settles and the tree sinks. Firm the backfill around the roots to remove air pockets, but do not compact it.',
        '**种植穴不要挖得太深，以致需要用松土把树垫高**；松土会沉降，树也随之下沉。回填土要压实到没有气穴，但不要夯实。',
        '**Jangan gali lubang terlalu dalam sehingga tanah timbus longgar diperlukan untuk menaikkan pokok**; tanah longgar mendap dan pokok tenggelam. Padatkan tanah timbus di sekeliling akar untuk membuang poket udara, tetapi jangan mampatkan.'), [98]],
      ['list', [
        T('Dig the hole **wide and shallow**: about two to three times the root-ball width at the surface, sides sloping to the base of the ball.', '种植穴要**宽而浅**：地表处宽约为土球的两到三倍，四壁向下斜到土球底部的宽度。', 'Gali lubang **lebar dan cetek**: kira-kira dua hingga tiga kali lebar bola akar di permukaan, sisi condong ke dasar bola.'),
        T('The hole should never be deeper than the root ball; set the trunk flare at or slightly above grade, a little higher in heavy clay.', '种植穴绝不能比土球深；根颈扩展部要与地面齐平或略高，黏重土中再高一点。', 'Lubang tidak boleh lebih dalam daripada bola akar; letakkan pangkal akar pada atau sedikit di atas paras tanah, lebih tinggi sedikit dalam tanah liat berat.'),
        T('Amending the backfill is **no longer recommended**: research shows amendments generally do not help establishment.', '**已不再建议**在回填土中加入改良材料：研究显示改良材料一般无助于定植。', 'Meminda tanah timbus **tidak lagi disyorkan**: kajian menunjukkan pindaan biasanya tidak membantu penubuhan.'),
        T('Remove at least the upper part of burlap, twine and wire baskets that could girdle roots or trunk.', '至少移除可能环勒根或树干的麻布、绳子和铁丝笼的上部。', 'Buang sekurang-kurangnya bahagian atas guni, tali dan bakul dawai yang boleh menjerut akar atau batang.'),
      ], [100, 101, 112]],
      ['fig', 'plant'],
    ] },
    { id: 'transplant', h: T('Transplanting', '移植', 'Pemindahan'), b: [
      ['p', T('Digging a tree removes a large share of its absorbing roots, so root-ball size matters: nursery standards (ANSI Z60.1) set minimum root-ball sizes by trunk caliper. In temperate climates, transplanting is usually best when roots can grow and the top is not demanding water. New roots grow best in warm soil with adequate moisture.',
        '挖树会切掉大部分吸收根，所以土球大小很重要：苗木标准（ANSI Z60.1）按树干胸径规定了土球的最小尺寸。在温带地区，最好在根能生长、而地上部需水不大时移植。新根在温暖且水分充足的土壤中长得最好。',
        'Menggali pokok membuang sebahagian besar akar penyerapnya, jadi saiz bola akar penting: piawaian semaian (ANSI Z60.1) menetapkan saiz minimum bola akar mengikut kaliper batang. Di iklim sederhana, pemindahan biasanya terbaik apabila akar boleh tumbuh dan bahagian atas tidak banyak memerlukan air. Akar baharu tumbuh terbaik dalam tanah hangat dengan kelembapan mencukupi.'), [103, 106, 111]],
      ['p', T('Palms are generally easy to transplant because their adventitious roots regrow readily from the root initiation zone. But planting palms at different depths to even out their heights can kill the deeply planted ones.',
        '棕榈的不定根容易从根原基区重新长出，所以一般容易移植。但为了让高度一致而把棕榈种在不同深度，可能会让种得太深的植株死亡。',
        'Palma biasanya mudah dipindahkan kerana akar adventitiusnya mudah tumbuh semula dari zon permulaan akar. Tetapi menanam palma pada kedalaman berbeza untuk menyamakan tinggi boleh membunuh yang ditanam terlalu dalam.'), [15, 105, 113]],
    ] },
    { id: 'care', h: T('Early care', '早期养护', 'Penjagaan awal'), b: [
      ['key', T('Proper **watering** is the most important factor in the survival of a newly planted tree; but roots can also suffocate if they get too much water.', '正确**浇水**是新植树成活最重要的因素；但水太多也会让根窒息。', '**Penyiraman** yang betul ialah faktor terpenting untuk kemandirian pokok baharu ditanam; tetapi akar juga boleh lemas jika terlalu banyak air.'), [107, 112]],
      ['list', [
        T('**Mulch** a wide area a few inches deep, kept back from the trunk.', '大范围铺几英寸厚的**覆盖物**，不要贴着树干。', '**Sungkup** kawasan luas beberapa inci dalam, dijauhkan dari batang.'),
        T('**Staking is not always necessary.** If used, attach with broad, smooth, flexible material, allow some movement, and remove it once the tree can stand alone; rigid or long staking reduces trunk taper and can girdle.', '**立桩并非总是必要。**如需立桩，要用宽、平滑、有弹性的材料固定，容许树干稍微摆动，树能自立后就拆除；太紧或太久的支撑会减少树干尖削度，还可能环勒树干。', '**Pancang tidak selalu perlu.** Jika digunakan, ikat dengan bahan lebar, licin dan fleksibel, biarkan sedikit pergerakan, dan tanggalkan apabila pokok boleh berdiri sendiri; pancang yang tegar atau lama mengurangkan tirus batang dan boleh menjerut.'),
        T('At planting, prune only dead, broken, damaged or structurally weak branches. Removing a third of the crown to “balance” root loss has not proven beneficial.', '种植时只修剪枯死、折断、受损或结构不良的枝条。剪掉三分之一树冠来「平衡」根损失，并没有被证明有益。', 'Semasa menanam, cantas hanya dahan mati, patah, rosak atau lemah strukturnya. Membuang satu pertiga silara untuk “mengimbangi” kehilangan akar tidak terbukti bermanfaat.'),
        T('If fertilizer is used at planting, choose a slow-release type to avoid salt build-up.', '若种植时施肥，应选缓释型，避免盐分累积。', 'Jika baja digunakan semasa menanam, pilih jenis pelepasan perlahan untuk mengelakkan pengumpulan garam.'),
      ], [107, 108, 109, 110, 112]],
    ] },
  ],
  terms: [
    [T('Bare root', '裸根苗', 'Akar terdedah'), T('Nursery stock sold with no soil around the roots; planted while dormant.', '根部不带土出售的苗木，于休眠期种植。', 'Stok semaian dijual tanpa tanah di akar; ditanam semasa dorman.'), [98]],
    [T('Balled and burlapped (B&B)', '土球包麻布苗（B&B）', 'Bola akar berbalut guni (B&B)'), T('Tree dug with a soil ball wrapped in burlap.', '连土球挖起、用麻布包裹的苗木。', 'Pokok digali dengan bola tanah berbalut guni.'), [96, 98]],
    [T('Container-grown', '容器培育苗', 'Ditanam dalam bekas'), T('Grown in its container long enough to have an established root system.', '在容器中生长够久、已形成根系的苗木。', 'Ditanam dalam bekas cukup lama untuk mempunyai sistem akar yang mantap.'), [98]],
    [T('Sweating', '催芽', 'Pemeraman'), T('Pre-planting treatment that breaks dormancy in some cold-stored bare-root trees.', '打破某些冷藏裸根苗休眠的种前处理。', 'Rawatan sebelum tanam yang memecahkan dormansi sesetengah pokok akar terdedah yang disimpan sejuk.'), [98]],
    [T('Caliper', '苗木干径', 'Kaliper'), T('Trunk diameter of nursery stock, used to size root balls.', '苗木的树干直径，用以决定土球大小。', 'Diameter batang stok semaian, digunakan untuk menentukan saiz bola akar.'), [103]],
    [T('Transplant shock', '移植休克', 'Kejutan pemindahan'), T('Stress after transplanting, largely from root loss.', '移植后的胁迫，主要因根损失造成。', 'Tekanan selepas pemindahan, sebahagian besarnya akibat kehilangan akar.'), [106]],
    [T('Staking / guying', '立桩/拉线', 'Pancang / tali sauh'), T('Temporary support for a newly planted tree; not always needed.', '新植树的临时支撑，并非总是需要。', 'Sokongan sementara untuk pokok baharu ditanam; tidak selalu diperlukan.'), [107, 108, 109]],
    [T('Girdling', '环勒', 'Jerutan'), T('Constriction of trunk or roots, e.g., by ties, wire or circling roots.', '树干或根被勒住，例如被绑带、铁丝或盘绕根勒住。', 'Penyempitan batang atau akar, cth. oleh tali, dawai atau akar melingkar.'), [109]],
  ],
  quiz: [
    [T('A planting hole should generally be', '种植穴一般应该', 'Lubang tanaman biasanya patut'),
      [T('wide and no deeper than the root ball', '宽，且不比土球深', 'lebar dan tidak lebih dalam daripada bola akar'), T('narrow and deep', '窄而深', 'sempit dan dalam'), T('deep with gravel in the bottom', '深，底部铺碎石', 'dalam dengan kerikil di dasar'), T('twice as deep as the root ball', '土球深度的两倍', 'dua kali dalam bola akar')], 0,
      T('Loose backfill under the ball settles and sinks the tree.', '土球下的松土会沉降，使树下沉。', 'Tanah timbus longgar di bawah bola mendap dan menenggelamkan pokok.'), [98, 100]],
    [T('Amending the backfill with organic matter is', '在回填土中加入有机改良材料', 'Meminda tanah timbus dengan bahan organik'),
      [T('no longer recommended', '已不再建议', 'tidak lagi disyorkan'), T('always required', '一定要做', 'sentiasa diwajibkan'), T('required only for palms', '只有棕榈需要', 'hanya diperlukan untuk palma'), T('the best way to stop transplant shock', '防止移植休克的最好方法', 'cara terbaik mencegah kejutan pemindahan')], 0,
      T('Research has shown amendments generally do not help establishment.', '研究显示改良材料一般无助于定植。', 'Kajian menunjukkan pindaan biasanya tidak membantu penubuhan.'), [112]],
    [T('Staking a newly planted tree is', '新植树立桩', 'Memancang pokok baharu ditanam'),
      [T('not always required or necessary', '并非总是需要', 'tidak selalu diperlukan'), T('required for all trees', '所有树都需要', 'diwajibkan untuk semua pokok'), T('only for bare-root trees', '只用于裸根苗', 'hanya untuk pokok akar terdedah'), T('meant to keep the trunk perfectly still', '是为了让树干完全不动', 'untuk memastikan batang langsung tidak bergerak')], 0,
      T('Some movement builds trunk taper; remove stakes once the tree can stand.', '适度摆动能增加树干尖削度；树能自立就拆除支撑。', 'Sedikit pergerakan membina tirus batang; tanggalkan pancang apabila pokok boleh berdiri.'), [107, 112]],
    [T('The most important reason to prune at transplanting is to', '移植时修剪最主要的原因是', 'Sebab utama mencantas semasa pemindahan ialah'),
      [T('remove structurally weak or damaged branches', '去除结构不良或受损的枝条', 'membuang dahan yang lemah strukturnya atau rosak'), T('compensate for root loss', '弥补根的损失', 'mengimbangi kehilangan akar'), T('invigorate the tree', '让树更有活力', 'menyegarkan pokok'), T('reduce growth at the tips', '减少梢端生长', 'mengurangkan tumbesaran di hujung')], 0,
      T('Heavy pruning to “balance” root loss has not proven beneficial.', '大量修剪来「平衡」根损失并未被证明有益。', 'Cantasan berat untuk “mengimbangi” kehilangan akar tidak terbukti bermanfaat.'), [12, 110, 112]],
    [T('How should bare-root temperate trees be stored if they cannot be planted right away?', '温带裸根苗若不能立即种植，应如何存放？', 'Bagaimana pokok akar terdedah patut disimpan jika tidak dapat ditanam segera?'),
      [T('Cold (32–40°F / 0–5°C) with moist packing around roots', '冷藏（32–40°F／0–5°C），根部用湿润材料包裹', 'Sejuk (32–40°F / 0–5°C) dengan pembungkus lembap di akar'), T('In full sun to warm the roots', '放在全日照下让根变暖', 'Di bawah matahari penuh untuk memanaskan akar'), T('Roots exposed to air to harden them', '让根暴露在空气中以锻炼', 'Akar terdedah kepada udara untuk mengeraskannya'), T('Submerged in fertilizer solution', '泡在肥料溶液里', 'Direndam dalam larutan baja')], 0,
      T('Exposure to air dries and kills roots.', '暴露在空气中会让根干死。', 'Pendedahan kepada udara mengeringkan dan membunuh akar.'), [98]],
    [T('Planting a row of palms at different depths so their tops line up', '为了让树顶齐平而把一排棕榈种在不同深度', 'Menanam sebaris palma pada kedalaman berbeza supaya puncaknya sama'),
      [T('can kill the deeply planted palms', '可能让种得深的棕榈死亡', 'boleh membunuh palma yang ditanam dalam'), T('is recommended in sandy soil', '在砂土中值得推荐', 'disyorkan dalam tanah berpasir'), T('is harmless because palms root deeply', '无害，因为棕榈根很深', 'tidak berbahaya kerana palma berakar dalam'), T('makes all palms grow faster', '能让所有棕榈长得更快', 'membuatkan semua palma tumbuh lebih cepat')], 0,
      T('Planting depth matters for palms as for other trees.', '种植深度对棕榈和其他树一样重要。', 'Kedalaman tanam penting untuk palma seperti pokok lain.'), [105, 113]],
  ],
};
