/* PiKa's reward maths, taken from the app itself by tools/admscore.js. Don't edit: change the app and make this file again. */
const PKX=(()=>{let S={members:[{name:'admin',cards:[],opk:{}}],active:0,hist:[],form:{},amtUsed:0,auth:true};const me=()=>S.members[S.active],SNB={},render=()=>{},save=()=>{},toast=()=>{},cedSync=()=>{},cedRun=()=>{},GONE=[],PIKA_SUPA={url:'',key:''},ON=false,document={addEventListener(){},hidden:false,querySelector(){return null}};let CEDK='',OWNE=0;const CED0={};
const CARDS=[
{id:'infinia',bank:'HDFC',name:'Infinia (Metal)',col:'#004c8f',base:3.3,rules:[]},
{id:'dinersblack',bank:'HDFC',name:'Diners Club Black (Metal)',col:'#1b1b1b',base:3.3,rules:[]},
{id:'regalia',bank:'HDFC',name:'Regalia Gold',col:'#b8860b',base:1.25,rules:[]},
{id:'millennia',bank:'HDFC',name:'Millennia',col:'#7b2cbf',base:1,rules:[{m:['Amazon','Flipkart','Myntra','Swiggy','Zomato','Uber','BookMyShow'],r:5,n:'5% cashback on partner brands (₹1,000/month cap)'}]},
{id:'swiggy',bank:'HDFC',name:'Swiggy HDFC',col:'#fc8019',base:1,baseOn:5,baseOff:1,rules:[{m:'Swiggy',ch:'online',r:10,n:'10% cashback on Swiggy app'}]},
{id:'neu',bank:'HDFC',name:'Tata Neu Infinity',col:'#6d28d9',base:1.5,rules:[{m:['BigBasket','Tanishq','Croma'],r:5,n:'5% NeuCoins on Tata brands'}]},
{id:'atlas',bank:'Axis',name:'Atlas',col:'#8a1c3f',base:2,rules:[{c:'Travel',r:5,n:'5 EDGE Miles per ₹100 on direct airline, hotel and Travel EDGE'}]},
{id:'magnus',bank:'Axis',name:'Magnus',col:'#5c0f2a',base:1.2,rules:[]},
{id:'burgundy',bank:'Axis',name:'Magnus for Burgundy',col:'#3b0a1c',base:1.2,rules:[]},
{id:'ace',bank:'Axis',name:'Ace',col:'#97144d',base:1.5,rules:[{m:['Swiggy','Zomato','Ola'],r:4,n:'4% on Swiggy, Zomato, Ola'},{c:'Utilities & Bills',r:5,n:'5% on bill pay via Google Pay'}]},
{id:'flipaxis',bank:'Axis',name:'Flipkart Axis',col:'#2874f0',base:1,rules:[{m:'Myntra',r:7.5,n:'7.5% on Myntra'},{m:'Flipkart',r:5,n:'5% on Flipkart'},{m:['Swiggy','Uber'],r:4,n:'4% on preferred partners'}]},
{id:'airtel',bank:'Axis',name:'Airtel Axis',col:'#e40000',base:1,rules:[{m:'Airtel Thanks',r:25,n:'25% on Airtel mobile, broadband, DTH'},{m:['Swiggy','Zomato','BigBasket'],r:10,n:'10% on Swiggy, Zomato, BigBasket'},{c:'Utilities & Bills',r:10,n:'10% on bills via Airtel Thanks'}]},
{id:'ioaxis',bank:'Axis',name:'IndianOil Axis Premium',col:'#f47920',base:1,rules:[{m:'Indian Oil',r:4,n:'6 EDGE Miles per ₹150 at IndianOil'}]},
{id:'amzicici',bank:'ICICI',name:'Amazon Pay ICICI',col:'#232f3e',base:1,rules:[{m:'Amazon',ch:'online',r:5,n:'5% on Amazon for Prime (3% non-Prime)'},{m:['Swiggy','Zomato','BookMyShow','Ola'],r:2,n:'2% on Amazon Pay partners'}]},
{id:'sapphiro',bank:'ICICI',name:'Sapphiro',col:'#a6192e',base:1,rules:[]},
{id:'sbicb',bank:'SBI',name:'Cashback',col:'#0f9d8a',base:1,baseOn:5,baseOff:1,rules:[]},
{id:'sclick',bank:'SBI',name:'SimplyCLICK',col:'#1d6fd8',base:.25,baseOn:1.25,baseOff:.25,rules:[{m:['Amazon','BookMyShow'],r:2.5,n:'10X points on partners'}]},
{id:'ssave',bank:'SBI',name:'SimplySAVE',col:'#2f4ea2',base:.25,rules:[{c:'Dining',r:2.5,n:'10X on dining'},{c:'Grocery',r:2.5,n:'10X on grocery'},{c:'Entertainment',r:2.5,n:'10X on movies'}]},
{id:'bpcl',bank:'SBI',name:'BPCL SBI',col:'#1156c4',base:.25,rules:[{m:'BPCL',r:3.25,n:'13X points at BPCL (monthly cap)'},{c:'Grocery',r:1.25,n:'5X on grocery'},{c:'Dining',r:1.25,n:'5X on dining'},{c:'Entertainment',r:1.25,n:'5X on movies'},{c:'Utilities & Bills',r:1.25,n:'5X on utilities'}]},
{id:'iocl',bank:'RBL',name:'IndianOil RBL',col:'#e4572e',base:1,rules:[{m:'Indian Oil',r:6,n:'About 6% value back at IndianOil pumps'}]},
{id:'xtra',bank:'RBL',name:'IndianOil RBL XTRA',col:'#c2410c',base:1,rules:[{m:'Indian Oil',r:7.5,n:'15 Fuel Points per ₹100 at IndianOil (2,000 points/month cap)'}]},
{id:'scapia',bank:'Federal',name:'Scapia',col:'#3a86ff',base:2,rules:[]},
{id:'any',bank:'Other',name:'Other / basic card',col:'#7a8a87',base:1,rules:[]}];
const A='Rent,Wallet Load,Fuel,Insurance,Government & Tax,Education,Tolls',B=A+',Utilities & Bills,Jewellery';
const ZS=(s,o)=>({z:s.split(','),o:o||{}});
const EXCL={infinia:ZS(A),dinersblack:ZS(A),regalia:ZS(B),millennia:ZS(B),swiggy:ZS(B),neu:ZS(B),
atlas:ZS(B),magnus:ZS(B),burgundy:ZS(B),ace:ZS(B),flipaxis:ZS(B),airtel:ZS(A+',Jewellery'),ioaxis:ZS(B),
amzicici:ZS(B),sapphiro:ZS(B),sbicb:ZS(B),sclick:ZS(B),ssave:ZS(A+',Jewellery'),bpcl:ZS(A),
iocl:ZS(B),xtra:ZS(B),scapia:ZS(A),any:ZS('Tolls')};
const MERCH=['Swiggy','Zomato','Blinkit','Zepto','BigBasket','DMart','Amazon','Flipkart','Myntra','Airtel Thanks','Indian Oil','BPCL','HP Petrol','Shell','Uber','Ola','BookMyShow','MakeMyTrip','IRCTC','Tanishq','Croma','Local shop','Other'];
const MCAT={'Swiggy':'Food Delivery','Zomato':'Food Delivery','Blinkit':'Grocery','Zepto':'Grocery','BigBasket':'Grocery','DMart':'Grocery','Amazon':'Shopping','Flipkart':'Shopping','Myntra':'Shopping','Airtel Thanks':'Utilities & Bills','Indian Oil':'Fuel','BPCL':'Fuel','HP Petrol':'Fuel','Shell':'Fuel','Uber':'Travel','Ola':'Travel','BookMyShow':'Entertainment','MakeMyTrip':'Travel','IRCTC':'Travel','Tanishq':'Jewellery','Croma':'Electronics','Local shop':'Other','Other':'Other'};
const ITEM_ROWS=[["gcoin","Gold coin","Jewellery","5094","gold coin sona bullion mint"],["scoin","Silver coin","Jewellery","5094","silver coin chandi bullion"],["gbar","Gold bar or biscuit","Jewellery","5094","gold bar biscuit bullion"],["sbar","Silver bar","Jewellery","5094","silver bar bullion"],["gjew","Gold jewellery","Jewellery","5944","gold jewellery jewelry ring chain necklace bangle earrings mangalsutra sona"],["sjew","Silver jewellery","Jewellery","5944","silver jewellery jewelry anklet payal ring"],["dia","Diamonds or gemstones","Jewellery","5944","diamond gemstone gem stone"],["watch","Watches","Shopping","5944","watch watches wristwatch"],["phone","Mobile phone","Electronics","5732","phone mobile smartphone iphone android galaxy oneplus"],["lap","Laptop or computer","Electronics","5732","laptop computer pc macbook tablet ipad chromebook"],["tv","TV","Electronics","5732","tv television led oled soundbar projector"],["audio","Headphones or speakers","Electronics","5732","headphone earphone earbuds speaker audio airpods headset"],["appl","Home appliances","Electronics","5722","appliance fridge refrigerator washing machine ac air conditioner microwave fan cooler geyser mixer grinder blender kettle iron press vacuum cleaner purifier ro heater dishwasher oven toaster chimney"],["cam","Camera or gaming console","Electronics","5732","camera console playstation xbox gaming dslr gopro drone ps5"],["swatch","Smartwatch or wearable","Electronics","5732","smartwatch wearable fitness band smart watch tracker"],["med","Medicines","Health","5912","medicine medicines pharmacy tablets drugs dawai dawa tablet syrup"],["mdev","Medical equipment","Health","5047","medical equipment device thermometer bp monitor"],["doc","Doctor or hospital","Health","8062","doctor hospital clinic consultation surgery checkup operation dr fees opd"],["lab","Lab tests","Health","8071","lab test blood diagnostic pathology xray x-ray mri scan"],["dent","Dental care","Health","8021","dentist dental"],["eye","Glasses or eye care","Health","8043","glasses spectacles lens optician eye chashma contact lenses eyewear"],["gift","Gift cards or vouchers","Gift Cards","5947","gift card voucher amazon pay giftcard flipkart"],["wal","Wallet top-up","Wallet Load","6540","wallet top up topup recharge prepaid load money add paytm"],["fuel","Petrol or diesel","Fuel","5541","petrol diesel fuel cng tank full"],["lpg","LPG cylinder","Utilities & Bills","4900","lpg gas cylinder refill"],["air","Flight tickets","Travel","4511","flight airline air ticket plane"],["hotel","Hotel stay","Travel","7011","hotel stay resort room booking oyo airbnb homestay"],["train","Train tickets","Travel","4112","train railway irctc rail tatkal"],["bus","Bus tickets","Travel","4131","bus ticket volvo sleeper"],["cab","Cab ride","Travel","4121","cab taxi ride uber ola auto rickshaw bike"],["rent","Car rental","Travel","7512","car rental self drive"],["pack","Travel package","Travel","4722","travel package tour holiday"],["rest","Restaurant meal","Dining","5812","restaurant meal dine dinner lunch cafe buffet biryani thali khana"],["fast","Fast food or takeaway","Dining","5814","fast food takeaway burger pizza fries momos roll sandwich kfc mcdonalds"],["bar","Bar or pub","Dining","5813","bar pub drinks"],["groc","Groceries","Grocery","5411","grocery groceries vegetables fruits atta rice milk dairy supermarket kirana ration dal chawal daal sugar oil masala spices soap detergent household rashan"],["bake","Bakery or sweets","Dining","5462","bakery sweets cake mithai pastry bread"],["mov","Movie tickets","Entertainment","7832","movie cinema film ticket"],["ott","Streaming or OTT subscription","Entertainment","4899","netflix streaming ott subscription prime hotstar spotify youtube premium music songs"],["game","Games or in-app purchases","Entertainment","5816","game gaming in-app purchase bgmi free fire uc steam xbox psn"],["evt","Event or concert tickets","Entertainment","7922","event concert show ticket match cricket ipl football stadium comedy standup festival sports tickets"],["elec","Electricity bill","Utilities & Bills","4900","electricity power bill bijli light current discom"],["mob","Mobile recharge or postpaid bill","Utilities & Bills","4814","mobile recharge postpaid prepaid bill sim data pack talktime payment"],["net","Broadband or DTH","Utilities & Bills","4899","broadband internet wifi dth cable bill tv set top box dish"],["water","Water or piped gas bill","Utilities & Bills","4900","water piped gas png bill pani"],["ins","Insurance premium","Insurance","6300","insurance premium policy life health motor lic car bike term plan bima"],["sch","School or college fees","Education","8211","school college university tuition fees fee hostel"],["course","Online courses","Education","8299","course class coaching online learning udemy coursera tuition"],["rentp","House rent","Rent","6513","rent house rent landlord flat pg room office kiraya"],["tax","Taxes","Government & Tax","9311","tax income tax gst property tax advance"],["gov","Government fees or challan","Government & Tax","9399","government fee challan passport license fine traffic rto pan aadhaar"],["toll","Toll or FASTag","Tolls","4784","toll fastag recharge plaza"],["cloth","Clothes or shoes","Shopping","5651","clothes clothing shoes footwear fashion apparel sneakers trainers sandals slippers heels boots shirt tshirt t-shirt jeans trousers kurta saree dress jacket hoodie kapde kapda pant lehenga suit innerwear uniform joote jute shoe crocs lingerie kids wear"],["furn","Furniture or home decor","Shopping","5712","furniture sofa bed decor table chair almirah wardrobe curtains lamp"],["book","Books or stationery","Shopping","5942","book books stationery novel textbook notebook pen"],["beauty","Beauty or cosmetics","Shopping","5977","beauty cosmetics makeup skincare lipstick cream shampoo sunscreen facewash serum"],["toy","Toys or baby products","Shopping","5945","toy toys baby kids diapers lego"],["sport","Sports or fitness gear","Shopping","5941","sports fitness gym gear"],["home","Hardware or home improvement","Shopping","5200","hardware tools paint home improvement drill cement tiles bulb wire fittings"],["pet","Pet supplies","Shopping","5995","pet dog cat food supplies"],["gifts","Gifts or flowers","Shopping","5947","gift flowers bouquet rakhi hamper"],["n_perf","Perfumes or fragrances","Shopping","5977","perfume fragrance deodorant attar cologne"],["n_bag","Bags or luggage","Shopping","5948","bag bags luggage suitcase backpack trolley wallet"],["n_acc","Mobile accessories or cases","Electronics","5732","mobile accessories case cover charger cable power bank"],["n_comp","Computer parts or printers","Electronics","5045","computer parts printer monitor keyboard mouse ssd ram"],["n_soft","Software or app purchase","Software & Apps","5734","software app license antivirus windows office chatgpt claude google one icloud subscription ai canva"],["n_mat","Mattress or bedding","Shopping","5712","mattress bedding pillow bedsheet gadda blanket"],["n_kit","Kitchenware or utensils","Shopping","5719","kitchenware utensils cookware crockery cooker kadhai tawa bottle tiffin"],["n_gar","Plants or gardening","Shopping","5261","plants garden gardening nursery seeds"],["n_car","Car or bike accessories and parts","Car & Bike","5533","car bike accessories auto parts tyre tire battery helmet tyres engine oil"],["n_cycle","Bicycle","Shopping","5940","bicycle cycle bike cycling"],["n_music","Musical instruments","Shopping","5733","musical instrument guitar keyboard piano drums"],["n_art","Art or craft supplies","Shopping","5970","art craft supplies paint canvas"],["n_off","Office supplies","Shopping","5111","office supplies printer paper stationery"],["n_party","Party supplies or decor","Shopping","5947","party supplies decor balloons"],["n_dept","Department store or marketplace purchase","Shopping","5311","department store marketplace amazon flipkart myntra shopping"],["n_liq","Liquor or wine","Shopping","5921","liquor wine beer alcohol whisky daru rum vodka"],["n_veh","Car or bike purchase","Car & Bike","5511","car bike purchase vehicle showroom dealer scooter scooty"],["n_duty","Duty free shop","Shopping","5309","duty free airport shopping"],["n_metro","Metro or local transit","Travel","4111","metro local train transit commuter suburban card smart"],["n_cruise","Cruise","Travel","4411","cruise ship"],["n_tour","Tours or sightseeing","Travel","7991","tour sightseeing guide museum monument entry"],["n_ev","EV charging","Car & Bike","5552","ev charging electric vehicle charger charge"],["n_park","Parking","Car & Bike","7523","parking garage valet"],["n_lounge","Airport lounge or travel add-ons","Travel","7299","lounge airport baggage seat meal addon"],["n_theme","Amusement or theme park","Entertainment","7996","amusement theme park water park wonderla imagica"],["n_club","Club or sports activity","Fitness & Beauty","7997","club membership golf bowling badminton turf court sports"],["n_gym","Gym or fitness membership","Fitness & Beauty","7997","gym fitness membership yoga cult"],["n_spa","Spa, salon or grooming","Fitness & Beauty","7230","spa salon haircut grooming massage parlour barber facial waxing"],["n_ayur","Ayurveda or wellness","Health","8099","ayurveda wellness therapy naturopathy"],["n_phys","Physiotherapy","Health","8049","physiotherapy physio chiropractor"],["n_supp","Vitamins or supplements","Health","5912","vitamins supplements protein nutrition"],["n_vet","Veterinary or pet care","Health","0742","vet veterinary pet clinic grooming"],["n_exam","Exam or application fees","Education","8299","exam application fees entrance test registration"],["n_hobby","Hobby or dance classes","Education","8299","hobby dance music art classes tuition"],["n_veg","Fruits and vegetables","Grocery","5499","fruits vegetables sabzi fresh produce sabji phal onion potato tomato"],["n_meat","Meat or fish","Grocery","5422","meat fish chicken mutton seafood machli gosht"],["n_dairy","Milk or dairy","Grocery","5451","milk dairy curd paneer butter ghee doodh dahi eggs bread"],["n_snack","Snacks or beverages","Grocery","5499","snacks beverages chips drinks juice tea coffee biscuit namkeen cold drink soft chocolate ice cream water bottle"],["n_cafe","Coffee or tea shop","Dining","5814","coffee tea cafe chai starbucks latte cappuccino"],["n_food","Online food order","Food Delivery","5814","food order online delivery swiggy zomato biryani"],["n_visa","Visa or passport fees","Government & Tax","9399","visa passport embassy consulate fees"],["n_reg","Property registration or stamp duty","Government & Tax","9399","property registration stamp duty"],["n_court","Court or legal fees","Government & Tax","9211","court legal fees lawyer advocate"],["n_maint","Society maintenance","Rent","6513","society maintenance apartment association bill"],["n_broker","Property brokerage","Rent","6513","broker brokerage property agent"],["n_home","Plumber, electrician or cleaning","Services","7349","home services plumber electrician cleaning pest control urban company carpenter painter maid"],["n_repair","Appliance or phone repair","Services","7629","repair appliance phone service ac repair screen mobile"],["n_carsvc","Car or bike service and repair","Car & Bike","7538","car service repair garage workshop bike service wash puncture servicing"],["n_laund","Laundry or dry cleaning","Services","7210","laundry dry cleaning iron clean ironing"],["n_courier","Courier or shipping","Services","4215","courier shipping parcel delivery speed post"],["n_print","Printing or photo studio","Services","7338","printing photo studio xerox photocopy passport print"],["n_char","Donations or charity","Donations","8398","donation charity ngo fundraiser daan"],["n_temple","Temple or religious donation","Donations","8661","temple religious donation puja church mosque gurudwara mandir hundi"],["n_forex","Forex or currency exchange","Finance","6051","forex currency exchange foreign cash travel card"],["n_wed","Wedding or event services","Services","7299","wedding event planner caterer decorator photographer"],["n_cloud","Cloud, hosting or domain","Software & Apps","7372","cloud hosting server domain website aws azure"],["n_ads","Ads or promotion","Services","7311","ads advertising promotion google ads facebook ads instagram boost"],["n_loan","Loan or EMI payment","Finance","6012","loan emi repayment instalment installment credit card bill"],["n_inv","Investments or mutual funds","Finance","6211","investment mutual fund sip stocks shares demat trading crypto bitcoin digital gold"],["n_bet","Fantasy sports or betting","Entertainment","5816","fantasy sports betting dream11 rummy poker lottery"],["n_news","Newspaper or magazine","Entertainment","5994","newspaper magazine news subscription akhbar"],["n_day","Daycare or playschool","Education","8351","daycare playschool creche preschool kindergarten"],["n_legal","Lawyer, CA or consultant","Services","8111","lawyer advocate ca chartered accountant consultant tax filing itr astrologer"],["n_move","Packers and movers","Services","4214","packers movers shifting relocation tempo truck"],["n_tailor","Tailoring or alterations","Services","5697","tailor stitching alteration darzi blouse"],["n_date","Dating or matrimony app","Services","7273","dating matrimony tinder bumble shaadi"],["n_agri","Seeds, plants or farm supplies","Shopping","5261","seeds fertiliser fertilizer pesticide farm supplies"],["n_pooja","Pooja items","Shopping","5973","pooja puja samagri agarbatti incense idol diya"],["n_tob","Cigarettes or tobacco","Shopping","5993","cigarette cigarettes tobacco paan bidi hookah vape"]];
const ITEMS={};
ITEM_ROWS.forEach(r=>ITEMS[r[0]]={t:r[1],c:r[2],mcc:r[3],kw:r[1].toLowerCase()+' '+r[4]});
let ITM=null;
const itShop=()=>{const n=ITM!=null?ITM:pkShop();return!n?'':MCAT[n]!=null?n:snFind(n)||''},itKeys=()=>{const n=itShop();return Object.keys(ITEMS).filter(k=>!ITEMS[k].on||ITEMS[k].on.includes(n))},itHere=k=>!!ITEMS[k]&&(!ITEMS[k].on||ITEMS[k].on.includes(itShop())),itTied=()=>{const n=itShop();return n?Object.keys(ITEMS).filter(k=>ITEMS[k].on&&ITEMS[k].on.includes(n)):[]};
const IM={},IBASE={};
Object.keys(ITEMS).forEach(k=>{IBASE[k]={c:ITEMS[k].c,mcc:ITEMS[k].mcc,s:ITEMS[k].c};ITEMS[k].s=ITEMS[k].c});
const applyIM=o=>{Object.keys(ITEMS).forEach(k=>{ITEMS[k].c=IBASE[k].c;ITEMS[k].mcc=IBASE[k].mcc;ITEMS[k].s=IBASE[k].s});Object.keys(IM).forEach(k=>delete IM[k]);Object.entries(o||{}).forEach(([k,v])=>{if(ITEMS[k]&&v&&v.c){IM[k]={c:v.c,mcc:v.mcc||'',s:v.s||v.c};ITEMS[k].c=v.c;ITEMS[k].mcc=v.mcc||'';ITEMS[k].s=v.s||v.c}})};
const MCCD=`5411|Grocery stores and supermarkets|Supermarkets|Grocery
5499|Convenience stores and specialty food markets|Food stores|Grocery
5451|Dairy products stores|Dairy|Grocery
5462|Bakeries|Bakeries|Grocery
5441|Candy, nut and confectionery stores|Sweets|Grocery
5422|Freezer and locker meat provisioners|Meat|Grocery
5300|Wholesale clubs|Warehouse clubs|Grocery
5309|Duty free stores|Duty free|Shopping
5310|Discount stores|Discount stores|Shopping
5311|Department stores|Department stores|Shopping
5331|Variety stores|Variety stores|Shopping
5399|Miscellaneous general merchandise|General merchandise|Shopping
5811|Caterers|Caterers|Dining
5812|Eating places and restaurants|Restaurants|Dining
5813|Drinking places: bars, taverns, nightclubs|Bars|Dining
5814|Fast food restaurants|Fast food|Dining
5541|Service stations (with or without ancillary services)|Fuel stations|Fuel
5542|Automated fuel dispensers|Fuel pumps|Fuel
5983|Fuel dealers: fuel oil, wood, coal, LPG|LPG and fuel dealers|Fuel
5172|Petroleum and petroleum products|Petroleum|Fuel
7511|Truck stop services|Truck stops|Fuel
5094|Precious stones, metals, watches and jewellery|Jewellery|Jewellery
5944|Jewellery, watch, clock and silverware stores|Jewellery|Jewellery
7631|Watch, clock and jewellery repair|Jewellery repair|Jewellery
5732|Electronics stores|Electronics stores|Electronics
5722|Household appliance stores|Appliances|Electronics
5734|Computer software stores|Computer software stores|Software & Apps
5045|Computers, computer peripherals and software|Computers|Electronics
5065|Electrical parts and equipment|Electrical parts|Electronics
5046|Commercial equipment|Commercial equipment|Shopping
5044|Photographic, photocopy and microfilm equipment|Photo equipment|Electronics
5946|Camera and photographic supply stores|Cameras|Electronics
4812|Telecommunication equipment and telephone sales|Phones and equipment|Electronics
7622|Electronics repair shops|Electronics repair|Services
7629|Electrical and small appliance repair|Appliance repair|Services
7623|Air conditioning and refrigeration repair|AC repair|Services
5200|Home supply warehouse stores|Home improvement|Shopping
5211|Lumber and building materials stores|Building materials|Shopping
5231|Glass, paint and wallpaper stores|Paint and glass|Shopping
5251|Hardware stores|Hardware|Shopping
5261|Nurseries, lawn and garden supply stores|Garden|Shopping
5712|Furniture and home furnishings stores|Furniture|Shopping
5713|Floor covering stores|Flooring|Shopping
5714|Drapery, window covering and upholstery stores|Curtains|Shopping
5718|Fireplace and fireplace accessories stores|Fireplaces|Shopping
5719|Miscellaneous home furnishing specialty stores|Home furnishings|Shopping
5950|Glassware and crystal stores|Glassware|Shopping
5611|Men's and boys' clothing stores|Clothing|Shopping
5621|Women's ready-to-wear stores|Clothing|Shopping
5631|Women's accessory and specialty shops|Accessories|Shopping
5641|Children's and infants' wear stores|Kids clothing|Shopping
5651|Family clothing stores|Clothing|Shopping
5655|Sports and riding apparel stores|Sportswear|Shopping
5661|Shoe stores|Footwear|Shopping
5681|Furriers and fur shops|Furs|Shopping
5691|Men's and women's clothing stores|Clothing|Shopping
5697|Tailors, seamstresses and alterations|Tailoring|Services
5698|Wig and toupee stores|Wigs|Shopping
5699|Miscellaneous apparel and accessory shops|Apparel|Shopping
5948|Luggage and leather goods stores|Bags and luggage|Shopping
5977|Cosmetic stores|Cosmetics|Shopping
5941|Sporting goods stores|Sporting goods|Shopping
5940|Bicycle shops: sales and service|Bicycles|Shopping
5942|Book stores|Books|Shopping
5943|Stationery, office and school supply stores|Stationery|Shopping
5945|Hobby, toy and game shops|Toys and games|Shopping
5947|Gift, card, novelty and souvenir shops|Gift shops|Shopping
5949|Sewing, needlework and fabric stores|Fabric|Shopping
5970|Artist's supply and craft shops|Art supplies|Shopping
5971|Art dealers and galleries|Art|Shopping
5972|Stamp and coin stores|Collectibles|Shopping
5973|Religious goods stores|Religious goods|Shopping
5978|Typewriter stores|Office machines|Shopping
5992|Florists|Florists|Shopping
5993|Cigar stores and stands|Tobacco|Shopping
5994|News dealers and newsstands|Newsstands|Shopping
5995|Pet shops, pet food and supplies|Pet shops|Shopping
5996|Swimming pools: sales and service|Swimming pools|Shopping
5997|Electric razor stores|Razors|Shopping
5998|Tent and awning shops|Tents|Shopping
5999|Miscellaneous and specialty retail shops|Specialty retail|Shopping
5921|Package stores: beer, wine and liquor|Liquor|Shopping
5931|Used merchandise and secondhand stores|Secondhand|Shopping
5932|Antique shops|Antiques|Shopping
5933|Pawn shops|Pawn shops|Shopping
5937|Antique reproductions|Antique reproductions|Shopping
5733|Music stores: instruments and sheet music|Music stores|Shopping
5735|Record stores|Record stores|Shopping
5111|Stationery and office supplies (wholesale)|Wholesale|Shopping
5021|Office and commercial furniture|Wholesale|Shopping
5131|Piece goods, notions and dry goods|Wholesale|Shopping
5137|Uniforms and commercial clothing|Wholesale|Shopping
5139|Commercial footwear|Wholesale|Shopping
5192|Books, periodicals and newspapers (wholesale)|Wholesale|Shopping
5193|Florists' supplies and nursery stock|Wholesale|Shopping
5199|Nondurable goods (wholesale)|Wholesale|Shopping
5099|Durable goods (wholesale)|Wholesale|Shopping
5961|Mail order houses|Mail order|Shopping
5962|Direct marketing: travel related services|Direct marketing|Travel
5963|Door-to-door sales|Door-to-door|Shopping
5964|Direct marketing: catalogue merchants|Catalogue|Shopping
5965|Direct marketing: catalogue and retail combined|Catalogue|Shopping
5966|Direct marketing: outbound telemarketing|Telemarketing|Shopping
5967|Direct marketing: inbound telemarketing|Telemarketing|Shopping
5968|Direct marketing: continuity and subscription|Subscriptions|Other
5969|Direct marketing: other|Direct marketing|Shopping
5960|Direct marketing: insurance services|Insurance sales|Insurance
5511|Car and truck dealers (new and used)|Auto dealers|Car & Bike
5521|Car and truck dealers (used only)|Auto dealers|Car & Bike
5531|Auto and home supply stores|Auto supplies|Car & Bike
5532|Automotive tire stores|Tyres|Car & Bike
5533|Automotive parts and accessories stores|Auto parts|Car & Bike
5551|Boat dealers|Boats|Shopping
5561|Camper, recreational and utility trailer dealers|Trailers|Shopping
5571|Motorcycle shops and dealers|Motorcycles|Car & Bike
5592|Motor home dealers|Motor homes|Car & Bike
5598|Snowmobile dealers|Snowmobiles|Shopping
5599|Miscellaneous automotive, aircraft and farm equipment dealers|Vehicle dealers|Car & Bike
5013|Motor vehicle supplies and new parts|Wholesale|Car & Bike
7523|Parking lots and garages|Parking|Car & Bike
7531|Auto body repair shops|Auto repair|Car & Bike
7534|Tyre retreading and repair|Auto repair|Car & Bike
7535|Auto paint shops|Auto repair|Car & Bike
7538|Auto service shops|Auto service|Car & Bike
7542|Car washes|Car wash|Car & Bike
7549|Towing services|Towing|Car & Bike
7512|Automobile rental agencies|Car rental|Travel
7513|Truck and utility trailer rentals|Truck rental|Travel
7519|Motor home and recreational vehicle rentals|RV rental|Travel
4511|Airlines and air carriers|Airlines|Travel
4582|Airports, flying fields and terminals|Airports|Travel
4722|Travel agencies and tour operators|Travel agencies|Travel
4411|Steamship and cruise lines|Cruises|Travel
4457|Boat rentals and leases|Boat rental|Travel
4468|Marinas, marine service and supplies|Marinas|Travel
4111|Local and suburban commuter transport, including ferries|Local transit|Travel
4112|Passenger railways|Railways|Travel
4121|Taxicabs and rideshare|Taxis and rides|Travel
4131|Bus lines|Buses|Travel
4789|Transportation services (not elsewhere classified)|Transport services|Travel
7011|Hotels, motels and resorts|Hotels|Travel
7012|Timeshares|Timeshares|Travel
7032|Sporting and recreational camps|Camps|Travel
7033|Trailer parks and campgrounds|Campgrounds|Travel
4784|Tolls and bridge fees|Tolls|Tolls
4900|Utilities: electric, gas, water, sanitary|Utilities|Utilities & Bills
4814|Telecommunication services|Telecom|Utilities & Bills
4815|Monthly summary telephone charges|Telecom|Utilities & Bills
4816|Computer network and information services|Internet services|Utilities & Bills
4821|Telegraph services|Telegraph|Utilities & Bills
4899|Cable, satellite, pay TV, radio and streaming|Cable TV and streaming|Utilities & Bills
8011|Doctors (not elsewhere classified)|Doctors|Health
8021|Dentists and orthodontists|Dentists|Health
8031|Osteopaths|Osteopaths|Health
8041|Chiropractors|Chiropractors|Health
8042|Optometrists and ophthalmologists|Eye doctors|Health
8043|Opticians and eyeglasses|Opticians|Health
8049|Podiatrists and chiropodists|Podiatrists|Health
8050|Nursing and personal care facilities|Nursing care|Health
8062|Hospitals|Hospitals|Health
8071|Medical and dental laboratories|Laboratories|Health
8099|Medical services and health practitioners (not elsewhere classified)|Health services|Health
5912|Drug stores and pharmacies|Pharmacies|Health
5122|Drugs, drug proprietaries and druggist sundries|Wholesale drugs|Health
5047|Medical, dental and ophthalmic equipment|Medical equipment|Health
5975|Hearing aids: sales and service|Hearing aids|Health
5976|Orthopaedic goods and prosthetic devices|Orthopaedic goods|Health
4119|Ambulance services|Ambulance|Health
0742|Veterinary services|Veterinary|Health
8211|Elementary and secondary schools|Schools|Education
8220|Colleges, universities and professional schools|Colleges|Education
8241|Correspondence schools|Correspondence courses|Education
8244|Business and secretarial schools|Business schools|Education
8249|Trade and vocational schools|Vocational schools|Education
8299|Schools and educational services (not elsewhere classified)|Education services|Education
8351|Child care services|Child care|Education
7911|Dance halls, studios and schools|Dance|Education
6300|Insurance sales, underwriting and premiums|Insurance|Insurance
6513|Real estate agents and managers: rentals|Rent|Rent
6540|Wallet and prepaid funding (top-ups); before June 2026 UPI gift cards used this too|Wallet top-up|Wallet Load
7016|Gift cards and vouchers bought on UPI (NPCI code since 31 May 2026)|Gift cards|Gift Cards
9399|Government services (not elsewhere classified)|Government|Government & Tax
9311|Tax payments|Tax|Government & Tax
9211|Court costs, including alimony and child support|Court costs|Government & Tax
9222|Fines|Fines|Government & Tax
9223|Bail and bond payments|Bail|Government & Tax
9402|Postal services (government only)|Postal|Government & Tax
9405|Intra-government purchases|Government|Government & Tax
7832|Motion picture theatres|Cinemas|Entertainment
7829|Motion picture and video production|Film production|Entertainment
7841|Video tape rental stores|Video rental|Entertainment
7922|Theatrical producers and ticket agencies|Ticketing|Entertainment
7929|Bands, orchestras and entertainers|Live acts|Entertainment
7932|Billiard and pool establishments|Pool halls|Entertainment
7933|Bowling alleys|Bowling|Entertainment
7941|Commercial sports, sports clubs, athletic fields and promoters|Sports clubs|Entertainment
7991|Tourist attractions and exhibits|Attractions|Entertainment
7992|Golf courses (public)|Golf|Entertainment
7993|Video amusement game supplies|Game supplies|Entertainment
7994|Video game arcades|Arcades|Entertainment
7996|Amusement parks, carnivals and circuses|Amusement parks|Entertainment
7997|Membership clubs: sports, recreation, athletic and gyms|Gyms and clubs|Fitness & Beauty
7998|Aquariums, seaquariums and dolphinariums|Aquariums|Entertainment
7999|Recreation services (not elsewhere classified)|Recreation|Entertainment
5815|Digital goods: media, books, movies and music|Digital media|Entertainment
5816|Digital goods: games|Games|Entertainment
5817|Digital goods: applications (excluding games)|Apps|Software & Apps
5818|Digital goods: large and multi-category|Digital goods|Software & Apps
7800|Government-owned lotteries|Lotteries|Other
7801|Government licensed online casinos|Online gaming|Other
7802|Government licensed horse and dog racing|Racing|Other
7995|Betting: lottery, casino chips and off-track|Betting|Other
6010|Financial institutions: manual cash disbursements|Cash|Finance
6011|Financial institutions: ATMs and automated cash|Cash|Finance
6012|Financial institutions: merchandise and services|Financial services|Finance
6051|Foreign currency, money orders and quasi-cash|Forex and quasi-cash|Finance
6211|Securities brokers and dealers|Investments|Finance
4829|Wire transfers and money orders|Money transfer|Finance
7210|Laundry, cleaning and garment services|Laundry|Services
7211|Laundries: family and commercial|Laundry|Services
7216|Dry cleaners|Dry cleaning|Services
7217|Carpet and upholstery cleaning|Cleaning|Services
7221|Photographic studios|Photo studios|Services
7230|Beauty and barber shops|Salons|Fitness & Beauty
7251|Shoe repair, shoe shine and hat cleaning|Shoe repair|Services
7261|Funeral services and crematories|Funeral|Services
7273|Dating and escort services|Dating|Services
7276|Tax preparation services|Tax preparation|Services
7277|Counselling services: debt, marriage and personal|Counselling|Services
7278|Buying and shopping services and clubs|Shopping services|Services
7296|Clothing rental: costumes and uniforms|Clothing rental|Services
7297|Massage parlours|Massage|Fitness & Beauty
7298|Health and beauty spas|Spas|Fitness & Beauty
7299|Miscellaneous personal services|Personal services|Services
7311|Advertising services|Advertising|Services
7321|Consumer credit reporting agencies|Credit reporting|Services
7333|Commercial photography, art and graphics|Commercial art|Services
7338|Quick copy and reproduction services|Copy shops|Services
7339|Stenographic and secretarial support services|Secretarial|Services
7342|Exterminating and disinfecting services|Pest control|Services
7349|Cleaning, maintenance and janitorial services|Cleaning|Services
7361|Employment agencies and temporary help|Employment|Services
7372|Computer programming, data processing and design|IT services|Software & Apps
7375|Information retrieval services|Information services|Services
7379|Computer maintenance and repair|Computer repair|Services
7392|Management, consulting and public relations|Consulting|Services
7393|Detective, protective and armoured car services|Security|Services
7394|Equipment, tool, furniture and appliance rental|Equipment rental|Services
7395|Photofinishing laboratories and photo developing|Photofinishing|Services
7399|Business services (not elsewhere classified)|Business services|Services
7641|Furniture reupholstery and repair|Furniture repair|Services
7692|Welding services|Welding|Services
7699|Miscellaneous repair shops and related services|Repairs|Services
1520|General contractors: residential and commercial|Contractors|Services
1711|Heating, plumbing and air conditioning contractors|Plumbing and AC|Services
1731|Electrical contractors|Electricians|Services
1740|Masonry, stonework, tile and plastering contractors|Masonry|Services
1750|Carpentry contractors|Carpentry|Services
1761|Roofing, siding and sheet metal contractors|Roofing|Services
1771|Concrete work contractors|Concrete|Services
1799|Special trade contractors (not elsewhere classified)|Trade contractors|Services
0780|Landscaping and horticultural services|Landscaping|Services
0763|Agricultural cooperatives|Agriculture|Other
4214|Motor freight carriers, moving and storage|Freight and moving|Services
4215|Courier services|Courier|Services
4225|Public warehousing and storage|Storage|Services
8111|Legal services and attorneys|Legal|Services
8398|Charitable and social service organisations|Donations|Donations
8641|Civic, social and housing associations|Associations|Other
8651|Political organisations|Political|Donations
8661|Religious organisations|Religious organisations|Donations
8675|Automobile associations|Auto clubs|Other
8699|Membership organisations (not elsewhere classified)|Memberships|Other
8734|Testing laboratories (non-medical)|Testing labs|Services
8911|Architectural, engineering and surveying services|Engineering|Services
8931|Accounting, auditing and bookkeeping|Accounting|Services
8999|Professional services (not elsewhere classified)|Professional services|Services
9950|Intra-company purchases|Intra-company|Other
0743|Wine producers|Wine|Shopping
2741|Publishing and printing|Publishing|Services
2791|Typesetting and plate making|Printing|Services
2842|Specialty cleaning and sanitation products|Cleaning supplies|Services
4011|Railroads (freight)|Railways|Travel
4813|Telecom services by access number|Telecom|Utilities & Bills
5039|Construction materials (not elsewhere classified)|Building materials|Shopping
5051|Metal service centres|Metals|Shopping
5072|Hardware equipment and supplies|Hardware|Shopping
5074|Plumbing and heating equipment|Plumbing supplies|Shopping
5085|Industrial supplies|Industrial supplies|Shopping
5169|Chemicals and allied products|Chemicals|Shopping
5198|Paints, varnishes and supplies|Paint|Shopping
5262|Online marketplaces|Online marketplaces|Shopping
5552|Electric vehicle charging|EV charging|Car & Bike
5935|Wrecking and salvage yards|Scrap yards|Services
6050|Quasi-cash: customer financial institution|Quasi-cash|Finance
6381|Insurance premiums|Insurance|Insurance
6399|Insurance (not elsewhere classified)|Insurance|Insurance
6532|Payment transaction: financial institution|Payments|Finance
6533|Payment transaction: merchant|Payments|Finance
6536|Money transfer within the country|Money transfer|Finance
6537|Money transfer between countries|Money transfer|Finance
6538|Money transfer (funding)|Money transfer|Wallet Load
6539|Funding transaction|Wallet top-up|Wallet Load
6541|Wallet funding|Wallet top-up|Wallet Load
6542|Wallet funding|Wallet top-up|Wallet Load
6543|Wallet funding|Wallet top-up|Wallet Load
7322|Debt collection agencies|Collections|Finance
9406|Government-owned lotteries|Lotteries|Other`.split('\n').map(l=>l.split('|'));
const MSP={"infinia":[{"n":"Fee waiver","g":1000000,"r":14750,"p":"year"}],"dinersblack":[{"n":"10,000 bonus points","g":400000,"r":10000,"p":"quarter"},{"n":"Fee waiver","g":800000,"r":11800,"p":"year"}],"regalia":[{"n":"₹1,500 voucher","g":150000,"r":1500,"p":"quarter"},{"n":"Fee waiver","g":400000,"r":2950,"p":"year"},{"n":"₹5,000 flight voucher","g":500000,"r":5000,"p":"year"},{"n":"Second ₹5,000 flight voucher","g":750000,"r":5000,"p":"year"}],"dinersprivilege":[{"n":"₹1,500 voucher","g":150000,"r":1500,"p":"quarter"},{"n":"Fee waiver","g":300000,"r":1180,"p":"year"}],"millennia":[{"n":"₹1,000 voucher","g":100000,"r":1000,"p":"quarter"},{"n":"Fee waiver","g":100000,"r":1180,"p":"year"}],"swiggyhdfc":[{"n":"Fee waiver","g":200000,"r":590,"p":"year"}],"moneybackplus":[{"n":"Fee waiver","g":50000,"r":590,"p":"year"}],"freedom":[{"n":"Fee waiver","g":50000,"r":590,"p":"year"}],"pixelplay":[{"n":"Fee waiver","g":100000,"r":590,"p":"year"}],"pixelgo":[{"n":"Fee waiver","g":50000,"r":295,"p":"year"}],"hdfcupirupay":[{"n":"Fee waiver","g":25000,"r":117,"p":"year"}],"phonepeuno":[{"n":"Fee waiver","g":100000,"r":589,"p":"year"}],"phonepeultimo":[{"n":"Fee waiver","g":200000,"r":1179,"p":"year"}],"neu":[{"n":"Fee waiver","g":300000,"r":1769,"p":"year"}],"neuplus":[{"n":"Fee waiver","g":100000,"r":589,"p":"year"}],"hdfcirctc":[{"n":"Fee waiver","g":150000,"r":590,"p":"year"}],"hdfcio":[{"n":"Fee waiver","g":50000,"r":590,"p":"year"}],"magnus":[{"n":"Fee waiver","g":2500000,"r":14750,"p":"year"}],"burgundy":[{"n":"Fee waiver","g":3000000,"r":35400,"p":"year"}],"axisreserve":[{"n":"Fee waiver","g":3500000,"r":59000,"p":"year"}],"axisselect":[{"n":"Fee waiver","g":800000,"r":3540,"p":"year"}],"axisprivilege":[{"n":"Fee waiver","g":500000,"r":1770,"p":"year"},{"n":"10,000 points","g":250000,"r":2000,"p":"year"}],"axisrewards":[{"n":"Fee waiver","g":200000,"r":1180,"p":"year"}],"flipaxis":[{"n":"Fee waiver","g":350000,"r":590,"p":"year"}],"flipsuper":[{"n":"Fee waiver","g":200000,"r":590,"p":"year"}],"airtel":[{"n":"Fee waiver","g":200000,"r":590,"p":"year"}],"ace":[{"n":"Fee waiver","g":200000,"r":589,"p":"year"}],"c1795443141889":[{"n":"Fee waiver","g":400000,"r":1180,"p":"year"}],"freechargeplus":[{"n":"Fee waiver","g":50000,"r":413,"p":"year"}],"ioaxisstd":[{"n":"Fee waiver","g":350000,"r":590,"p":"year"}],"ioaxis":[{"n":"Fee waiver","g":30000,"r":1180,"p":"year"}],"axisshoppers":[{"n":"Fee waiver","g":100000,"r":590,"p":"year"}],"samsungsig":[{"n":"Fee waiver","g":200000,"r":590,"p":"year"}],"samsunginf":[{"n":"Fee waiver","g":700000,"r":5900,"p":"year"}],"rubyx":[{"n":"Fee waiver","g":300000,"r":2360,"p":"year"}],"sapphiro":[{"n":"Fee waiver","g":600000,"r":4130,"p":"year"},{"n":"4,000 points","g":400000,"r":0,"p":"year"}],"coral":[{"n":"Fee waiver","g":150000,"r":590,"p":"year"}],"emeralde":[{"n":"Fee waiver","g":1000000,"r":14160,"p":"year"}],"emeraldepm":[{"n":"Fee waiver","g":1000000,"r":14749,"p":"year"},{"n":"₹3,000 travel voucher","g":400000,"r":3000,"p":"year"},{"n":"Second ₹3,000 travel voucher","g":800000,"r":3000,"p":"year"}],"timesblack":[{"n":"Fee waiver","g":2500000,"r":23600,"p":"year"}],"expressions":[{"n":"Fee waiver","g":150000,"r":589,"p":"year"}],"hpclcoral":[{"n":"Fee waiver","g":50000,"r":235,"p":"year"}],"hpclsuper":[{"n":"Fee waiver","g":150000,"r":590,"p":"year"}],"mmticici":[{"n":"Fee waiver","g":300000,"r":1179,"p":"year"}],"adanisig":[{"n":"Fee waiver","g":600000,"r":5900,"p":"year"}],"adaniplat":[{"n":"Fee waiver","g":300000,"r":885,"p":"year"}],"sbicb":[{"n":"Fee waiver","g":200000,"r":1179,"p":"year"}],"sclick":[{"n":"Fee waiver","g":100000,"r":589,"p":"year"}],"ssave":[{"n":"Fee waiver","g":100000,"r":589,"p":"year"}],"sbielite":[{"n":"Fee waiver","g":1000000,"r":5899,"p":"year"},{"n":"10,000 points","g":300000,"r":2500,"p":"year"},{"n":"10,000 more points","g":400000,"r":2500,"p":"year"},{"n":"15,000 more points","g":500000,"r":3750,"p":"year"},{"n":"15,000 last points","g":800000,"r":3750,"p":"year"}],"sbiprime":[{"n":"₹1,000 Pizza Hut voucher","g":50000,"r":1000,"p":"quarter"},{"n":"Fee waiver","g":300000,"r":3539,"p":"year"},{"n":"₹7,000 voucher","g":500000,"r":7000,"p":"year"}],"sbiaurum":[{"n":"Fee waiver","g":1200000,"r":11799,"p":"year"}],"sbipulse":[{"n":"Fee waiver","g":200000,"r":1769,"p":"year"}],"sbimileselite":[{"n":"Fee waiver","g":1500000,"r":5899,"p":"year"}],"sbimilesprime":[{"n":"Fee waiver","g":1000000,"r":3539,"p":"year"}],"sbimiles":[{"n":"Fee waiver","g":600000,"r":1769,"p":"year"}],"sbititan":[{"n":"Fee waiver","g":300000,"r":3539,"p":"year"}],"sbirelprime":[{"n":"Fee waiver","g":300000,"r":3539,"p":"year"}],"sbineuinf":[{"n":"Fee waiver","g":300000,"r":1769,"p":"year"}],"sbineuplus":[{"n":"Fee waiver","g":100000,"r":589,"p":"year"}],"sbibpclocta":[{"n":"Fee waiver","g":200000,"r":1769,"p":"year"}],"bpcl":[{"n":"Fee waiver","g":100000,"r":589,"p":"year"}],"sbiirctcpremier":[{"n":"Fee waiver","g":200000,"r":1769,"p":"year"}],"sbiflipkart":[{"n":"Fee waiver","g":350000,"r":590,"p":"year"}],"sbiphonepeblack":[{"n":"Fee waiver","g":300000,"r":1769,"p":"year"}],"sbiphonepepurple":[{"n":"Fee waiver","g":100000,"r":589,"p":"year"}],"sbiapolloselect":[{"n":"Fee waiver","g":300000,"r":1769,"p":"year"}],"sbiapollo":[{"n":"Fee waiver","g":100000,"r":589,"p":"year"}],"sbipaytmselect":[{"n":"Fee waiver","g":200000,"r":1769,"p":"year"}],"sbieternal":[{"n":"Fee waiver","g":200000,"r":589,"p":"year"}],"kzen":[{"n":"Fee waiver","g":150000,"r":1770,"p":"year"}],"kleague":[{"n":"Fee waiver","g":50000,"r":589,"p":"year"}],"kwhite":[{"n":"Fee waiver","g":500000,"r":3540,"p":"year"},{"n":"₹2,000 reward","g":200000,"r":2000,"p":"year"},{"n":"₹4,000 more","g":400000,"r":4000,"p":"year"},{"n":"₹6,000 more","g":600000,"r":6000,"p":"year"},{"n":"₹7,000 more","g":900000,"r":7000,"p":"year"},{"n":"₹8,000 more","g":1200000,"r":8000,"p":"year"}],"kairplus":[{"n":"Fee waiver","g":400000,"r":3540,"p":"year"}],"kair":[{"n":"Fee waiver","g":250000,"r":1179,"p":"year"}],"kcashbackplus":[{"n":"Fee waiver","g":200000,"r":885,"p":"year"}],"kiocl":[{"n":"Fee waiver","g":50000,"r":530,"p":"year"}],"indcelesta":[{"n":"Fee waiver","g":1000000,"r":5900,"p":"year"}],"yesmarquee":[{"n":"Fee waiver","g":1000000,"r":5899,"p":"year"}],"yesreserv":[{"n":"Fee waiver","g":300000,"r":2949,"p":"year"}],"yeselite":[{"n":"Fee waiver","g":200000,"r":1179,"p":"year"}],"yesselect":[{"n":"Fee waiver","g":100000,"r":707,"p":"year"}],"yesessence":[{"n":"Fee waiver","g":100000,"r":943,"p":"year"}],"yesace":[{"n":"Fee waiver","g":50000,"r":589,"p":"year"}],"idfcgaj":[{"n":"Fee waiver","g":1000000,"r":14750,"p":"year"}],"idfcdiamond":[{"n":"Fee waiver","g":600000,"r":3540,"p":"year"}],"idfcpower":[{"n":"Fee waiver","g":50000,"r":235,"p":"year"}],"idfcpowerplus":[{"n":"Fee waiver","g":150000,"r":589,"p":"year"}],"idfcearn":[{"n":"Fee waiver","g":100000,"r":589,"p":"year"}],"idfcwowblack":[{"n":"Fee waiver","g":150000,"r":885,"p":"year"}],"auzenithplus":[{"n":"1,000 points","g":75000,"r":1000,"p":"month"},{"n":"Fee waiver","g":800000,"r":5899,"p":"year"}],"auzenith":[{"n":"1,000 points","g":50000,"r":0,"p":"month"},{"n":"Fee waiver","g":500000,"r":9439,"p":"year"}],"auananta":[{"n":"Fee waiver","g":300000,"r":2360,"p":"year"},{"n":"5,000 points","g":250000,"r":1250,"p":"year"}],"aulaksya":[{"n":"Fee waiver","g":200000,"r":1180,"p":"year"}],"auvetta":[{"n":"Fee waiver","g":150000,"r":3539,"p":"year"}],"auxcite":[{"n":"Fee waiver","g":100000,"r":294,"p":"year"}],"auxciteultra":[{"n":"Fee waiver","g":200000,"r":884,"p":"year"}],"auprathama":[{"n":"Fee waiver","g":75000,"r":118,"p":"year"}],"aualtura":[{"n":"₹50 cashback","g":10000,"r":50,"p":"month"},{"n":"Fee waiver","g":40000,"r":235,"p":"year"}],"aualturaplus":[{"n":"500 points","g":20000,"r":125,"p":"month"},{"n":"Fee waiver","g":80000,"r":589,"p":"year"}],"auxciteace":[{"n":"Fee waiver","g":200000,"r":884,"p":"year"}],"autejas":[{"n":"Fee waiver","g":150000,"r":590,"p":"year"}],"rblnova":[{"n":"Fee waiver","g":1000000,"r":14750,"p":"year"}],"xtra":[{"n":"1,000 fuel points","g":75000,"r":500,"p":"quarter"},{"n":"Fee waiver","g":275000,"r":1770,"p":"year"}],"iocl":[{"n":"Fee waiver","g":175000,"r":590,"p":"year"}],"rblduetplus":[{"n":"Fee waiver","g":400000,"r":1769,"p":"year"}],"rblpatvish":[{"n":"Fee waiver","g":150000,"r":589,"p":"year"}],"rblplay":[{"n":"Fee waiver","g":150000,"r":590,"p":"year"}],"rblbinge":[{"n":"Fee waiver","g":100000,"r":1179,"p":"year"}],"rblshoprite":[{"n":"Fee waiver","g":150000,"r":590,"p":"year"}],"bobeterna":[{"n":"Fee waiver","g":250000,"r":2949,"p":"year"}],"bobpremier":[{"n":"Fee waiver","g":120000,"r":1180,"p":"year"}],"bobselect":[{"n":"Fee waiver","g":70000,"r":885,"p":"year"}],"bobtiara":[{"n":"Fee waiver","g":250000,"r":2949,"p":"year"}],"bobeasy":[{"n":"Fee waiver","g":35000,"r":590,"p":"year"}],"bobhpcl":[{"n":"Fee waiver","g":50000,"r":589,"p":"year"}],"c1795443162442":[{"n":"Fee waiver","g":500000,"r":5900,"p":"year"}],"bobetihad":[{"n":"Fee waiver","g":300000,"r":2950,"p":"year"}],"pnbsignature":[{"n":"Fee waiver","g":300000,"r":2000,"p":"fy"}],"pnbmillennial":[{"n":"Fee waiver","g":100000,"r":999,"p":"fy"}],"pnbbliss":[{"n":"Fee waiver","g":100000,"r":510,"p":"year"}],"pnbluxurarupay":[{"n":"Fee waiver","g":800000,"r":8850,"p":"year"},{"n":"10,000 points","g":500000,"r":0,"p":"year"},{"n":"14,000 points","g":1000000,"r":0,"p":"year"},{"n":"26,000 points","g":1500000,"r":0,"p":"year"}],"pnbluxuravisa":[{"n":"Fee waiver","g":600000,"r":2359,"p":"year"},{"n":"10,000 points","g":500000,"r":0,"p":"year"},{"n":"14,000 points","g":1000000,"r":0,"p":"year"},{"n":"26,000 points","g":1500000,"r":0,"p":"year"}],"hsbctravelone":[{"n":"Fee waiver","g":800000,"r":5899,"p":"year"}],"hsbclive":[{"n":"Fee waiver","g":200000,"r":1179,"p":"year"}],"hsbcrupaycb":[{"n":"Fee waiver","g":200000,"r":589,"p":"year"}],"screwards":[{"n":"Fee waiver","g":150000,"r":1180,"p":"year"}],"scsmart":[{"n":"Fee waiver","g":120000,"r":589,"p":"year"}],"scmanhattan":[{"n":"Fee waiver","g":120000,"r":1179,"p":"year"}],"scsvt":[{"n":"Fee waiver","g":90000,"r":885,"p":"year"}],"sceasemytrip":[{"n":"Fee waiver","g":50000,"r":413,"p":"year"}],"amexmrcc":[{"n":"Fee waiver","g":150000,"r":5310,"p":"year"}],"amexsmartearn":[{"n":"Fee waiver","g":40000,"r":584,"p":"year"}],"amexplatreserve":[{"n":"Fee waiver","g":1000000,"r":11800,"p":"year"}],"eqselfe":[{"n":"Fee waiver","g":240000,"r":1180,"p":"year"}],"eqpowermiles":[{"n":"Fee waiver","g":480000,"r":5900,"p":"year"}],"swiggy":[{"n":"Fee waiver","g":200000,"r":1000,"p":"year"}],"atlas":[{"n":"2,500 miles","g":300000,"r":5000,"p":"year","r2":2500,"on":"2027-01-01"},{"n":"2,500 more miles","g":750000,"r":5000,"p":"year","r2":2500,"on":"2027-01-01"},{"n":"5,000 more miles","g":1500000,"r":10000,"p":"year","r2":5000,"on":"2027-01-01"}],"sbikrisapex":[{"n":"10,000 miles","g":500000,"r":10000,"p":"year"},{"n":"3,000 more miles","g":1000000,"r":3000,"p":"year"}],"sbilandmarkprime":[{"n":"20,000 points","g":500000,"r":0,"p":"year"}],"sbitataselect":[{"n":"₹3,000 voucher","g":400000,"r":3000,"p":"year"},{"n":"Second ₹3,000 voucher","g":500000,"r":3000,"p":"year"}],"indavios":[{"n":"18,000 Avios","g":800000,"r":0,"p":"year"},{"n":"18,000 more Avios","g":1600000,"r":0,"p":"year"}],"idfcmayura":[{"n":"7,500 points","g":800000,"r":1875,"p":"year"},{"n":"15,000 points","g":1500000,"r":3750,"p":"year"}],"idfcindigo":[{"n":"5,000 BluChips","g":200000,"r":5000,"p":"year"},{"n":"5,000 BluChips, second","g":500000,"r":5000,"p":"year"},{"n":"5,000 BluChips, third","g":800000,"r":5000,"p":"year"},{"n":"5,000 BluChips, fourth","g":1000000,"r":5000,"p":"year"},{"n":"5,000 BluChips, fifth","g":1200000,"r":5000,"p":"year"}],"idfcswyp":[{"n":"200 points","g":5000,"r":50,"p":"month"},{"n":"500 points","g":10000,"r":125,"p":"month"},{"n":"1,000 points","g":15000,"r":250,"p":"month"},{"n":"2,000 points","g":30000,"r":500,"p":"month"},{"n":"4,000 points","g":60000,"r":1000,"p":"month"}],"auixigo":[{"n":"5,000 points","g":75000,"r":1250,"p":"quarter"}],"rblmaximaplus":[{"n":"10,000 points","g":250000,"r":2500,"p":"year"},{"n":"10,000 more points","g":400000,"r":2500,"p":"year"}],"rblsafari":[{"n":"10,000 points","g":250000,"r":2500,"p":"year"},{"n":"15,000 more points","g":500000,"r":3750,"p":"year"},{"n":"₹10,000 voucher","g":750000,"r":10000,"p":"year"}],"rblsafarilite":[{"n":"5,000 points","g":250000,"r":1250,"p":"year"},{"n":"10,000 points","g":500000,"r":2500,"p":"year"}],"rblapex":[{"n":"₹1,000 cashback","g":200000,"r":1000,"p":"year"},{"n":"₹2,000 more cashback","g":400000,"r":2000,"p":"year"}],"rbltvsgold":[{"n":"₹500 voucher","g":50000,"r":500,"p":"quarter"},{"n":"6,000 points","g":250000,"r":1500,"p":"year"}],"rbltvs":[{"n":"2,000 points","g":150000,"r":500,"p":"year"}],"rbldmi":[{"n":"2,000 points","g":50000,"r":500,"p":"quarter"}],"rblcookies":[{"n":"Monthly fee waiver","g":5000,"r":118,"p":"month"}],"amexplatinumtravel":[{"n":"₹20,000 Taj gift card","g":700000,"r":20000,"p":"year"}]};
let CREN={},BREN={},BKS=[],OWN0=null;
const crn=c=>Object.prototype.hasOwnProperty.call(CREN,c)?CREN[c]:c,brn=b=>Object.prototype.hasOwnProperty.call(BREN,b)?BREN[b]:b;
const MCCT={};
MCCD.forEach(r=>MCCT[r[0]]=[r[2],r[3]]);
const MCCDESC={};
MCCD.forEach(r=>MCCDESC[r[0]]=r[1]);
let MCCX=[];
function applyMCCX(list){MCCX=Array.isArray(list)?list.filter(x=>x&&/^\d{4}$/.test(x.m)):[];
  MCCX.forEach(x=>{const d=(x.d||'Custom code')+(x.n&&x.n!=='All'?' ('+x.n+')':''),row=[x.m,d,x.s||x.c||'Other',x.c||'Other'],i=MCCD.findIndex(r=>r[0]===x.m);if(i>=0)MCCD[i]=row;else MCCD.push(row);MCCT[x.m]=[row[2],row[3]];MCCDESC[x.m]=d;try{MCCM.set(+x.m,[d,row[3]])}catch(e){}})}
const effM=()=>S.form.ova?'Item purchase':(S.eff||S.form.m);
const TYPES={atlas:'miles',magnus:'miles',burgundy:'miles',c1795443162442:'miles',sbicb:'cashback',amzicici:'cashback',flipaxis:'cashback',swiggy:'cashback',millennia:'cashback',airtel:'cashback',ace:'cashback'};
const typeOf=c=>c.type!==undefined?c.type:(TYPES[c.id]||'');
const MM={};
const mccs=e=>String(e&&e.m||'').match(/\d{4}/g)||[];
let FAM=null,FST=null;
const inFam=()=>!!(ON&&FAM&&FAM.family);
let FHIST=[],TXPULL=0;
const earn=(c,r,a)=>{const p=+c.per>0?+c.per:0,v=p?Math.floor(a/p)*p*r/100:a*r/100,B=c.base||c.baseOff||c.baseOn||0;let pt=null;if(p&&+c.pts>0&&B>0)pt=v/pvU(c);return{v,pt}};
const ptu=c=>typeOf(c)==='miles'?'miles':'points';
const fpt=n=>(Math.round(n*100)/100).toLocaleString('en-IN');
const rr=n=>+(+n).toFixed(2);
const salaryDay=()=>{const d=new Date(Date.now()+IST),t=d.getUTCDate(),last=new Date(Date.UTC(d.getUTCFullYear(),d.getUTCMonth()+1,0)).getUTCDate();return t===1||t===last};
const PVDEF={regalia:1};
const pv0=c=>{const B=+(c.base||c.baseOff||c.baseOn)||0;return c&&c.pts&&+c.per>0&&B>0?B/100*c.per/c.pts:0};
const pvU=c=>{if(!c)return 0;const u=+((me()||{}).pv||{})[c.id];if(u>0)return u;if(+c.pv>0)return +c.pv;return PVDEF[c.id]||pv0(c)};
const pk=c=>{if(!c||typeOf(c)==='cashback')return 1;const a=pv0(c),b=pvU(c);return a>0&&b>0?b/a:1};
function score(card,f){const x=slabAdj(card,score1(card,f),f),k=pk(card);if(k===1)return x;const y={...x,r:(+x.r||0)*k};if(x.cp>0)y.cp=x.cp*k;return y}
function score0(card,f){
  f=snCode(crn(f.c)===f.c?f:{...f,c:crn(f.c)});const e=EXCL[card.id]||{z:[],o:{}},xc=bkCls(card,f),nx=nxHit(card,f),cz=cdHas(e.x,f),ex=!!nx||cz||e.z.includes(xc)&&!cdHas(e.k,f),mn=String(f.m).toLowerCase();let best=null,mb=null;
  let low=null;for(const k of card.rules.concat(rwX(card))){
    if(k.sd&&!salaryDay()||k.wk&&!k.t&&!wkEnd()||k.mn&&f.am>0&&f.am<k.mn||k.op&&!opOn(card,k.op))continue;
    if(k.ch&&k.ch!==f.ch)continue;
    if(k.ex&&[].concat(k.ex).some(x=>x.toLowerCase()===mn))continue;
    if(k.m&&!rwNames(k,mn,f)){const a=rwMore(k).also;if(ex||!a||!a.has(String(f.mc||''))||(f.kd==='ota'&&a.has('4511')))continue;if(!(+k.r>0)||k.r<(f.ch==='online'?(card.baseOn??card.base):(card.baseOff??card.base))){if(!low||k.r<low.r)low={r:+k.r||0,n:k.n,cp:k.cp,cr:k.cr,ca:k.ca,cx:k.cx,kc:k.c||'',op:k.op,...(k.r>0?{}:{x:true})};continue}}else if(k.m){
      if(!mb||k.r>mb.r)mb={r:+k.r||0,n:k.n,cp:k.cp,cr:k.cr,ca:k.ca,cx:k.cx,kc:k.c||'',op:k.op};continue}
    if(ex||rwOut(k,f)||(k.mc&&!k.m?!mcFits(k,f,xc):k.c&&!k.m&&!(k.t?rwXf(k,f)&&(k.only||rwFits(k,f,xc)):rwFits(k,f,xc)))||(k.t&&!k.c&&!k.m&&!rwXf(k,f)))continue;
    if(!best||k.r>best.r)best={r:k.r,n:k.n,cp:k.cp,cr:k.cr,ca:k.ca,cx:k.cx,kc:k.c||'',op:k.op};
  }
  /* a rule that names this merchant is the most specific one: it wins over category rules and the base rate, even when it is lower (or zero) */
  if(mb&&f.itc&&ex)mb=null;
  if(mb)return mb.r>0?mb:{r:0,n:mb.n||(f.m+' earns no rewards on this card'),x:true};
  const B=f.ch==='online'?(card.baseOn??card.base):(card.baseOff??card.base);
  if(low)return low;if(best&&best.r>=B)return best;
  if(cz&&!e.z.includes(xc))return{r:0,n:bkAs((mccSh(String(f.mc))||'these shops').toLowerCase(),false,0),x:true};if(ex){const o=nx&&!e.z.includes(xc)||cz?0:+e.o[xc]||0;return o>0?{r:o,n:bkSay(card,f,xc,o),...((e.oc||{})[xc]||{})}:{r:0,n:nx&&!e.z.includes(xc)?bkAs(nx,nx==='online gaming',0):bkSay(card,f,xc,0),x:true}}
  return{r:B,n:B>0?(card.baseOn!=null&&card.baseOff!=null&&+card.baseOn!==+card.baseOff?(f.ch==='offline'?'Its usual rate in shops':'Its usual rate online'):'Its usual rate on everyday spends'):'Rewards only on this card’s own offers',bs:1,...(card.bc&&+card.bc.v>0&&B>0?{cp:+card.bc.v,cr:card.bc.cr||'m',ca:0,kc:'base'}:{})};
}
const CAPW={month:'monthly',year:'yearly',txn:'per-transaction',m:'monthly',q:'quarterly',y:'yearly',t:'per purchase'};
const pval=c=>{const B=c.base||c.baseOff||c.baseOn||0;return c.pts&&+c.per>0&&B>0?B/100*c.per/c.pts:0};
function capApply(c0,x,a,v,f,nt){const k=pk(c0),c=k===1?c0:{...c0,base:c0.base*k,baseOn:c0.baseOn!=null?c0.baseOn*k:undefined,baseOff:c0.baseOff!=null?c0.baseOff*k:undefined,caps:(c0.caps||[]).map(d=>({...d,v:d.v*k}))};
  const Bc=f.ch==='online'?(c.baseOn??c.base):(c.baseOff??c.base),B0=c.baseOff??c.base,mn=String(f.m).toLowerCase(),CB=capBook()[c0.id];let per=false;
  if(x.cp>0&&x.r>0){const full=+x.cp,us=capUsed(c0.id,x,f),cp=Math.max(0,full-us),w=CAPW[x.cr]||'monthly',af=x.cx?Bc:Math.min(x.ca!=null?+x.ca:Bc,x.r),rt=(x.cx?Math.max(0,x.r-Bc):x.r)/100,sy=af>0?rr(af)+'%':'nothing';
    if(rt>0&&a*rt>cp+1e-9){const sp=cp/rt;v=x.cx?a*Bc/100+cp:cp+Math.max(0,a-sp)*af/100;
      nt.push(us>=1?(cp<1?'Your '+inr2(full)+' '+w+' limit is used up, so this earns '+sy:inr2(us)+' of your '+inr2(full)+' '+w+' limit is used: the next '+inr2(Math.round(sp))+' earns '+rr(x.r)+'%, the rest '+sy):x.cx?'The extra reward on this spend stops at '+inr2(full)+' '+w:'Limit reached: only the first '+inr2(Math.round(sp))+' of this spend earns '+rr(x.r)+'% ('+inr2(full)+' '+w+' limit); the rest earns '+sy)}}
  const L=(c.caps||[]).slice();if(+c.cap>0)L.push({v:+c.cap,per:c.capPer||'month',u:1});
  for(const d0 of L){const us=CB&&CB.t>0&&!d0.ch&&!d0.only&&!d0.skip&&!d0.cx&&/^m/.test(d0.per||'m')?Math.min(d0.v,CB.t):0,d=us>=1?{...d0,v:d0.v-us}:d0;
    if(d.ch&&d.ch!==f.ch)continue;
    if(d.only&&![].concat(d.only).some(y=>String(y).toLowerCase()===mn))continue;
    if(d.skip&&[].concat(d.skip).some(y=>String(y).toLowerCase()===mn))continue;
    const w=CAPW[d.per]||'monthly';
    if(d.cx){const bon=v-a*B0/100;if(bon>d.v){v=a*B0/100+d.v;nt.push('Card limit: the extra reward stops at '+inr2(d.v)+' '+w);if(d.per!=='t')per=true}}
    else if(v>d.v){const v0=v,af=Math.min(+d.ca||0,v/a*100),sp=d.v/(v/a),nv=d.v+Math.max(0,a-sp)*af/100;
      nt.push(d.u?'Capped at the '+inr2(d.v)+' '+w+' reward limit ('+inr2(v0)+' without it)':'Card limit reached: rewards stop at '+inr2(d.v)+' '+w+(af>0?', then '+rr(af)+'%':''));v=nv;if(d.per!=='t')per=true}}
  return v}
const MS_RES=true,msT=s=>Date.parse(s+'T00:00:00+05:30');
const MSK={month:1,quarter:3,year:12,fy:12},MSPN={month:'this month',quarter:'this quarter',year:'this year',fy:'this financial year'},MSEV={month:'a month',quarter:'a quarter',year:'a year',fy:'a financial year',once:'in total'};
function msSpan(t,d=istDay()){const from=t.from||'',to=t.to||'',on=(y,m,q)=>{const L=new Date(Date.UTC(y,m+1,0)).getUTCDate();return new Date(Date.UTC(y,m,Math.min(q,L))).toISOString().slice(0,10)},prev=s=>new Date(Date.parse(s+'T00:00:00Z')-864e5).toISOString().slice(0,10);
  let a=from,b=to,rep=0;const K=MSK[t.per];if(K&&(t.per!=='year'||from)&&(d>=from||t.per==='fy')){const F=t.per!=='fy'&&from,[y,m]=d.split('-').map(Number),q=F?+from.slice(8):1,A=t.per==='fy'?3:F?+from.slice(0,4)*12+ +from.slice(5,7)-1:0,n=y*12+m-1,k=A+Math.floor((n-A)/K)*K,at=i=>on(Math.floor(i/12),i%12,q),i=at(k)>d?k-K:k;a=at(i);b=prev(at(i+K));if(to&&to<b)b=to;rep=1}
  return{a,b,rep,over:!!to&&d>to,soon:!!from&&d<from}}
const msSpent=(id,a,b)=>{let v=0,n=0;const nm=(me()||{}).name,Z=stAll().filter(s=>s.card===id),f=e=>{if(!(+e.amt>0)||e.id==='__gvtmp'||(e.cid?aoBase(e.cid):(CARDS.find(c=>c.name===e.card)||{}).id)!==id)return;const t=entTs(e);if(Z.length){const k=new Date(t+IST).toISOString().slice(0,10);if(Z.some(s=>k>=s.a&&k<=s.b))return}if(t>a&&t<=b){v+=+e.amt;n++}};(S.hist||[]).forEach(e=>{if(e.who===nm)f(e)});if(ON&&inFam())FHIST.forEach(f);Z.forEach(s=>Object.keys(s.d).forEach(k=>{const t=msT(k)+432e5;if(t>a&&t<=b){v+=s.d[k][0];n+=s.d[k][1]}}));return{v,n}};
function msNow(t){const base=Math.max(0,+t.cur||0);if(t.unit!=='₹')return{v:base,n:0,add:0};const P=msSpan(t),a=P.a?msT(P.a):0,b=P.b?msT(P.b)+864e5-1:Infinity,u=+t.upd||0,x=msSpent(t.card,Math.max(u,a-1),b);return{v:Math.round(((P.rep&&u<a?0:base)+x.v)*100)/100,n:x.n,add:x.v}}
const msCur=t=>msNow(t).v,msLive=t=>{const P=msSpan(t);return!P.over&&!P.soon};
const msFee=t=>/\bfees?\b|waiv/i.test((t&&t.name)||'');
const msElig=id=>(me().ms||[]).filter(t=>t.card===aoBase(id)&&!msFee(t)&&t.unit==='₹'&&t.show!==false&&+t.rw>0&&+(t.marks[0]||{}).t>0&&msLive(t)).map(t=>{const g=+t.marks[0].t,rw=+t.rw,c=Math.min(msCur(t),g);return{t,g,rw,left:rw*(1-c/g),rem:g-c}}).filter(e=>e.left>0).sort((a,b)=>a.rem-b.rem||(b.rw/b.g)-(a.rw/a.g));
const msBonus=(id,a)=>{const o={pct:0,b:0,left:0,rw:0,names:[],more:0,id:null},L=msElig(id);if(!L.length)return o;const e=L[0];o.id=e.t.id;o.more=L.length-1;o.names.push(e.t.name);o.pct=e.rw/e.g*100;o.rw=e.rw;o.left=e.left;o.b=a>0?Math.min(e.rw/e.g*a,e.left):0;return o};
const recommend=()=>{mspFix();const m=me(),pr=m.prio!==false,ids=aoUniq(m.cards.filter(id=>!(m.off||[]).includes(id))),a=S.amtUsed>0?S.amtUsed:0;const L=ids.map(id=>CARDS.find(c=>c.id===id)).filter(Boolean).map(c=>{const x={c,...score(c,{...S.form,m:effM(),am:a})},nt=[];
  const r0=x.r;let rb=r0;
  if(a>0){const e0=earn(c,r0,a),f={...S.form,m:effM()};let v=e0.v,pt=e0.pt;
    if(!x.x&&r0>0){const v1=capApply(c,x,a,v,f,nt);if(Math.abs(v1-v)>1e-9){v=v1;rb=v/a*100;const pv=pval(c);pt=pv>0?v/pv:(pt!=null&&e0.v>0?pt*v/e0.v:pt)}}
    x.v=v;x.pt=pt}
  if(MS_RES&&m.msOn!==false&&!x.x){const b=msBonus(c.id,a);
    if(b.names.length&&(a>0?b.b>0:b.pct>0)){const bp=a>0?b.b/a*100:b.pct;rb+=bp;x.ms=bp;x.msid=b.id;x.msn=b.names.join(' and ');x.msb=b.b;x.msleft=b.left;x.msrw=b.rw;x.msmore=b.more;if(a>0)x.v+=b.b;
      nt.push('Includes '+rr(bp)+'% from your goal '+x.msn)}}
  if(!x.x){const sp=sparkBonus(c.id,effM(),a);if(sp){rb+=sp.bp;x.sp=sp;if(a>0)x.v+=sp.b}}
  if(a>0){const v=slOver(c.id,a);if(v)x.lm=v}
  {const F=feeOf(c,{...S.form,m:effM()},a);if(a>0?F>=1:F>0){x.fee=F;x.fa=a>0}x.nr=+(rb-(F>0?(a>0?F/a*100:F):0)).toFixed(4)}if(x.op&&!opSaved(c)&&!opG(c).some(g=>(g.d||[]).includes(x.op)))nt.push('Choose your offers in the card’s settings');x.r=+rb.toFixed(4);if(nt.length)x.n=(x.n?x.n.replace(/[.\s]+$/,'')+'. ':'')+nt.join('. ');
  return x});
  const pos=x=>ids.indexOf(x.c.id);
  L.sort((a,b)=>b.nr-a.nr||(pr?pos(a)-pos(b):(a.c.name<b.c.name?-1:a.c.name>b.c.name?1:0)));
  if(pr)L.forEach((x,i)=>{const nx=L[i+1];if(nx&&nx.nr===x.nr&&pos(x)<pos(nx))x.hp=true});
  return L};
let SPARKS=[],ADMS=null,NOTES=[],ADMN=null;
const inr2=n=>{n=Number(n);return'₹'+n.toLocaleString('en-IN',{minimumFractionDigits:Math.round(n*100)%100?2:0,maximumFractionDigits:2})};
const SNCC=new Map(),SNCAT=["Grocery","Food Delivery","Dining","Fuel","Jewellery","Shopping","Electronics","Travel","Entertainment","Software & Apps","Health","Fitness & Beauty","Utilities & Bills","Rent","Insurance","Education","Government & Tax","Tolls","Wallet Load","Gift Cards","Car & Bike","Services","Donations","Finance","Other"],SNC1={"Titan":"Jewellery","Ethos Watches":"Jewellery","Helios":"Jewellery","Fossil":"Jewellery","Cult.fit":"Other","Gold's Gym":"Other","Anytime Fitness":"Other","Tata Power EZ Charge":"Fuel","Statiq":"Fuel","ChargeZone":"Fuel","Netflix":"Utilities & Bills","Discord":"Electronics","CRED":"Shopping","Bajaj Finserv":"Other","India Post":"Government & Tax","Urban Company":"Other","Porter":"Other","Delhivery":"Other","DTDC":"Other","Blue Dart":"Other","DHL":"Other","FedEx":"Other","GoMechanic":"Other","myTVS":"Other","CARS24":"Shopping","Spinny":"Shopping","Maruti Suzuki":"Shopping","Tata Motors":"Shopping","Ola Electric":"Shopping","Ather":"Shopping","UClean":"Other","Lakme Salon":"Other","Naturals Salon":"Other","VLCC":"Other","Microsoft":"Electronics","Google One":"Electronics","Adobe":"Electronics","Canva":"Electronics","ChatGPT":"Electronics","Claude":"Electronics","LinkedIn":"Electronics","Dropbox":"Electronics","Zoom":"Electronics","GoDaddy":"Electronics","AWS":"Electronics","Google Ads":"Other","Meta Ads":"Other","GyFTR":"Shopping","Woohoo":"Shopping","Pine Perks":"Shopping","Zingoy":"Shopping","Maximize Money":"Shopping","GiveIndia":"Other","Ketto":"Other","Milaap":"Other","Tirupati Balaji (TTD)":"Other","BookMyForex":"Other"};
const mccSh=m=>{const r=MCCT[m];if(r)return r[0];const n=+m;return n>=3000&&n<=3299?'Airlines':n>=3351&&n<=3500?'Car rental':n>=3501&&n<=3999?'Hotels':''};
let SNO=0;
const unc=c=>{for(const k in CREN)if(CREN[k]===c)return k;return c};
const snCat=n=>{const x=SNB[n];return x?crn(x.g||SENSE.K[x.k].c):''},snKind=(...k)=>Object.keys(SNB).filter(n=>k.includes(SNB[n].k));
const snOwn=n=>{const m=me(),X=m&&m.cfx||{};return(X[n]||X[String(n||'').toLowerCase()]||[]).map(e=>[e[0],1.8*e[1]*Math.pow(2,-Math.max(0,Date.now()-(e[3]||0))/31557e6),e[2]||''])};
const snKnown=n=>{n=String(n||'').trim();return n&&n!=='Other'&&n!=='Local shop'&&MCAT[n]!=null?n:''};
function snAsk(m,name,it,o={}){m=snKnown(m);if(!m&&name&&!o.lk&&!o.mcc&&SENSE.kinds(name).s<1.5){const z=snLike(name);if(z){const r=snAsk(z,z,it,{...o,lk:1});if(r.l>3)r.l=3;r.br=r.br||z;return r}}const L=m&&MM[m]||[],e0=L[0]||{},c0=mccs(e0)[0]||'',x=it?L.find((e,k)=>k&&e&&e.i===it):null,own=snOwn(m||name);
  const q={m,name:name||m,c:m?unc(MCAT[m]||''):'',it:it&&ITEMS[it]?it:'',ch:o.ch||S.form.ch,amt:o.amt||0,txt:o.txt||'',mcc:o.mcc||'',src:o.src||'',gen:e0.g?1:0,mk:e0.k||'',pin:m&&SNO&&SNB[m]&&MCAT[m]!==snCat(m)?1:0,own:m?own:[],cd:m?null:own.filter(e=>!e[2])};
  let r;if(x&&!q.mcc)r=SENSE.rate({...q,fix:{c:unc(x.c),m:mccs(x)[0]||'',d:x.d}});else{r=SENSE.rate(q);if(c0&&!q.mcc&&(!r.sep||e0.g))r=SENSE.rate({...q,fix:{c:unc(e0.c||MCAT[m]),m:c0,main:1,d:e0.d}})}
  return Object.assign(r,{c:crn(r.c),main:crn(r.main||''),alt:(r.alt||[]).map(a=>[crn(a[0]),a[1]])})}
const snLow=s=>String(s||'').toLowerCase(),snDup=(a,b)=>{a=snLow(a);b=snLow(b);return!a||!b||a.includes(b)||b.includes(a)};
function snOff(a,b,mx){const n=a.length,m=b.length;if(Math.abs(n-m)>mx)return 9;let p=[],c=Array.from({length:m+1},(_,i)=>i),pp;for(let i=1;i<=n;i++){pp=p;p=c;c=[i];let lo=i;for(let j=1;j<=m;j++){let v=Math.min(p[j]+1,c[j-1]+1,p[j-1]+(a[i-1]===b[j-1]?0:1));if(i>1&&j>1&&a[i-1]===b[j-2]&&a[i-2]===b[j-1])v=Math.min(v,pp[j-2]+1);c[j]=v;if(v<lo)lo=v}if(lo>mx)return 9}return c[m]}
const KBR=['qwertyuiop','asdfghjkl','zxcvbnm'],snKeys=(a,b)=>{const p=c=>{for(let r=0;r<3;r++){const i=KBR[r].indexOf(c);if(i>=0)return[r,i+r*.5]}return null},x=p(a),y=p(b);return(!!x&&!!y&&Math.abs(x[0]-y[0])<=1&&Math.abs(x[1]-y[1])<=1.1)||['ck','kq','cq','sz','cs','vw','ei','iy','ou','gj','ao','ae'].some(s=>s.includes(a)&&s.includes(b))};
function snSlip(a,b){if(a.length!==b.length)return true;const d=[];for(let i=0;i<a.length;i++)if(a[i]!==b[i])d.push(i);if(d.length===2&&d[1]===d[0]+1&&a[d[0]]===b[d[1]]&&a[d[1]]===b[d[0]])return true;return d.length<2&&a.length>8||d.every(i=>snKeys(a[i],b[i]))}
let SNWD=null;
const snWord=t=>{if(!SNWD)SNWD=new Set('a an and the of for in on at to from my our your with home house flat room office shop store market centre center corner point place near local city town village road main new old big small best good day night daily weekly monthly online offline payment pay paid bill fee charge service servicing repair recharge booking ticket card cash money amount token deposit loan emi tax care class course school college coaching tuition hostel exam form kid baby men women ladies gents family food meal lunch dinner breakfast tea coffee water milk bread egg fruit veg vegetable meat fish chicken rice oil sweet snack juice cake ice cream pizza burger biryani clothes cloth shoe bag toy book gift flower medicine doctor clinic hospital lab test gym yoga spa salon hair cut nail massage car bike cab taxi auto bus train flight hotel resort stay trip travel tour parking petrol diesel fuel gas cylinder electricity power light internet wifi broadband cable tv mobile phone laptop computer electronics appliance furniture hardware paint electrical plumber electrician cleaning laundry courier parcel post movie cinema concert event show game sport club party wedding temple church mosque donation charity insurance policy premium rent society maintenance wholesale retail super hyper mini mart mall general provision restaurant cafe bar pub dhaba canteen mess stall pet dog cat vet jewellery jewelry gold silver diamond watch glasses pharmacy chemist medical surgery dental dentist eye skin lottery visa passport fine challan court government govt police security agency storage locker driving licence license property dealer agent broker self drive lounge airport metro rail toll plaza lawyer consultant tailor designer interior photo studio print printing xerox pest control packers movers ac ro air condition conditioner fridge machine washing swimming pool badminton tennis football cricket turf ground academy theme park water zoo museum pump station stand agency wine beer liquor whisky alcohol tobacco cigarette pg kirana sabzi mithai halwai tiffin paan saree sari kurta silk garment textile boutique chakki ration doodh ghee dairy grocery supermarket department departmental stationery footwear sneaker cosmetics makeup perfume optical optician eyewear diagnostic pathology physiotherapy ayurvedic homeopathy nursing veterinary bakery patisserie dessert brewery lawn banquet hall caterer decorator florist nursery plant seed fertilizer tractor tyre battery puncture mechanic garage showroom helmet scooter spare part accessory bicycle bookstore library university institute playschool preschool creche daycare matrimony dating astrologer astrology pandit pooja puja temple trust ngo foundation zakat crowdfunding newspaper magazine subscription streaming software app website hosting domain cloud antivirus advertising marketing printer xerox photocopy photographer wallet prepaid postpaid dth landline sim data pack topup challan stamp duty municipal corporation water bill rental lease brokerage maintenance hostel guest homestay lodge dharamshala houseboat cruise visa forex currency exchange transfer withdrawal advance bank mutual fund sip share crypto bitcoin betting casino rummy fantasy gaming arcade bowling amusement circus exhibition comedy dj event planner salon barber parlour parlor tattoo studio trainer zumba pilates crossfit swimming laundry cobbler watchman courier logistics cargo'.split(' '));Object.values(ITEMS).forEach(o=>{if(o&&o.t&&!/^u/.test(o.t))snLow(o.t).split(/[^a-z]+/).forEach(w=>w.length>2&&SNWD.add(w))});
  const u=t.replace(/(ie)?s$/,(m,a)=>a?'y':'');return SNWD.has(t)||SNWD.has(u)};
function snPlain(q){const T=SENSE.key(q).split(' ').filter(Boolean);if(!T.length||T.length>6||!T.every(snWord))return 0;const K=SENSE.kinds(q);return K.br?0:K.s>=1.5?2:snThing(q)?1:0}
function snSpell(q){const k=SENSE.key(q).replace(/ /g,'');if(k.length<6||snPlain(q))return null;const mx=k.length>=10?2:1;let b=null,d=mx+1;SENSE.names.forEach(o=>{if(o.e||o.z[0]!==k[0])return;const z=o.y||(o.y=o.z.replace(/ /g,''));if(z.length<6||Math.abs(z.length-k.length)>mx)return;const v=snOff(k,z,mx);if(v<d&&snSlip(k,z)){d=v;b=o}});return b}
const SNLK=new Map();
function snLike(q){const k=SENSE.key(q).replace(/ /g,'');if(k.length<5||/\d/.test(k)||snPlain(q))return'';if(SNLK.has(k))return SNLK.get(k);let b='',d=9;const mx=k.length>=10?2:1;MERCH.forEach(n=>{const z=SENSE.key(n).replace(/ /g,'');if(z.length<5||z[0]!==k[0]||/(^|, ?)!/.test((SENSE.B[n]||{}).x||''))return;const v=snOff(k,z,mx);if(v<=mx&&v<d&&snSlip(k,z)){d=v;b=n}});if(!b){const s=snSpell(q);if(s)b=s.n}if(SNLK.size>200)SNLK.clear();SNLK.set(k,b);return b}
const snFind=n=>{const k=SENSE.shopOf(n);return k&&MCAT[k]!=null&&MERCH.includes(k)?k:''};
const BK0={U:'4813 4814 4815 4816 4821 4899 4900',I:'5960 6300 6381 6399',E:'8211 8220 8241 8244 8249 8299',G:'9211 9222 9223 9311 9399 9402 9405',F:'5172 5541 5542 5983',J:'5094 5944',R:'6513',W:'6538 6539 6540 6541 6542 6543',T:'4784',Q:'5411 5422 5441 5451 5462 5499',D:'5811 5812 5813 5814'},
  BKN={U:'Utilities & Bills',I:'Insurance',E:'Education',G:'Government & Tax',F:'Fuel',J:'Jewellery',R:'Rent',W:'Wallet Load',T:'Tolls',Q:'Grocery',D:'Dining',N:'Entertainment',H:'Health',O:'Food Delivery'},
  BKX={'Axis Bank':{U:'4814 4816 4899 4900',I:'5960 6012 6051 6300 6381 6399',J:'5094 5944 7631'},'HDFC Bank':{U:'4812 4814 4899 4900',G:'9211 9222 9223 9311 9399 9402 9405 9950'},'SBI Card':{U:'4814 4816 4899 4900',G:'9311 9399',W:'6540 6541',Q:'5411',D:'5812 5813 5814',J:'5051 5094 5944 7631'},'Kotak Bank':{U:'4814 4899 4900',I:'5960 6300',G:'9211 9222 9311 9399 9402 9405',T:'4111 4112 4784'},
    'ICICI Bank':{U:'3886 3887 4812 4813 4814 4815 4821 4896 4897 4899 4900 4901 4902 5416 5417',I:'5960 6300 6381 6399',G:'6760 9211 9222 9311 9312 9313 9399 9402 9405',F:'1361 3851 5172 5541 5542 5555 5983 9752',R:'5271 6513 7014 7407',E:'7911 8211 8220 8241 8244 8249 8299 8493 8494',Q:'3333 5311 5331 5411 5412 5441 5499 9751'},'IDFC FIRST Bank':{U:'4814 4816 4899 4900',T:'4111 4112 4784'},'AU Bank':{U:'4812 4814 4899 4900',I:'5960 6300'},'RBL Bank':{U:'4900',I:'5960 6300 6310',F:'5172 5541 5542 5983',G:'9211 9222 9223 9311 9399 9402 9405 9400 9406 7800'},
    'YES Bank':{U:'4900',N:'4899',I:'6300 6381',E:'8211 8220 8241 8244 8249 8299 7911',G:'9034 9211 9222 9223 9311 9399 9402 9405 9700 9701 9702 9751 9754 9950',F:'5172 5541 5542 5983 9752'},'American Express':{U:'4900'},'IndusInd Bank':{U:'4814 4815 4816 4899 4900',W:'6538 6540'},'Standard Chartered':{U:'4900',I:'5960 6300',R:'6513 7349',E:'8299',G:'9399',Q:'5411'},'HSBC':{U:'4900',I:'5960 6300',F:'5172 5541 5542 5552 5983',Q:'5411 5422 5441 5451 5462 5499 5921'},'BOB Card':{T:'4111 4112 4131 4784 4789',O:'5814',D:'5811 5812 5813',Q:'5261 5331 5411 5499',H:'8011 8062',I:'5960 6300'}},
  /* cards that keep a list of their own */
  BKC={kleague:{U:'4812 4814 4899 4900',I:'5960 6300 6381 6399',T:'4011 4112 4784'},sbicb:{U:'4814 4816 4899 4900 9399',G:'9211 9222 9223 9311 9402 9405',E:'5111 5192 5942 5943 8211 8220 8241 8244 8249 8299 8351'},onecard:{},scapiabob:{},swiggy:{N:'4411 4899 5193 5992 7032 7033 7333 7832 7911 7922 7929 7933 7991 7996 7997'},swiggyornge:{N:'4411 4899 5193 5992 7032 7033 7333 7832 7911 7922 7929 7933 7991 7996 7997'}};
const BKMP=new Map();
function bkMap(c){let e=BKMP.get(c.id);if(e&&e.b===c.bank)return e;const own=BKC[c.id],b=own&&!Object.keys(own).length?{}:{...(BKX[bkOld(c.bank)]||{}),...(own||{})},o={...BK0,...b},m=new Map();Object.keys(BK0).concat(Object.keys(b).filter(k=>!BK0[k])).forEach(k=>o[k].split(' ').forEach(x=>{if(!m.has(x)||b[k])m.set(x,BKN[k])}));e={b:c.bank,m,l:new Set(Object.keys(o).map(k=>BKN[k])),s:new Set(Object.keys(b).map(k=>BKN[k]))};BKMP.set(c.id,e);return e}
const bkOld=b=>{for(const k in BREN)if(BREN[k]===b)return k;return b};
const BKSURE=new Set('4900 4814 5411 6300 5960 8211 8220 9311 5541 5542 5172 5944 6513 6540 6541 4784 5812 5814'.split(' '));
const bkUn=(c,f,xc)=>{const m=String(f.mc||''),e=bkMap(c);return e.m.has(m)&&!BKSURE.has(m)&&!e.s.has(e.m.get(m))&&unc(xc)!==unc(f.c)};
function bkCls(c,f){const m=String(f.mc||'');if(!/^\d{4}$/.test(m))return f.c;const e=bkMap(c),z=(EXCL[c.id]||{}).z||[],has=k=>c.rules.some(r=>r.c===crn(k));let k=e.m.get(m);
  if(!k){k=unc(mccInfo(m).cat);if(e.l.has(k)&&(e.s.has(k)||(k!=='Entertainment'&&k!=='Health')))k='Other'}
  /* gift cards share a code with gift shops, but no shopping offer promises anything on them */
  if(m==='5947'&&(f.gc||f.kd==='giftcards'))k=has('Gift Cards')?'Gift Cards':'Other';
  /* food ordered in and food eaten out run under the same codes */
  if(k==='Dining'&&unc(f.c)==='Food Delivery'&&(has('Food Delivery')||z.includes(crn('Food Delivery'))&&bkOld(c.bank)!=='BOB Card'))k='Food Delivery';
  /* offers that say they cover streaming do, whatever its code */
  if((f.kd==='ott'||f.kd==='music'||m==='4899')&&c.rules.some(r=>r.c===crn('Entertainment')&&/\bOTT\b|streaming/i.test(r.n||'')))k='Entertainment';
  return crn(k)}
const cSet=s=>{const o=new Set();s.split(' ').forEach(x=>{const[a,b]=x.split('-');if(b)for(let i=+a;i<=+b;i++)o.add(String(i));else o.add(a)});return o},
  RW_T=[[/airline|flight/i,'4511 4582 3000-3299'],[/hotel|lodging/i,'7011 7012 7032 7033 3501-3999'],[/travel agen|aggregator|travel booking|travel merchant/i,'4722'],[/car rental/i,'7512 7513 7519 3351-3500'],[/taxi|\bcabs?\b/i,'4121'],[/\bbus(es)?\b/i,'4131'],[/\brail|train/i,'4112 4011'],[/transport/i,'4111 4112 4121 4131 4789'],[/\btolls?\b/i,'4784']],
  RW_C='5611 5621 5631 5641 5651 5681 5691 5698 5699';
const RW_L=[[/^Rail(way)? /,'4011 4112'],[/^Rail and cab/,'4111 4121 4131'],[/local commute and cabs/,'4111 4121'],[/taxis, bus and car rental/,'4111 4121 4131 7512'],[/direct airline and hotel|made directly with the airline or hotel/,'4511 3000-3299 3501-3999 7011'],[/airline websites, counters/,'4511 3000-3299'],
  [/\bcinemas\b|\bon movies\b|\bmovie tickets\b/,'7832'],[/chemists and pharmacies/,'5912 5122'],[/sports stores and clubs/,'5655 5940 5941 7941 7997'],[/department(al)? stores?/i,'5311'],[/apparel|clothing/i,RW_C],[/fashion and beauty/,RW_C+' 5977'],[/duty free/,'5309']],
  /* words in an offer for one kind that bring in another: "on dining, cinemas and entertainment" */
  RW_A=[[/\bmovies\b|\bcinemas\b/,'7832'],[/\bentertainment\b/,'7832 7922 7929 7991 7996 7998 7999'],[/depart?mental stores?|department stores?/i,'5311'],[/clothing stores|\bapparel\b/i,RW_C],[/duty free/,'5309']];
const rwHead=n=>String(n||'').split(/;|\. /)[0];
const RWW=new WeakMap();
function rwMore(k){let e=RWW.get(k);if(e&&e.n===k.n)return e;e={n:k.n,also:null,yes:new Set(),no:''};const h=rwHead(k.n),L=k.m?[].concat(k.m):[],x=h.match(/\b(?:other than|except|excluding|not)\b([^);]*)/i);if(x)e.no=SENSE.key(x[1]);
  if(k.m){if(L.length>2||/^Rail/.test(h)){const c=RW_L.filter(r=>r[0].test(h)).map(r=>r[1]).join(' ');if(c)e.also=cSet(c)}
    if(!x)h.split(/[,()&]| and | or | at | on | also |:/).map(v=>v.trim().replace(/^(?:at|on|also|the) /,'')).filter(v=>/^[A-Z0-9]/.test(v)&&v.length>2&&v.length<28&&/[a-z]{3}/i.test(v)).forEach(v=>e.yes.add(SENSE.key(v)))}
  RWW.set(k,e);return e}
const rwNames=(k,mn,f)=>{if([].concat(k.m).some(x=>x.toLowerCase()===mn))return true;const n=f.nm||f.m;if(!n||n==='Other'||n[0]==='_')return false;const z=SENSE.key(n);return z.length>2&&rwMore(k).yes.has(z)};
const rwOut=(k,f)=>{const n=rwMore(k).no;if(!n)return false;const m=f.nm&&f.m==='Other'?f.nm:f.m;const z=SENSE.key(m||'');return z.length>3&&m!=='Other'&&n.includes(z)};
const RWX={auca:{t:/software purchases/,c:'Software & Apps',l:'Software',r:2,cp:1250,cr:'m',only:'5734 5045',n:'8 points per ₹100 on software'},rblicon:{t:/weekend dining/,c:'Dining',l:'Weekend dining',r:5,wk:1,cp:500,cr:'m',n:'20 points per ₹100 on dining on Saturdays and Sundays, up to 2,000 points a month'},rblblockbuster:{t:/dining on Saturdays and Sundays/,c:'Dining',l:'Weekend dining',r:5,wk:1,cp:500,cr:'m',n:'20 points per ₹100 on dining on Saturdays and Sundays, up to 2,000 points a month'},
  indlegend:{t:/Saturdays and Sundays/,l:'Weekend spends',r:1,wk:1,xd:'4812 4814 5122 5511 5521 5531 5532 5533 5571 5912 7531 7534 7535 7538 7542 8011 8021 8062 8071 8099',n:'2 points per ₹100 on Saturdays and Sundays'},sbiapollo:{t:/beauty and wellness/,c:'Fitness & Beauty',l:'Beauty and wellness',r:1,only:'5977 7230 7297 7298',n:'1 point per ₹100 on beauty and wellness'}};
RWX.aucs=RWX.auca;
RWX.sbirelprime={t:/domestic airlines/,m:['IndiGo','Air India','Air India Express','SpiceJet','Akasa Air','Star Air','Alliance Air','FlyBig','Fly91'],l:'Domestic airlines',r:1.25,cp:1875,cr:'m',n:'5 points per ₹100 on domestic airlines; shared cap of 7,500 points a statement cycle with dining and cinemas'};
RWX.scmanhattan={t:/grocery and department stores/,c:'Shopping',l:'Department stores',r:5,cp:150,cr:'t',only:'5311',n:'5% cashback on department store bills of ₹1,000 or more, up to ₹150 a bill and ₹500 a statement cycle'};
const rwX=c=>{const x=RWX[c.id];return x&&!c.own&&x.t.test(c.note||'')&&!(c.rules||[]).some(k=>k.wk||(x.k||/software|Saturday|weekend|beauty and wellness|^5 points per ₹100 on domestic airlines|cashback on department store/i).test(k.n||''))?[x]:[]};
const wkEnd=()=>new Date(Date.now()+IST).getUTCDay()%6===0;
const rwXf=(k,f)=>{const m=String(f.mc||'');if(k.wk&&!wkEnd())return false;if(k.xd&&k.xd.includes(m)&&m)return false;return!k.only||!!m&&k.only.includes(m)};
const RWM=new Map();
function rwRead(k){const t=k.c+'|'+(k.n||'');let e=RWM.get(t);if(e)return e;e={};const n=String(k.n||''),c=unc(k.c),mc=(n.match(/\(MCC ([\d, and&]+)\)/)||[])[1];
  if(mc)e.only=new Set(mc.match(/\d{4}/g)||[]);
  else if(c==='Travel'&&!/other travel|on travel\b|\bin travel\b|online travel/i.test(n)){const v=n.replace(/flights\/hotels booked through travel agents/i,'travel agents'),s=RW_T.filter(x=>x[0].test(v)).map(x=>x[1]);if(/airline|flight/i.test(v)&&/hotel/i.test(v))s.push('4722');if(s.length)e.only=cSet(s.join(' '))}
  else if(c==='Shopping'&&/clothing merchants/i.test(n))e.only=cSet(RW_C);
  {const h=rwHead(n),w=RW_A.filter(x=>x[0].test(h)).map(x=>x[1]).join(' ');if(w)e.add=cSet(w)}
  RWM.set(t,e);return e}
const rwFits=(k,f,xc)=>{const m=String(f.mc||'');if(!/^\d{4}$/.test(m))return k.c===xc;const e=rwRead(k);if(e.add&&e.add.has(m))return true;return e.only?e.only.has(m):k.c===xc};
const NXW=[[/railway|\brail\b/,'4011 4112','train tickets'],[/\bbus\b/,'4131','bus tickets'],[/^transport(ation)?$|^transport$/,'4111 4121 4131 4789','transport'],[/\btolls?\b|road.?fees?|^fastag/,'4784','tolls'],[/^other government payments?$/,'9211 9222 9223 9399 9402 9405','government payments'],[/^metro$/,'4111','metro rides'],[/^cabs?$/,'4121','cab rides'],[/^parking$/,'7523','parking'],[/gift/,'gift','gift cards'],[/gaming|gambling/,'5816 7993 7994 7995 7801 7802','online gaming'],[/quasi-?cash|money transfer|financial institution/,'4829 6010 6011 6050 6051','money transfers'],[/advertising/,'7311','advertising'],
  [/hospital/,'8062 8011','hospitals'],[/charity|donation/,'8398 8661','donations'],[/contracted services/,'0742 0763 0780 1520 1711 1731 1740 1750 1761 1771 1799','contracted services'],[/liquor stores/,'5921','liquor shops'],[/^bakeries$/,'5462','bakeries'],[/wholesale clubs/,'5300','wholesale clubs'],[/^telecom$|^utilities and telecom$/,'4812 4813 4814','phone bills']];
const NXM=new Map();
function nxRead(c){const t=String(c.note||'');let e=NXM.get(c.id);if(e&&e.t===t)return e.m;const m=new Map();
  const put=p=>NXW.forEach(([re,cd,w])=>{if(re.test(p))cd.split(' ').forEach(x=>{if(!m.has(x))m.set(x,w)})});
  t.split(/(?<=[A-Za-z0-9%)’”\"])\.\s+(?=[(A-Z₹0-9“\"])/).forEach(s=>{const dt=s.match(/^(?:From|Since) (\d{1,2} [A-Z][a-z]{2} \d{4}),? /);if(dt){if(!(Date.parse(dt[1])<=Date.now()))return;s=s.slice(dt[0].length)}
    s.split(/;\s*|, and (?=[^,;]* earns? nothing)/).forEach(q=>{const a=q.match(/^(?:Nothing|No (?:reward )?(?:points|cashback|rewards|miles|BluChips|credits)) on (.+)$/i),b=a?null:q.match(/^(.+?)(?: also)? earns? nothing\b/i),l=a?a[1]:b&&!/₹|above|under|over|below|spends? (?:of|up)/i.test(b[1])?b[1]:'';if(!l)return;
      const br=!a&&l.match(/spends \(([^)]+)\)$/);(br?br[1]:l.replace(/\([^)]*\)/g,'')).split(/,| and | or /).map(x=>x.trim().toLowerCase().replace(/ spends?$/,'').replace(/\.$/,'')).filter(Boolean).forEach(p=>{if(!/^other government payments?$/.test(p)&&(p.split(' ').length>5||/third-party|outside|other |through|not covered/.test(p)))return;put(p)})})});
  NXM.set(c.id,{t,m});return m}
