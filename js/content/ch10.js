const T = (en, zh, ms) => ({ en, zh, ms });

/* Pages 151–157 were blank in the scan; the general diagnosis principles
   follow the index (signs vs. symptoms 153–154, pattern of abnormality
   155–156) and are flagged “verify”. */
export default {
  n: 10,
  objectives: [
    T('Follow a systematic process to diagnose tree problems.', '用系统化流程诊断树木问题。', 'Mengikut proses sistematik untuk mendiagnosis masalah pokok.'),
    T('Tell abiotic (non-living) from biotic (living) causes using patterns, signs and symptoms.', '利用分布模式、病征与病状分辨非生物与生物性病因。', 'Membezakan punca abiotik (bukan hidup) dan biotik (hidup) menggunakan corak, tanda dan simptom.'),
    T('Describe common abiotic disorders, pests and diseases, and how to send samples to a lab.', '描述常见的非生物病害、虫害与病害，以及如何送样到实验室。', 'Menghuraikan gangguan abiotik, perosak dan penyakit biasa, serta cara menghantar sampel ke makmal.'),
  ],
  sections: [
    { id: 'principles', h: T('Diagnosing systematically', '系统化诊断', 'Diagnosis secara sistematik'), b: [
      ['list', [
        T('**Identify the plant** and know what is normal for it.', '**识别植物**，了解它正常的样子。', '**Kenal pasti tumbuhan** dan ketahui apa yang normal baginya.'),
        T('Separate **symptoms** (the plant’s response, e.g., wilting, leaf spots) from **signs** (evidence of the agent itself: insects, frass, fruiting bodies).', '区分**病状**（植物的反应，如萎蔫、叶斑）与**病征**（病原本身的证据：昆虫、虫粪、子实体）。', 'Asingkan **simptom** (tindak balas tumbuhan, cth. layu, bintik daun) daripada **tanda** (bukti agen itu sendiri: serangga, najis, jasad berbuah).'),
        T('Look for the **pattern**: damage on many species in a uniform band or on one side suggests an **abiotic** cause; damage on one species, scattered and spreading over time, suggests a **biotic** cause.', '观察**分布模式**：多种植物均匀成片或只在一侧受害，多为**非生物性**原因；只有单一树种零星受害、并随时间扩散，多为**生物性**原因。', 'Cari **corak**: kerosakan pada banyak spesies dalam jalur seragam atau di satu sisi menunjukkan punca **abiotik**; kerosakan pada satu spesies, bertaburan dan merebak dari masa ke masa, menunjukkan punca **biotik**.'),
        T('Gather **site history** and examine the whole plant, **including the roots and root collar**: a common mistake is to study the crown and trunk and overlook the roots.', '收集**场地历史**并检查整株植物，**包括根和根颈**：常见的错误是只看树冠和树干，忽略了根。', 'Kumpul **sejarah tapak** dan periksa seluruh tumbuhan, **termasuk akar dan kolar akar**: kesilapan biasa ialah mengkaji silara dan batang tetapi terlepas pandang akar.'),
      ], [152, 153, 154, 155, 156, 'psuDiag']],
      ['key', T('Penn State Extension notes that **a majority of plant problems diagnosed are abiotic**, often “wrong plant, wrong place” or poor planting. If more than one species is affected, suspect an abiotic cause such as weather. Trace a dying branch back to where it turns healthy: the boundary is where a pest or pathogen is most likely found. Send samples in a plastic bag with a dry paper towel.', '宾州州立大学推广处指出：**大多数经诊断的植物问题属于非生物性**，常是「种错地方」或种植不良。若不止一种植物受害，应怀疑天气等非生物原因。沿着垂死枝条往回找到健康的部位：病健交界处最可能找到害虫或病原。送样时用塑胶袋装、放一张干纸巾。', 'Perkhidmatan Lanjutan Penn State menyatakan **kebanyakan masalah tumbuhan yang didiagnosis adalah abiotik**, sering “tumbuhan salah di tempat salah” atau penanaman yang lemah. Jika lebih daripada satu spesies terjejas, syak punca abiotik seperti cuaca. Jejak dahan yang mati ke tempat ia menjadi sihat: sempadan itulah tempat perosak atau patogen paling mungkin ditemui. Hantar sampel dalam beg plastik dengan tuala kertas kering.'), [155, 156, 171, 'psuDiag']],
      ['fig', 'diag'],
      ['p', T('Most trees in decline suffer a **complex of problems**. Primary stresses (often abiotic) weaken a tree; secondary agents such as bark beetles may then kill it. Trees can take a long time to react to the primary stress, and decline is not always irreversible.',
        '大多数衰退的树都承受着**多重问题**。原发胁迫（常为非生物性）削弱树势，继而小蠹等次生因子可能致其死亡。树对原发胁迫的反应可能很慢，而衰退并非总是不可逆。',
        'Kebanyakan pokok yang merosot mengalami **gabungan masalah**. Tekanan utama (selalunya abiotik) melemahkan pokok; agen sekunder seperti kumbang kulit kemudian boleh membunuhnya. Pokok mungkin mengambil masa lama untuk bertindak balas terhadap tekanan utama, dan kemerosotan tidak semestinya kekal.'), [159]],
    ] },
    { id: 'abiotic', h: T('Abiotic disorders', '非生物性病害', 'Gangguan abiotik'), b: [
      ['list', [
        T('A transplant that declines or dies in the **first year** most likely had too little or too much water, often linked to planting depth, compaction or poor species choice.', '移植后**第一年**就衰退或死亡，最可能是水太少或太多，常与种植深度、土壤压实或选种不当有关。', 'Pokok pindahan yang merosot atau mati pada **tahun pertama** kemungkinan besar kekurangan atau kelebihan air, sering berkait dengan kedalaman tanam, pemadatan atau pilihan spesies yang lemah.'),
        T('Iron and manganese deficiencies are often caused by **high pH** tying elements up; changing soil pH is not always practical.', '缺铁、缺锰常因**高 pH** 把元素固定所致；改变土壤 pH 并不总是可行。', 'Kekurangan besi dan mangan sering disebabkan **pH tinggi** mengikat unsur; menukar pH tanah tidak selalu praktikal.'),
        T('**Frost cracks** form in thin-barked trees; **sunscald** usually appears on the south or southwest side (north in the Southern Hemisphere) from rapid temperature change.', '**冻裂**多见于树皮薄的树；**日灼**通常出现在南面或西南面（南半球为北面），由温度急剧变化造成。', '**Rekahan fros** berlaku pada pokok berkulit nipis; **selaran matahari** biasanya di sisi selatan atau barat daya (utara di Hemisfera Selatan) akibat perubahan suhu mendadak.'),
        T('**Herbicides** are the most frequent chemical culprits. Growth-regulator types (e.g., 2,4-D, dicamba) can harm trees; spray only on cool, calm days, follow the label and never use the same sprayer for herbicides and other products.', '**除草剂**是最常见的化学元凶。生长调节型除草剂（如 2,4-D、麦草畏）会伤害树木；只在凉爽无风的日子喷施，遵守标签说明，绝不可用同一台喷雾器喷除草剂和其他药剂。', '**Racun rumpai** ialah punca kimia paling kerap. Jenis pengawal atur pertumbuhan (cth. 2,4-D, dicamba) boleh merosakkan pokok; sembur hanya pada hari sejuk dan tenang, ikut label dan jangan guna penyembur yang sama untuk racun rumpai dan produk lain.'),
        T('Air pollution shows mostly on foliage (stippling, spots). Competition for sunlight is the most common competition between trees.', '空气污染的症状多出现在叶片上（斑点、斑块）。争夺阳光是树木之间最常见的竞争。', 'Pencemaran udara kebanyakannya kelihatan pada daun (bintik-bintik). Persaingan untuk cahaya matahari ialah persaingan paling biasa antara pokok.'),
        T('Trees planted too deeply are more prone to **stem-girdling roots**, which restrict the phloem; they are often found only when they are too large to remove safely.', '种得太深的树更容易长出**环勒茎干的根**，会压迫韧皮部；往往等到它太粗、无法安全移除时才被发现。', 'Pokok yang ditanam terlalu dalam lebih cenderung mendapat **akar menjerut batang**, yang menyekat floem; ia sering ditemui hanya apabila terlalu besar untuk dibuang dengan selamat.'),
      ], [160, 161, 162, 163, 164, 165]],
    ] },
    { id: 'biotic', h: T('Biotic disorders', '生物性病害', 'Gangguan biotik'), b: [
      ['p', T('Most species are susceptible to at least one pest or pathogen, but not every biotic agent is a serious threat. Agents leave **signs**: eggs, excrement, silk, wax or fruiting bodies.',
        '大多数树种至少会受一种害虫或病原侵害，但并非所有生物因子都构成严重威胁。它们会留下**病征**：卵、排泄物、丝、蜡或子实体。',
        'Kebanyakan spesies terdedah kepada sekurang-kurangnya satu perosak atau patogen, tetapi bukan semua agen biotik ancaman serius. Agen meninggalkan **tanda**: telur, najis, sutera, lilin atau jasad berbuah.'), [165]],
      ['list', [
        T('**Borers** cause thin crowns and decline. Most sap- and leaf-feeders do not kill trees outright. Aphids, soft scales and mealybugs excrete **honeydew**, on which harmless **sooty mold** grows. Some insects are **vectors** of pathogens.', '**蛀干害虫**导致树冠稀疏与衰退。多数吸汁和食叶昆虫不会直接杀死树。蚜虫、软蚧和粉蚧会分泌**蜜露**，上面会长出无害的**煤污病菌**。有些昆虫是病原的**传播媒介**。', '**Pengorek** menyebabkan silara nipis dan kemerosotan. Kebanyakan pemakan sap dan daun tidak membunuh pokok secara langsung. Afid, koya lembut dan bena tepung mengeluarkan **embun madu**, tempat **kulapuk jelaga** yang tidak berbahaya tumbuh. Sesetengah serangga ialah **vektor** patogen.'),
        T('Not all **mites** are harmful (maple bladder gall is mostly cosmetic). **Nematodes** mainly attack roots; some help decomposition. Woodpecker and sapsucker damage rarely injures trees significantly.', '并非所有**螨类**都有害（枫树囊瘿多半只影响外观）。**线虫**主要危害根部；有些有助于分解。啄木鸟与吸汁啄木鸟的伤害通常不严重。', 'Bukan semua **hama** berbahaya (gal pundi maple kebanyakannya kosmetik). **Nematod** terutamanya menyerang akar; sesetengahnya membantu penguraian. Kerosakan burung belatuk jarang mencederakan pokok dengan ketara.'),
        T('Disease needs three things — the **disease triangle**: a susceptible host, the pathogen, and a favorable environment. Most pathogens are host specific.', '病害发生需要三个条件，即**病害三角**：感病寄主、病原，以及适宜的环境。多数病原具有寄主专一性。', 'Penyakit memerlukan tiga perkara — **segi tiga penyakit**: perumah yang rentan, patogen dan persekitaran yang sesuai. Kebanyakan patogen khusus perumah.'),
        T('Foliar diseases seldom matter unless defoliation repeats for several years. **Vascular wilts** (e.g., Verticillium, Dutch elm disease, spread by beetles and root grafts) are the hardest to manage and are essentially impossible to eliminate once infected. Some rusts need **alternate hosts** (cedar-apple rust).', '叶部病害除非连续数年落叶，否则影响不大。**维管束萎蔫病**（如黄萎病、经甲虫与根部嫁接传播的荷兰榆树病）最难管理，一旦感染几乎无法根除。有些锈病需要**转主寄主**（如雪松－苹果锈病）。', 'Penyakit daun jarang penting melainkan keguguran daun berulang beberapa tahun. **Layu vaskular** (cth. Verticillium, penyakit elm Belanda, disebar oleh kumbang dan cantuman akar) paling sukar diurus dan hampir mustahil dihapuskan setelah dijangkiti. Sesetengah karat memerlukan **perumah ganti** (karat cedar-epal).'),
        T('**Fungi** cause most plant diseases; bacterial infections often look water-soaked and smell foul. Most fungicides work best to **prevent** disease, not cure it.', '**真菌**造成大部分植物病害；细菌感染常呈水渍状并有恶臭。多数杀菌剂最适合用于**预防**而非治疗。', '**Kulat** menyebabkan kebanyakan penyakit tumbuhan; jangkitan bakteria sering kelihatan berair dan berbau busuk. Kebanyakan racun kulat paling berkesan untuk **mencegah** penyakit, bukan menyembuhkannya.'),
      ], [166, 167, 168, 169, 170]],
      ['p', T('**Exotic (invasive) pests** can devastate native trees that have no resistance and no natural enemies. For lab diagnosis, send freshly cut samples sealed in plastic bags (mushrooms and fruit in paper), include the interface between diseased and healthy tissue, and above all a detailed description of the problem, host and site.',
        '**外来（入侵）害虫**可能重创缺乏抗性和天敌的本地树木。送实验室诊断时，样本要新鲜剪下、装在密封塑胶袋里（蘑菇和果实用纸袋），要包含病健交界的组织，最重要的是附上问题、寄主与场地的详细描述。',
        '**Perosak eksotik (invasif)** boleh memusnahkan pokok asli yang tiada ketahanan dan musuh semula jadi. Untuk diagnosis makmal, hantar sampel baru dipotong dalam beg plastik bertutup (cendawan dan buah dalam kertas), sertakan sempadan tisu berpenyakit dan sihat, dan paling penting huraian terperinci masalah, perumah dan tapak.'), [170, 171]],
    ] },
  ],
  terms: [
    [T('Abiotic disorder', '非生物性病害', 'Gangguan abiotik'), T('Problem caused by non-living factors (weather, soil, chemicals, injury).', '由非生物因素（天气、土壤、化学品、损伤）造成的问题。', 'Masalah disebabkan faktor bukan hidup (cuaca, tanah, bahan kimia, kecederaan).'), [153, 159]],
    [T('Biotic disorder', '生物性病害', 'Gangguan biotik'), T('Problem caused by living organisms (insects, mites, pathogens, animals).', '由生物（昆虫、螨、病原、动物）造成的问题。', 'Masalah disebabkan organisma hidup (serangga, hama, patogen, haiwan).'), [153, 165]],
    [T('Symptom', '病状', 'Simptom'), T('The plant’s visible response to a problem.', '植物对问题的可见反应。', 'Tindak balas tumbuhan yang kelihatan terhadap masalah.'), [153, 154]],
    [T('Sign', '病征', 'Tanda'), T('Physical evidence of the causal agent itself.', '致病因子本身的实体证据。', 'Bukti fizikal agen penyebab itu sendiri.'), [153, 154, 165]],
    [T('Sunscald', '日灼', 'Selaran matahari'), T('Bark injury on the sunny side from rapid temperature change.', '因温度急剧变化，向阳面树皮受伤。', 'Kecederaan kulit di sisi bermatahari akibat perubahan suhu mendadak.'), [162]],
    [T('Stem-girdling root', '环勒茎根', 'Akar menjerut batang'), T('Root that wraps around the trunk base, constricting the phloem.', '缠绕树干基部、压迫韧皮部的根。', 'Akar yang membelit pangkal batang, menyekat floem.'), [164, 165]],
    [T('Honeydew', '蜜露', 'Embun madu'), T('Sugary excrement of sucking insects; supports sooty mold.', '吸汁昆虫排出的含糖排泄物，煤污病菌会在上面生长。', 'Najis bergula serangga penghisap; menyokong kulapuk jelaga.'), [166]],
    [T('Vector', '传播媒介', 'Vektor'), T('Organism that carries a pathogen to a host.', '把病原带到寄主的生物。', 'Organisma yang membawa patogen ke perumah.'), [166]],
    [T('Disease triangle', '病害三角', 'Segi tiga penyakit'), T('Susceptible host + pathogen + favorable environment.', '感病寄主 + 病原 + 适宜环境。', 'Perumah rentan + patogen + persekitaran sesuai.'), [168]],
    [T('Vascular wilt', '维管束萎蔫病', 'Layu vaskular'), T('Disease of the water-conducting tissue; very hard to control.', '侵害输水组织的病害，非常难以控制。', 'Penyakit tisu pengalir air; sangat sukar dikawal.'), [168, 169]],
    [T('Alternate host', '转主寄主', 'Perumah ganti'), T('Second host some pathogens need to complete their life cycle.', '某些病原完成生活史所需的第二种寄主。', 'Perumah kedua yang diperlukan sesetengah patogen untuk melengkapkan kitaran hidup.'), [169]],
  ],
  quiz: [
    [T('Damage on many different species in a uniform band along a road most likely has', '沿道路一带、多种植物均匀受害，最可能是', 'Kerosakan pada banyak spesies dalam jalur seragam sepanjang jalan kemungkinan besar mempunyai'),
      [T('an abiotic cause', '非生物性原因', 'punca abiotik'), T('a host-specific pathogen', '寄主专一的病原', 'patogen khusus perumah'), T('a single insect species', '单一种昆虫', 'satu spesies serangga'), T('a vascular wilt', '维管束萎蔫病', 'layu vaskular')], 0,
      T('Uniform damage across species points to a non-living factor such as salt or chemicals.', '跨物种的均匀受害指向盐分、化学品等非生物因素。', 'Kerosakan seragam merentas spesies menunjukkan faktor bukan hidup seperti garam atau bahan kimia.'), [155, 156]],
    [T('A newly transplanted tree declines in its first year. The most likely cause is', '新移植的树在第一年就衰退，最可能的原因是', 'Pokok baharu dipindahkan merosot pada tahun pertama. Punca paling mungkin ialah'),
      [T('too little or too much water', '水太少或太多', 'terlalu sedikit atau terlalu banyak air'), T('a vascular wilt', '维管束萎蔫病', 'layu vaskular'), T('lightning', '雷击', 'kilat'), T('air pollution', '空气污染', 'pencemaran udara')], 0,
      T('Often linked to planting depth, compaction or poor species choice.', '常与种植深度、土壤压实或选种不当有关。', 'Sering berkait dengan kedalaman tanam, pemadatan atau pilihan spesies.'), [160]],
    [T('Sooty mold on leaves usually indicates', '叶片上的煤污病通常表示', 'Kulapuk jelaga pada daun biasanya menunjukkan'),
      [T('sucking insects producing honeydew', '有分泌蜜露的吸汁昆虫', 'serangga penghisap yang menghasilkan embun madu'), T('a root rot', '根腐病', 'reput akar'), T('herbicide drift', '除草剂飘移', 'hanyutan racun rumpai'), T('frost injury', '冻害', 'kecederaan fros')], 0,
      T('The mold grows on the honeydew and is not itself a pathogen of the tree.', '煤污菌长在蜜露上，本身并不侵害树木。', 'Kulapuk tumbuh pada embun madu dan bukan patogen pokok.'), [166]],
    [T('The disease triangle consists of', '病害三角由什么组成？', 'Segi tiga penyakit terdiri daripada'),
      [T('susceptible host, pathogen and favorable environment', '感病寄主、病原、适宜环境', 'perumah rentan, patogen dan persekitaran sesuai'), T('water, light and nutrients', '水、光、养分', 'air, cahaya dan nutrien'), T('insect, mite and nematode', '昆虫、螨、线虫', 'serangga, hama dan nematod'), T('signs, symptoms and samples', '病征、病状、样本', 'tanda, simptom dan sampel')], 0,
      T('Remove any side and disease cannot develop.', '缺少任何一边，病害就无法发生。', 'Buang mana-mana sisi dan penyakit tidak dapat berkembang.'), [168]],
    [T('Most fungicides are best used to', '多数杀菌剂最适合用来', 'Kebanyakan racun kulat paling baik digunakan untuk'),
      [T('prevent disease establishment', '预防病害发生', 'mencegah penyakit bertapak'), T('cure existing vascular wilts', '治愈已发生的维管束萎蔫病', 'menyembuhkan layu vaskular sedia ada'), T('kill insects', '杀虫', 'membunuh serangga'), T('fertilize the tree', '给树施肥', 'membaja pokok')], 0,
      T('Once disease is established, fungicides have limited effect.', '病害一旦发生，杀菌剂效果有限。', 'Setelah penyakit bertapak, racun kulat kurang berkesan.'), [170]],
    [T('A sample sent to a lab to isolate a pathogen should include', '送实验室分离病原的样本应包括', 'Sampel dihantar ke makmal untuk mengasingkan patogen patut mengandungi'),
      [T('the interface between diseased and healthy tissue', '病健交界处的组织', 'sempadan antara tisu berpenyakit dan sihat'), T('only completely dead wood', '只有完全枯死的木材', 'hanya kayu mati sepenuhnya'), T('only healthy leaves', '只有健康叶片', 'hanya daun sihat'), T('soil from another site', '别处的土壤', 'tanah dari tapak lain')], 0,
      T('Plus a detailed description of the problem, host and site.', '另附问题、寄主与场地的详细描述。', 'Serta huraian terperinci masalah, perumah dan tapak.'), [171]],
    [T('Sunscald on a Northern Hemisphere trunk typically appears on the', '北半球树干上的日灼通常出现在', 'Selaran matahari pada batang di Hemisfera Utara biasanya muncul di'),
      [T('south or southwest side', '南面或西南面', 'sisi selatan atau barat daya'), T('north side', '北面', 'sisi utara'), T('roots', '根部', 'akar'), T('leaf undersides', '叶背', 'bawah daun')], 0,
      T('In the Southern Hemisphere, it is the north side.', '在南半球则是北面。', 'Di Hemisfera Selatan, ia di sisi utara.'), [162]],
  ],
};
