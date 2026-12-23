/* PiKa confidence engine, the same one the app uses */
const SENSE=(()=>{
const W=s=>String(s||'').trim().split(/\s+/).filter(Boolean);
const G={FMCG:'groc n_veg n_meat n_dairy n_snack bake',MEAL:'rest fast n_food n_cafe',GOLD:'gcoin scoin gbar sbar',JEWEL:'gjew sjew dia',
  TECH:'phone lap tv audio cam swatch n_acc n_comp appl',HOMEW:'furn n_mat n_kit home n_gar',HOBBY:'book toy sport n_cycle n_music n_art n_off n_party gifts',
  STYLE:'cloth n_bag watch beauty n_perf',BILL:'elec water net mob',TRIP:'air hotel train bus cab rent pack n_tour n_cruise n_lounge',FEES:'tax gov n_visa n_reg n_court',CARE:'doc lab dent eye n_phys n_ayur'};
G.GOODS=[G.STYLE,G.TECH,G.HOMEW,G.HOBBY,'pet n_dept n_supp mdev n_car'].join(' ');
const X=s=>{const o=[];W(s).forEach(t=>G[t]?o.push(...W(G[t])):o.push(t));return o};
const DEPT={groc:'FMCG',meal:'MEAL',gold:'GOLD',jewel:'JEWEL watch',tech:'TECH',cloth:'cloth n_bag',beauty:'beauty n_perf',med:'med n_supp mdev',elec:'elec water',net:'net',mob:'mob',lpg:'lpg',gift:'gift',wal:'wal',ins:'ins',sch:'sch',rentp:'rentp n_maint',gov:'tax gov n_reg',
  toll:'toll',air:'air',hotel:'hotel',train:'train',bus:'bus',cab:'cab rent',pack:'pack n_tour',ott:'ott',music:'ott',game:'game',soft:'n_soft',dept:'GOODS',mov:'mov evt'};
const D_OF={};Object.entries(DEPT).forEach(([d,s])=>X(s).forEach(i=>(D_OF[i]=D_OF[i]||[]).push(d)));
const SEP={gcoin:.8,scoin:.8,gbar:.85,sbar:.85,gjew:.35,sjew:.3,dia:.4,gift:.8,wal:.92,elec:.9,water:.9,net:.85,mob:.85,lpg:.8,ins:.9,sch:.85,course:.5,n_exam:.6,rentp:.92,n_maint:.85,n_broker:.8,tax:.92,gov:.9,n_visa:.8,n_reg:.9,n_court:.9,toll:.85,fuel:.95,n_ev:.8,n_park:.6,
  air:.8,hotel:.7,train:.85,bus:.75,cab:.8,rent:.7,pack:.7,n_tour:.6,n_cruise:.7,n_metro:.8,n_lounge:.4,mov:.75,evt:.65,n_theme:.6,ott:.5,game:.55,n_club:.6,n_gym:.6,n_forex:.9,n_char:.85,n_temple:.85,n_liq:.9,n_veh:.9,n_carsvc:.6,n_home:.6,n_repair:.35,doc:.6,lab:.6,dent:.7,med:.35,
  n_spa:.5,n_courier:.7,n_laund:.6,n_vet:.6,rest:.5,fast:.4,bar:.6,n_food:.35,n_cafe:.25,n_duty:.9,n_wed:.5,n_print:.3};
const K={
 fooddel:{c:'Food Delivery',w:1.6,m:'5814 50 5812 40 5499 10',a:'MEAL bake',b:'n_snack gift wal n_dairy',r:'FMCG bar n_liq n_char gifts',mix:.8},
 qcom:{c:'Grocery',w:1.5,m:'5411 70 5499 22 5399 8',a:'FMCG',b:'beauty n_perf n_supp med n_acc audio phone appl toy book n_off n_party gifts gift pet n_kit home cloth GOLD sport n_gar eye n_food n_cafe wal swatch n_art n_soft game',r:'lap tv cam n_comp furn n_mat n_bag sjew gjew n_liq mdev watch n_dept n_print fast rest n_cycle n_music n_car n_ayur',mix:.8},
 grocer:{c:'Grocery',w:2.2,m:'5411 86 5499 8 5311 6',a:'FMCG',b:'beauty n_perf n_kit home cloth toy book n_off pet n_party n_supp med gifts sport n_bag appl gift n_mat n_dept',r:'TECH furn GOLD n_cafe n_food fast rest watch n_liq n_gar mdev n_art n_music n_cycle sjew eye n_ayur n_car',mix:.15},
 dairy:{c:'Grocery',w:1.8,m:'5451 55 5411 30 5499 15',a:'n_dairy',b:'FMCG n_cafe',r:'gift n_food',mix:.1},
 meat:{c:'Grocery',w:1.8,m:'5422 68 5411 17 5499 15',a:'n_meat',b:'FMCG n_food',r:'gift',mix:.1},
 market:{c:'Shopping',w:1.1,m:'5399 62 5311 12 5262 5 5699 7 5732 5 5411 4 5942 5',a:'n_dept',b:'GOODS FMCG GOLD JEWEL med gift',r:'n_soft game ott n_char eye n_carsvc n_repair course n_home lab doc rent cab pack mov evt n_metro n_park n_ev n_veh n_ayur',any:0,mix:1},
 superapp:{c:'Shopping',w:.8,m:'5399 45 5411 15 5732 12 5311 10 5912 8 4722 5 7399 5',a:'n_dept',b:'GOODS FMCG GOLD JEWEL med gift BILL lpg air hotel ins lab toll',r:'MEAL n_soft game ott train bus cab wal doc eye mov',any:0,mix:1},
 fashion:{c:'Shopping',w:2,m:'5651 34 5699 36 5691 20 5311 10',a:'cloth',b:'n_bag beauty n_perf watch sjew gift gifts',r:'gjew n_mat n_kit furn toy eye sport swatch audio n_acc GOLD n_dept phone n_party',mix:.2},
 dept:{c:'Shopping',w:2,m:'5311 72 5651 18 5699 10',a:'n_dept cloth',b:'STYLE toy furn n_mat n_kit sport gifts sjew gjew home gift n_party book n_off eye',r:'TECH FMCG n_cafe dia GOLD pet n_supp n_art n_gar',mix:.15},
 shoes:{c:'Shopping',w:2.2,m:'5661 76 5699 14 5655 10',a:'cloth',b:'n_bag sport gift',r:'gifts n_supp',mix:.1},
 sports:{c:'Shopping',w:2,m:'5941 50 5655 40 5661 5 5940 5',a:'sport cloth n_cycle',b:'n_bag n_supp gift swatch',r:'watch eye audio n_club toy furn n_snack',mix:.1},
 beauty:{c:'Shopping',w:2,m:'5977 82 5999 7 5912 5 5399 6',a:'beauty n_perf',b:'n_supp gift gifts n_spa',r:'cloth n_acc n_bag sjew appl med n_ayur n_snack',mix:.15},
 jeweller:{c:'Jewellery',w:3,m:'5944 88 5094 12',a:'JEWEL GOLD',b:'watch gifts gift',r:'n_bag n_perf eye',mix:.05},
 watches:{c:'Jewellery',w:2.2,m:'5944 88 5999 6 5311 6',a:'watch',b:'swatch n_perf eye n_bag gifts gift sjew n_repair',r:'gjew n_acc cloth',mix:.05},
 eyewear:{c:'Health',w:2.4,m:'8043 86 5999 9 8042 5',a:'eye',b:'gift doc',r:'watch gifts n_acc',mix:.05},
 electronics:{c:'Electronics',w:2.4,m:'5732 82 5722 8 5311 4 5045 4 4812 2',a:'TECH',b:'n_soft n_repair gift game ins',r:'beauty n_kit sport watch home n_off toy n_music mob furn n_dept n_car n_bag',mix:.15},
 furniture:{c:'Shopping',w:2.2,m:'5712 80 5719 10 5200 5 5311 5',a:'furn n_mat n_kit',b:'home n_gar appl toy n_party gifts gift n_off',r:'cloth fast n_cafe rest n_home n_bag n_art book',mix:.1},
 hardware:{c:'Shopping',w:2,m:'5200 40 5251 22 5231 20 5211 18',a:'home',b:'n_gar furn n_kit n_home n_car n_art gift',r:'n_mat appl n_comp n_repair n_cycle',mix:.1},
 books:{c:'Shopping',w:2.2,m:'5942 80 5943 15 5945 5',a:'book',b:'n_off n_art toy gifts gift',r:'n_music n_bag audio n_print n_party sch n_cafe',mix:.1},
 kids:{c:'Shopping',w:2,m:'5641 52 5945 40 5311 8',a:'toy cloth',b:'book gifts n_party gift n_dairy n_bag med furn groc sport n_mat',r:'n_snack n_supp beauty n_kit n_cycle pet n_art audio',mix:.15},
 gifts:{c:'Shopping',w:1.8,m:'5947 48 5992 40 5331 12',a:'gifts bake',b:'n_gar n_party n_perf toy sjew n_kit gift n_snack',r:'cloth beauty watch furn book GOLD gjew audio',mix:.15},
 pet:{c:'Shopping',w:2.4,m:'5995 95 0742 5',a:'pet',b:'n_vet gift',r:'toy n_bag',mix:.1},
 luggage:{c:'Shopping',w:2.2,m:'5948 88 5699 6 5311 6',a:'n_bag',b:'gifts gift n_acc',r:'cloth sport n_off',mix:.05},
 supp:{c:'Health',w:1.4,m:'5912 40 5499 35 5941 15 5977 10',a:'n_supp',b:'med n_ayur n_snack gift sport',r:'groc beauty cloth lab',mix:.1},
 pharmacy:{c:'Health',w:2.2,m:'5912 88 5122 5 5411 4 8099 3',a:'med n_supp mdev',b:'n_ayur lab doc beauty n_perf gift n_dairy toy',r:'n_snack groc eye pet n_home dent n_phys gifts',mix:.15},
 epharm:{c:'Health',w:1.2,m:'5912 66 5411 14 5122 10 8099 10',a:'med n_supp',b:'mdev lab n_ayur doc beauty n_perf gift toy',r:'n_snack groc eye pet dent n_phys n_dairy ins',mix:.3},
 hospital:{c:'Health',w:2.4,m:'8062 58 8011 26 8099 16',a:'doc',b:'lab med dent eye n_phys n_ayur mdev n_supp',r:'n_cafe n_park ins beauty n_vet',mix:.1},
 dentist:{c:'Health',w:2.4,m:'8021 90 8011 5 8099 5',a:'dent',b:'doc med',r:'lab beauty',mix:.05},
 lab:{c:'Health',w:2.4,m:'8071 86 8099 14',a:'lab',b:'doc',r:'n_supp med',mix:.05},
 vet:{c:'Health',w:2,m:'0742 90 5995 10',a:'n_vet',b:'pet med',r:'',mix:.05},
 fitness:{c:'Other',w:1.6,m:'7997 84 7298 6 5941 5 7999 5',a:'n_gym n_club',b:'sport n_supp cloth n_spa n_phys gift',r:'swatch n_cycle doc lab n_food course n_hobby',mix:.2},
 spa:{c:'Other',w:2,m:'7230 56 7298 34 7297 10',a:'n_spa',b:'beauty n_perf gift n_wed',r:'n_ayur doc',mix:.05},
 fuel:{c:'Fuel',w:4,m:'5541 62 5542 34 5172 4',a:'fuel',b:'n_ev n_car lpg wal gift',r:'n_snack n_dairy n_carsvc n_cafe fast groc n_park toll rest',mix:.1,s:{wal:.8,lpg:.7}},
 ev:{c:'Fuel',w:1.6,m:'5552 74 5541 12 4900 14',a:'n_ev',b:'n_park wal',r:'',mix:.05},
 airline:{c:'Travel',w:3,m:'4511 90 4722 10',a:'air',b:'n_lounge pack n_snack ins gift hotel',r:'cab rest fast n_food n_duty n_bag n_visa',mix:.05},
 ota:{c:'Travel',w:2.2,m:'4722 76 4511 8 7011 8 4131 5 4112 3',a:'air hotel pack',b:'TRIP n_visa n_metro gift ins evt n_theme n_forex',r:'wal rest n_park mov n_duty',mix:.35,s:{ins:.1,gift:.6}},
 hotel:{c:'Travel',w:3,m:'7011 97 5812 3',a:'hotel',b:'rest bar n_spa n_wed n_cafe pack gift fast n_food',r:'cab n_laund n_gym n_park n_club n_liq n_tour evt bake gifts n_snack',mix:.6,s:{rest:.4,bar:.4,n_cafe:.35,fast:.3,n_food:.3,n_spa:.35}},
 rail:{c:'Travel',w:3,m:'4112 92 4722 8',a:'train',b:'n_food n_lounge wal n_metro',r:'ins n_park cab',mix:.3},
 bus:{c:'Travel',w:2.6,m:'4131 86 4722 14',a:'bus',b:'pack cab',r:'train rent wal hotel ins n_courier',mix:.15},
 cab:{c:'Travel',w:2.6,m:'4121 86 4789 8 7512 6',a:'cab',b:'rent n_metro bus wal n_courier',r:'n_food toll n_park pack gift',mix:.2},
 carrent:{c:'Travel',w:2.4,m:'7512 82 4121 13 4722 5',a:'rent',b:'cab',r:'pack n_carsvc fuel',mix:.05},
 metro:{c:'Travel',w:2.4,m:'4111 92 4112 8',a:'n_metro',b:'wal train',r:'bus n_park',mix:.05},
 cinema:{c:'Entertainment',w:3,m:'7832 94 7922 3 5814 3',a:'mov',b:'evt n_snack fast gift n_cafe rest',r:'n_park game',mix:.1},
 tickets:{c:'Entertainment',w:2,m:'7832 58 7922 36 7999 6',a:'mov evt',b:'n_theme n_club n_tour gift',r:'n_hobby course rest wal ott',mix:.3},
 ott:{c:'Entertainment',w:1.4,m:'4899 60 5815 26 5968 9 7841 5',a:'ott',b:'gift',r:'game mov book net',mix:.05},
 appstore:{c:'Entertainment',w:1.6,m:'5816 52 5815 16 5818 14 5817 10 5734 8',a:'game n_soft',b:'ott gift book wal',r:'cam course',mix:.1},
 themepark:{c:'Entertainment',w:2.4,m:'7996 90 7991 10',a:'n_theme',b:'evt n_tour gift hotel fast rest n_snack',r:'mov n_club',mix:.1},
 telecom:{c:'Utilities & Bills',w:2,m:'4814 60 4900 26 4812 8 4899 6',a:'mob net',b:'ott phone n_acc',r:'gift game n_soft wal lap tv audio swatch',mix:.7,s:{net:.2,mob:.1,ott:.4,phone:.4}},
 dth:{c:'Utilities & Bills',w:2.2,m:'4899 66 4816 14 4900 16 4814 4',a:'net',b:'ott mob',r:'tv n_acc',mix:.1},
 power:{c:'Utilities & Bills',w:3.4,m:'4900 98 9399 2',a:'elec',b:'water',r:'n_ev lpg',mix:.05},
 gasco:{c:'Utilities & Bills',w:1.8,m:'4900 66 5983 26 5541 8',a:'lpg water',b:'fuel',r:'',mix:.2},
 payapp:{c:'Utilities & Bills',w:.6,m:'6540 24 4900 22 4814 14 5399 14 6012 8 9399 8 5947 5 7399 5',a:'BILL wal',b:'gift lpg toll ins rentp n_maint air train bus mov n_metro GOLD hotel gov tax sch evt n_char',r:'GOODS FMCG MEAL JEWEL med fuel cab doc ott game n_soft n_liq n_broker CARE n_exam course n_temple n_courier n_spa n_home bar n_gym n_repair n_carsvc n_laund n_print n_visa n_reg n_court pack',any:1,mix:1,s:{'*':.85}},
 finance:{c:'Other',w:1.2,m:'6012 84 4900 10 5311 6',a:'',b:'BILL ins TECH furn',r:'wal gift n_veh n_dept doc GOLD',any:1,mix:1},
 toll:{c:'Tolls',w:1.8,m:'4784 72 6540 14 4900 10 7523 4',a:'toll',b:'n_park wal',r:'n_car ins gov fuel n_carsvc gift',mix:.4},
 parking:{c:'Other',w:2,m:'7523 94 4784 6',a:'n_park',b:'',r:'n_ev toll n_carsvc',mix:.05},
 insurer:{c:'Insurance',w:3.2,m:'6300 88 5960 12',a:'ins',b:'',r:'n_car doc',mix:.05},
 edu:{c:'Education',w:2,m:'8299 64 8220 9 8211 8 8241 9 8249 6 5734 4',a:'course n_exam',b:'sch book n_hobby gift n_soft',r:'n_off lap n_print',mix:.1},
 school:{c:'Education',w:2.8,m:'8211 58 8220 36 8299 6',a:'sch n_exam',b:'book course n_hobby cloth n_off bus',r:'n_club sport rentp n_food n_char',mix:.05},
 rent:{c:'Rent',w:2.4,m:'6513 92 7349 5 7399 3',a:'rentp n_maint n_broker',b:'n_home n_courier',r:'elec water net furn n_park n_wed',mix:.3},
 gov:{c:'Government & Tax',w:2.8,m:'9399 66 9311 24 9222 10',a:'tax gov n_visa n_reg n_court',b:'water elec n_exam toll n_courier n_park',r:'n_tour rentp ins sch n_char',mix:.1},
 postal:{c:'Government & Tax',w:1.8,m:'9402 72 4215 28',a:'n_courier',b:'ins gov',r:'n_off n_visa GOLD',mix:.1},
 cafe:{c:'Dining',w:2.4,m:'5814 52 5812 43 5462 5',a:'n_cafe fast rest',b:'bake n_snack n_food n_kit gifts gift',r:'groc n_dairy bar',mix:.1},
 qsr:{c:'Dining',w:2.4,m:'5814 76 5812 18 5499 6',a:'fast n_food rest',b:'n_cafe bake n_snack gift',r:'toy n_dairy bar',mix:.05},
 restaurant:{c:'Dining',w:2.4,m:'5812 66 5814 29 5811 5',a:'rest n_food fast',b:'bar n_cafe bake n_wed gift n_snack',r:'n_liq hotel evt gifts',mix:.1},
 bar:{c:'Dining',w:2.2,m:'5813 60 5812 34 5814 6',a:'bar',b:'rest fast n_food evt gift',r:'n_liq',mix:.1},
 bakery:{c:'Grocery',w:1.8,m:'5462 56 5814 24 5812 12 5441 8',a:'bake',b:'n_snack n_food n_cafe fast rest gifts gift',r:'n_dairy n_party groc',mix:.05},
 sweets:{c:'Dining',w:1.5,m:'5814 32 5812 28 5441 16 5499 12 5462 12',a:'bake n_snack rest',b:'fast n_food n_cafe gifts n_dairy gift',r:'groc n_wed',mix:.05},
 liquor:{c:'Shopping',w:2.6,m:'5921 94 5813 3 5411 3',a:'n_liq',b:'n_snack',r:'bar gifts',mix:.05},
 homesvc:{c:'Other',w:2,m:'7349 76 7299 13 7230 6 7399 5',a:'n_home n_spa n_repair',b:'home appl beauty gift n_carsvc',r:'n_laund n_gar furn n_courier',mix:.15},
 carsvc:{c:'Other',w:2,m:'7538 60 5533 22 5532 10 7531 8',a:'n_carsvc n_car',b:'ins gift',r:'n_veh fuel n_ev toll',mix:.2},
 autodeal:{c:'Shopping',w:2.2,m:'5511 72 5571 14 5521 14',a:'n_veh',b:'n_carsvc n_car ins n_reg n_ev',r:'cloth gifts',mix:.3},
 laundry:{c:'Other',w:2,m:'7210 50 7216 40 7211 10',a:'n_laund',b:'',r:'n_repair n_home',mix:.05},
 courier:{c:'Other',w:2,m:'4215 78 4214 22',a:'n_courier',b:'n_home',r:'cab n_off n_print',mix:.05},
 software:{c:'Electronics',w:1.4,m:'5734 40 7372 18 5817 14 5818 8 4816 10 7399 6 5968 4',a:'n_soft',b:'course game gift',r:'ott lap n_print net book',mix:.05},
 ads:{c:'Other',w:2,m:'7311 76 7399 24',a:'',b:'',r:'n_soft n_print',mix:.05},
 giftcards:{c:'Shopping',w:1.6,m:'5947 82 7399 8 5311 6 6540 4',a:'gift',b:'gifts',r:'wal GOLD ott game n_dept',mix:.1},
 charity:{c:'Other',w:2.4,m:'8398 70 8661 26 8641 4',a:'n_char n_temple',b:'',r:'n_tour book rest hotel gifts',mix:.1},
 forex:{c:'Other',w:2,m:'6051 72 4722 14 6012 7 4829 7',a:'n_forex',b:'ins n_visa',r:'pack air wal',mix:.1},
 print:{c:'Other',w:1.6,m:'7338 60 7221 20 7395 20',a:'n_print',b:'n_off gifts book',r:'n_wed n_soft cam',mix:.05},
 shop:{c:'Other',w:.3,m:'5399 40 5311 25 5411 20 5999 15',a:'',b:'GOODS FMCG',r:'MEAL med GOLD JEWEL n_repair n_print n_liq',any:1,mix:.1}};
Object.values(K).forEach(k=>{const q=W(k.m),o={};let t=0;for(let i=0;i<q.length;i+=2){o[q[i]]=+q[i+1];t+=+q[i+1]}Object.keys(o).forEach(c=>o[c]/=t);k.m=o;const f={};X(k.r).forEach(i=>f[i]=1);X(k.b).forEach(i=>f[i]=2);X(k.a).forEach(i=>f[i]=3);k.f=f});
const N=[[/petrol|diesel|fuel|filling station|service station|petroleum|\bpetro\b/,'fuel',3],[/\bev\b|ev charg|charging (station|point|hub)/,'ev',3],[/kirana|grocer|super ?market|hyper ?market|provision|general stores?|departmental|bazaa?r|ration\b|vegetable|sabzi|fruits?\b|organic|ration/,'grocer',2.2],[/\b(super)?mart\b/,'grocer',1.5],
 [/dairy|\bmilk\b|doodh|dugdh/,'dairy',2.4],[/baker|bakery|cakes?\b|confection|pastry/,'bakery',2.4],[/sweets?\b|mithai|halwai|mishthan|namkeen/,'sweets',2.4],[/\bmeats?\b|mutton|seafood|\bfish\b|poultry/,'meat',2],
 [/restaurant|restro|dhaba|bhojanalay|biryani|kitchen|tandoor|\bgrill|bistro|diner\b|eatery|food ?court|foods? junction|thali|tiffin|\bmess\b|cater(er|ing)|udupi|darshini|khana|rasoi/,'restaurant',2.6],[/\bcaf[eé]\b|coffee|\bchai|\btea\b|juice|ice ?cream|gelato|kulfi/,'cafe',2.4],[/pizza|burger|\bmomos?\b|\brolls?\b|shawarma|fried chicken|sandwich|fast ?food|chaat|\bdosa\b/,'qsr',2.4],
 [/\bbar\b|\bpub\b|brewer|brewpub|taproom/,'bar',2.2],[/\bwines?\b|liquor|beer shop|spirits|theka/,'liquor',2.8],[/jewel|jwell|bullion|sarafa|\bgold\b|diamonds?\b|ornament/,'jeweller',2.6],[/\bwatch(es)?\b|time ?zone/,'watches',2.2],
 [/optic|eye ?wear|spectac|chashma/,'eyewear',2.6],[/electronic|\bmobiles?\b|computer|laptop|digital world|telecom shop|infotech store/,'electronics',2.2],[/electricals?\b/,'electronics',2],[/electricals?\b/,'hardware',1.8],[/furnitur|\bsofa|mattress|furnishing|home decor|interiors?\b/,'furniture',2.4],
 [/hardware|\bpaints?\b|plywood|\btiles?\b|sanitary|\bcement|timber|\bglass\b/,'hardware',2.4],[/garment|fashion|cloth|saree|\bsari\b|silks?\b|textile|boutique|apparel|menswear|ethnic|kurti|tailor|readymade|vastra|collection\b|dress/,'fashion',2.4],[/\bshoes?\b|footwear|chappal|boot house/,'shoes',2.4],
 [/cosmetic|perfum|\battar\b|makeup/,'beauty',2.2],[/salon|saloon|parlou?r|hair\b|unisex|barber|\bspa\b|\bnails?\b|beauty/,'spa',2.6],[/\bbooks?\b|stationer|pustak/,'books',2.2],[/xerox|printing|photo ?studio|photocopy|printers\b/,'print',2.4],
 [/\btoys?\b|\bkids\b|\bbaby\b/,'kids',2],[/\bsports?\b|cycle/,'sports',1.9],[/\bgym\b|fitness|crossfit|\byoga\b|pilates/,'fitness',3],[/medicals?\b|medicos?\b|pharma|chemist|\bdrugs?\b|aushadh|medicine/,'pharmacy',2.8],
 [/hospital|clinic|nursing home|health ?care|polyclinic|\bdr\b\.?|doctors?\b|maternity|physio|ayurved/,'hospital',2.8],[/dental|dentist|orthodont/,'dentist',3.2],[/diagnostic|path ?labs?|patholog|\blabs?\b|scan cent|imaging/,'lab',2.6],[/veterinar|\bvet\b|pet clinic/,'vet',3],[/pet ?shop|\bpets?\b|aquarium/,'pet',2.2],
 [/\bresorts?\b|\binn\b|lodge|residency|guest ?house|home ?stay|\bvillas?\b|\bsuites?\b|hostel|palace/,'hotel',2.2],[/\bhotel\b/,'hotel',2],[/\bhotel\b/,'restaurant',1.6],[/\btravels?\b|\btours?\b|holidays?\b|\btrips?\b|tourism/,'ota',2.2],[/airlines?\b|airways|aviation/,'airline',2.8],[/railways?\b|\brail\b/,'rail',2.4],
 [/\bbus\b|roadways|transport corp|\b[a-z]{1,3}srtc\b/,'bus',2.4],[/\bcabs?\b|\btaxi/,'cab',2.4],[/self ?drive|car rental|rent a car/,'carrent',2.8],[/\bmetro rail|metro station|\bmetro card/,'metro',2.6],[/\bparking\b/,'parking',2.8],[/\btoll\b|fastag/,'toll',3],
 [/cinema|\btheat(re|er)|talkies|multiplex|movies?\b/,'cinema',2.6],[/amusement|theme ?park|water ?park|fun ?(world|city)|\bkingdom\b/,'themepark',2.6],[/electricity|vidyut|discom|bijli|power (corp|dist|supply)|\bvitran\b/,'power',3],[/water (board|supply|works)|jal (board|nigam|sansthan)/,'power',2.6],
 [/gas agenc|\blpg\b|indane|bharat ?gas|hp ?gas|gas service/,'gasco',2.8],[/broadband|fib(er|re)net|\bcable\b|internet|\bdth\b|wi-?fi/,'dth',2.4],[/recharge|\btelecom\b|postpaid/,'telecom',2.2],[/insurance|assurance|\bpolicy/,'insurer',3],
 [/school|vidya|college|universit|institute|montessori|gurukul|convent\b/,'school',2.8],[/academy|coaching|classes\b|tuition|tutorial|e-?learning/,'edu',2.4],[/landlord|\brealty|real ?estate|propert(y|ies)|housing (society|soc)|apartments?\b|residents|\brwa\b|\bowners assoc|co-?op.* housing/,'rent',2.4],
 [/municipal|nagar ?palika|nagar nigam|panchayat|\bgovt\b|government|\btax\b|treasury|\brto\b|police|challan|e-?seva|passport|collectorate/,'gov',2.6],[/courier|logistics|cargo|packers|movers|parcel/,'courier',2.4],[/post office/,'postal',2.8],
 [/temple|mandir|\btrust\b|foundation|\bngo\b|church|masjid|gurudwara|gurdwara|devasth|charit|\bseva\b|mission\b/,'charity',2.2],[/automobile|auto ?(parts|spares|care|works)|garage|\btyres?\b|\btires?\b|car (wash|care|service|spa)|\bmotors? (works|garage|service)|batter(y|ies)/,'carsvc',2.4],[/showroom|\bmotors\b|\bhonda\b|hyundai|maruti|\btoyota|royal enfield/,'autodeal',2],
 [/laundry|dry ?clean|dhobi|laundromat/,'laundry',2.8],[/plumb|electrician|pest control|cleaning serv|carpent|\brepairs?\b|home service/,'homesvc',2.2],[/florist|flowers?\b|\bgifts?\b/,'gifts',2.2],[/\bforex\b|money ?chang|currency/,'forex',2.8],[/software|\bsaas\b|web ?host/,'software',2],
 [/enterprises?\b|traders?\b|emporium|\bmall\b|\bstores?\b|\bshoppe?\b|agenc(y|ies)|bhandar|\bplaza\b/,'shop',.7]];
const CK={'Grocery':'grocer','Food Delivery':'fooddel','Dining':'restaurant','Fuel':'fuel','Jewellery':'jeweller','Shopping':'dept','Travel':'ota','Entertainment':'tickets','Utilities & Bills':'telecom','Health':'pharmacy','Electronics':'electronics','Rent':'rent','Insurance':'insurer','Education':'edu','Wallet Load':'payapp','Government & Tax':'gov','Tolls':'toll','Gift Cards':'giftcards'};
const FOOD=['Dining','Food Delivery'];
let H={item:()=>null,cat:()=>'Other'},B={};
const clean=s=>String(s||'').toLowerCase().replace(/[’`]/g,"'").replace(/&/g,' and ').replace(/[^a-z0-9.'+*|:/ -]+/g,' ').replace(/\s+/g,' ').trim();
const bare=s=>clean(s).replace(/\b(private|pvt|limited|ltd|llp|inc|india|indian|co|company|the|www|com|in|online|store|stores|technologies|technology|services|solutions|retail|internet)\b/g,' ').replace(/[^a-z0-9+ ]/g,'').replace(/\s+/g,' ').trim();
function kinds(name){const t=' '+clean(name)+' ',o={};let s=0;N.forEach(([re,k,w])=>{if(re.test(t))o[k]=(o[k]||0)+w});if(Object.keys(o).length>1)delete o.shop;Object.values(o).forEach(v=>s+=v);
  const L=Object.entries(o).sort((a,b)=>b[1]-a[1]).slice(0,3),tot=L.reduce((a,x)=>a+x[1],0)||1;return{L:L.map(([k,v])=>[k,v/tot]),s:L.length?L[0][1]:0}}
let AK=null;
function shopOf(name){const q=clean(name),b=bare(name);if(!q)return'';if(!AK){AK=new Map();const L=[];Object.entries(B).forEach(([n,x])=>{[n,...String(x.x||'').split(',')].forEach((a,i)=>{const c=clean(a);if(c){if(!AK.has(c)||!i)AK.set(c,n);const d=bare(a);if(d.length>3&&!AK.has(d))AK.set(d,n);if(c.length>3)L.push([c,n])}})});AK.L=L.sort((a,b)=>b[0].length-a[0].length)}
  const e=AK.get(q)||(b.length>2&&AK.get(b));if(e)return e;
  const z=q.replace(/^(raz|rzp|rsp|pyu|payu|ptm|bbps|upi|cca|ccav|bdsk|cas|ibibo|phn|www)[*./ -]+/,'');const hit=AK.L.find(([a])=>(z+' ').startsWith(a+' ')||z.startsWith(a+'*'));if(!hit)return'';const x=B[hit[1]],k=kinds(z.slice(hit[0].length));
  return k.s>=1.5&&!k.L.some(([n])=>n===x.k)?'':hit[1]}
const kindOf=(shop,cat)=>{const x=B[shop];if(x&&K[x.k])return x.k;const n=kinds(shop||'');if(n.s>=2.2)return n.L[0][0];return CK[cat]||''};
function fitK(k,it){const q=K[k];if(!q)return 1;if(q.f[it]!=null)return q.f[it];const o=H.item(it);if(o&&!KNOWN.has(it)){const c=o.c;return Object.keys(q.m).some(m=>same(H.cat(m),c))||same(q.c,c)?2:q.any?1:HARD.includes(c)?0:1}return q.any||0}
const KNOWN=new Set();Object.values(G).forEach(s=>X(s).forEach(i=>KNOWN.add(i)));Object.keys(SEP).forEach(i=>KNOWN.add(i));W('med lpg course sch n_hobby n_exam n_gym n_club n_theme n_vet n_wed n_laund n_print n_char n_temple n_liq n_dept').forEach(i=>KNOWN.add(i));
const HARD=['Utilities & Bills','Insurance','Rent','Government & Tax','Tolls','Fuel','Education','Wallet Load','Travel','Jewellery'];
const same=(a,b)=>a===b||(FOOD.includes(a)&&FOOD.includes(b));
const Y=s=>{const o=X(s);W(s).forEach(d=>{if(DEPT[d])o.push(...X(DEPT[d]))});return o};
function fit(shop,it,cat){const x=B[shop]||{},k=kindOf(shop,cat);if(x.a&&Y(x.a).includes(it))return 2;if(x.n&&Y(x.n).includes(it))return 0;if(x.r&&Y(x.r).includes(it))return Math.max(1,k?fitK(k,it):1);return k?fitK(k,it):1}
function fitCat(shop,c,cat){const k=kindOf(shop,cat),q=K[k];if(!q)return 1;if(same(q.c,c)||Object.keys(q.m).some(m=>same(H.cat(m),c)))return 3;let b=0;ITEMK().forEach(i=>{const o=H.item(i);if(o&&same(o.c,c))b=Math.max(b,fit(shop,i,cat))});return b}
let ITEMK=()=>[...KNOWN];
const put=(o,m,w)=>{if(w>0)o[m]=(o[m]||0)+w},sum=o=>Object.values(o).reduce((a,b)=>a+b,0);
const U=.35;
let NOW=0;const HALF=12,mon=d=>/^\d{4}$/.test(d||'')?+d.slice(0,2)*12+ +d.slice(2):0,nowM=()=>{if(NOW)return NOW;const d=new Date();return(d.getFullYear()-2000)*12+d.getMonth()+1},ageOf=d=>mon(d)?Math.max(0,nowM()-mon(d)):0;
function rate(q){const o=weigh(q);if(o.l<5&&o.l>1&&!q.fresh){const f=weigh(Object.assign({},q,{fresh:1}));if(f.l>o.l||f.s-o.s>.12)o.old=1}return o}
function weigh(q){const shop=q.m||'',cat=q.c||'',it=q.it||'',x=B[shop]||{},io=it?H.item(it):null,ch=q.ch==='offline'?'store':'online',o={fit:3,k:'',alt:[]};
  let parts=[],strong=0;const known=!!shop,nk=known?null:kinds(q.name||'');
  if(known){const k=kindOf(shop,cat);if(k)parts=[[k,1]]}else if(nk.L.length)parts=nk.L;
  if(it){if(known)o.fit=fit(shop,it,cat);else if(nk.s>=2){let f=0;nk.L.forEach(([k,p])=>{const v=fitK(k,it);if(p>=.25)f=Math.max(f,v)});o.fit=f;const q=parts.map(([k,p])=>[k,p*[.05,.35,.8,1][fitK(k,it)]]),t=q.reduce((a,x)=>a+x[1],0);if(f&&t)parts=q.map(([k,p])=>[k,p/t])}else o.fit=-1}
  let gone=0;const C=((known?x.c:q.cd)||[]).map(e=>{const w=q.fresh?e[1]:e[1]*Math.pow(2,-ageOf(e[4])/HALF);if(!e[2])gone+=e[1]-w;return[e[0],w,e[2]||'',e[3]||'',e[4]||'']}),ev=(d)=>C.filter(e=>(e[2]||'')===d).map(e=>[e[0],e[1]*(e[3]&&e[3]!==ch?.3:1)]),mine=(q.own||[]).filter(e=>!e[2]);
  strong=ev('').concat(mine).reduce((a,e)=>a+e[1],0);
  const seen={};ev('').concat(mine).forEach(e=>put(seen,H.cat(e[0]),e[1]));const lead=(Object.entries(seen).sort((a,b)=>b[1]-a[1])[0]||[])[0],soft=(c,d)=>!lead||same(c,lead)?1:1/(1+strong/d),M={};parts.forEach(([k,p])=>{const z=K[k],w=z.w*p*(known?1:.62);Object.entries(z.m).forEach(([m,v])=>put(M,m,w*v*soft(H.cat(m),3)))});
  ev('').concat(mine).forEach(e=>put(M,e[0],e[1]));
  if(known&&cat&&cat!=='Other'){const l=Object.keys(M).filter(m=>same(H.cat(m),cat)).sort((a,b)=>M[b]-M[a])[0];put(M,l||'@'+cat,soft(cat,1.25))}
  let lam=0;const I={};let iw=0;
  if(it&&io){const nat=String(io.mcc||'').match(/\d{4}/),nm=nat?nat[0]:'@'+io.c,ds=D_OF[it]||[],de=known?C.filter(e=>e[2]&&ds.includes(e[2])).map(e=>[e[0],e[1]*(e[3]&&e[3]!==ch?.3:1)]):[],oe=(q.own||[]).filter(e=>e[2]&&(e[2]===it||ds.includes(e[2])));
    const s=SEP[it]!=null?SEP[it]:.12;put(I,nm,s>=.6?1.5:.9);iw=s>=.6?1.5:.9;de.concat(oe).forEach(e=>{put(I,e[0],e[1]);iw+=e[1]});
    if(known){const z=x.o||q.mk==='one'?{mix:.15}:q.mk==='mix'?Object.assign({},K[parts.length?parts[0][0]:''],{mix:1}):K[parts.length?parts[0][0]:'']||{mix:.5},t=z.s||{};lam=t[it]!=null?t[it]:t['*']!=null?Math.max(t['*'],s):o.fit===3&&z.mix<1?s*z.mix*.5:s*z.mix;if(de.length||oe.length)lam=Math.max(lam,s>=.5?.92:.82)}
    else lam=parts.length&&nk.s>=2?(o.fit>=2?(parts.length>1?.55:.35):.2):.95;
    if(q.gen)lam=0}
  const t0=sum(M)+U+gone*.15,t1=sum(I)+U,P={},codes={};
  const mixin=(D,t,l)=>{if(l>0)Object.entries(D).forEach(([m,w])=>{const c=m[0]==='@'?m.slice(1):D===I&&it==='gift'&&(m==='5947'||m==='7016')?io.c:H.cat(m),p=l*w/t;P[c]=(P[c]||0)+p;(codes[c]=codes[c]||{})[m]=(codes[c][m]||0)+p})};
  if(sum(M))mixin(M,t0,1-lam);else if(it)lam=1;if(it&&io)mixin(I,t1,lam);
  const fa=FOOD.filter(c=>P[c]);if(fa.length){const kp=FOOD.includes(cat)?cat:!known&&FOOD.includes((K[parts.length?parts[0][0]:'']||{}).c)?K[parts[0][0]].c:'Dining';let p=0,cc={};fa.forEach(c=>{p+=P[c];Object.entries(codes[c]).forEach(([m,v])=>cc[m]=(cc[m]||0)+v);delete P[c];delete codes[c]});P[kp]=p;codes[kp]=cc}
  const L=Object.entries(P).sort((a,b)=>b[1]-a[1]);
  const top=()=>{const[c,p]=L[0]||['Other',0],cd=Object.entries(codes[c]||{}).filter(e=>e[0][0]!=='@').sort((a,b)=>b[1]-a[1])[0];return[c,p,cd?cd[0]:'']};
  {const i=L.findIndex(e=>same(e[0],cat));if(known&&q.pin&&cat&&lam<=.5){if(i>0)L.unshift(L.splice(i,1)[0]);else if(i<0)L.unshift([cat,.2])}else if(known&&i>0&&L[i][1]*1.35>=L[0][1])L.unshift(L.splice(i,1)[0])}
  let[c,p,mcc]=top();const n=(1-lam)*(sum(M))+lam*sum(I),z=.6*Math.sqrt(Math.max(0,p*(1-p))/(n+1));o.p=p;o.n=n;o.lam=lam;let s=p-z;
  o.sep=!!(it&&io&&lam>.5);o.main=(()=>{const D={};Object.entries(M).forEach(([m,w])=>{const c=m[0]==='@'?m.slice(1):H.cat(m);D[c]=(D[c]||0)+w});let bc='',bw=0;FOOD.forEach(f=>{if(D[f]&&f!==cat&&FOOD.includes(cat)){D[cat]=(D[cat]||0)+D[f];delete D[f]}});Object.entries(D).forEach(([c,w])=>{if(w>bw)bc=c,bw=w});return bc})();
  if(q.mcc&&/^\d{4}$/.test(q.mcc)&&q.mcc!=='0000'){c=H.cat(q.mcc);mcc=q.mcc;if(known&&cat&&same(c,cat))c=cat;if(q.src==='typed'){const odd=known?!fitCat(shop,c,cat):nk.s>=2.4&&!nk.L.some(([k])=>Object.keys(K[k].m).some(m=>same(H.cat(m),c)));return Object.assign(o,{c,mcc,s:odd?.3:.8,l:odd?2:4,k:odd?'odd':'typed',fit:3})}return Object.assign(o,{c,mcc,s:.97,l:5,k:'qr',fit:3})}
  if(q.fix){c=q.fix.c||c;mcc=q.fix.m||mcc;const odd=it&&q.fix.main&&o.fit===0,a=q.fresh?0:ageOf(q.fix.d),l=Math.min(a>24?3:a>12?4:5,q.fix.main&&o.fit===1?4:5);if(!odd)return Object.assign(o,{c,mcc,s:[0,0,0,.6,.8,.95][l],l,k:q.fix.main?'mcc':'entry',alt:[]})}
  if(o.fit===0){
    c=o.main||cat||c;const cd=Object.entries(M).filter(e=>e[0][0]!=='@'&&same(H.cat(e[0]),c)).sort((a,b)=>b[1]-a[1])[0];return Object.assign(o,{c,mcc:cd?cd[0]:'',s:.05,l:1,k:'nofit',sep:false,alt:[]})}
  o.alt=L.slice(1,5).filter(e=>e[1]>=.08);
  if(o.fit===1)s*=.68;if(q.txt&&!it)s*=.86;
  let l=s>=.86?5:s>=.655?4:s>=.42?3:s>=.2?2:1;o.k=o.fit===1?'rare':known?(strong>=3?'seen':'kind'):parts.length?'name':it?'item':'none';
  const z0=K[parts.length?parts[0][0]:''];if(known&&l>4&&strong<(z0&&z0.w>=3?1.3:2.1)&&!(lam>.5&&iw>=3.4))l=4;
  if(!known&&strong>=1){o.k='seen';l=Math.min(4,Math.max(l,strong>=2.4&&o.fit!==1?4:3))}else if(!known){const nm=nk.s>=2,agree=nm&&o.fit>=2;l=!it&&!nm?1:Math.min(l,agree||(it&&(SEP[it]||0)>=.6&&!nm)?3:nm&&!it&&nk.s>=2.4?3:2);if(!it&&nk.s<1.5)l=1;if(l<1)l=1}
  if(known&&!it&&((z0&&z0.mix>=1&&!x.o&&q.mk!=='one')||q.mk==='mix')&&l>3)l=3;
  if(q.txt&&!it&&l>3)l=3;
  if(known&&l<2)l=2;
  return Object.assign(o,{c,mcc,s,l})}
function load(b,replace){if(replace)B={};Object.entries(b||{}).forEach(([n,x])=>{B[n]=Object.assign({},B[n],x)});AK=null}
const ONL=W('fooddel qcom market epharm ott appstore software ads payapp telecom dth power insurer ota giftcards'),OFL=W('fuel parking liquor');
function where(shop,cat){const x=B[shop];if(!x)return'';return ONL.includes(x.k)?'online':OFL.includes(x.k)?'offline':''}
const host=h=>{Object.assign(H,h);if(h.items)ITEMK=h.items};
return{rate,ageOf,G,at(m){NOW=m?mon(m):0},fit,fitCat,shopOf,kindOf,kinds,where,load,host,K,get B(){return B},DEPT,D_OF,SEP,clean}
})();
const SHF=new Set("1mg abhibus accor acko act-fibernet adani-electricity adani-one adidas adobe agoda air-india-express airasia airbnb ajio akasa-air allen allen-solly amul anytime-fitness apollo apollo-hospitals apple apple-services asian-paints asics asus ather aws bajaj-finserv barbeque-nation baskin-robbins bata behrouz-biryani bescom bewakoof bharat-gas bhim biba bigbasket bikanervala biryani-by-kilo blue-tokai bluestone boat booking-com bookmyforex bookmyshow bose bpcl british-airways bses bsnl burger-king cafe-coffee-day canva caratlane care-health cars24 cathay-pacific chaayos chai-point chargezone chatgpt cinepolis claude cleartrip clove-dental clovia club-mahindra costa-coffee country-delight coursera cred cult-fit decathlon delhi-metro delhivery dell dhl digit-insurance discord district dmart dr-lal-pathlabs dropbox dtdc dunkin duolingo dyson easemytrip eatsure eazydiner emirates ethos-watches excitel expedia fabhotels fabindia fedex firstcry fnp fortis fossil freecharge freshtohome giva godaddy godrej-interio goibibo golds-gym gomechanic google-ads google-one google-pay google-play gyftr haldirams hamleys handm hathway hdfc-life hdfc-smartbuy headout heads-up-for-tails healthians healthkart hilton home-centre hopscotch hotstar housing-com hp-gas hp-petrol hp-store hyatt icici-lombard icici-prudential igp ihg ikea imagine-store income-tax indane-gas india-post indian-oil indrive irctc itc-hotels ixigo jack-and-jones jbl jio jio-bp jiomart jiosaavn jockey joyalukkas ketto kfc klook krispy-kreme kseb ksrtc kushals la-pinoz lakme-salon lenovo lenskart levis lg lic licious lifestyle linkedin louis-philippe lufthansa lulu-hypermarket magicpin mahavitaran malabar-gold-and-diamonds malaysia-airlines mamaearth manipal-hospitals marks-and-spencer maruti-suzuki max-fashion max-healthcare maximize-money mcdonalds medanta medplus meesho meta-ads metropolis mgl mia-by-tanishq microsoft milaap milkbasket miniso mobikwik mojo-pizza more-supermarket mother-dairy mr-diy mrmed msrtc mumbai-metro mygate mytvs namma-metro namma-yatri naturals-salon natures-basket netmeds new-balance nike niva-bupa nobroker noise nykaa nykaa-fashion ola-electric oneplus oppo oyo pantaloons parivahan parkplus passport-seva patanjali paytm pepperfry peter-england pharmeasy physics-wallah pine-perks pizza-hut playstation policybazaar poorvika popeyes porter practo puma purplle pvr-inox qatar-airways radisson rapido realme redbus redcliffe-labs reebok reliance-digital riot-games sapna-book-house savaari sbi-life scoot senco-gold sephora shein shoppers-stop singapore-airlines skechers snapdeal sony sonyliv spinny spotify srilankan-airlines star-bazaar star-health starbucks statiq stayvista steam subway supertails swarovski taco-bell taj-hotels tanishq tata-aig tata-cliq tata-motors tata-neu tata-play tata-power tata-power-ez-charge thai-airways the-body-shop the-sleep-company the-souled-store theobroma third-wave-coffee thomas-cook thyrocare tim-hortons tira tirupati-balaji-ttd titan titan-eyeplus tneb tommy-hilfiger torrent-power treebo trip-com truemeds turkish-airlines u-s-polo-assn uclean udemy uidai unacademy under-armour uniqlo upgrad uppcl urban-company urban-ladder van-heusen vedantu vi vietjet vijay-sales vishal-mega-mart vivo vlcc wakefit westside wildcraft woodland woohoo wow-momo xbox xiaomi yatra youtube-premium zara zee5 zepto zingbus zingoy zivame zoom zoomcar zostel".split(" "));