const nxHit=(c,f)=>{const m=nxRead(c);if(!m.size)return'';if((f.gc||f.kd==='giftcards')&&m.has('gift'))return m.get('gift');return m.get(String(f.mc||''))||''};
const scLow=(card,f)=>{const a=score0(card,f);if(!bkUn(card,f,bkCls(card,f)))return a;const b=score0(card,{...f,mc:''});return b.r<a.r-1e-6?b:a};
function score1(card,f0){const f=cdOwn(card,snCode(f0)),D=f.ds;if(!D||D.length<2)return scLow(card,f);const G=new Map();D.forEach(([m,p])=>{const x=/^\d{4}$/.test(m)?{mc:m}:{mc:'',c:crn(m.slice(1))},s=scLow(card,{...f,...x,c:x.c||f.c,ds:null}),k=(+s.r).toFixed(2)+(s.x?'x':''),g=G.get(k)||{p:0,q:0,s},q=p+(m===f.mc?1:0);g.p+=p;if(q>g.q){g.q=q;g.s=s}G.set(k,g)});
  const L=[...G.values()].sort((a,b)=>b.p-a.p),M=L.find(g=>g.q>=1);return(M&&M.p>=L[0].p*.6?M:L[0]).s}
function snCode(f){if(f.mc!=null)return f;const n=String(f.m||''),k=n+'|'+(f.i||'')+'|'+(f.ch||'');let v=SNCC.get(k);if(!v){v={mc:'',kd:'',ds:null};try{const s=snKnown(n);if(s){const r=snAsk(s,s,f.i||'',{ch:f.ch});v={mc:r.mcc||'',kd:r.kd||'',ds:r.ms?null:r.dist}}else if(n&&n!=='Other'&&n!=='__none__'&&SENSE.famous(n)){const r=SENSE.rate({name:n,ch:f.ch});v={mc:r.mcc||'',kd:r.kd||'',ds:r.ms?null:r.dist}}}catch(e){}SNCC.set(k,v)}
  /* a category given with it, that the code does not agree with, is trusted more than a guess */
  return{...f,...v}}
const BKW={'Utilities & Bills':m=>m==='4900'?'utility bills':'phone and TV bills','Insurance':m=>/^60/.test(m)?'financial services':'insurance','Education':()=>'education','Government & Tax':()=>'government payments','Fuel':()=>'fuel','Jewellery':()=>'jewellery','Rent':()=>'rent','Wallet Load':()=>'wallet top-ups','Tolls':()=>'transport and tolls','Grocery':()=>'supermarkets','Dining':()=>'restaurants','Food Delivery':()=>'fast food','Entertainment':()=>'streaming and cable','Health':()=>'hospitals','Travel':()=>'travel'};
function bkSay(c,f,xc,o){const w=BKW[unc(xc)],same=xc===f.c&&!(unc(xc)==='Food Delivery'&&bkOld(c.bank)==='BOB Card');if(same||!w)return(o>0?'Lower rate on ':'No rewards on ')+f.c.replace(/ & /g,' and ').toLowerCase();return bkAs(w(String(f.mc||'')),bkUn(c,f,xc),o)}
const bkAs=(t,un,o)=>`${un?'Usually counted':'Counted'} with ${t}: ${o>0?'lower':'no'} rewards`;
const SNSTOP=new Set('a an the my our me for of to in on at and or with from via by using through new ka ki ke ko se liye pay paying payment payments buy buying bought purchase order ordered online bill bills fee fees monthly yearly annual some renewal renew plan get'.split(' ')),
  SNFIRST=Object.fromEntries('gold:gjew sona:gjew silver:sjew chandi:sjew ac:appl rent:rentp recharge:mob topup:mob wallet:wal car:n_veh bike:n_veh scooter:n_veh voucher:gift vouchers:gift giftcard:gift subscription:ott ticket:mov tickets:mov game:game games:game service:n_carsvc delivery:n_courier bag:n_bag bags:n_bag cake:bake tablet:lap printer:n_comp card:gift tour:pack tours:pack music:ott internet:net bed:furn cable:net electricity:elec petrol:fuel milk:n_dairy tea:n_cafe coffee:n_cafe insurance:ins'.split(' ').map(x=>x.split(':')));
const snToks=q=>{const w=snLow(q).replace(/[^a-z0-9 ]+/g,' ').split(/\s+/).filter(x=>x.length>1),u=w.filter(x=>!SNSTOP.has(x));return u.length?u:w};
function snCover(use){const I=itKeys().map(i=>[i,ITEMS[i].kw.split(/\s+/),snLow(ITEMS[i].t).split(/[^a-z0-9]+/)]),n1=x=>x.replace(/(ss|x|ch|sh)es$/,'$1').replace(/([^s])s$/,'$1'),hit=use.map(x=>{const z=n1(x);return I.map(([,t,tt])=>t.some(y=>y===x||n1(y)===z)?1+(tt.includes(x)||tt.includes(z)?.02:0):z.length>3&&t.some(y=>y.startsWith(z))?.7:0)}),wt=hit.map((h,j)=>{const d=h.filter(v=>v>=1).length||h.filter(v=>v).length;return(d?1/Math.sqrt(d):.6)*(j&&j===use.length-1?1.05:1)}),W=wt.reduce((a,x)=>a+x,0);
  return I.map(([i],k)=>[i,hit.reduce((a,h,j)=>a+h[k]*wt[j],0)/W]).filter(x=>x[1]).sort((a,b)=>b[1]-a[1])}
function snThing(q){const w=snLow(q).trim(),use=snToks(q);if(!w||!use.length)return'';if(SNFIRST[w]&&itHere(SNFIRST[w]))return SNFIRST[w];if(use.length===1&&SNFIRST[use[0]]&&itHere(SNFIRST[use[0]]))return SNFIRST[use[0]];const L=snCover(use);return L.length&&L[0][1]>=.99?L[0][0]:''}
function itShopHits(q,x){q=String(q||'').toLowerCase().trim();if(q.length<3)return[];const w=q.split(/\s+/),out=[];Object.keys(ITEMS).forEach(k=>{const i=ITEMS[k];if(!i.on)return;const m=i.on.find(n=>MCAT[n]!=null);if(!m)return;const t=i.t.toLowerCase(),o=i.kw.slice(t.length).trim(),W=i.kw.split(/\s+/);if(x?(q===t||q===o||q===t.replace(/[^a-z0-9 ]+/g,'').trim()):(t.startsWith(q)||w.every(a=>W.some(b=>b.startsWith(a)))))out.push([k,m,t===q?0:t.startsWith(q)?1:2])});return out.sort((a,b)=>a[2]-b[2]).slice(0,3)}
const CDSM=new Map(),cdSet=s=>{if(!s)return null;const k=Array.isArray(s)?s.join(' '):String(s);let e=CDSM.get(k);if(!e){e=cSet(k.replace(/[,\s]+/g,' ').trim());CDSM.set(k,e)}return e};
const cdHas=(s,f)=>{const m=String(f.mc||'');if(!s||!/^\d{4}$/.test(m))return false;return cdSet(s).has(m)};
const mcFits=(k,f,xc)=>/^\d{4}$/.test(String(f.mc||''))?cdHas(k.mc,f):!!k.c&&k.c===xc;
const cdOwn=(c,f)=>{const o=Array.isArray(c.cd)&&c.cd.find(o=>o.m===f.m&&(!o.i||(o.i==='gift'?!!(f.i==='gift'||f.gc):o.i===f.i)));return o?{...f,mc:String(o.mc),ds:null,gc:0,kd:f.kd==='giftcards'?'market':f.kd}:f};
const istDay=()=>new Date(Date.now()+IST).toISOString().slice(0,10);
let CHGD='';
function chgRun(){CHGD=istDay();CARDS.forEach(c=>{if(!Array.isArray(c.chg))return;c.chg.filter(g=>g&&g.on&&g.on<=CHGD).sort((a,b)=>a.on<b.on?-1:1).forEach(g=>{Object.entries(g.set||{}).forEach(([k,v])=>{if(v===null)delete c[k];else c[k]=JSON.parse(JSON.stringify(v))});if(g.x)EXCL[c.id]=Object.assign({z:[],o:{}},EXCL[c.id],JSON.parse(JSON.stringify(g.x)))})})}
const FEDU='8211 8220 8241 8244 8249 8299',FFUEL='5172 5541 5542 5983',FAPP=/^(cred|cheq|phonepe|paytm|mobikwik|nobroker|freecharge|superpe|google pay|amazon pay)\b/i;
const FEES0={'HDFC Bank':[['6513',1,{mx:4999}],[FFUEL,1,{t:15000,mx:4999}],['4900',1,{c:50000,mx:4999}],['6540',1,{c:10000,mx:4999}],['5816',1,{c:10000,mx:4999}],[FEDU,1,{ap:1,mx:4999}]],
  'ICICI Bank':[['6513 7014 7407 5271',1],['1361 3851 5555 9752 '+FFUEL,1,{t:10000}],['4899 4900 4901 4814 4821',1,{t:50000}],['4111 4112 4131 4784',1,{t:50000}],['5816',2],['6540',1,{t:4999}],[FEDU,1,{ap:1}]],
  'SBI Card':[['6513',0,{fl:199}],['4900',1,{c:50000}],['6540 6541',1,{t:1000}],['4111 4131 4784',1,{t:30000}],[FFUEL,1,{c:50000}],[FEDU,1,{ap:1}]],
  'Axis Bank':[['6513',1],[FFUEL,1,{c:49999}],['6540',1,{c:9999}],['4814 4899 4900',1,{c:24999}],['5816',1,{c:9999}],[FEDU,1,{ap:1}]],
  'Kotak Bank':[['6513',1],['4814 4899 4900',1,{c:50000,ex:1}],['6540',1,{c:10000,ex:1}],['5816',1,{c:10000,ex:1}],[FFUEL,1,{c:35000,ex:1}],[FEDU,1,{ap:1}],['4111 4112',1,{c:25000,ex:1,on:'2027-01-10'}],['4784',1,{c:25000,ex:1,on:'2027-01-10'}]],
  'IndusInd Bank':[['6513',1],['4814 4815 4816 4899 4900',1,{c:25000}],['6538 6540',1,{c:20000}],[FFUEL,1,{c:30000}],['4111 4112 4131 4784',1,{c:40000}],[FEDU,1,{ap:1,c:45000}]],
  'YES Bank':[['6513',1,{mn:199}],['6540',1,{t:2000}],[FFUEL,1,{t:10000,c:25000,mx:5000}],['4784 4131 4214 4789 4011',1,{t:10000,c:50000,mx:5000}],['4111 4112',1,{t:30000,c:80000,mx:5000}],[FEDU,1,{ap:1,mx:5000}]],
  'IDFC FIRST Bank':[['6513',1,{mn:249}],['4814 4816 4899 4900',1,{c:20000}],[FFUEL,1,{c:30000}],['4111 4112',1,{c:25000}],['4784',1,{c:10000}],[FEDU,1,{ap:1,mn:249}]],
  'AU Bank':[['6513',1,{mn:99}],['4900',1,{c:50000,ex:1}],['5552 '+FFUEL,1,{t:10000,c:25000}],['4111 4112 4784',1,{c:25000}],[FEDU,1,{ap:1,mn:99}]],
  'RBL Bank':[[FFUEL,1,{t:10000,mx:3000}],['4111 4131 4784',1,{t:10000}],[FEDU,1,{ap:1}]],
  'BOB Card':[['6513',1],['6539 6540 6541 6542',1],['4900',1,{t:49999,mx:3000}],[FFUEL,1,{t:9999}],['4784',1,{t:4999}],['4112',1,{t:29999,mx:5000}],[FEDU,1,{ap:1,mx:5000}]],
  'PNB':[['4900',1,{c:50000,mx:2000}]],'HSBC':[['6513',1]],'Standard Chartered':[['6513',1]],'Federal Bank':[['6513',1],['6540',1]],'Equitas Bank':[['6513',1,{mx:3000}],['6540',2.5]]},
  /* cards that differ from the rest of their bank; [] = no fees */
  FEESC={yesmarquee:[['6513',1,{mn:199}],['6540',1,{t:2000}],[FFUEL,1,{t:10000,c:50000,mx:5000}],['4784 4131 4214 4789 4011',1,{t:10000,c:75000,mx:5000}],['4111 4112',1,{t:30000,c:80000,mx:5000}],[FEDU,1,{ap:1,mx:5000}]],olympus:[[FFUEL,1,{c:49999}],['6540',1,{c:9999}],['4814 4899 4900',1,{c:24999}]],primus:[],ksolitaire:[[FEDU,1,{ap:1}]],idfcprivate:[],scapia:[['6513',1,{mx:3000}]],scapiabob:[['6513',1,{mx:3000}],['6540',1,{mx:3000}],[FFUEL,1,{c:50000,mx:3000}],['4900',1,{c:50000,mx:3000}]],scapiaaxis:[['6513',1]],onecard:[['6513',1],['6540',1,{c:10000}]],
  kwhite:[['6513',2],['4814 4899 4900',1,{c:75000,ex:1}],['6540',1,{c:10000,ex:1}],[FFUEL,1,{c:50000,ex:1}],['4111 4112',1,{c:25000,ex:1,on:'2027-01-10'}],['4784',1,{c:25000,ex:1,on:'2027-01-10'}]],k811:[['6513',2],['4814 4899 4900',1,{c:35000,ex:1}],['6540',1,{c:10000,ex:1}],[FFUEL,1,{c:25000,ex:1}],['4111 4112',1,{c:25000,ex:1,on:'2027-01-10'}],['4784',1,{c:25000,ex:1,on:'2027-01-10'}]]};
FEESC.yesreserv=FEESC.yesmarquee;
{const F=FEES0['Kotak Bank'],v=(u,f)=>F.map(r=>r[0]==='4814 4899 4900'?[r[0],1,{c:u,ex:1}]:r[0]===FFUEL?[r[0],1,{c:f,ex:1}]:r);['kindigopremium','kair','kairplus'].forEach(k=>FEESC[k]=v(75000,50000));['kleague','kcashbackplus'].forEach(k=>FEESC[k]=v(35000,25000));FEESC.kiocl=v(35000,25000).filter(r=>r[0]!==FFUEL);
 const I=FEES0['IndusInd Bank'],w=(rent)=>I.filter(r=>rent||r[0]!=='6513').map(r=>r[0]===FFUEL?[r[0],1,{c:50000}]:r);['indavios','indcelesta'].forEach(k=>FEESC[k]=w(0));['indpinnacle','indeazydiner'].forEach(k=>FEESC[k]=w(1));
 FEESC.idfcgaj=FEES0['IDFC FIRST Bank'].map(r=>r[0].startsWith('4814')?[r[0],1,{c:50000}]:r);FEESC.auixigo=FEES0['AU Bank'].filter(r=>r[0]!=='4111 4112 4784');FEESC.bobhpcl=FEES0['BOB Card'].filter(r=>r[0]!==FFUEL);FEESC.bobirctc=FEES0['BOB Card'].filter(r=>r[0]!=='4112')}
let FEESX={};
const feeRows=c=>{if(!c||c.own)return[];if(Array.isArray(c.fees))return c.fees;if(FEESC[c.id])return FEESC[c.id];if(Array.isArray(FEESX[c.bank]))return FEESX[c.bank];return FEES0[bkOld(c.bank)]||[]};
const feeMC=f=>{const m=String(f.mc||'');return/^\d{4}$/.test(m)?m:({Rent:'6513','Wallet Load':'6540',Tolls:'4784'})[unc(f.c)]||''};
function feeOf(c,f0,a){const L=feeRows(c);if(!L.length)return 0;const f=snCode(f0),m=feeMC(f);if(!m)return 0;let T=0;const d=istDay();
  for(const [cd,p,o0] of L){const o=o0||{};if(o.on&&o.on>d||!cdSet(cd).has(m)||o.ap&&!FAPP.test(f.m||''))continue;
    if(!(a>0)){if(o.t==null&&o.c==null&&!o.fl&&!o.ap)T+=p;continue}
    if(o.fl){T+=o.fl;continue}let b=0;if(o.t!=null&&a>o.t)b=a;
    if(o.c!=null){const s=spentOn(c.id,cd);if(s+a>o.c)b=Math.max(b,o.ex?Math.min(a,s+a-o.c):s>o.c?a:s+a)}
    if(o.t==null&&o.c==null)b=a;
    if(b>0){let x=b*p/100;if(o.mn)x=Math.max(x,o.mn);if(o.mx)x=Math.min(x,o.mx);T+=x}}
  return Math.round(T*1.18*100)/100}
let CBK='',CBV={};
const cbPer=(t,p)=>{const d=new Date(t+IST),y=d.getUTCFullYear(),m=d.getUTCMonth();return p==='q'||p==='quarter'?y+'q'+Math.floor(m/3):y+'m'+m};
const cbKey=(x,f)=>{const n=String(x.n||''),tel=/telecom has its own/i.test(n)&&/^48/.test(String(f&&f.mc||''))?'t':'';return(/shar|combined|across|both|together|total of/i.test(n)?'all':(x.kc||'')+n.slice(0,36))+tel+'|'+(x.cr||'m')};
function capBook(){const H=S.hist||[],nm=(me()||{}).name,k=[H.length,H.reduce((a,e)=>a+(+e.amt||0),0),nm,istDay(),CARDS.length].join('|');if(k===CBK)return CBV;const now=Date.now(),V={};CBK=k;CBV=V;
  H.forEach(e=>{if(e.who!==nm||!e.cid||!(+e.amt>0)||e.gv||e.id==='__gvtmp')return;const t=entTs(e);if(cbPer(t,'q')!==cbPer(now,'q'))return;const id=aoBase(e.cid),c=CARDS.find(y=>y.id===id);if(!c)return;const mon=cbPer(t,'m')===cbPer(now,'m'),B=V[id]=V[id]||{L:[],u:{},t:0};
    let f=snCode({m:e.m,c:e.c||MCAT[e.m]||'Other',ch:e.ch||'online',i:e.it||'',am:+e.amt,...(e.mc||e.mcc?{mc:String(e.mc||e.mcc),kd:null,ds:null}:{})}),s;try{s=score(c,f)}catch(x){return}
    if(mon&&f.mc)B.L.push([String(f.mc),+e.amt]);if(s.x||!(s.r>0))return;if(mon){B.t+=e.amt*s.r/100;B.c=B.c||{};if(s.bs)B.c[f.ch]=(B.c[f.ch]||0)+ +e.amt}
    if(s.cp>0&&s.cr!=='t'&&(mon||s.cr==='q')){const kk=pk(c),Bc=(f.ch==='online'?(c.baseOn??c.base):(c.baseOff??c.base))*kk,q=cbKey(s,f);B.u[q]=(B.u[q]||0)+e.amt*(s.cx?Math.max(0,s.r-Bc):s.r)/100}});
  return V}
const spentCh=(id,ch)=>{const B=capBook()[id];if(!B||!B.c)return 0;return ch?B.c[ch]||0:(B.c.online||0)+(B.c.offline||0)};
function slabAdj(card,x,f){if(!x.bs||!Array.isArray(card.sl))return x;const o=card.sl.find(o=>!o.ch||o.ch===f.ch);if(!o||!Array.isArray(o.s)||!o.s.length)return x;const u=spentCh(card.id,o.ch),a=+f.am>0?+f.am:0,S0=o.s,at=v=>{let r=S0[0][1];S0.forEach(z=>{if(v>=z[0])r=z[1]});return r};
  if(!a)return{...x,r:at(u),n:o.n||x.n};let t=0;for(let i=0;i<S0.length;i++){const lo=Math.max(u,S0[i][0]),hi=Math.min(u+a,i+1<S0.length?S0[i+1][0]:Infinity);if(hi>lo)t+=(hi-lo)*S0[i][1]}return{...x,r:+(t/a).toFixed(4),n:o.n||x.n}}
const spentOn=(id,cd)=>{const B=capBook()[id];if(!B)return 0;const s=cdSet(cd);return B.L.reduce((a,x)=>a+(s.has(x[0])?x[1]:0),0)};
const capUsed=(id,x,f)=>{if(!(x.cp>0)||x.cr==='t'||x.cr==='y')return 0;const B=capBook()[id];return B?Math.min(+x.cp,B.u[cbKey(x,f)]||0):0};
const opG=c=>c&&c.op?[].concat(c.op).filter(g=>g&&Array.isArray(g.l)):[],opSaved=c=>Array.isArray(((me()||{}).opk||{})[c&&c.id]);
const opPick=c=>{const v=((me()||{}).opk||{})[c&&c.id];return opG(c).flatMap(g=>Array.isArray(v)?v.filter(x=>g.l.some(y=>y[0]===x)).slice(0,g.n||1):(g.d||[]))};
const opOn=(c,k)=>{if(opPick(c).includes(k))return true;if(opSaved(c))return false;const g=opG(c).find(g=>g.l.some(y=>y[0]===k));return !!g&&!(g.d&&g.d.length)};
function pkShop(){if(S.useOther)return String(S.other.n||'').trim();const q=String(S.q||'').trim().toLowerCase();return q&&MERCH.find(x=>x!=='Other'&&x.toLowerCase()===q)||''}
const tpOn=()=>{const m=me()||{};return m.toPay!=null?!!m.toPay:m.payLater!==false},canLater=()=>tpOn()&&me().payLater!==false,canNow=()=>tpOn()&&me().payNow!==false,isDue=e=>e.pay==='due'&&e.amt>0&&tpOn(),payNew=a=>a&&canLater()?'due':'';
function entTs(x){if(x.ts)return x.ts;const y=new Date().getFullYear();let t=Date.parse(x.d+' '+y);if(isNaN(t))return Date.now();if(t>Date.now()+864e5)t=Date.parse(x.d+' '+(y-1));return t}
function myCards(){return me().cards.map(id=>CARDS.find(c=>c.id===id)).filter(Boolean)}
function mainCards(){return aoUniqC(myCards())}
const STMM={jan:1,feb:2,mar:3,apr:4,may:5,jun:6,jul:7,aug:8,sep:9,oct:10,nov:11,dec:12},STON=false,stAll=()=>STON?((me()||{}).stm||[]).filter(s=>s&&s.a&&s.b&&s.d):[],
 stIso=(y,m,d)=>{y=+y;if(y<100)y+=2000;m=+m;d=+d;return m>=1&&m<=12&&d>=1&&d<=31&&y>2015&&y<2060?`${y}-${String(m).padStart(2,'0')}-${String(d).padStart(2,'0')}`:''},stAdd1=(s,n)=>new Date(Date.parse(s+'T00:00:00Z')+n*864e5).toISOString().slice(0,10),stDt=s=>new Date(s+'T00:00:00').toLocaleDateString('en-IN',{day:'numeric',month:'short'});
const slPaid=(id,a,b)=>{let v=0,n=0;const nm=(me()||{}).name,Z=stAll().filter(s=>s.card===id&&s.p),f=e=>{if(!(+e.amt>0)||e.id==='__gvtmp'||isDue(e)||(e.cid?aoBase(e.cid):(CARDS.find(c=>c.name===e.card)||{}).id)!==id)return;const t=e.pay==='paid'&&+e.paidAt||entTs(e),k=new Date(t+IST).toISOString().slice(0,10);if(Z.some(s=>k>=s.a&&k<=s.b))return;if(t>a&&t<=b){v+=+e.amt;n++}};(S.hist||[]).forEach(e=>{if(e.who===nm)f(e)});if(ON&&inFam())FHIST.forEach(f);Z.forEach(s=>Object.keys(s.p).forEach(k=>{const t=msT(k)+432e5;if(t>a&&t<=b){v+=s.p[k][0];n+=s.p[k][1]}}));return{v,n}};
const slB=l=>[...new Set(slIds(l).map(aoBase))];
const slAu=l=>{if(l.au)return true;if(l.rp)return false;const a=msT(slSpan(l,new Date((+l.upd||0)+IST).toISOString().slice(0,10)).a),c=+l.cur||0,k=slB(l).reduce((s,i)=>s+msSpent(i,a-1,+l.upd||0).v,0);return Math.abs(k-c)<1};
const slAll=()=>((me()||{}).sl||[]).filter(l=>l&&+l.a>0&&(l.s==='a'||slIds(l).length)),slIds=l=>l.s==='c'?mainCards().some(c=>c.id===l.k)?[l.k]:[]:mainCards().filter(c=>l.s==='a'||c.bank===l.k).map(c=>c.id),
 slSpan=(l,d)=>msSpan({per:l.per,from:l.per==='year'?'2000-01-01':''},d);
function slNow(l){const P=slSpan(l),a=msT(P.a),b=msT(P.b)+864e5-1,u=slAu(l)?0:+l.upd||0,fr=Math.max(u,a-1);let v=u<a?0:Math.max(0,+l.cur||0),n=0;slB(l).forEach(id=>{const x=slPaid(id,fr,b);v+=x.v;n+=x.n});v=Math.round(v*100)/100;return{v,n,f:l.a>0?v/l.a:0,P}}
function slOver(id,amt){let r=null;slAll().forEach(l=>{if(!slIds(l).includes(aoBase(id)))return;const o=Math.round(slNow(l).v+amt-l.a);if(o>0&&(!r||o>r.o))r={l,o}});return r}
const mspR=p=>p.on&&istDay()>=p.on?+p.r2||0:+p.r||0;
function mspFix(){const m=me();if(!m||!(m.ms||[]).length)return;let ch=0;m.ms.forEach(t=>{const p=(Array.isArray(MSP[t.card])?MSP[t.card]:[]).find(p=>p.on&&+(t.marks[0]||{}).t===+p.g);if(!p)return;const v=mspR(p);if(t.pv!=null?+t.pv===+t.rw&&+t.rw!==v:t.name===p.n&&+t.rw===+p.r2){t.rw=v;t.pv=v;ch=1}});if(ch)save()}
function cardById(id){return CARDS.find(c=>c.id===id)||(isAO(id)?aoMake(id):undefined)}
var AOX={},AOK=new Set();
function aoBase(id){return String(id==null?'':id).split('~')[0]}
function isAO(id){return String(id||'').indexOf('~')>0}
function aoInfo(id){try{return ((me()||{}).addon||{})[id]||{}}catch(e){return{}}}
function aoLabel(id){const a=aoInfo(id);if(a.k)return String(a.k);if(a.n)return String(a.n).trim().split(/\s+/)[0]+'’s add‑on';let L=[];try{L=((me()||{}).cards||[]).filter(x=>isAO(x)&&aoBase(x)===aoBase(id))}catch(e){}return L.length>1?'Add‑on '+(L.indexOf(id)+1):'Add‑on'}
function aoMake(id){if(!isAO(id))return null;const bid=aoBase(id),b=Array.prototype.find.call(CARDS,c=>c.id===bid);if(!b)return null;AOK.add(id);
  const lb=aoLabel(id),k=lb+'|'+b.name;let o=AOX[id];if(!o||o._b!==b||o._k!==k){o=Object.assign({},b,{id,aob:bid,addon:true,name:b.name+' · '+lb});Object.defineProperty(o,'_b',{value:b});Object.defineProperty(o,'_k',{value:k});AOX[id]=o}return o}
function aoUniq(ids){const p={};ids.forEach(id=>{const b=aoBase(id);if(p[b]===undefined||id===b)p[b]=id});return ids.filter(id=>p[aoBase(id)]===id)}
function aoUniqC(cs){const ids=aoUniq(cs.map(c=>c.id));return cs.filter(c=>ids.includes(c.id))}
const MCCL=MCCD.map(r=>[+r[0],r[1],r[3]]);
const MCCM=new Map(MCCL.map(([c,n,k])=>[c,[n,k]]));
function mccInfo(mc){const n=+mc;let h=MCCM.get(n);if(h)return{name:h[0],cat:h[1]};
  if(n>=3000&&n<=3299)return{name:'Airlines',cat:crn('Travel')};if(n>=3351&&n<=3500)return{name:'Car rental',cat:crn('Travel')};if(n>=3501&&n<=3999)return{name:'Hotels, motels and resorts',cat:crn('Travel')};
  return{name:'Not in the built-in list',cat:'Other'}}
const isSlice=c=>!!c&&(c.id==='slice'||/slice/i.test(String(c.bank||'')));
const IST=5.5*36e5,spReset=()=>{const n=Date.now(),d=new Date(n+IST),k=((5-d.getUTCDay()+7)%7)||7,m=Date.UTC(d.getUTCFullYear(),d.getUTCMonth(),d.getUTCDate()+k)-IST;return m};
const spExp=x=>!!(x.exp&&x.exp<Date.now());
const spUsed=x=>!!(((me()||{}).spUsed||{})[x.id]);
const spLive=x=>!spExp(x)&&!spUsed(x);
function sparkBonus(cid,mer,a){if(!isSlice(cardById(cid)))return null;const L=SPARKS.filter(x=>spLive(x)&&(x.m==='Any merchant'||String(x.m).toLowerCase()===String(mer||'').toLowerCase()));if(!L.length)return null;
  let best=null;L.forEach(x=>{let b,bp;if(x.t==='pct'){if(a>0){if(x.min&&a<x.min)return;b=a*x.v/100;if(x.cap)b=Math.min(b,x.cap);bp=b/a*100}else{b=0;bp=x.v}}else{if(!(a>0)||a<(x.min||0))return;b=+x.v;bp=b/a*100}
    if(!best||bp>best.bp)best={bp,b,x}});if(!best)return null;const x=best.x;
  return{...best,txt:`Includes a Slice Spark: ${spDesc(x)} at ${x.m}${a>0?' ('+inr2(Math.round(best.b))+')':''}. Activate it in the Slice app before you pay`}}
const spDesc=x=>`${x.t==='pct'?x.v+'% back'+(x.cap?' up to '+inr2(x.cap):''):inr2(x.v)+' back'}${x.min?' on '+inr2(x.min)+'+':''}`;
const cp=x=>JSON.parse(JSON.stringify(x??null));
/* the list to work with: the draft or what is live */
function use(x){CARDS.splice(0,CARDS.length,...cp(x.cards));Object.keys(EXCL).forEach(k=>delete EXCL[k]);Object.assign(EXCL,cp(x.excl)||{});MERCH.splice(0,MERCH.length,...x.merch);Object.keys(MCAT).forEach(k=>delete MCAT[k]);Object.assign(MCAT,x.mcat);Object.keys(MM).forEach(k=>delete MM[k]);Object.assign(MM,cp(x.mm)||{});try{applyIM(x.im)}catch(e){}
 Object.entries(x.itx||{}).forEach(([k,v])=>{if(!v)return;const o=ITEMS[k];if(o)Object.assign(o,{c:v.c||o.c,mcc:v.mcc||o.mcc,t:v.t||o.t});else ITEMS[k]={t:v.t||'',c:v.c||'Other',mcc:v.mcc||'',kw:String(v.t||'').toLowerCase(),s:v.s||v.c||'Other'}});
 try{FEESX=cp(x.fees)||{}}catch(e){}try{SNCC.clear()}catch(e){}}
/* one card, one payment */
function one(c,f,a){const x=score(c,Object.assign({},f,{am:a||0}));let v=a>0?earn(c,x.r,a).v:0;const nt=[];if(a>0&&!x.x&&x.r>0)v=capApply(c,x,a,v,f,nt);const fee=a>0?feeOf(c,f,a):0;return{c,r:a>0?v/a*100:x.r,r0:x.r,v,fee,n:x.n||'',x:!!x.x,nt}}
/* q: m shop, c category, ch, i item, mc code, a amount, ids cards, opk picks */
function ask(q){const m=me();m.cards=[];m.opk=q.opk||{};S.hist=[];S.amtUsed=q.a||0;const f0={m:q.m||'',c:q.c||MCAT[q.m]||'Other',ch:q.ch||'online',i:q.i||'',kd:q.kd||null,ds:null};if(q.mc)f0.mc=q.mc;S.form=f0;const f=snCode(f0),L=(q.ids?q.ids.map(i=>CARDS.find(c=>c.id===i)).filter(Boolean):CARDS.filter(c=>c.id!=='any'));
 return{mc:f.mc||'',c:f0.c,L:L.map(c=>{try{return one(c,f,q.a)}catch(e){return{c,r:0,r0:0,v:0,fee:0,n:String(e.message),x:true,er:1}}})}}
return{use,ask,FEES0,FEESC,feeRows,opG,pk,typeOf,items:()=>ITEMS,cards:()=>CARDS,V:{}}})();
