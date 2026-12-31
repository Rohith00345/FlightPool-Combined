/* ===== poolish app.js part 1/8 (canonical inline script, verbatim) ===== */
"use strict";
/* Final Poolish logo: reuse the header logo image everywhere a brand mark is needed. */
var LOGO_SRC=(function(){var i=document.querySelector('img[alt="Poolish"]');return i?i.getAttribute('src'):'';})();
/* ---------- data ---------- */
/* Launch order: Visakhapatnam (VTZ) + Hyderabad (HYD) first.
   All metro cities (Mumbai, Delhi, Bengaluru, Chennai, Kolkata, Pune,
   Ahmedabad) are shown as "Coming soon" and cannot be selected yet. */
var CITIES={
 vizag:{id:'vizag',name:'Visakhapatnam',short:'Vizag',code:'VTZ',
  airport:'Alluri Sitarama Raju Intl Airport, Bhogapuram',lat:17.97611,lng:83.50389,
  meet:'Arrivals Gate 1 · designated pickup point (TBC)',pillar:'Gate 1',
  defaultFlight:'6E-631',poolsToday:24,driverPayout:512,
  driver:{name:'Srinivas Rao',plate:'AP-31-PL-4821'},
  corridors:[
   {id:'mvp',lat:17.7425,lng:83.3365,name:'MVP Colony',fare:380,solo:1140,km:'45 km',mins:'65–80 min',drops:['MVP Double Road','Rythu Bazaar','Sector 1']},
   {id:'seethammadhara',lat:17.7402,lng:83.3118,name:'Seethammadhara',fare:400,solo:1000,km:'44 km',mins:'65–80 min',drops:['Ushodaya Junction','Seethammadhara North','Balayya Sastry Layout']},
   {id:'madhurawada',lat:17.8220,lng:83.3480,name:'Madhurawada',fare:360,solo:850,km:'36 km',mins:'50–55 min',drops:['Car Shed Junction','PM Palem','Kommadi']},
   {id:'gajuwaka',lat:17.6890,lng:83.2090,name:'Gajuwaka',fare:550,solo:1375,km:'58 km',mins:'80–120 min',drops:['Gajuwaka Junction','Old Gajuwaka','Kurmannapalem']},
   {id:'nad',lat:17.7360,lng:83.2430,name:'NAD Junction',fare:500,solo:1250,km:'52 km',mins:'80–100 min',drops:['NAD Junction','Gopalapatnam','Marripalem']},
   {id:'rushikonda',lat:17.7820,lng:83.3850,name:'Rushikonda / Beach Road',fare:380,solo:900,km:'38 km',mins:'50–55 min',drops:['Rushikonda Beach','IT SEZ','Yendada']},
   {id:'dwaraka',lat:17.7270,lng:83.3090,name:'Dwaraka Nagar / RTC Complex',fare:410,solo:1025,km:'46 km',mins:'65–80 min',drops:['RTC Complex','Dwaraka Nagar','Asilmetta']}
  ],
  flights:[
   {no:'6E-631',airline:'IndiGo',from:'HYD',fromCity:'Hyderabad',term:'Arrivals',time:'09:40',belt:'2',status:'Landed',looking:12},
   {no:'AI-415',airline:'Air India',from:'DEL',fromCity:'Delhi',term:'Arrivals',time:'10:05',belt:'3',status:'On time',looking:10},
   {no:'6E-724',airline:'IndiGo',from:'BLR',fromCity:'Bengaluru',term:'Arrivals',time:'10:20',belt:'2',status:'Boarding done',looking:9},
   {no:'QP-1523',airline:'Akasa Air',from:'MAA',fromCity:'Chennai',term:'Arrivals',time:'10:45',belt:'1',status:'On time',looking:7},
   {no:'6E-398',airline:'IndiGo',from:'BOM',fromCity:'Mumbai',term:'Arrivals',time:'11:10',belt:'3',status:'Delayed 15m',looking:11},
   {no:'IX-611',airline:'Air India Express',from:'CCU',fromCity:'Kolkata',term:'Arrivals',time:'11:35',belt:'1',status:'On time',looking:6}
  ]},
 hyderabad:{id:'hyderabad',name:'Hyderabad',short:'Hyderabad',code:'HYD',
  airport:'Rajiv Gandhi Intl Airport (RGIA)',lat:17.2403,lng:78.4294,
  meet:'Arrivals · Cab pickup zone · designated pickup point (TBC)',pillar:'Pickup Zone',
  defaultFlight:'6E-204',poolsToday:46,driverPayout:1250,
  driver:{name:'Ramesh Yadav',plate:'TS-09-PL-4821'},
  corridors:[
   {id:'hitec',lat:17.4480,lng:78.3910,name:'HITEC City / Madhapur',fare:525,solo:1050,km:'35 km',mins:'55–75 min',drops:['Cyber Towers','Madhapur','Mindspace']},
   {id:'gachibowli',lat:17.4400,lng:78.3480,name:'Gachibowli',fare:480,solo:960,km:'32 km',mins:'50–65 min',drops:['Financial District','Gachibowli Stadium','Kokapet']},
   {id:'banjara',lat:17.4150,lng:78.4340,name:'Banjara Hills / Jubilee Hills',fare:470,solo:940,km:'31 km',mins:'50–70 min',drops:['Road No. 12','Jubilee Hills Check Post','Film Nagar']},
   {id:'secunderabad',lat:17.4390,lng:78.4980,name:'Secunderabad',fare:575,solo:1150,km:'38 km',mins:'65–85 min',drops:['Secunderabad Station','Paradise','Tarnaka']},
   {id:'kukatpally',lat:17.4850,lng:78.4090,name:'Kukatpally',fare:600,solo:1200,km:'40 km',mins:'65–90 min',drops:['KPHB','JNTU','Miyapur']},
   {id:'lbnagar',lat:17.3460,lng:78.5520,name:'LB Nagar',fare:420,solo:840,km:'28 km',mins:'45–60 min',drops:['LB Nagar Metro','Dilsukhnagar','Nagole']},
   {id:'begumpet',lat:17.4440,lng:78.4570,name:'Begumpet / Ameerpet',fare:495,solo:990,km:'33 km',mins:'55–75 min',drops:['Begumpet','Ameerpet Metro','Punjagutta']}
  ],
  flights:[
   {no:'6E-204',airline:'IndiGo',from:'DEL',fromCity:'Delhi',term:'Arrivals',time:'09:40',belt:'7',status:'Landed',looking:14},
   {no:'AI-865',airline:'Air India',from:'BLR',fromCity:'Bengaluru',term:'Arrivals',time:'10:05',belt:'9',status:'On time',looking:11},
   {no:'6E-742',airline:'IndiGo',from:'VTZ',fromCity:'Visakhapatnam',term:'Arrivals',time:'10:20',belt:'5',status:'Boarding done',looking:9},
   {no:'QP-1412',airline:'Akasa Air',from:'BOM',fromCity:'Mumbai',term:'Arrivals',time:'10:45',belt:'6',status:'On time',looking:12},
   {no:'6E-902',airline:'IndiGo',from:'MAA',fromCity:'Chennai',term:'Arrivals',time:'11:10',belt:'8',status:'Delayed 15m',looking:10},
   {no:'SG-447',airline:'SpiceJet',from:'CCU',fromCity:'Kolkata',term:'Arrivals',time:'11:35',belt:'4',status:'On time',looking:8}
  ]},
 mumbai:{id:'mumbai',name:'Mumbai',short:'Mumbai',code:'BOM',comingSoon:true},
 delhi:{id:'delhi',name:'Delhi',short:'Delhi',code:'DEL',comingSoon:true},
 bengaluru:{id:'bengaluru',name:'Bengaluru',short:'Bengaluru',code:'BLR',comingSoon:true},
 chennai:{id:'chennai',name:'Chennai',short:'Chennai',code:'MAA',comingSoon:true},
 kolkata:{id:'kolkata',name:'Kolkata',short:'Kolkata',code:'CCU',comingSoon:true},
 pune:{id:'pune',name:'Pune',short:'Pune',code:'PNQ',comingSoon:true},
 ahmedabad:{id:'ahmedabad',name:'Ahmedabad',short:'Ahmedabad',code:'AMD',comingSoon:true}
};
var LIVE_CITIES=['vizag','hyderabad'];
var SOON_CITIES=['mumbai','delhi','bengaluru','chennai','kolkata','pune','ahmedabad'];
var CORRIDORS=CITIES.vizag.corridors;
var FLIGHTS=CITIES.vizag.flights;
var AIRPORTS=[{id:'vtz',label:'VTZ',name:CITIES.vizag.airport,lat:CITIES.vizag.lat,lng:CITIES.vizag.lng}];
var PEOPLE=[
 {name:'Ananya Reddy',flight:'6E-631',seat:'14A',color:'#1E88E5',bags:1,rating:4.9},
 {name:'Karthik Varma',flight:'6E-631',seat:'16C',color:'#FF7A1A',bags:2,rating:4.8},
 {name:'Sneha Chowdary',flight:'AI-415',seat:'9F',color:'#1FA97A',bags:1,rating:5.0},
 {name:'Priya Sharma',flight:'6E-724',seat:'11B',color:'#E91E63',bags:1,rating:4.9},
 {name:'Vikram Nair',flight:'QP-1523',seat:'7D',color:'#7B5EA7',bags:0,rating:4.7},
 {name:'Kavita Rao',flight:'6E-398',seat:'18A',color:'#F5A623',bags:2,rating:4.8}
];
var DRIVER={name:'Srinivas Rao',rating:4.9,trips:2840,car:'Maruti Ertiga (7-seater)',plate:'AP-31-PL-4821',otp:'4821',color:'#102A43'};
var TRIVIA=[
 {q:'What is the IATA code for Alluri Sitarama Raju Intl Airport, Bhogapuram?',opts:['VTZ','VSK','HYD'],a:0},
 {q:'Hyderabad RGIA airport is in which area?',opts:['Shamshabad','Begumpet','Secunderabad'],a:0},
 {q:'Which Vizag corridor runs along the coast?',opts:['Rushikonda / Beach Road','Gajuwaka','NAD Junction'],a:0},
 {q:'HITEC City is best known for…',opts:['IT offices','The old city','The airport'],a:0},
 {q:'Metro cities like Mumbai & Delhi on Poolish are…',opts:['Coming soon','Live now','Cancelled'],a:0}
];
var I18N={
 en:{find:'Home',rewards:'Rewards',trips:'Bookings',about:'About',hero:'Share a cab home from the airport',where:'Where are you headed?',pools:'Pools forming',profile:'Profile',how:'How Poolish works',city:'Your city',language:'Language',comingSoon:'Coming soon',back:'Back'},
 te:{find:'హోమ్',rewards:'రివార్డులు',trips:'బుకింగ్‌లు',about:'గురించి',hero:'విమానాశ్రయం నుండి ఇంటికి క్యాబ్ పంచుకోండి',where:'మీరు ఎక్కడికి వెళ్తున్నారు?',pools:'పూల్‌లు ఏర్పడుతున్నాయి',profile:'ప్రొఫైల్',how:'Poolish ఎలా పనిచేస్తుంది',city:'మీ నగరం',language:'భాష',comingSoon:'త్వరలో వస్తుంది',back:'వెనక్కి'},
 hi:{find:'होम',rewards:'रिवॉर्ड',trips:'बुकिंग',about:'जानकारी',hero:'एयरपोर्ट से घर तक कैब साझा करें',where:'आप कहाँ जा रहे हैं?',pools:'पूल बन रहे हैं',profile:'प्रोफ़ाइल',how:'Poolish कैसे काम करता है',city:'आपका शहर',language:'भाषा',comingSoon:'जल्द आ रहा है',back:'पीछे'}
};
/* Main UI phrases translated when Telugu / Hindi is picked (optional).
   English is the default; place names, fares and names stay as-is. */
var PHRASES=[
 ['Share a cab home from the airport','విమానాశ్రయం నుండి ఇంటికి క్యాబ్ పంచుకోండి','एयरपोर्ट से घर तक कैब साझा करें'],
 ['Tap the orange button below to move ahead.','ముందుకు వెళ్లడానికి కింద ఉన్న నారింజ బటన్‌ను నొక్కండి.','आगे बढ़ने के लिए नीचे नारंगी बटन दबाएँ।'],
 ['Confirm your flight','మీ ఫ్లైట్‌ను నిర్ధారించండి','अपनी फ्लाइट कन्फर्म करें'],
 ['Demo schedule. Pooling matches by arrival-ready time + corridor, not flight alone.','డెమో షెడ్యూల్. పూలింగ్ రాక-సిద్ధ సమయం + కారిడార్ ఆధారంగా జరుగుతుంది, ఫ్లైట్ మాత్రమే కాదు.','डेमो शेड्यूल। पूलिंग आगमन-तैयार समय + कॉरिडोर से होती है, केवल फ्लाइट से नहीं।'],
 ['Flight &amp; pickup','ఫ్లైట్ &amp; పికప్','फ्लाइट और पिकअप'],
 ['Choose my corridor','నా కారిడార్‌ను ఎంచుకోండి','मेरा कॉरिडोर चुनें'],
 ['set exact drop','ఖచ్చితమైన డ్రాప్ పెట్టండి','सटीक ड्रॉप सेट करें'],
 ['Confirm exact drop','ఖచ్చితమైన డ్రాప్ నిర్ధారించండి','सटीक ड्रॉप कन्फर्म करें'],
 ['Who &amp; what is riding?','ఎవరు, ఏమి ప్రయాణిస్తున్నారు?','कौन और क्या साथ है?'],
 ['Wait vs save','వేచి ఉంటే ఆదా','इंतज़ार बनाम बचत'],
 ['See pools to','పూల్‌లు చూడండి:','पूल देखें:'],
 ['Your co-passengers','మీ సహ-ప్రయాణికులు','आपके सह-यात्री'],
 ['Fare &amp; payment','ఛార్జీ &amp; చెల్లింపు','किराया और भुगतान'],
 ['Confirm your pool','మీ పూల్‌ను నిర్ధారించండి','अपना पूल कन्फर्म करें'],
 ['Start your own pool','మీ స్వంత పూల్ ప్రారంభించండి','अपना पूल शुरू करें'],
 ['Confirm your booking','మీ బుకింగ్‌ను నిర్ధారించండి','अपनी बुकिंग कन्फर्म करें'],
 ['Confirm booking — join pool','బుకింగ్ నిర్ధారించండి — పూల్‌లో చేరండి','बुकिंग कन्फर्म करें — पूल में शामिल हों'],
 ['Your pool is forming','మీ పూల్ ఏర్పడుతోంది','आपका पूल बन रहा है'],
 ['Pool full — find my driver','పూల్ నిండింది — నా డ్రైవర్‌ను వెతకండి','पूल भर गया — ड्राइवर खोजें'],
 ['Finding your driver…','మీ డ్రైవర్‌ను వెతుకుతున్నాం…','आपका ड्राइवर खोजा जा रहा है…'],
 ['Your driver is coming','మీ డ్రైవర్ వస్తున్నారు','आपका ड्राइवर आ रहा है'],
 ['Meet your driver','మీ డ్రైవర్‌ను కలవండి','ड्राइवर से मिलें'],
 ['Share live location','లైవ్ లొకేషన్ పంచుకోండి','लाइव लोकेशन साझा करें'],
 ['Support chat','సపోర్ట్ చాట్','सपोर्ट चैट'],
 ['Trip complete!','ప్రయాణం పూర్తయింది!','यात्रा पूरी हुई!'],
 ['How was the ride?','ప్రయాణం ఎలా ఉంది?','यात्रा कैसी रही?'],
 ['See invoice','ఇన్‌వాయిస్ చూడండి','इनवॉइस देखें'],
 ['All done','అంతా పూర్తయింది','सब हो गया'],
 ['Welcome to Poolish','Poolish కు స్వాగతం','Poolish में स्वागत है'],
 ['Login or sign up','లాగిన్ లేదా సైన్ అప్','लॉगिन या साइन अप'],
 ['Send OTP','OTP పంపండి','OTP भेजें'],
 ['Verify OTP &amp; start booking','OTP నిర్ధారించి బుకింగ్ ప్రారంభించండి','OTP सत्यापित करके बुकिंग शुरू करें'],
 ['One-tap demo login','ఒక నొక్కుతో డెమో లాగిన్','एक टैप डेमो लॉगिन'],
 ['Fill &amp; verify demo OTP 1234','డెమో OTP 1234 నింపి నిర్ధారించండి','डेमो OTP 1234 भरकर सत्यापित करें'],
 ['Find my flight','నా ఫ్లైట్‌ను వెతకండి','मेरी फ्लाइट खोजें'],
 ['Flight number','ఫ్లైట్ నంబర్','फ्लाइट नंबर'],
 ['Airport &amp; time','విమానాశ్రయం &amp; సమయం','एयरपोर्ट और समय'],
 ['Your flight no.','మీ ఫ్లైట్ నంబర్','आपका फ्लाइट नंबर'],
 ['Landing time','దిగే సమయం','उतरने का समय'],
 ['Get started','ప్రారంభించండి','शुरू करें'],
 ['Skip — try the demo','దాటవేయండి — డెమో చూడండి','छोड़ें — डेमो देखें'],
 ['Continue','కొనసాగించండి','जारी रखें'],
 ['Start pooling','పూలింగ్ ప్రారంభించండి','पूलिंग शुरू करें'],
 ['Payment method','చెల్లింపు విధానం','भुगतान का तरीका'],
 ['Fare breakdown','ఛార్జీ వివరాలు','किराया विवरण'],
 ['Women-only pool','మహిళల కోసమే పూల్','केवल महिलाओं का पूल'],
 ['Exact drop','ఖచ్చితమైన డ్రాప్','सटीक ड्रॉप'],
 ['Passengers','ప్రయాణికులు','यात्री'],
 ['Cabin bags','క్యాబిన్ బ్యాగులు','केबिन बैग'],
 ['Check-in bags','చెక్-ఇన్ బ్యాగులు','चेक-इन बैग'],
 ['Per person','ఒక్కరికి','प्रति व्यक्ति'],
 ['Your total','మీ మొత్తం','आपका कुल'],
 ['Riders (verification planned)','ప్రయాణికులు (ధృవీకరణ ప్రణాళికలో ఉంది)','यात्री (सत्यापन योजना में है)'],
 ['indicative fare','సూచనాత్మక ఛార్జీ','संकेतात्मक किराया'],
 ['Typical save','సాధారణ ఆదా','आमतौर पर बचत'],
 ['Pools today','ఈరోజు పూల్‌లు','आज के पूल'],
 ['Fares from','ఛార్జీలు ప్రారంభం','किराया शुरू'],
 ['Try demo','డెమో చూడండి','डेमो देखें'],
 ['Your trips','మీ ప్రయాణాలు','आपकी यात्राएँ'],
 ['Save profile','ప్రొఫైల్ సేవ్ చేయండి','प्रोफ़ाइल सेव करें'],
 ['Notifications','నోటిఫికేషన్లు','सूचनाएँ'],
 ['Theme','థీమ్','थीम'],
 ['Language','భాష','भाषा'],
 ['Coming soon','త్వరలో వస్తుంది','जल्द आ रहा है'],
 ['Demo trip','డెమో ప్రయాణం','डेमो यात्रा'],
 ['ETA to drop','డ్రాప్‌కు చేరే సమయం','ड्रॉप तक का समय'],
 ['Distance left','మిగిలిన దూరం','बची दूरी'],
 ['Speed','వేగం','गति'],
 ['Call driver','డ్రైవర్‌కు కాల్ చేయండి','ड्राइवर को कॉल करें'],
 ['Message','సందేశం','संदेश'],
 ['Change / cancel booking','బుకింగ్ మార్చండి / రద్దు చేయండి','बुकिंग बदलें / रद्द करें'],
 ['Booking cancelled','బుకింగ్ రద్దయింది','बुकिंग रद्द हुई'],
 ['Find another pool','మరో పూల్ వెతకండి','दूसरा पूल खोजें'],
 ['Preview','చూడండి','देखें'],
 ['Back','వెనక్కి','पीछे'],
 ['Skip','దాటవేయండి','छोड़ें'],
 ['Booking options','బుకింగ్ ఎంపికలు','बुकिंग विकल्प'],
 ['Notifications centre','నోటిఫికేషన్ కేంద్రం','सूचना केंद्र'],
 ['Demo scenarios','డెమో దృశ్యాలు','डेमो परिदृश्य'],
 ['Pre-book','ముందస్తు బుకింగ్','प्री-बुक'],
 ['Return trip','తిరుగు ప్రయాణం','वापसी यात्रा'],
 ['Book for parents','తల్లిదండ్రుల కోసం బుక్ చేయండి','माता-पिता के लिए बुक करें'],
 ['No pool forms','పూల్ ఏర్పడలేదు','पूल नहीं बना'],
 ['Payment failure','చెల్లింపు విఫలమైంది','भुगतान विफल'],
 ['Offline mode','ఆఫ్‌లైన్ మోడ్','ऑफ़लाइन मोड'],
 ['Trip insurance terms to be confirmed','ప్రయాణ బీమా నిబంధనలు ఇంకా నిర్ధారించాల్సి ఉంది','यात्रा बीमा शर्तें अभी तय होनी हैं'],
 ['Save booking options','బుకింగ్ ఎంపికలు సేవ్ చేయండి','बुकिंग विकल्प सेव करें'],
 ['Mark all read','అన్నీ చదివినట్లు గుర్తించండి','सभी पढ़ा हुआ चिह्नित करें'],
 ['Safety centre','భద్రతా కేంద్రం','सुरक्षा केंद्र'],
 ['Identity verification','గుర్తింపు ధృవీకరణ','पहचान सत्यापन'],
 ['Investor pitch','పెట్టుబడిదారుల పిచ్','निवेशक पिच'],
 ['Trip insurance terms TBC','ప్రయాణ బీమా నిబంధనలు ఇంకా నిర్ధారించాల్సి ఉంది','यात्रा बीमा शर्तें अभी तय होनी हैं'],
 ['Co-passenger verification planned at launch','సహ-ప్రయాణికుల ధృవీకరణ ప్రారంభంలో ప్రణాళికలో ఉంది','सह-यात्री सत्यापन लॉन्च पर योजना में है'],
 ['Driver KYC (planned)','డ్రైవర్ KYC (ప్రణాళికలో ఉంది)','ड्राइवर KYC (योजना में है)'],
 ['Never share your OTP','మీ OTP ఎవరితోనూ పంచుకోవద్దు','अपना OTP कभी साझा न करें'],
 ['Referral / agent code','రెఫరల్ / ఏజెంట్ కోడ్','रेफरल / एजेंट कोड'],
 ['Why Poolish vs Uber / Ola','Uber / Ola కంటే Poolish ఎందుకు','Uber / Ola की तुलना में Poolish क्यों'],
 ['Emergency contacts','అత్యవసర సంప్రదింపులు','आपातकालीन संपर्क'],
 ['Report an incident','సంఘటనను నివేదించండి','घटना की रिपोर्ट करें'],
 ['Trip recording consent','ప్రయాణ రికార్డింగ్ అనుమతి','यात्रा रिकॉर्डिंग सहमति'],
 ['Location privacy','లొకేషన్ గోప్యత','लोकेशन गोपनीयता'],
 ['Match rate (demo)','మ్యాచ్ రేటు (డెమో)','मैच दर (डेमो)'],
 ['Pools today (demo)','ఈరోజు పూల్‌లు (డెమో)','आज के पूल (डेमो)'],
 ['Apply code','కోడ్ వర్తింపజేయండి','कोड लागू करें'],
 ['Where to?','ఎక్కడికి వెళ్లాలి?','कहाँ जाना है?'],
 ['Saved & recent drops','సేవ్ చేసిన & ఇటీవలి డ్రాప్‌లు','सेव किए और हाल के ड्रॉप'],
 ['Tap to open — closes when you are done','తెరవడానికి నొక్కండి — పూర్తయ్యాక మూసుకుంటుంది','खोलने के लिए टैप करें — काम होते ही बंद हो जाएगा'],
 ['Edit profile','ప్రొఫైల్ సవరించండి','प्रोफ़ाइल बदलें'],
 ['Settings','సెట్టింగ్‌లు','सेटिंग्स'],
 ['Wallet, promos & saved places','వాలెట్, ప్రోమోలు & సేవ్ చేసిన ప్రదేశాలు','वॉलेट, प्रोमो और सेव की जगहें'],
 ['Your bookings','మీ బుకింగ్‌లు','आपकी बुकिंग'],
 ['Good morning','శుభోదయం','सुप्रभात'],
 ['Good afternoon','శుభ మధ్యాహ్నం','शुभ दोपहर'],
 ['Good evening','శుభ సాయంత్రం','शुभ संध्या'],
 ['where to?','ఎక్కడికి?','कहाँ जाना है?'],
 ['Trip tools','ట్రిప్ టూల్స్','ट्रिप टूल्स'],
 ['Company & trust','కంపెనీ & నమ్మకం','कंपनी और भरोसा'],
 ['Pool','పూల్','पूल'],
 ['Priority','ప్రాధాన్యత','प्राथमिकता'],
 ['Schedule','షెడ్యూల్','शेड्यूल']
];
/* ---------- state (in-memory demo) ---------- */
function freshState(){return{
 screen:'onboard',onb:0,tab:'find',lang:'en',theme:(function(){try{return localStorage.getItem('poolish-theme-v1')||'light'}catch(e){return 'light'}})(),city:'vizag',loggedIn:false,loginOtpSent:false,
 name:'',mobile:'',gender:'',homeCorridor:'mvp',emergency:'',notif:{pools:true,offers:false,safety:true},
 flightInput:'6E-631',mode:'flight',terminal:'Arrivals',landTime:'10:30',flight:null,flightErr:'',
 verified:false,pnr:'',travelDate:'',corridor:'mvp',drop:'MVP Double Road',dropAddress:'',dropLandmark:'',dropPinSpot:'Building entrance',dropPinX:56,dropPinY:58,dropReturn:'',dropPlace:null,dropQuery:'',
 passengers:1,cabinBags:0,checkinBags:1,wait:15,womenOnly:false,bags:1,when:'now',vibe:'chatty',
 poolWaitStage:0,poolWaitSecs:180,imHere:false,driverArrived:false,driverEtaSecs:240,
 supportMsgs:[],cancelReason:'',cancelFee:0,cancelStage:'',
 pool:null,custom:{size:3,wait:15,women:false,meet:'',bags:1},
 otpSent:false,miles:1250,referral:'ROHITH-POOL50',triviaIdx:0,triviaDone:false,
 rideStep:0,rating:0,checkedIn:{},completed:false,tip:0,paid:false,payMethod:'upi',tripProgress:0,tripRecorded:false,tripPaused:false,tripSpeedX:1,tripDropped:{},tripHoldTicks:0,tripFinished:false,calcTrips:4,msgSent:false,poolsToday:24,userLoc:null,mapMsg:'',
 trips:[
  {id:'PL-MVP-482',city:'vizag',route:'VTZ → MVP Colony · MVP Double Road',date:'12 Dec',fare:380,saved:760,flight:'6E-631',corridorId:'mvp',drop:'MVP Double Road',driver:'Srinivas Rao',plate:'AP-31-PL-4821',payment:'UPI',passengers:1,rating:5},
  {id:'PL-HIT-517',city:'hyderabad',route:'HYD → HITEC City / Madhapur · Cyber Towers',date:'28 Nov',fare:525,saved:525,flight:'6E-204',corridorId:'hitec',drop:'Cyber Towers',driver:'Ramesh Yadav',plate:'TS-09-PL-4821',payment:'Card',passengers:1,rating:5}
 ],
 drv:{step:0,online:false,kyc:{licence:true,rc:true,insurance:false,permit:false},otp:'',progress:0,earnings:1840,tripsDone:6,accepted:false},
 adm:{surge:0,disputes:[{id:'DSP-104',txt:'Fare split dispute · Pool PL-MVP-482',done:false},{id:'DSP-105',txt:'Refund request · cancelled pool PL-HIT-221',done:false}],sosAck:false,driversOnline:42},
 sup:{tickets:[{id:'TKT-881',pri:'High',txt:'Lost black backpack · Ertiga AP-31-PL-4821',done:false,who:'Unassigned'},{id:'TKT-882',pri:'Medium',txt:'Driver took longer route to MVP Colony',done:false,who:'Unassigned'},{id:'TKT-883',pri:'Low',txt:'Invoice GST details needed',done:false,who:'Unassigned'}],sosAck:false},
 fleet:{drivers:[{name:'Srinivas Rao',car:'Ertiga',plate:'AP-31-PL-4821',status:'On trip',docs:'Valid'},{name:'Lakshmi Devi',car:'Innova Crysta',plate:'AP-31-PL-5170',status:'Online',docs:'Valid'},{name:'Imran Shaikh',car:'Ertiga',plate:'TS-09-PL-5591',status:'Offline',docs:'Insurance expires in 9 days'}]},
 redeemed:[],
 trust:{idVerified:false,idType:'Aadhaar',idLast4:'',selfie:false,recording:false,codeInput:'',appliedCode:'',codeCredit:0,incidentType:'Safety concern',incidentText:'',incidentSent:false,emergencyName:'',returnTo:'safety'},
 pm:{scenario:'',stage:0,choice:-1,planReturn:'fare',direction:'fromAirport',whenMode:'now',preDate:'Tomorrow',preTime:'09:40',
  bookFor:'self',guestName:'',guestMobile:'',nameBoard:true,meetGreet:false,
  access:{wheelchair:false,elderly:false,minor:false,pet:false,extraTime:false},
  extraStop:false,extraStopName:'',groupSplit:false,splitWays:2,corporate:false,company:'',gstin:'',
  priority:false,whatsapp:true,push:true,offlineSaved:false,alertsRead:false,
  blocked:[],reported:[],winbackClaimed:false,privacy:{location:true,analytics:false,marketing:false}}
};}
var S=freshState();
var timers=[];
function later(fn,ms){var id=setTimeout(fn,ms);timers.push(id);return id;}
function clearTimers(){timers.forEach(clearTimeout);timers=[];}
/* ---------- helpers ---------- */
function $(id){return document.getElementById(id);}
function esc(s){return String(s==null?'':s).replace(/[&<>"']/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c];});}
function t(k){return (I18N[S.lang]&&I18N[S.lang][k])||I18N.en[k]||k;}
function corridor(){return CORRIDORS.filter(function(c){return c.id===S.corridor;})[0]||CORRIDORS[0];}
function fareFor(c,wait){var f=c.fare*(1-(wait-15)*0.006);return Math.max(Math.round(f),Math.round(c.solo*0.32));}
/* ===== LOOPHOLE LOCK: canonical pool/payment/fraud rules (demo-enforced) =====
   Pool not formed by deadline (ready + max wait, default ready+15): rider
   chooses wait-extend free / solo with capped top-up shown upfront / cancel
   full refund. Indicative fare. Driver solo payout capped, funded only if a guarantee is approved,
   system-dispatch only. No-show fee capped, evidence-gated. */
function LK(){if(!S.lock)S.lock={deadline:false,extended:0,soloTopup:false,holdPlaced:false,
 cancels:0,lateCancels:0,strikes:0,reportedOffApp:false,otpAttempts:0,
 noshow:{grace:false,otp:false,gps:false,call:false,done:false},dest:null,destOld:null,consent:{}};
 return S.lock;}
function lockFare(p){return p?p.fare:fareFor(corridor(),S.wait);}
function soloTopupCap(p){var c=corridor(),f=lockFare(p);
 return Math.max(0,Math.min(c.solo-f,150,Math.round(f*0.5)));}
function soloPayTotal(p){return (lockFare(p)+soloTopupCap(p))*Math.max(1,S.passengers)+pmExtra();}
function driverSoloPayout(){return Math.round(corridor().solo*0.85);}
function guaranteePays(p){return Math.max(0,driverSoloPayout()-soloPayTotal(p));}
function noshowFee(p){return Math.min(100,Math.round(lockFare(p)*0.5));}
function noshowRefund(p){return Math.max(0,totalFare(p)-noshowFee(p));}
function deadlineLabel(){return 'ready + '+S.wait+' min (your max wait — default ready + 15)';}
function lockCard(p){
 var c=corridor(),f=lockFare(p);
 return '<div class="ccard" style="background:var(--greenbg);border-color:transparent">'
  +'<div class="row between"><b style="font-size:15.5px">🔒 If your pool does not form</b>'
  +'<span class="badge b-green">INDICATIVE FARE ~₹'+f+'</span></div>'
  +'<div class="sub" style="font-size:12.5px;margin:5px 0 8px">Deadline: <b>'+deadlineLabel()+'</b>. '
  +'At the deadline you choose — nothing is charged or changed without your tap:</div>'
  +'<div class="policy-row"><span>⏳ Wait longer</span><b style="color:var(--green)">Free · fare stays ₹'+f+'</b></div>'
  +'<div class="policy-row"><span>🚕 Go solo now</span><b>₹'+f+' + capped top-up ₹'+soloTopupCap(p)
  +' = ₹'+soloPayTotal(p)+' total</b></div>'
  +'<div class="policy-row"><span>🧾 Cancel</span><b style="color:var(--green)">Full refund to source · ₹0 fee</b></div>'
  +'<p class="step-sub" style="font-size:12.5px;margin:9px 0 0">Demo illustration only — solo/guarantee terms are not approved or funded yet (full solo would be ₹'+c.solo
  +'). If approved at launch, the top-up cap would be shown before you book. Driver solo payout would be capped at ₹'
  +driverSoloPayout()+' for this corridor, an approved guarantee would cover ₹'+guaranteePays(p)
  +' — only on a system-dispatched solo after the deadline, never driver-chosen.</p>'
  +'<button class="link-btn" style="min-height:38px;padding:4px 0" onclick="openPolicy()">All fair-play rules →</button></div>';}
function policyRowsHtml(){
 var rows=[
 ['🌤️','Pool not formed by deadline','Deadline is ready + your max wait (default ready + 15 min). Your choice: wait-extend free at the same indicative fare, go solo paying only the capped top-up shown upfront (never the full solo fare), or cancel for a full refund to your original payment source.'],
 ['🧑‍✈️','Driver solo payout (proposed)','If a guarantee is approved and funded, capped per corridor and paid only when the system dispatches a solo after the deadline. Drivers cannot create, cherry-pick or convert a pool into a solo to claim it; fake-pool collusion = payout hold + ban.'],
 ['👥','Passenger no-show','5-minute grace at the meet point. Fee is capped at ₹100 or 50% of fare, whichever is lower, and only with all three proofs: OTP attempt, GPS geofence at the meet point, and a call log. The rest is refunded to source. No proof = no fee.'],
 ['🪪','Fake-rider checks','Booking needs phone OTP + a payment hold (pre-authorisation, not a charge) + device check + flight/PNR check. Guests can browse but cannot book. Repeat fake bookings = device, payment and phone ban.'],
 ['📍','Destination change','Before pickup: fare recalculated and pool re-matched before you confirm — keep the old drop free if you decline. After trip start: only the fare difference is charged/refunded in-app and every co-rider must consent; one “no” keeps the original drop.'],
 ['💳','In-app payment only','No cash and no off-app payment, ever. Calls/messages use masked numbers inside the app. Asking to pay or contact outside = warning, then penalty/strike. Refunds go only to the original payment source (wallet-paid fares back to wallet; promo value re-issued once, never cash).'],
 ['🎟️','Promo / wallet / referral caps','One promo per booking, capped at 30% of fare, city-checked, expiry shown, one use per device + payment instrument + phone, no stacking with referral/win-back credit. Wallet: capped balance, non-transferable, non-cashable, promo credits expire in 90 days. Referral credit unlocks only after the friend’s first completed paid ride, is capped monthly, expires in 30 days, and is clawed back on cancel/refund/fraud. Self-referral on the same device/payment is blocked.'],
 ['🧾','Cancel abuse','Free before a driver is assigned — but repeated late cancels/no-shows add strikes: booking pause and a payment hold after 3 in 30 days. Seat-holding fake bookings are released and struck.'],
 ['🧭','Matching gaming','Seats, bags and exact drop are locked at booking; drops outside the corridor geofence re-price and re-match. Blocked riders are never re-matched. Women-only pools need ID-verified women — self-declared gender alone is not enough. Leaving/rejoining to cherry-pick co-passengers is rate-limited and struck if repeated.'],
 ['📱','Account, OTP & GPS','OTP: max 3 attempts, resend cooldown, then a 15-minute lock. One active device session — a new login revokes the old one; mobile/gender changes need OTP + ID re-verification. Fake GPS, cherry-picking, cancel abuse, fake bookings and rating extortion (driver or passenger): strike 1 warning, strike 2 payout hold / booking pause, strike 3 ban — with appeal within 7 days and evidence review.']];
 return rows.map(function(r){return '<div class="menu-row"><span class="ic">'+r[0]+'</span>'
  +'<span class="grow"><b>'+r[1]+'</b><div class="sub" style="font-size:12.5px">'+r[2]+'</div></span></div>';}).join('');}
function openPolicy(){
 openSheet('<div class="row between"><div><div class="eyebrow">Fair-play policy</div>'
  +'<h2 class="title" style="font-size:24px;margin:2px 0 0">No loopholes 🔒</h2></div>'
  +'<button class="icon-btn" aria-label="Close" onclick="closeSheet()">✕</button></div>'
  +'<p class="sub">Proposed fair-play rules for passengers and drivers. Demo only — guarantee, fare and refund terms are not approved or funded yet, and no real money moves.</p>'
  +policyRowsHtml()
  +'<button class="btn" style="margin-top:16px" onclick="closeSheet()">Got it</button>');}
function reportOffApp(){
 LK().reportedOffApp=true;
 openSheet('<h2 class="title" style="font-size:23px">Off-app payment reported ⚠️</h2>'
  +'<p class="sub">Thanks — this is logged against the trip (demo). Paying or contacting outside Poolish '
  +'would remove any insurance, refund and safety cover (terms TBC), so it is banned in this demo: contacts stay masked and in-app only. '
  +'First offence = warning, repeat = penalty/strike, payout hold or ban, with appeal within 7 days.</p>'
  +'<div style="display:grid;gap:12px;margin-top:16px">'
  +'<button class="btn" onclick="closeSheet()">Keep paying in-app ✓</button>'
  +'<button class="btn ghost" onclick="openPolicy()">See fair-play rules</button></div>');}
function simulateDeadline(){
 var l=LK();l.deadline=true;S.poolWaitStage=3;render();
 toast('⏰ Deadline reached — pool not formed. Pick wait, solo top-up, or full-refund cancel');}
function extendWaitFree(){
 var l=LK();l.extended+=10;l.deadline=false;S.screen='poolwait';render();startPoolWait();
 toast('⏳ Wait extended +10 min free — indicative fare ₹'+lockFare(S.pool)+' (demo)');}
function acceptSoloTopup(){
 var l=LK(),p=S.pool||poolsFor()[0];l.soloTopup=true;l.deadline=false;
 S.screen='dispatch';render();startDispatch();
 toast('🚕 Solo dispatched by Poolish — you pay ₹'+soloPayTotal(p)+' total, never full solo ₹'+corridor().solo);}
function cancelPoolNotFormed(){
 var l=LK();stopPoolWait();clearTimers();
 S.cancelFee=0;S.cancelReason='Pool not formed by deadline — full refund to source';
 S.cancelStage='poolwait';S.pool=null;S.rideStep=0;l.deadline=false;
 S.screen='cancelled';render();}
function noshowStep(k){var n=LK().noshow;n[k]=!n[k];render();}
function noshowReady(){var n=LK().noshow;return n.grace&&n.otp&&n.gps&&n.call;}
function confirmNoShow(){
 var p=S.pool||poolsFor()[0];
 if(!noshowReady()){toast('Blocked: no-show fee needs 5-min grace + OTP attempt + GPS geofence + call log');return;}
 LK().noshow.done=true;render();
 toast('👥 No-show confirmed — fee capped ₹'+noshowFee(p)+', ₹'+noshowRefund(p)+' refunded to source');}
function destCorridor(id){return CORRIDORS.filter(function(c){return c.id===id;})[0]||corridor();}
function openDestChange(ctx){
 var l=LK();l.dest={ctx:ctx,corridor:S.corridor,drop:S.drop};l.consent={};openDestSheet();}
function setDestChoice(v){var parts=v.split('|'),l=LK();
 l.dest.corridor=parts[0];l.dest.drop=parts.slice(1).join('|');openDestSheet();}
function toggleConsent(i){var l=LK();l.consent[i]=!l.consent[i];openDestSheet();}
function allConsent(){var p=S.pool||poolsFor()[0];
 return p.people.every(function(x,i){return LK().consent[i];});}
function openDestSheet(){
 var l=LK(),d=l.dest,p=S.pool||poolsFor()[0];
 var oldFare=l.destOld?l.destOld.fare:lockFare(p);
 var nc=destCorridor(d.corridor),newFare=fareFor(nc,S.wait),diff=newFare-oldFare;
 var after=d.ctx==='tracking';
 var opts=CORRIDORS.map(function(c){return c.drops.map(function(dr){
   var v=c.id+'|'+dr;
   return '<option value="'+v+'"'+(d.corridor===c.id&&d.drop===dr?' selected':'')+'>'
    +c.name+' · '+dr+' — ₹'+fareFor(c,S.wait)+'</option>';}).join('');}).join('');
 var consentHtml='';
 if(after){
  consentHtml='<b style="font-size:15px">Co-rider consent — all must agree</b>'
   +p.people.map(function(x,i){
     return '<div class="mini-row">'+avatar(x.name,x.color,1)
      +'<span class="grow">'+esc(x.name)+'<div class="sub" style="font-size:12.5px">'
      +(l.consent[i]?'✓ Consented to new drop':'Waiting for consent…')+'</div></span>'
      +'<button class="btn sm '+(l.consent[i]?'green':'ghost')+'" style="min-height:44px" '
      +'onclick="toggleConsent('+i+')">'+(l.consent[i]?'✓ Yes':'Simulate: yes')+'</button></div>';}).join('')
   +'<p class="step-sub" style="font-size:12.5px">One “no” keeps the original drop — no fare change, no detour forced on anyone.</p>';}
 openSheet('<h2 class="title" style="font-size:23px">Change destination 📍</h2>'
  +'<p class="sub">'+(after
    ?'Trip already started: only the fare difference moves, in-app, and every co-rider must consent.'
    :'Before pickup: fare is recalculated and your pool is re-matched before anything changes. Decline = keep your old drop and indicative fare, free.')+'</p>'
  +'<label class="f">New exact drop</label><select onchange="setDestChoice(this.value)">'+opts+'</select>'
  +'<div class="ccard flat" style="background:var(--pale);border-color:transparent;margin:14px 0">'
  +'<div class="policy-row"><span>Current drop fare</span><b>₹'+oldFare+'</b></div>'
  +'<div class="policy-row"><span>New drop fare ('+nc.name+')</span><b>₹'+newFare+'</b></div>'
  +'<div class="policy-row"><span>'+(diff>0?'You pay extra (in-app)':diff<0?'Refunded to source':'Fare difference')
  +'</span><b style="color:'+(diff>0?'#D64545':'var(--green)')+'">'+(diff===0?'₹0':(diff>0?'+':'−')+'₹'+Math.abs(diff))+'</b></div>'
  +(after?'':'<div class="policy-row"><span>Pool</span><b>Re-matched to '+nc.name+' corridor</b></div>')
  +'</div>'+consentHtml
  +'<div style="display:grid;gap:12px;margin-top:16px">'
  +'<button class="btn" '+(after&&!allConsent()?'disabled':'')+' onclick="applyDestChange()">'
  +(after?(allConsent()?'All consented — apply new drop':'Waiting for all co-rider consent…')
         :'Confirm new drop · re-match pool')+'</button>'
  +'<button class="btn ghost" onclick="keepDest()">Keep my original drop</button></div>');}
function applyDestChange(){
 var l=LK(),d=l.dest,nc=destCorridor(d.corridor),newFare=fareFor(nc,S.wait);
 var after=d.ctx==='tracking';
 if(after&&!allConsent()){toast('Blocked: every co-rider must consent after trip start');return;}
 S.corridor=nc.id;S.drop=d.drop;S.dropAddress=d.drop;S.dropPlace=null;S.dropQuery=d.drop;
 if(S.pool)S.pool.fare=newFare;
 l.destOld=null;closeSheet();render();
 toast(after?'📍 Drop changed with all co-rider consent — fare now ₹'+newFare+' (difference in-app)'
            :'📍 Drop changed — re-matched to '+nc.name+', fare recalculated to ₹'+newFare);}
function keepDest(){
 var l=LK();
 if(l.destOld){S.corridor=l.destOld.corridor;S.drop=l.destOld.drop;
  S.dropAddress=l.destOld.dropAddress;S.dropPlace=l.destOld.dropPlace;S.dropQuery=l.destOld.dropQuery;
  l.destOld=null;}
 closeSheet();render();toast('Original drop kept — fare unchanged');}

function initials(n){return (n||'You').trim().split(/\s+/).map(function(w){return w[0];}).join('').slice(0,2).toUpperCase()||'YO';}
function avatar(name,color,sm){return '<span class="avatar'+(sm?' sm':'')+'" style="background:'+(color||'#1E88E5')+'" aria-hidden="true">'+initials(name)+'</span>';}
function toast(msg){var el=$('toast');el.textContent=msg;el.classList.add('show');clearTimeout(el._h);el._h=setTimeout(function(){el.classList.remove('show');},2400);}
function copyText(txt,msg){
 function done(){toast(msg||'Copied ✓');}
 if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(txt).then(done,function(){fallback();});}
 else fallback();
 function fallback(){var ta=document.createElement('textarea');ta.value=txt;document.body.appendChild(ta);ta.select();
  try{document.execCommand('copy');done();}catch(e){toast(txt);}ta.remove();}
}
function city(){return CITIES[S.city]||CITIES.vizag;}
function AP(){return city().code;}
function cityName(){return city().name;}
function meetPoint(){return city().meet;}
function pillar(){return city().pillar;}
function applyCity(reset){
 var c=city();
 CORRIDORS=c.corridors;FLIGHTS=c.flights;
 AIRPORTS=[{id:c.id,label:c.code,name:c.airport,lat:c.lat,lng:c.lng}];
 DRIVER.name=c.driver.name;DRIVER.plate=c.driver.plate;DRIVER.car='Maruti Ertiga (7-seater)';
 PEOPLE.forEach(function(p,i){p.flight=FLIGHTS[i%FLIGHTS.length].no;});
 S.poolsToday=c.poolsToday;
 if(reset){
  S.corridor=c.corridors[0].id;S.drop=c.corridors[0].drops[0];
  S.homeCorridor=c.corridors[0].id;S.flight=null;S.flightInput=c.defaultFlight;
  S.flightErr='';S.verified=false;S.pool=null;S.custom.meet='';
  S.dropAddress='';S.dropLandmark='';S.dropPlace=null;S.dropQuery='';S.mapMsg='';S.userLoc=null;
  if(typeof resetTripState==='function')resetTripState();
 }
}
function setCity(id){
 if(CITIES[id]&&CITIES[id].comingSoon){
  toast('✈️ '+CITIES[id].name+' ('+CITIES[id].code+') is coming soon — Vizag first, Hyderabad second (pilot, not live yet)');return;}
 if(!CITIES[id]||S.city===id)return;
 S.city=id;applyCity(true);render();
 toast('📍 '+cityName()+' ('+AP()+') selected — corridors & flights updated');
}
function setLang(l){
 S.lang=l;document.documentElement.lang=l==='te'?'te':l==='hi'?'hi':'en';render();
 toast(l==='te'?'భాష తెలుగులోకి మార్చబడింది':l==='hi'?'भाषा हिन्दी में बदल गई':'Language set to English');
}
function cityPicker(){
 return '<div><label class="f" style="margin-top:0">'+t('city')+' · Vizag &amp; Hyderabad first</label>'
  +'<div class="city-grid" style="grid-template-columns:1fr 1fr">'+LIVE_CITIES.map(function(id){
    var c=CITIES[id],sel=S.city===id;
    return '<button class="city-card'+(sel?' sel':'')+'" aria-pressed="'+sel+'" onclick="setCity(\''+id+'\')">'
     +'<div class="cc">'+c.code+(sel?' ✓':'')+'</div><div class="cn">'+c.name+'</div>'
     +'<span class="badge b-green cb" style="font-size:10px;padding:3px 8px">● '+(id==='vizag'?'Launch first':'Second market')+'</span></button>';}).join('')+'</div>'
  +'<details class="pm-more" style="margin-top:12px"><summary>'+t('comingSoon')+' · metro cities</summary>'
   +'<div class="chips" style="gap:8px;padding-bottom:10px">'+SOON_CITIES.map(function(id){
     var c=CITIES[id];
     return '<button class="chip" style="min-height:44px;padding:8px 13px;font-size:13px;opacity:.62" aria-disabled="true" '
       +'onclick="setCity(\''+id+'\')">'+c.name+' · '+c.code+'</button>';}).join('')+'</div></details></div>';
}
function cityLangBar(){
 return '<div class="ccard" style="padding:13px 15px;display:grid;gap:10px">'
  +'<div class="seg" role="group" aria-label="'+t('city')+'">'
  +LIVE_CITIES.map(function(id){
     var c=CITIES[id],sel=S.city===id;
     return '<button class="'+(sel?'on':'')+'" style="font-size:14px" aria-pressed="'+sel+'" '
      +'onclick="setCity(\''+id+'\')">'+c.code+' · '+c.short+'</button>';}).join('')
  +'</div>'
  +'<div class="sub" style="font-size:12px;text-align:center">'+t('comingSoon')+': '
  +SOON_CITIES.map(function(id){var c=CITIES[id];
     return '<button class="link-btn" style="min-height:28px;padding:2px 1px;font-size:12px;color:var(--muted)" '
      +'aria-disabled="true" onclick="setCity(\''+id+'\')">'+c.name+'</button>';}).join(' · ')
  +'</div>'+langPicker()+'</div>';
}
function langPicker(){
 return '<div class="lang-row"><span style="font-weight:700;font-size:13.5px;white-space:nowrap">🌐 '+t('language')+'</span>'
  +'<div class="seg" role="group" aria-label="Language">'
  +[['en','English'],['te','తెలుగు'],['hi','हिन्दी']].map(function(l){
     return '<button class="'+(S.lang===l[0]?'on':'')+'" aria-pressed="'+(S.lang===l[0])+'" onclick="setLang(\''+l[0]+'\')">'+l[1]+'</button>';}).join('')
  +'</div></div>';
}
function localize(html){
 if(S.lang==='en')return html;
 var idx=S.lang==='te'?1:2;
 var list=PHRASES.slice().sort(function(a,b){return b[0].length-a[0].length;});
 /* Text segments only: replacing inside tags corrupted onclick handlers
    (goBack, setTheme) in Telugu/Hindi. Attributes stay English (partial). */
 return html.split(/(<[^>]*>)/g).map(function(seg){
  if(seg.charAt(0)==='<')return seg;
  list.forEach(function(p){seg=seg.split(p[0]).join(p[idx]);});
  return seg;
 }).join('');
}
function greeting(){var h=new Date().getHours();return h<12?'Good morning':h<17?'Good afternoon':'Good evening';}
function todayStr(){return new Date().toLocaleDateString('en-IN',{weekday:'short',day:'numeric',month:'short'});}
function steps(now){
 var labels=['Flight','Verify','Corridor','Pool','Ride'],h='<div class="steps" aria-label="Step '+now+' of 5">';
 labels.forEach(function(l,i){var n=i+1,cls=n<now?'done':n===now?'now':'';
  h+='<div class="step '+cls+'"><div class="dot">'+(n<now?'✓':n)+'</div>'+l+'</div>';});
 return h+'</div>';
}
function header(showBack){
 var name=S.name||'Traveller';
 return '<div class="row between app-head" style="margin-bottom:16px">'
  +(showBack?'<button class="back" onclick="goBack()">‹ Back</button>'
    :'<div style="min-width:0"><div class="eyebrow">'+todayStr()+' · '+cityName()+' '+AP()+'</div><div style="font-size:21px;font-weight:700;line-height:1.2">'+greeting()+((S.name&&!S.guest&&S.name!=='Guest'&&S.name!=='Traveller')?', '+esc(S.name.split(' ')[0]):'')+'</div></div>')
  +'<div class="row"><button class="icon-btn" aria-label="Notifications centre" onclick="go(\'alerts\')">🔔</button>'
  +'<button class="icon-btn" aria-label="Safety centre" onclick="go(\'safety\')">🛡️</button>'
  +'<button aria-label="Profile" onclick="go(\'profile\')" style="padding:0">'+avatar(name,'#FF7A1A')+'</button></div></div>';
}
function poolsFor(){
 var c=corridor(),term=S.flight?S.flight.term:'Arrivals',f=fareFor(c,S.wait);
 var mk=function(id,people,waitMins,extra){return{id:id,people:people,wait:waitMins,meet:meetPoint(),fare:f,extra:extra||[]};};
 var all=[
  mk('PL-'+c.id.toUpperCase().slice(0,3)+'-482',[PEOPLE[0],PEOPLE[1]],8,['verified','almost']),
  mk('PL-'+c.id.toUpperCase().slice(0,3)+'-517',[PEOPLE[2],PEOPLE[3]],14,['verified','women']),
  mk('PL-'+c.id.toUpperCase().slice(0,3)+'-559',[PEOPLE[4]],20,['verified'])
 ];
 if(S.womenOnly)all=all.filter(function(p){return p.extra.indexOf('women')>-1;});
 return all;
}

/* ---------- exact-drop place search (verified local places) ----------
   Coordinates resolved from the places graph at build time. Typing
   filters instantly (aliases included, so "gitam college main gate"
   finds GITAM University front gate); any other typed address can
   still be used as the drop exactly as written. */
var PLACES={
 vizag:[
  {name:'GITAM University — Main Gate',addr:'GITAM University front gate, Rushikonda, Visakhapatnam',lat:17.781033,lng:83.380584,icon:'🎓',alias:'gitam college main gate front gate university rushikonda gandhi nagar'},
  {name:'GITAM University — Back Gate',addr:'Endada Road, Visakhapatnam 530045',lat:17.783133,lng:83.37568,icon:'🎓',alias:'gitam college back gate endada'},
  {name:'Andhra University',addr:'Andhra University, Visakhapatnam 530003',lat:17.721494,lng:83.323865,icon:'🎓',alias:'au college university waltair'},
  {name:'RK Beach',addr:'Beach Road, Visakhapatnam 530003',lat:17.710919,lng:83.318379,icon:'🏖️',alias:'ramakrishna beach rk beach road'},
  {name:'Kailasagiri',addr:'Kailasagiri Hills Road, Visakhapatnam 530043',lat:17.748406,lng:83.344459,icon:'⛰️',alias:'kailasagiri hilltop park ropeway'},
  {name:'Visakhapatnam Railway Station',addr:'Visakhapatnam Railway Station 530004',lat:17.721653,lng:83.290407,icon:'🚆',alias:'vizag railway station train vskp'},
  {name:'Apollo Hospitals, Ramnagar',addr:'Waltair Main Road, opp. Daspalla, Visakhapatnam',lat:17.717269,lng:83.309138,icon:'🏥',alias:'apollo hospital ramnagar waltair'},
  {name:'KGH — King George Hospital',addr:'KGH Down Road, Visakhapatnam',lat:17.708788,lng:83.306042,icon:'🏥',alias:'kgh king george hospital'},
  {name:'INOX Varun Beach',addr:'Varun Mall, RK Beach Road, Visakhapatnam',lat:17.710993,lng:83.315765,icon:'🎬',alias:'inox varun mall cinema beach road'},
  {name:'MVP Colony',addr:'MVP Colony, Visakhapatnam',lat:17.740613,lng:83.337304,icon:'📍',alias:'mvp colony double road'},
  {name:'Madhurawada',addr:'Madhurawada, Visakhapatnam',lat:17.824303,lng:83.356424,icon:'📍',alias:'madhurawada pm palem kommadi car shed'},
  {name:'CMR Central',addr:'CMR Central, Maddilapalem, Visakhapatnam',lat:17.734045,lng:83.318528,icon:'🛍️',alias:'cmr central mall maddilapalem inox'},
  {name:'SevenHills Hospital',addr:'Rockdale Layout, Waltair Main Road, Visakhapatnam',lat:17.717335,lng:83.309362,icon:'🏥',alias:'seven hills hospital waltair'},
  {name:'Gayatri Vidya Parishad College of Engineering',addr:'Madhurawada, Visakhapatnam',lat:17.820451,lng:83.342291,icon:'🎓',alias:'gvpce gayatri vidya parishad college madhurawada'},
  {name:'Simhachalam Temple',addr:'Simhachalam, Visakhapatnam',lat:17.766411,lng:83.250531,icon:'🛕',alias:'simhachalam temple simhagiri'},
  {name:'Jagadamba Junction',addr:'Jagadamba Junction, Visakhapatnam',lat:17.711506,lng:83.302711,icon:'📍',alias:'jagadamba junction centre'},
  {name:'Gopalapatnam',addr:'Gopalapatnam Junction, Visakhapatnam',lat:17.75049,lng:83.218029,icon:'📍',alias:'gopalapatnam junction'},
  {name:'INS Kursura Submarine Museum',addr:'RK Beach Road, Visakhapatnam',lat:17.71726,lng:83.330179,icon:'⚓',alias:'ins kursura submarine museum beach road'},
  {name:'Yarada Beach',addr:'Yarada Beach, Visakhapatnam',lat:17.654939,lng:83.269237,icon:'🏖️',alias:'yarada beach'},
  {name:'Bheemunipatnam (Bheemili)',addr:'Bheemunipatnam, Visakhapatnam',lat:17.890663,lng:83.453183,icon:'🏖️',alias:'bheemili bheemunipatnam beach'},
  {name:'Pendurthi',addr:'Pendurthi, Visakhapatnam',lat:17.74316,lng:83.251699,icon:'📍',alias:'pendurthi'},
  {name:'Dwaraka Nagar',addr:'Dwaraka Nagar, Visakhapatnam',lat:17.727163,lng:83.306579,icon:'📍',alias:'dwaraka nagar rtc complex asilmetta'},
  {name:'Seethammadhara',addr:'Seethammadhara, Visakhapatnam',lat:17.74356,lng:83.316131,icon:'📍',alias:'seethammadhara ushodaya'},
  {name:'Alluri Sitarama Raju Intl Airport, Bhogapuram (VTZ)',addr:'Alluri Sitarama Raju Intl Airport, Bhogapuram — pickup point TBC with GVIAL',lat:17.97611,lng:83.50389,icon:'✈️',alias:'vtz airport visakhapatnam'}
 ],
 hyderabad:[
  {name:'HITEC City',addr:'Cyber Gateway Driveway, HITEC City, Hyderabad 500081',lat:17.446762,lng:78.375501,icon:'💼',alias:'hitec city madhapur cyber towers mindspace'},
  {name:'Charminar',addr:'Charminar Road, Hyderabad 500002',lat:17.361587,lng:78.474679,icon:'🕌',alias:'charminar old city'},
  {name:'Golconda Fort',addr:'Golconda Fort, Hyderabad 500008',lat:17.383338,lng:78.401128,icon:'🏰',alias:'golconda fort'},
  {name:'Secunderabad Railway Station',addr:'Station Road, Secunderabad 500003',lat:17.434407,lng:78.501462,icon:'🚆',alias:'secunderabad railway station train'},
  {name:'Rajiv Gandhi Intl Airport (HYD)',addr:'RGIA, Shamshabad, Hyderabad 501218',lat:17.23803,lng:78.430168,icon:'✈️',alias:'hyd rgia airport shamshabad rajiv gandhi'},
  {name:'IKEA Hyderabad',addr:'HITEC City Main Road, Hyderabad',lat:17.439042,lng:78.375642,icon:'🛋️',alias:'ikea raidurg hitec'},
  {name:'Inorbit Mall',addr:'Inorbit Mall Road, Hyderabad',lat:17.433757,lng:78.386611,icon:'🛍️',alias:'inorbit mall madhapur'},
  {name:'Apollo Hospitals, Jubilee Hills',addr:'Apollo Hospitals Main Gate, Jubilee Hills, Hyderabad',lat:17.414041,lng:78.414302,icon:'🏥',alias:'apollo hospital jubilee hills'},
  {name:'University of Hyderabad',addr:'Professor CR Rao Road, Hyderabad',lat:17.456734,lng:78.326384,icon:'🎓',alias:'uoh university of hyderabad central university gachibowli'},
  {name:'Osmania University',addr:'Osmania University Main Road, Hyderabad',lat:17.410861,lng:78.529021,icon:'🎓',alias:'osmania university tarnaka'},
  {name:'Gachibowli',addr:'Gachibowli, Hyderabad',lat:17.441852,lng:78.357809,icon:'📍',alias:'gachibowli financial district kokapet'},
  {name:'Kukatpally',addr:'Kukatpally, Hyderabad',lat:17.485146,lng:78.411584,icon:'📍',alias:'kukatpally kphb jntu miyapur'},
  {name:'Tank Bund',addr:'Tank Bund, Hyderabad',lat:17.409827,lng:78.476363,icon:'🌊',alias:'tank bund hussain sagar'},
  {name:'Hussain Sagar Lake',addr:'Hussain Sagar, Hyderabad',lat:17.422189,lng:78.474428,icon:'🌊',alias:'hussain sagar lake buddha statue'},
  {name:'Forum Sujana Mall',addr:'KPHB Phase 9, Kukatpally, Hyderabad',lat:17.484528,lng:78.389689,icon:'🛍️',alias:'forum sujana mall kphb kukatpally'},
  {name:'GVK One Mall',addr:'Road No. 1, Banjara Hills, Hyderabad',lat:17.419113,lng:78.448455,icon:'🛍️',alias:'gvk one mall banjara hills'},
  {name:'KIMS Hospitals, Kondapur',addr:'KIMS Hospitals, Hyderabad',lat:17.420082,lng:78.385169,icon:'🏥',alias:'kims hospital kondapur'},
  {name:'Ameerpet',addr:'Ameerpet, Hyderabad',lat:17.435624,lng:78.444615,icon:'📍',alias:'ameerpet metro punjagutta'},
  {name:'Paradise Biryani, Secunderabad',addr:'Paradise, Secunderabad',lat:17.43117,lng:78.505064,icon:'🍽️',alias:'paradise biryani secunderabad'},
  {name:'Ramoji Film City',addr:'Ramoji Film City, Hayathnagar, Hyderabad',lat:17.254713,lng:78.67708,icon:'🎬',alias:'ramoji film city'},
  {name:'JNTU Hyderabad',addr:'JNTU, Kukatpally, Hyderabad',lat:17.49537,lng:78.391598,icon:'🎓',alias:'jntu jawaharlal nehru technological university kukatpally'},
  {name:'Miyapur Metro Station',addr:'Miyapur Metro Station, Hyderabad',lat:17.496464,lng:78.371021,icon:'🚇',alias:'miyapur metro station'},
  {name:'LB Nagar',addr:'LB Nagar, Hyderabad',lat:17.349942,lng:78.547905,icon:'📍',alias:'lb nagar dilsukhnagar nagole'},
 ]};
function cityPlaces(){return PLACES[S.city]||PLACES.vizag;}
function nearestCorridor(lat,lng){
 var best=CORRIDORS[0],bd=1e9;
 CORRIDORS.forEach(function(c){var d=haversineKm({lat:lat,lng:lng},c);if(d<bd){bd=d;best=c;}});
 return best;
}
function placeFareInfo(pl){
 var c=nearestCorridor(pl.lat,pl.lng);
 var km=Math.max(1,Math.round(haversineKm(AIRPORTS[0],pl)*1.25));
 return{corridor:c,km:km,fare:fareFor(c,S.wait)};
}
function searchPlaces(q){
 q=(q||'').trim().toLowerCase();if(q.length<2)return[];
 var words=q.split(/\s+/);
 return cityPlaces().map(function(pl){
   var hay=(pl.name+' '+pl.addr+' '+pl.alias).toLowerCase();
   var score=0;
   words.forEach(function(w){if(hay.indexOf(w)>-1)score+=hay.indexOf(w)===0?3:2;});
   if(hay.indexOf(q)>-1)score+=4;
   return{pl:pl,score:score};
 }).filter(function(x){return x.score>0;})
  .sort(function(a,b){return b.score-a.score;})
  .filter(function(x,i,arr){return i===0||x.score>=Math.max(3,arr[0].score*0.45);})
  .slice(0,6).map(function(x){return x.pl;});
}
function placeSuggestionsHtml(q){
 var hits=searchPlaces(q),typed=(q||'').trim();
 if(typed.length<2)return '';
 var h=hits.map(function(pl){
   var info=placeFareInfo(pl);
   return '<button type="button" class="place-item" onclick="selectDropPlace(\''+pl.name.replace(/'/g,"\\'")+'\')">'
    +'<span class="pic">'+pl.icon+'</span><span class="grow">'+esc(pl.name)
    +'<span class="psub">'+esc(pl.addr)+' · ~'+info.km+' km from '+AP()+' · pool ₹'+info.fare+' ('+info.corridor.name+')</span></span>'
    +'<span aria-hidden="true">›</span></button>';}).join('');
 if(!hits.length)h+='<div class="place-item"><span class="pic">🔎</span><span class="grow">No matching landmark in '+cityName()
   +'<span class="psub">Check the spelling, or use your typed address below — it is kept as written in this demo; corridor/fare confirmed at launch.</span></span></div>';
 h+='<button type="button" class="place-item" onclick="useTypedDrop()">'
  +'<span class="pic">📍</span><span class="grow">Use “'+esc(typed)+'” as my exact drop'
  +'<span class="psub">Keeps the '+corridor().name+' corridor · indicative pool ~₹'+fareFor(corridor(),S.wait)+' · add a landmark for the driver</span></span></button>';
 return h;
}
function onDropSearch(input){
 S.dropQuery=input.value;
 var list=$('placeList');if(!list)return;
 var html=placeSuggestionsHtml(input.value);
 list.innerHTML=html;list.hidden=!html;
}
function selectDropPlace(name){
 var pl=cityPlaces().filter(function(x){return x.name===name;})[0];if(!pl)return;
 var info=placeFareInfo(pl);
 S.dropPlace=pl;S.corridor=info.corridor.id;S.drop=pl.name;S.dropAddress=pl.addr;S.dropQuery=pl.name;
 render();
 toast('📍 '+pl.name+' pinned — ~'+info.km+' km from '+AP()+', pool ₹'+info.fare);
}
function useTypedDrop(){
 var typed=(S.dropQuery||'').trim();if(!typed)return;
 S.dropPlace=null;S.drop=typed;S.dropAddress=typed;
 render();
 toast('📍 Exact drop set: '+typed+' — add a landmark if you can');
}
function dropDest(){
 if(S.dropPlace)return{label:S.dropPlace.name,lat:S.dropPlace.lat,lng:S.dropPlace.lng};
 var c=corridor();return{label:c.name,lat:c.lat,lng:c.lng};
}
function staticMapImg(alt){
 var src=S.city==='hyderabad'?'../assets/app/map-hyderabad.jpg':'../assets/app/map-vizag.jpg';
 return '<img class="map-fallback-img" src="'+src+'" alt="'+esc(alt)+'" width="800" height="520">';
}
var MAP_ATTR='<div class="map-attr"><a href="https://www.facebook.com/maps/attribution_terms" target="_blank" rel="noopener">© OpenStreetMap contributors, Map Data Legal Notices</a></div>';

/* ---------- live map (Meta maps runtime, OSM data) ---------- */
var liveMapHandle=null, geoWatchId=null;
function mapPlaces(){
 var places=AIRPORTS.map(function(a){return{label:a.label,lat:a.lat,lng:a.lng,kind:'airport',id:a.id};});
 CORRIDORS.forEach(function(c){places.push({label:c.name,lat:c.lat,lng:c.lng,kind:'corridor',id:c.id});});
 if(S.dropPlace)places.push({label:S.dropPlace.name,lat:S.dropPlace.lat,lng:S.dropPlace.lng,kind:'drop',id:'drop'});
 if(S.userLoc)places.push({label:'You',lat:S.userLoc.lat,lng:S.userLoc.lng,kind:'me',id:'me'});
 return places;
}
function mapInfoHtml(){
 var c=corridor();
 if(S.dropPlace){var info=placeFareInfo(S.dropPlace);
  return '<b>'+AP()+' → '+esc(S.dropPlace.name)+'</b> · ~'+info.km+' km'
   +'<div class="sub" style="font-size:13px">'+esc(S.dropPlace.addr)+' · '+c.name+' corridor · indicative pool fare <span class="price">₹'+info.fare+'</span> <span class="strike">₹'+c.solo+' solo</span></div>';}
 return '<b>'+AP()+' → '+c.name+'</b> · '+c.km+' · '+c.mins
  +'<div class="sub" style="font-size:13px">Indicative pool fare <span class="price">₹'+fareFor(c,S.wait)+'</span> '
  +'<span class="strike">₹'+c.solo+' solo</span> · drops: '+c.drops.join(', ')+'</div>';
}
function liveMapHtml(compact){
 return '<div class="card" style="padding:18px">'
  +'<div class="row between"><div><div class="row" style="gap:7px"><span class="pulse"></span>'
  +'<span class="eyebrow" style="color:var(--green)">Map preview · '+cityName()+'</span></div>'
  +'<b style="font-size:17px">'+AP()+' → your corridor</b></div>'
  +'<button class="btn sm blue" onclick="useMyLocation()">◎ Use my location</button></div>'
  +'<p class="sub" style="margin:7px 0 0;font-size:13.5px">'+city().airport+' and all seven pool corridors, with route lines from '+AP()+'. Tap a pin or a corridor below.</p>'
  +'<div id="liveMap" class="live-map"'+(compact?' style="height:280px"':'')+' role="application" aria-label="Map preview of '+cityName()+' Airport and Poolish corridors"></div>'
  +'<div id="mapFallback" hidden>'+staticMapImg('Map of '+cityName()+' showing '+AP()+' airport and Poolish corridor pins')+MAP_ATTR+'</div>'
  +'<div class="map-info" id="mapInfo">'+mapInfoHtml()+'</div>'
  +'<div class="chips" style="margin-top:12px" id="mapChips">'
  +CORRIDORS.map(function(c){return '<button class="chip'+(c.id===S.corridor?' on':'')+'" data-map-chip="'+c.id+'" onclick="selectMapCorridor(\''+c.id+'\')">'+c.name+' · ₹'+c.fare+'</button>';}).join('')
  +'</div>'
  +'<div class="sub" id="mapStatus" style="margin-top:10px;font-size:13px">'
  +(S.mapMsg?esc(S.mapMsg):'Your location stays on this device — it is only shown on the map after you tap “Use my location”.')
  +'</div></div>';
}
function showMapFallback(){
 var m=$('liveMap'),f=$('mapFallback');
 if(m)m.style.display='none';
 if(f)f.hidden=false;
 var st=$('mapStatus');
 if(st&&!S.userLoc)st.textContent='Interactive map unavailable here — corridor list below still works.';
}
function mountLiveMap(){
 var el=$('liveMap');
 if(!el)return;
 if(el.clientWidth<40||el.clientHeight<40){
   if(!el._mapRetry){el._mapRetry=1;setTimeout(mountLiveMap,180);}
   return;
 }
 if(liveMapHandle&&liveMapHandle.destroy){try{liveMapHandle.destroy();}catch(e){}liveMapHandle=null;}
 if(typeof MapHelpers==='undefined'){showMapFallback();return;}
 var t2=AIRPORTS[0];
 var routeFeats=CORRIDORS.map(function(c){
   return{type:'Feature',properties:{id:c.id,label:AP()+' → '+c.name+' · ₹'+c.fare},
    geometry:{type:'LineString',coordinates:[[t2.lng,t2.lat],[c.lng,c.lat]]}};});
 if(S.dropPlace)routeFeats.push({type:'Feature',
   properties:{id:'drop',label:AP()+' → '+S.dropPlace.name},
   geometry:{type:'LineString',coordinates:[[t2.lng,t2.lat],[S.dropPlace.lng,S.dropPlace.lat]]}});
 var routes={type:'FeatureCollection',features:routeFeats};
 try{
  liveMapHandle=MapHelpers.mountMap(el,{
   places:mapPlaces(),
   baseStyle:S.theme==='light'?'light':'dark',
   marker:function(place,index,selected){
     var icon=place.kind==='airport'?'✈':place.kind==='me'?'◎':place.kind==='drop'?'🎯':'📍';
     return '<div class="pl-pin '+place.kind+(selected?' on':'')+'" title="'+esc(place.label)+'">'
      +'<span class="dot"><span>'+icon+'</span></span><span class="lbl">'+esc(place.label)+'</span></div>';
   },
   overlays:[{id:'pl-routes',data:routes,layers:[
     {id:'pl-routes-line',type:'line',source:'pl-routes',
      paint:{'line-color':'#1E88E5','line-width':2.5,'line-opacity':0.55,'line-dasharray':[2,1.4]}},
     {id:'fp-route-selected',type:'line',source:'pl-routes',
      filter:['==',['get','id'],S.dropPlace?'drop':S.corridor],
      paint:{'line-color':'#FF7A1A','line-width':4.5,'line-opacity':0.95}}
   ]}],
   tooltip:function(feature){return (feature&&feature.properties&&feature.properties.label)||'';},
   onSelectPlace:function(index){
     if(index===null||index===undefined)return;
     var place=mapPlaces()[index];
     if(!place)return;
     if(place.kind==='corridor'){selectMapCorridor(place.id,true);}
     else if(place.kind==='airport'){
       var info=$('mapInfo');
       if(info)info.innerHTML='<b>'+esc(place.label)+' — '+esc(city().airport)+'</b>'
        +'<div class="sub" style="font-size:13px">Meet point: '+meetPoint()+' · pools to all seven corridors</div>';
       toast(place.label+' selected — meet at '+meetPoint());
     }else if(place.kind==='drop'){
       var di=$('mapInfo');if(di)di.innerHTML=mapInfoHtml();
       toast('🎯 Exact drop: '+place.label);
     }else{
       toast('That’s you 📍');
     }
   }
  },showMapFallback);
 }catch(e){showMapFallback();}
}
function selectMapCorridor(id,fromPin){
 S.corridor=id;S.dropPlace=null;S.dropQuery='';S.drop=corridor().drops[0];S.dropAddress='';
 var info=$('mapInfo');if(info)info.innerHTML=mapInfoHtml();
 document.querySelectorAll('[data-map-chip]').forEach(function(ch){
   ch.classList.toggle('on',ch.getAttribute('data-map-chip')===id);});
 toast(corridor().name+' selected — ₹'+corridor().fare+' indicative');
 /* remount so the highlighted route line follows the selection */
 setTimeout(mountLiveMap,fromPin?60:0);
}
function haversineKm(a,b){
 var R=6371,dLat=(b.lat-a.lat)*Math.PI/180,dLng=(b.lng-a.lng)*Math.PI/180;
 var h=Math.sin(dLat/2)*Math.sin(dLat/2)+Math.cos(a.lat*Math.PI/180)*Math.cos(b.lat*Math.PI/180)*Math.sin(dLng/2)*Math.sin(dLng/2);
 return Math.round(R*2*Math.atan2(Math.sqrt(h),Math.sqrt(1-h))*10)/10;
}
function useMyLocation(){
 var st=$('mapStatus');
 if(!navigator.geolocation){
   S.mapMsg='Location is not available in this browser — the map still shows '+AP()+' and all corridors.';
   if(st)st.textContent=S.mapMsg;toast('Location unavailable in this browser');return;
 }
 if(st)st.textContent='Asking for your location… allow it in the browser prompt.';
 function onPos(pos){
   var loc={lat:pos.coords.latitude,lng:pos.coords.longitude};
   var moved=!S.userLoc||Math.abs(loc.lat-S.userLoc.lat)>0.002||Math.abs(loc.lng-S.userLoc.lng)>0.002;
   S.userLoc=loc;
   var km=haversineKm(loc,AIRPORTS[0]);
   S.mapMsg='📍 You are on the map — about '+km+' km from '+AP()+'. '+(km>60?'Zoom out / pan to see both; pools run from the airport.':'You are near the airport corridors.');
   var el=$('mapStatus');if(el)el.textContent=S.mapMsg;
   if(moved){mountLiveMap();toast('Location added to the map 📍');}
 }
 function onErr(err){
   S.mapMsg=err&&err.code===1
     ?'Location permission was denied — no problem, the map still shows '+AP()+' and all seven corridors. Allow location in your browser to see yourself on it.'
     :'Could not get your location right now — the map still shows '+AP()+' and all corridors.';
   var el=$('mapStatus');if(el)el.textContent=S.mapMsg;
   toast('Location not added — map still works');
 }
 try{
   if(geoWatchId!==null&&navigator.geolocation.clearWatch)navigator.geolocation.clearWatch(geoWatchId);
   geoWatchId=navigator.geolocation.watchPosition(onPos,onErr,{enableHighAccuracy:true,timeout:12000,maximumAge:30000});
 }catch(e){onErr(null);}
}

/* ---------- in-app journey cards (in flow order) ---------- */
function journeyCard(){
 var rows=[['✈️','Flight & pickup','Flight, belt & meet point'],
  ['👥','Co-passengers & luggage','Demo riders, ratings, boot-space check (planned)'],
  ['💳','Pool, fare & payment','Wait-vs-save split fare, pay by UPI'],
  ['🧑‍✈️','Driver assigned','Car, plate & OTP to start'],
  ['🚕','Demo trip tracking','Moving cab, ETA, share location, SOS'],
  ['🧾','Trip complete','Rating, tip, invoice & rebook']];
 return '<div class="card"><div class="row between"><b style="font-size:16.5px">Your journey, in order</b>'
  +'<span class="badge b-blue">6 steps</span></div><div style="margin-top:6px">'
  +rows.map(function(r,i){return '<div class="journey-row"><span class="n">'+(i+1)+'</span><span>'+r[0]+'</span>'
    +'<span class="grow">'+r[1]+'<div class="sub" style="font-size:12.5px">'+r[2]+'</div></span></div>';}).join('')
  +'</div><p class="sub" style="margin:10px 0 0;font-size:13px">Tap through the app and each step appears as the main screen — nothing to hunt for.</p></div>';
}
function pickupCard(){
 var f=S.flight||FLIGHTS[0];
 return '<div class="card"><div class="row between"><b style="font-size:16.5px">✈️ Flight &amp; pickup</b>'
  +'<span class="badge b-blue">'+AP()+' '+f.term+'</span></div>'
  +'<div class="kv" style="margin-top:12px">'
  +'<div><div class="k">Flight</div><div class="v">'+f.no+' · '+f.airline+'</div></div>'
  +'<div><div class="k">'+(f.status==='Landed'?'Landed':'Lands')+'</div><div class="v">'+f.time+' · '+f.status+'</div></div>'
  +'<div><div class="k">Baggage belt</div><div class="v">Belt '+(f.belt||'7')+'</div></div>'
  +'<div><div class="k">Pickup point</div><div class="v">'+pillar()+'</div></div></div>'
  +'<div class="map-info" style="margin-top:13px">📍 Meet your co-passengers at <b>'+meetPoint()+'</b>'
  +'<div class="sub" style="font-size:13px">Inside the terminal: follow Arrivals → '+pillar()+' designated pickup point (TBC). No walking to the parking lot.</div></div></div>';
}
function luggageCard(){
 var p=S.pool||poolsFor()[0];
 var total=p.people.reduce(function(a,x){return a+x.bags;},0)+S.bags;
 var checkin=Math.min(total,3),cabin=Math.max(0,total-checkin);
 return '<div class="card"><div class="row between"><b style="font-size:16.5px">🧳 Luggage</b>'
  +'<span class="badge b-green">✓ Boot space confirmed</span></div>'
  +'<p class="sub" style="margin:9px 0 0">'+total+' bags in this pool · '+cabin+' cabin · '+checkin+' check-in. '
  +'Baggage-aware matching reserves a '+DRIVER.car.split(' (')[0]+' with boot space for every bag — no squeezing suitcases between seats.</p></div>';
}
function paymentCard(){
 var p=S.pool||poolsFor()[0],c=corridor();
 var selected=S.payMethod==='upi';
 return '<div class="card"><div class="row between"><b style="font-size:16.5px">💳 Payment</b>'
  +(S.paid?'<span class="badge b-green">✓ Paid</span>':selected?'<span class="badge b-green">✓ UPI selected</span>':'<span class="badge b-grey">Pay after trip</span>')+'</div>'
  +'<p class="sub" style="margin:9px 0 13px">UPI · pay after the trip. Your pooled share <b class="price">₹'+p.fare+'</b> '
  +'<span class="strike">₹'+c.solo+' solo</span> is split automatically by drop order &amp; distance — not an equal-split guess.</p>'
  +(S.paid?'<div class="badge b-green" style="font-size:13px;padding:9px 14px">✓ ₹'+(p.fare+S.tip)+' paid via UPI (demo)</div>'
    :'<button class="btn blue" onclick="selectUpi()">'+(selected?'✓ UPI ready — pay ₹'+p.fare+' after trip':'Pay via UPI after trip')+'</button>')
  +'</div>';
}
function selectUpi(){S.payMethod='upi';toast('UPI selected — you pay after the trip (demo)');
 if(S.screen!=='tracking')render();}
function rideCheckCard(){
 return '<div class="card"><div class="row between"><b style="font-size:16.5px">🛡️ Ride check</b>'
  +'<span class="badge b-green">● Monitoring</span></div><div style="margin-top:6px">'
  +['Route deviation alerts on','Unexpected stop detection on',
    'Emergency contacts notified on share'+(S.emergency?' · +91 '+esc(S.emergency):'')]
   .map(function(x){return '<div class="feed-row done"><span class="dot2">✓</span><span>'+x+'</span></div>';}).join('')
  +'</div></div>';
}
function notifItems(){
 var stage=S.completed?5:S.screen==='tracking'?3:S.rideStep>=2?2:S.rideStep>=1?1:0;
 var items=[['🧑‍✈️','Driver assigned','Name, car & plate shared with the pool'],
  ['🚕','Driver arriving','Head to '+meetPoint()],
  ['▶️','Trip started','Trip tracking (planned at launch) & share location on'],
  ['📍','Arriving soon','Drop: '+esc(S.drop)],
  ['🧾','Receipt ready','Invoice, tip & rating after drop']];
 return items.map(function(it,i){
   var done=i<stage||(S.completed&&i===4),now=i===stage&&!S.completed;
   return '<div class="feed-row '+(done?'done':now?'':'next')+'"><span class="dot2">'+(done?'✓':it[0])+'</span>'
    +'<span class="grow">'+it[1]+'<div class="sub" style="font-size:12.5px">'+it[2]+'</div></span>'
    +(now?'<span class="badge b-orange">Now</span>':done?'<span class="badge b-green">Done</span>':'')+'</div>';}).join('');
}
function notificationsCard(){
 return '<div class="card"><div class="row between"><b style="font-size:16.5px">🔔 Notifications</b>'
  +'<span class="badge b-blue">In-app + push</span></div><div style="margin-top:6px">'+notifItems()+'</div></div>';
}
function driverCard(){
 return '<div class="card" style="border:2px solid var(--orange)">'
  +'<div class="row between"><span class="badge b-orange">🧑‍✈️ DRIVER ASSIGNED</span>'
  +'<span class="badge b-amber">★ '+DRIVER.rating+' · '+'demo driver</span></div>'
  +'<div class="row" style="margin-top:14px">'+avatar(DRIVER.name,DRIVER.color)
  +'<div class="grow"><b style="font-size:18px">'+DRIVER.name+'</b>'
  +'<div class="sub" style="font-size:13.5px">'+DRIVER.car+'</div>'
  +'<div style="margin-top:6px"><span class="plate">'+DRIVER.plate+'</span></div></div></div>'
  +'<div class="chips" style="margin-top:12px;gap:7px"><span class="badge b-blue">🪪 Driver KYC planned at launch (demo driver)</span>'
  +'<span class="badge b-blue">Licence · RC · permit checks planned</span><span class="badge b-blue">🛡️ Trip insurance terms TBC</span></div>'
  +'<div class="row between" style="background:var(--pale);border-radius:16px;padding:12px 16px;margin-top:14px">'
  +'<span style="font-weight:700">OTP to start trip<br><span class="sub" style="font-size:12.5px">In person only, after boarding &amp; checking the plate. Never by phone or message.</span></span>'
  +'<span class="otp-code">'+DRIVER.otp+'</span></div>'
  +'<div class="grid2" style="margin-top:13px">'
  +'<button class="btn green" onclick="callDriver()">📞 Call driver</button>'
  +'<button class="btn ghost" onclick="messageDriver()">💬 Message</button></div></div>';
}
function callDriver(){toast('📞 Masked in-app call to '+DRIVER.name+' (demo) — real numbers stay hidden');}
function messageDriver(){
 var msgs=['I am at '+pillar()+' 👋','Collecting bags from the belt 🧳','2 minutes, please wait 🙏'];
 openSheet('<h2 class="title" style="font-size:23px">Message '+DRIVER.name+'</h2>'
  +'<p class="sub">Masked, in-app only — never share your number or pay outside Poolish (warning → penalty).</p><div style="display:grid;gap:14px;margin-top:16px">'
  +msgs.map(function(m){return '<button class="btn ghost" style="justify-content:flex-start" onclick="sendDriverMsg(\''+m.replace(/'/g,"\\'")+'\')">'+m+'</button>';}).join('')
  +'<button class="btn ghost" onclick="closeSheet()">Cancel</button></div>');
}
function sendDriverMsg(m){closeSheet();S.msgSent=true;toast('Sent: '+m);
 later(function(){toast('🧑‍✈️ '+DRIVER.name.split(' ')[0]+': Got it, see you at the bay 👍');},2200);}
function whyCard(compact){
 var rows=[['✈️','Flight-aware pooling','Matched by landing time, terminal & belt. Flight delayed? Your pool auto-shifts — no rebooking.'],
  ['⏱️','Max wait','Pool by your deadline, or wait free / solo with capped top-up / full-refund cancel.'],
  ['₹','Split the cab, honestly','Split by drop order & distance, shown upfront — not equal-split cheating.'],
  ['👥','Co-passengers','Verification planned at launch; women-only pool option in demo.'],
  ['🧳','Baggage-aware cars','Boot space confirmed for every bag before the cab is assigned.'],
  ['📍','Indoor meet-point','Clear meet-point directions at the designated pickup point (TBC) — no parking-lot hunting.'],
  ['🌍','CO₂ saved, shown','Every pooled trip reports the carbon you avoided.'],
  ['🤫','Quiet / work modes','Pick your ride vibe; co-passengers see it before joining.']];
 var list=compact?rows.slice(0,3):rows;
 return '<div class="card"><div class="eyebrow">Why Poolish</div>'
  +'<b style="font-size:19px">Beats Uber / Ola / Rapido</b>'
  +'<p class="sub" style="margin:6px 0 4px">They sell a cab. We solve the airport arrival.</p>'
  +list.map(function(r){return '<div class="menu-row"><span class="ic">'+r[0]+'</span>'
    +'<span class="grow"><b>'+r[1]+'</b><div class="sub" style="font-size:13px">'+r[2]+'</div></span></div>';}).join('')
  +'<div style="margin-top:8px"><div class="vs-row" style="color:var(--muted);font-size:11px;letter-spacing:.08em;text-transform:uppercase"><span>Why Poolish vs Uber / Ola</span><span>Poolish</span><span>Uber / Ola</span></div>'
  +[['Pool by flight & corridor','✓ Yes','Solo cab'],['Indicative fare shown upfront','✓ Final fare confirmed at launch','Dynamic pricing'],
    ['Co-passenger verification planned at launch','✓ Every rider','—'],['Meet point at the designated pickup point (TBC)','✓ designated pickup point (TBC)','Outside pickup'],
    ['No pool by deadline?','✓ Wait free / capped top-up / refund','—'],['Women-only enforced pool','✓ ID-checked','—']]
   .map(function(r){return '<div class="vs-row"><span>'+r[0]+'</span><b style="color:var(--green)">'+r[1]+'</b><span class="sub">'+r[2]+'</span></div>';}).join('')+'</div>'
  +(compact?'<button class="btn ghost" style="margin-top:13px" onclick="goTab(\'about\')">See all + savings calculator →</button>':'')
  +'</div>';
}
function savingsCard(){
 var c=CORRIDORS[0],per=c.solo-c.fare,n=S.calcTrips;
 return '<div class="card"><b style="font-size:16.5px">🧮 Savings calculator</b>'
  +'<p class="sub" style="margin:7px 0 0">'+AP()+' → '+c.name+': save <b style="color:var(--green)">₹'+per+'</b> per pooled trip vs solo.</p>'
  +'<label class="f" for="calcRange">Airport trips per month — <span id="calcN" style="color:var(--orange)">'+n+'</span></label>'
  +'<input type="range" id="calcRange" min="1" max="12" step="1" value="'+n+'" oninput="updateCalc(this.value)">'
  +'<div class="grid2" style="margin-top:8px">'
  +'<div class="stat-box"><div class="v" style="color:var(--green)" id="calcMonth">₹'+(per*n).toLocaleString('en-IN')+'</div><div class="k">Saved / month</div></div>'
  +'<div class="stat-box"><div class="v" style="color:var(--green)" id="calcYear">₹'+(per*n*12).toLocaleString('en-IN')+'</div><div class="k">Saved / year</div></div>'
  +'<div class="stat-box"><div class="v" style="color:var(--blue)" id="calcCo2">'+(4.2*n*12).toFixed(0)+' kg</div><div class="k">CO₂ avoided / year</div></div>'
  +'<div class="stat-box"><div class="v" style="color:var(--orange)">'+(n*12)+'</div><div class="k">Pooled trips / year</div></div></div></div>';
}
function updateCalc(v){
 S.calcTrips=+v;var per=CORRIDORS[0].solo-CORRIDORS[0].fare,n=S.calcTrips;
 var set=function(id,txt){var e=$(id);if(e)e.textContent=txt;};
 set('calcN',n);set('calcMonth','₹'+(per*n).toLocaleString('en-IN'));
 set('calcYear','₹'+(per*n*12).toLocaleString('en-IN'));set('calcCo2',(4.2*n*12).toFixed(0)+' kg');
}

/* ---------- one-step journey shell ---------- */
var PROG={login:[4,'Login'],find:[10,'1/5 · Arrival'],flights:[16,'1/5 · Arrival'],
 boarding:[22,'1/5 · Arrival'],pickup:[26,'1/5 · Meet point'],
 corridor:[34,'2/5 · Destination'],droppin:[40,'2/5 · Drop pin'],party:[46,'2/5 · Ride details'],fare:[50,'2/5 · Ride details'],
 pools:[58,'3/5 · Pools'],poolpeople:[64,'3/5 · Confirm'],poolfare:[64,'3/5 · Confirm'],startpool:[60,'3/5 · Start a pool'],
 identity:[70,'3/5 · Confirm'],poolwait:[76,'4/5 · Pool status'],dispatch:[80,'4/5 · Pool status'],
 driver:[84,'4/5 · Pool status'],arriving:[88,'4/5 · Pool status'],tracking:[92,'4/5 · Demo trip'],
 pay:[96,'5/5 · Complete'],rate:[98,'5/5 · Complete'],invoice:[100,'5/5 · Complete'],cancelled:[76,'Booking cancelled'],
 plan:[46,'2/5 · Options'],alerts:[50,'Alerts'],rules:[50,'Rules & privacy'],scenarios:[50,'Demo scenarios'],scenario:[50,'Demo scenario'],
 safety:[50,'Safety centre'],verify:[50,'Identity verification'],pitch:[50,'Investor pitch']};
function progLabel(lbl){
 if(S.lang==='en')return lbl;
 var words={Login:['లాగిన్','लॉगिन'],Flight:['ఫ్లైట్','फ्लाइट'],Confirm:['నిర్ధారణ','कन्फर्म'],
  Verify:['ధృవీకరణ','सत्यापन'],Pickup:['పికప్','पिकअप'],Corridor:['కారిడార్','कॉरिडोर'],
  'Exact drop':['ఖచ్చితమైన డ్రాప్','सटीक ड्रॉप'],'Riders & bags':['ప్రయాణికులు & బ్యాగులు','यात्री और बैग'],
  Fare:['ఛార్జీ','किराया'],Pool:['పూల్','पूल'],Riders:['ప్రయాణికులు','यात्री'],
  'Your pool':['మీ పూల్','आपका पूल'],'Confirm booking':['బుకింగ్ నిర్ధారణ','बुकिंग कन्फर्म'],
  'Pool forming':['పూల్ ఏర్పడుతోంది','पूल बन रहा है'],Matching:['మ్యాచింగ్','मैचिंग'],
  Driver:['డ్రైవర్','ड्राइवर'],'Meet driver':['డ్రైవర్‌ను కలవండి','ड्राइवर से मिलें'],
  'Demo trip':['డెమో ప్రయాణం','डेमो यात्रा'],Pay:['చెల్లింపు','भुगतान'],
  Rate:['రేటింగ్','रेटिंग'],Invoice:['ఇన్‌వాయిస్','इनवॉइस'],
  'Booking cancelled':['బుకింగ్ రద్దయింది','बुकिंग रद्द']};
 var idx=S.lang==='te'?0:1;
 return lbl.replace(/· (.+)$/,function(m,w){return '· '+(words[w]?words[w][idx]:w);});
}
function statusStrip(cur){
 var stages=['Searching','Matched','Assigned','Arriving','Ready','Started','Completed'];
 var full=['Searching','Matched','Driver assigned','Approaching','Ready','Started','Completed'];
 var h='<div class="status-strip" role="list" aria-label="Trip status: '+full[cur]+' of '+full.join(', ')+'">';
 stages.forEach(function(s,i){
  h+='<span role="listitem" class="ss-item'+(i<cur?' done':i===cur?' now':'')+'"'+(i===cur?' aria-current="step"':'')+'>'
   +'<i aria-hidden="true">'+(i<cur?'✓':i+1)+'</i><span title="'+full[i]+'">'+s+'</span></span>';});
 return h+'</div>';
}
function routeStrip(from,to,note){
 return '<div class="route-strip"><span>✈️ '+from+'</span><span class="rs-arrow" aria-hidden="true">→</span><span>📍 '+to+'</span>'
  +(note?'<span class="rs-note">'+note+'</span>':'')+'</div>';
}
function stepShell(screen,title,sub,body,foot,back){
 var p=PROG[screen]||[10,'Poolish'];
 return '<div class="step" data-screen="'+screen+'"><div class="prog-track prog-top" role="progressbar" aria-label="Journey progress" aria-valuenow="'+p[0]+'" aria-valuemin="0" aria-valuemax="100"><i style="width:'+p[0]+'%"></i></div>'
  +'<div class="step-head"><div class="head-row">'
  +(back?'<button class="back-btn" onclick="goBack()" aria-label="Back">‹ '+t('back')+'</button>':'')
  +'<div class="step-title">'+title+'</div>'
  +'<span class="prog-lbl">'+progLabel(p[1])+'</span></div>'
  +(sub?'<div class="step-sub">'+sub+'</div>':'')
  +'</div><div class="step-body">'+body+'</div>'
  +(foot?'<div class="step-foot">'+foot+'</div>':'')+'</div>';
}
function compactMap(extra){
 return '<div class="ccard grow-card" style="padding:12px"><div class="row between" style="padding:4px 6px 12px">'
  +'<span class="row" style="gap:7px"><span class="pulse"></span><b style="font-size:14px">Map preview · '+AP()+' → corridors</b></span>'
  +'<button class="btn sm blue" style="min-height:44px" onclick="useMyLocation()">◎ My location</button></div>'
  +'<div class="map-flex"><div id="liveMap" class="live-map" role="application" aria-label="Map preview of '+cityName()+' Airport and Poolish corridors"></div>'
  +'<div id="mapFallback" hidden style="height:100%">'+staticMapImg('Map of '+cityName()+' showing '+AP()+' airport and Poolish corridor pins')+'</div></div>'+MAP_ATTR
  +(extra||'')+'</div>';
}

/* ---------- onboarding (fits one screen, pinned CTA) ---------- */
function onbSlides(){
 var f=FLIGHTS,c=CORRIDORS;
 var pass=function(i){return '<div class="mini-pass">'+avatar(PEOPLE[i].name,PEOPLE[i].color,1)
   +'<div class="grow"><div style="font-size:11px;font-weight:700;letter-spacing:.1em;color:#5B7186">'
   +f[i].no+' · '+AP()+' '+f[i].term+'</div><b>→ '+c[i].name+' · '+c[i].drops[0]+'</b></div>'
   +'<span style="color:#1FA97A;font-weight:700">✓</span></div>';};
 return [
 {title:'Land. Match. Go.',body:'Enter your flight. We find people landing around the same time, heading your way across '+cityName()+'.',
  art:'<div style="display:grid;gap:14px;width:100%">'+pass(0)+pass(1)+pass(2)+'</div>'},
 {title:'Split the fare, live.',body:'Pools of up to 4 split one cab (demo). Indicative fare shown before you join — final fare confirmed at launch.',
  art:'<div class="mini-pass" style="flex-direction:column;align-items:stretch;gap:6px;width:100%"><div class="eyebrow">'+c[0].name+' preview</div>'
   +'<div class="row between"><span><span class="price" style="font-size:34px">₹'+c[0].fare+'</span> <span class="strike">₹'+c[0].solo+' solo</span></span><span class="badge b-green">INDICATIVE · DEMO</span></div>'
   +'<div style="font-weight:700;color:#5B7186;font-size:13.5px">Indicative split shown for this demo — final fare and fees confirmed at launch.</div></div>'},
 {title:'Safe by design (planned).',body:'Boarding-pass checks, women-only pools, Safety Shield, driver OTP and trip tracking are planned at launch — this is a demo.',
  art:'<div style="display:grid;gap:14px;width:100%">'
   +'<div class="mini-pass"><span style="font-size:22px">🛡️</span><div class="grow"><b>Safety Shield</b><div style="color:#5B7186;font-weight:700;font-size:13px">Share demo trip · SOS (demo) · report</div></div></div>'
   +'<div class="mini-pass"><span style="font-size:22px">🚕</span><div class="grow"><b>Driver + trip tracking (planned at launch)</b><div style="color:#5B7186;font-weight:700;font-size:13px">Plate, OTP, moving cab, ETA</div></div></div></div>'}
 ];
}
function scrOnboard(){
 if(S.onb===0){
  return '<div class="step"><div class="step-body center" style="align-items:center;text-align:center;gap:16px">'
   +'<img class="splash-logo-img" src="'+LOGO_SRC+'" alt="Poolish logo"><div><div style="font-size:40px;font-weight:700;letter-spacing:-.02em">Poolish</div>'
   +'<div class="sub" style="font-size:16px">Airport cab sharing · Vizag &amp; Hyderabad first</div></div>'
   +'<span class="badge b-green">● DEMO · NO REAL BOOKINGS</span>'
   +'<div style="width:100%;text-align:left">'+cityPicker()+'</div>'
   +'<div style="width:100%;display:flex;justify-content:flex-end">'+langPicker()+'</div></div>'
   +'<div class="step-foot"><button class="btn" onclick="S.onb=1;render()">Get started →</button>'
   +'<button class="btn ghost" onclick="skipOnb()">Skip — browse as guest</button></div></div>';
 }
 if(S.onb<=3){
  var s=onbSlides()[S.onb-1];
  return '<div class="step"><div class="step-head"><div class="row between">'
   +'<div class="onb-dots">'+[1,2,3].map(function(i){return '<i class="'+(i===S.onb?'on':'')+'"></i>';}).join('')+'</div>'
   +'<button class="link-btn" style="color:var(--ink)" onclick="skipOnb()">Skip</button></div></div>'
   +'<div class="step-body center"><div style="display:flex;align-items:center;padding:10px 2px">'+s.art+'</div>'
   +'<div><div class="eyebrow">0'+S.onb+' / 03</div><div class="step-title" style="font-size:32px">'+s.title+'</div>'
   +'<p class="step-sub" style="font-size:15.5px;margin:4px 0 0">'+s.body+'</p></div></div>'
   +'<div class="step-foot"><button class="btn" onclick="S.onb++;render()">Continue →</button></div></div>';
 }
 return '<div class="step"><div class="step-head"><div class="eyebrow">Almost there</div>'
  +'<div class="step-title" style="font-size:30px">What should co-passengers call you?</div>'
  +'<div class="step-sub">Shown on your pool and ride pass. Kept only in this demo session.</div></div>'
  +'<div class="step-body"><div class="ccard"><label class="f" style="margin-top:0" for="onbName">Your name</label>'
  +'<input type="text" id="onbName" placeholder="e.g. Ananya Reddy" value="'+esc(S.name)+'" autocomplete="name" enterkeyhint="go" onkeydown="if(event.key===\'Enter\')finishOnb()"></div></div>'
  +'<div class="step-foot"><button class="btn" onclick="finishOnb()">Start pooling →</button>'
  +'<button class="btn ghost" onclick="skipOnb()">Skip for now</button></div></div>';
}
function skipOnb(){var n=$('onbName');if(n&&n.value.trim())S.name=n.value.trim();if(S.loggedIn){S.screen='find';S.tab='find';render();toast('Demo mode — no real bookings');}else guestLogin();}
function finishOnb(){S.name=($('onbName').value||'').trim();S.screen=S.loggedIn?'find':'login';S.tab='find';render();
 toast(S.name?'Welcome, '+S.name.split(' ')[0]+' 👋 — verify your mobile to book':'Verify your mobile to book');}

/* ---------- STEP 1 · find flight ---------- */
function scrFind(){
 var body='';
 /* compact city + language in one row so the flight input stays visible */
 body+='<div class="ccard" style="padding:11px 13px;display:grid;gap:8px">'
  +'<div class="row" style="gap:9px"><div class="seg" style="flex:1.25" role="group" aria-label="'+t('city')+'">'
  +LIVE_CITIES.map(function(id){var c=CITIES[id],sel=S.city===id;
     return '<button class="'+(sel?'on':'')+'" style="min-height:44px;font-size:13.5px;padding:8px 4px" aria-pressed="'+sel+'" onclick="setCity(\''+id+'\')">'+c.code+' · '+c.short+'</button>';}).join('')
  +'</div><div class="seg lang-compact" role="group" aria-label="Language">'
  +[['en','English'],['hi','हिन्दी'],['te','తెలుగు']].map(function(l){
     return '<button class="'+(S.lang===l[0]?'on':'')+'" style="min-height:44px;font-size:11.5px;padding:4px 8px" aria-pressed="'+(S.lang===l[0])+'" onclick="setLang(\''+l[0]+'\')">'+l[1]+'</button>';}).join('')
  +'</div></div>'
   +'</div>';
 body+='<div class="seg" role="tablist">'
  +'<button class="'+(S.mode==='flight'?'on':'')+'" onclick="S.mode=\'flight\';render()">Flight number</button>'
  +'<button class="'+(S.mode==='airport'?'on':'')+'" onclick="S.mode=\'airport\';render()">Airport &amp; time</button></div>';
 if(S.flightErr)body+='<div class="err" style="margin:0">'+esc(S.flightErr)+'</div>';
 if(S.mode==='flight'){
  body+='<div class="ccard grow-card" style="justify-content:center;padding:20px"><label class="f" style="margin-top:0;text-align:center" for="flightNo">Your flight no.</label>'
   +'<input type="text" id="flightNo" style="text-transform:uppercase;font-size:22px;letter-spacing:.05em;text-align:center;min-height:52px;border-radius:20px" value="'+esc(S.flightInput)+'" placeholder="e.g. 6E-204" oninput="S.flightInput=this.value">'
   +'<div class="flight-grid">'+FLIGHTS.map(function(f){
      return '<button class="chip'+(S.flightInput.toUpperCase()===f.no?' on':'')+'" style="min-height:44px;padding:8px 6px;font-size:12.5px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis" onclick="S.flightInput=\''+f.no+'\';render()">'+f.no+' · '+f.from+'→'+AP()+'</button>';}).join('')+'</div></div>';
 }else{
  body+='<div class="ccard grow-card" style="justify-content:center;padding:24px 20px"><label class="f" style="margin-top:0">Airport</label>'
   +'<div class="map-info" style="margin-top:0">✈️ <b>'+AP()+' · '+city().airport+'</b>'
   +'<div class="sub" style="font-size:13px">Meet point: '+meetPoint()+'</div></div>'
   +'<label class="f" for="landTime">Landing time</label>'
   +'<input type="time" id="landTime" value="'+S.landTime+'" onchange="S.landTime=this.value">'
   +'<p class="step-sub" style="margin:9px 0 0">Demo: matching is by arrival-ready time + corridor, not flight alone.</p></div>';
 }
 body+='<details class="pm-more"><summary>More ways to pool · safety</summary>'
  +'<div class="ccard" style="padding:12px 15px"><div class="row between"><b style="font-size:14.5px">More ways to pool</b>'
  +'<button class="link-btn" style="min-height:44px;padding:2px 0" onclick="go(\'alerts\')">🔔 Alerts'+(S.pm.alertsRead?'':' · new')+'</button></div>'
  +'<div class="chips" style="margin-top:8px;gap:8px">'
  +'<button class="chip" style="min-height:44px;padding:8px 13px" onclick="tryDemo()">⚡ Try demo</button>'
  +'<button class="chip" style="min-height:44px;padding:8px 13px" onclick="openPlan(\'prebook\',\'find\')">🗓 Pre-book</button>'
  +'<button class="chip" style="min-height:44px;padding:8px 13px" onclick="openPlan(\'return\',\'corridor\')">↩ Return trip</button>'
  +'<button class="chip" style="min-height:44px;padding:8px 13px" onclick="openPlan(\'parents\',\'find\')">👨‍👩‍👧 Book for parents</button>'
  +'<button class="chip" style="min-height:44px;padding:8px 13px" onclick="openPlan(\'group\',\'fare\')">👥 Group split</button>'
  +'<button class="chip" style="min-height:44px;padding:8px 13px" onclick="openPlan(\'corporate\',\'find\')">🏢 Corporate GST</button>'
  +'<button class="chip" style="min-height:44px;padding:8px 13px" onclick="openPlan(\'access\',\'find\')">♿ Accessibility</button>'
  +'<button class="chip" style="min-height:44px;padding:8px 13px" onclick="openPlan(\'priority\',\'find\')">⚡ Priority pool</button>'
  +'<button class="chip" style="min-height:44px;padding:8px 13px" onclick="go(\'scenarios\')">🎬 Demo scenarios</button>'
  +'<button class="chip" style="min-height:44px;padding:8px 13px" onclick="go(\'safety\')">🛡️ Safety centre</button>'
  +'<button class="chip" style="min-height:44px;padding:8px 13px" onclick="go(\'pitch\')">🦈 Investor pitch</button></div>'
  +'<div class="sub" style="font-size:12.5px;margin-top:9px">Matching is by arrival-ready time + corridor + seats/luggage — not your flight alone. Trip insurance terms to be confirmed at launch.</div>'
  +'<div class="sub" style="font-size:12px;margin-top:8px">'+t('comingSoon')+': '
  +SOON_CITIES.map(function(id){return CITIES[id].name;}).join(' · ')+'</div></div>';
 body+='<div class="ccard p1-honest" role="status"><b>Pre-launch pilot — pools are not live yet</b>'
  +'<div class="step-sub" style="margin-top:4px">This demo shows how pooling will work. No live pools, drivers or bookings yet — join the waitlist to be first when your corridor opens.</div>'
  +'<a class="btn ghost p1-waitlist" style="margin-top:12px;text-decoration:none" href="https://poolish.in/" target="_blank" rel="noopener">Join the waitlist →</a></div></details>';

 var lockLine=S.dropPlace
  ?'Indicative fare · '+esc(S.dropPlace.name)+' · pool ~₹'+placeFareInfo(S.dropPlace).fare
  :'Indicative fares from ₹'+Math.min.apply(null,CORRIDORS.map(function(c){return c.fare;}))+' · final fare confirmed at launch';
 var foot='<div class="pm-lockline">'+lockLine+'</div>'
  +'<button class="btn" onclick="'+(S.mode==='flight'?'searchFlight()':'searchAirport()')+'">'
  +(S.mode==='flight'?'Find my flight →':'Find pools near '+S.landTime+' →')+'</button>';
 return stepShell('find',((S.name&&!S.guest&&S.name!=='Guest'&&S.name!=='Traveller')?'Hi '+esc(S.name.split(' ')[0])+', ':'')+'where to?',
  'Airport cab, shared — landing at '+AP()+'. Matching by ready time + corridor.',body,foot,false);
}
function tryDemo(){S.flightInput=city().defaultFlight;S.corridor=CORRIDORS[0].id;S.drop=CORRIDORS[0].drops[0];searchFlight();}
function searchAirport(){
 S.flight=FLIGHTS[0];
 S.flightInput=S.flight.no;S.flightErr='';go('flights');
 toast('Demo flights landing at '+AP()+' around '+S.landTime);
}
function searchFlight(){
 var q=(S.flightInput||'').trim().toUpperCase().replace(/\s+/g,'');
 if(!q||q.length<4){S.flightErr='That flight number looks too short — try '+city().defaultFlight+' or tap a chip.';render();return;}
 var match=FLIGHTS.filter(function(f){return f.no.replace('-','')===q.replace('-','');})[0];
 if(!match){
  S.flight={no:q.indexOf('-')>-1?q:q.slice(0,2)+'-'+q.slice(2),airline:'Demo Airline',from:S.city==='vizag'?'HYD':'VTZ',fromCity:S.city==='vizag'?'Hyderabad':'Visakhapatnam',term:'Arrivals',time:'10:15',belt:'2',status:'On time',looking:8};
  toast('Demo schedule: added '+S.flight.no+' → '+AP());
 }else S.flight=match;
 S.flightErr='';go('flights');
}

/* ---------- STEP 1b · confirm flight ---------- */
var loading=false;
function scrFlights(){
 var body='';
 if(loading){
  body='<div class="skel" style="height:78px;margin:0"></div><div class="skel" style="height:78px;margin:0"></div>'
   +'<div class="skel" style="height:78px;margin:0"></div><div class="skel" style="height:78px;margin:0"></div>';
 }else{
  var list=FLIGHTS.slice();
  if(S.flight&&!list.some(function(f){return f.no===S.flight.no;}))list.unshift(S.flight);
  body='<div class="ccard" style="padding:15px 17px"><div class="row between"><b style="font-size:15px">🔔 Flight alerts</b>'
   +'<button class="link-btn" style="min-height:34px;padding:2px 0" onclick="go(\'alerts\')">Notification centre →</button></div>'
   +'<div class="chips" style="margin-top:9px">'
   +'<button class="chip" onclick="openScenario(\'flightdisrupt\')">✈️ Delay / cancel / divert</button>'
   +'<button class="chip" onclick="openScenario(\'terminal\')">🛬 Terminal change</button>'
   +'<button class="chip" onclick="openScenario(\'weather\')">🌧️ Weather</button></div></div>';
  body+=list.map(function(f){
   var sel=S.flight&&S.flight.no===f.no;
   return '<button class="pick-row'+(sel?' sel':'')+'" onclick="selectFlight(\''+f.no+'\')" aria-pressed="'+!!sel+'">'
    +'<span class="avatar sm" style="background:'+(sel?'#FF7A1A':'#1E88E5')+'">✈</span>'
    +'<span class="grow"><b>'+f.no+'</b> <span class="sub" style="font-size:13px">· '+f.airline+' · '+f.from+'→'+AP()+'</span>'
    +'<div class="sub" style="font-size:12.5px"><span class="'+(f.status==='Landed'?'':'')+'" style="color:'+(f.status.indexOf('Delayed')>-1?'#B97A06':'var(--green)')+';font-weight:700">● '+f.status+'</span>'
    +' · '+f.time+' · <span data-looking="'+f.no+'">'+f.looking+'</span> looking (demo)</div></span>'
    +'<span class="badge b-blue">'+AP()+'</span>'
    +(sel?'<span style="color:var(--blue);font-weight:700;font-size:19px">✓</span>':'')+'</button>';
  }).join('');
 }
 var foot='<button class="btn'+(S.flight&&!loading?'':' ghost')+'" aria-disabled="'+!(S.flight&&!loading)+'" onclick="'+(loading?"toast('Loading demo flights…')":S.flight?"go('boarding')":"toast('Pick your flight first — tap a flight above')")+'">Confirm '+(S.flight?S.flight.no:'flight')+' →</button>';
 return stepShell('flights','Confirm your flight',
  'Demo schedule. Pooling matches by arrival-ready time + corridor, not flight alone.',body,foot,true);
}
function selectFlight(no){
 var f=FLIGHTS.filter(function(x){return x.no===no;})[0];
 if(f&&(!S.flight||S.flight.no!==no)){S.flight=f;S.verified=false;}
 render();
}

/* ---------- STEP 2 · verify boarding pass / PNR ---------- */
function scrBoarding(){
 var f=S.flight||FLIGHTS[0],name=(S.name&&S.name!=='Guest')?S.name:'Traveller';
 var body='<div class="pass" style="margin:0"><div class="top" style="padding:20px 22px">'
  +'<div class="row between"><span class="eyebrow">Boarding pass · '+f.airline+'</span>'
  +(S.verified?'<span class="badge b-green">✓ DEMO CHECK</span>':'<span class="badge b-amber">DEMO CHECK PENDING</span>')+'</div>'
  +'<div class="route" style="margin:8px 0"><span class="code" style="font-size:26px">'+f.from+'</span><span class="line"><span>✈</span></span><span class="code" style="font-size:26px">'+AP()+'</span></div>'
  +'<div class="kv"><div><div class="k">Passenger</div><div class="v">'+esc(S.verified?name:'— — —')+'</div></div>'
  +'<div><div class="k">Flight · Seat</div><div class="v">'+f.no+' · '+(S.verified?'14A':'—')+'</div></div>'
  +'<div><div class="k">Airport</div><div class="v">'+AP()+' '+f.term+'</div></div>'
  +'<div><div class="k">'+(f.status==='Landed'?'Landed':'Lands')+'</div><div class="v">'+f.time+' · '+f.status+'</div></div></div></div></div>';
 if(!S.verified){
  body+='<button class="btn" onclick="demoVerify()">📷 Demo verify boarding pass</button>'
   +'<div class="ccard"><div class="date-pnr-grid">'
    +'<div class="date-pnr-field"><label class="f" for="travelDate">Travel date</label>'
    +'<input type="date" id="travelDate" value="'+esc(S.travelDate||new Date().toISOString().slice(0,10))+'" onchange="S.travelDate=this.value" aria-label="Travel date"></div>'
    +'<div class="date-pnr-field"><label class="f" for="pnr">PNR</label>'
    +'<input type="text" id="pnr" maxlength="6" placeholder="PL7K2Q" autocomplete="off" autocapitalize="characters" value="'+esc(S.pnr)+'" oninput="S.pnr=this.value.toUpperCase()"></div></div>'
    +'<button class="btn sm ghost date-pnr-verify" onclick="pnrVerify()">Verify PNR</button>'
   +'<p class="step-sub" style="margin:9px 0 0;font-size:12.5px">Any 6-character demo PNR works. Nothing leaves this page.</p></div>';
 }else{
  body+='<div class="ccard" style="background:var(--greenbg);border-color:transparent"><div class="row"><span style="font-size:26px">✅</span>'
   +'<div><b>Demo check done — welcome aboard, '+esc(name.split(' ')[0])+'</b><div class="step-sub">Seat 14A · '+f.no+' · '+f.from+' → '+AP()+' '+f.term+'</div></div></div></div>'
   +'<div class="ccard" style="padding:17px 20px"><div class="row"><span style="font-size:20px">👥</span>'
   +'<div class="grow"><b style="font-size:14.5px">Co-passenger verification planned at launch</b><div class="step-sub" style="font-size:12.5px">Demo check only — no real PNR/OTP verification yet. Meet at '+meetPoint()+'.</div></div></div></div>'
   +'<button class="pick-row" onclick="openVerify(\'boarding\')"><span style="font-size:22px">🪪</span><span class="grow"><b>Identity verification</b><div class="sub" style="font-size:12.5px">'+(S.trust.idVerified?'✓ ID verified — women-only pools unlocked where eligible':'Add govt ID check — required for women-only pools')+'</div></span><span class="badge '+(S.trust.idVerified?'b-green':'b-amber')+'">'+(S.trust.idVerified?'✓ Done':'Verify →')+'</span></button>';
 }
 var foot='<button class="btn'+(S.verified?'':' ghost')+'" aria-disabled="'+!S.verified+'" onclick="'+(S.verified?"go('corridor')":"toast('Verify first — tap Demo verify boarding pass above')")+'">'
  +(S.verified?'Choose destination →':'Verify to continue')+'</button>';
 return stepShell('boarding','Verify '+f.no,
  'Demo verification — real checks arrive at launch.',body,foot,true);
}
function demoVerify(){S.verified=true;if(!S.name||S.name==='Guest')S.name='Traveller';render();toast('Demo boarding-pass check ✓ Seat 14A (simulated)');}
function pnrVerify(){
 if((S.pnr||'').trim().length<6){toast('Enter a 6-character PNR (demo: PL7K2Q)');return;}
 demoVerify();
}

/* ---------- STEP 2b · flight & pickup meet-point + live map ---------- */
function scrPickup(){
 var f=S.flight||FLIGHTS[0];
 var body='<div class="kv3">'
  +'<div class="box"><div class="v">'+f.no+'</div><div class="k">'+f.airline+'</div></div>'
  +'<div class="box"><div class="v">Belt '+(f.belt||'7')+'</div><div class="k">Baggage</div></div>'
  +'<div class="box"><div class="v" style="color:var(--orange)">'+pillar()+'</div><div class="k">Meet point</div></div></div>';
 body+='<div class="ccard" style="padding:18px 20px"><b style="font-size:15px">📍 Meet at '+meetPoint()+'</b>'
  +'<div class="step-sub" style="margin-top:3px">Inside the terminal: Arrivals → '+pillar()+' designated pickup point (TBC). Your co-passengers and driver come to you — no parking-lot walk.</div></div>';
 body+='<div class="ccard"><b style="font-size:15px">Next: your destination</b><div class="step-sub" style="margin-top:3px">Tell us where you are headed once — we work out your corridor from it. The map appears only to confirm your drop pin and during the trip.</div></div>';
 var foot='<button class="btn" onclick="go(\'corridor\')">Choose destination →</button>';
 return stepShell('pickup','Flight &amp; pickup',
  f.no+' · '+AP()+' '+f.term+' · '+(f.status==='Landed'?'landed':'lands')+' '+f.time,body,foot,true);
}

/* ---------- STEP 3 · corridor ---------- */
function scrCorridor(){
 var c=corridor();
 var body='<div class="tile-grid">'+CORRIDORS.map(function(x){
   var sel=x.id===S.corridor,xf=fareFor(x,S.wait);
   return '<button class="tile'+(sel?' sel':'')+'" onclick="pickCorridor(\''+x.id+'\')" aria-pressed="'+sel+'">'
    +'<div class="row between"><b style="font-size:16px">📍 '+x.name+'</b>'+(sel?'<span style="color:var(--orange);font-weight:700">✓</span>':'')+'</div>'
    +'<div class="sub" style="font-size:12px">'+x.km+' · '+x.mins+'</div>'
    +'<div style="margin-top:5px"><span class="price" style="font-size:19px">₹'+xf+'</span> <span class="sub" style="font-size:11px">indicative</span></div></button>';
  }).join('')+'</div>';
 body+='<div class="ccard"><b style="font-size:15px">Where in '+c.name+'?</b><div class="step-sub" style="margin-top:3px">Pick once — exact pin is optional on the next step.</div>'
  +'<div class="chips" style="margin-top:10px">'+c.drops.map(function(d){
    return '<button class="chip'+(S.drop===d&&!S.dropPlace?' on':'')+'" onclick="pickPopularDrop(\''+d.replace(/'/g,"\\'")+'\')">'+d+'</button>';}).join('')+'</div></div>';
 var foot='<button class="btn" onclick="go(\'party\')">Continue to ride details →</button>'
  +'<button class="btn ghost" onclick="go(\'droppin\')">Pin exact drop (optional) →</button>';
 return stepShell('corridor','Your destination',
  'From '+AP()+' · meet at '+meetPoint()+'.',body,foot,true);
}
function pickCorridor(id){S.corridor=id;S.drop=corridor().drops[0];S.dropAddress='';S.dropLandmark='';S.dropPlace=null;S.dropQuery='';render();}

/* ---------- STEP 3b · wait-vs-save, fare & options ---------- */
function scrFare(){
 var c=corridor(),f=fareFor(c,S.wait),save=Math.round((1-f/c.solo)*100);
 var body='<div class="ccard" style="text-align:center;padding:20px">'
  +'<div class="eyebrow">'+AP()+' → '+c.name+' · '+esc(S.drop)+'</div>'
  +'<div style="margin-top:6px"><span class="price" style="font-size:42px" id="waitFare">₹'+f+'</span> '
  +'<span class="strike" style="font-size:17px">₹'+c.solo+' solo</span></div>'
  +'<span class="badge b-green" id="waitSave" style="font-size:12.5px;padding:6px 13px">INDICATIVE FARE · FINAL FARE AT LAUNCH</span>'
  +'<label class="f" for="waitRange" style="text-align:left">Wait vs save — max wait <span id="waitLbl" style="color:var(--orange)">'+S.wait+' min</span></label>'
  +'<input type="range" id="waitRange" min="5" max="30" step="5" value="'+S.wait+'" oninput="setWait(this.value)">'
  +'<div class="row between"><span class="sub" style="font-size:12.5px">Faster cab · higher fare</span><span class="sub" style="font-size:12.5px">Wait longer · save more</span></div></div>';
 body+='<div class="ccard">'
  +'<div class="row between"><div class="row"><span style="font-size:21px">👩</span><div><b>Women-only pool</b>'
  +'<div class="sub" style="font-size:12.5px">'+(S.gender==='male'?'Unavailable — profile gender is male':'ID verification required at launch; demo filter only')+'</div></div></div>'
  +'<button class="switch pink'+(S.womenOnly?' on':'')+'" role="switch" aria-checked="'+S.womenOnly+'" aria-label="Women-only pool" onclick="toggleWomen()"></button></div>'
  +'<div class="row between" style="margin-top:14px"><div><b>👥 '+S.passengers+' passenger'+(S.passengers>1?'s':'')+' · 🧳 '+S.bags+' bag'+(S.bags===1?'':'s')+'</b><div class="sub" style="font-size:12.5px">'+S.cabinBags+' cabin · '+S.checkinBags+' check-in · boot space reserved</div></div>'
  +'<button class="btn sm ghost" onclick="go(\'party\')">Edit</button></div>'
  +'<div class="row between" style="margin-top:10px"><span class="sub" style="font-size:13px">📍 Exact drop</span><b style="font-size:13.5px;text-align:right">'+esc(dropLabel())+'</b></div>'
  +'<label class="f">Ride vibe</label><div class="chips">'
  +'<button class="chip'+(S.vibe==='quiet'?' on':'')+'" onclick="S.vibe=\'quiet\';render()">🤫 Quiet</button>'
  +'<button class="chip'+(S.vibe==='chatty'?' on':'')+'" onclick="S.vibe=\'chatty\';render()">💬 Chatty</button>'
  +'<button class="chip'+(S.vibe==='work'?' on':'')+'" onclick="S.vibe=\'work\';render()">💻 Work calls</button></div></div>';
 body+='<div class="ccard"><div class="row between"><b style="font-size:15.5px">🧭 Booking options</b>'
  +'<button class="link-btn" style="min-height:36px;padding:2px 0" onclick="openPlan(\'\',\'fare\')">Edit all →</button></div>'
  +'<div class="sub" style="font-size:12.5px;margin:2px 0 11px">'+esc(planSummaryText())+(pmExtra()?' · extras ₹'+pmExtra():'')+'</div>'
  +'<div class="chips" style="gap:8px">'
  +'<button class="chip'+(S.pm.priority?' on':'')+'" style="min-height:42px;padding:9px 13px" onclick="openPlan(\'priority\',\'fare\')">⚡ Priority pool</button>'
  +'<button class="chip'+(S.pm.whenMode==='prebook'&&S.pm.direction==='fromAirport'?' on':'')+'" style="min-height:42px;padding:9px 13px" onclick="openPlan(\'prebook\',\'fare\')">🗓 Pre-book</button>'
  +'<button class="chip'+(S.pm.direction==='toAirport'?' on':'')+'" style="min-height:42px;padding:9px 13px" onclick="openPlan(\'return\',\'fare\')">↩ Return trip</button>'
  +'<button class="chip'+(S.pm.bookFor==='parents'?' on':'')+'" style="min-height:42px;padding:9px 13px" onclick="openPlan(\'parents\',\'fare\')">👨‍👩‍👧 Book for parents</button>'
  +'<button class="chip'+(S.pm.groupSplit?' on':'')+'" style="min-height:42px;padding:9px 13px" onclick="openPlan(\'group\',\'fare\')">👥 Group split</button>'
  +'<button class="chip'+(S.pm.corporate?' on':'')+'" style="min-height:42px;padding:9px 13px" onclick="openPlan(\'corporate\',\'fare\')">🏢 Corporate GST</button>'
  +'<button class="chip" style="min-height:42px;padding:9px 13px" onclick="openPlan(\'access\',\'fare\')">♿ Accessibility</button>'
  +'<button class="chip'+(S.pm.extraStop?' on':'')+'" style="min-height:42px;padding:9px 13px" onclick="openPlan(\'multistop\',\'fare\')">📍 Multi-stop</button>'
  +'</div></div>'
  +'<div class="row" style="gap:8px;flex-wrap:wrap"><span class="badge b-blue">🛡️ Trip insurance terms TBC</span>'
  +'<span class="badge b-blue">✓ Co-passenger verification planned at launch</span>'
  +'<button class="badge b-pink" style="min-height:32px" onclick="go(\'safety\')">🛡️ Safety centre →</button>'
  +'<button class="badge b-blue" style="min-height:32px" onclick="go(\'rules\')">Matching &amp; pricing rules →</button>'
  +'<button class="badge b-orange" style="min-height:32px" onclick="openScenario(\'nopool\')">No-pool options (terms TBC) →</button></div>';
 var foot='<button class="btn" onclick="goPools()">See pools · ₹<span id="footFare">'+f+'</span> →</button>';
 return stepShell('fare','Wait vs save',
  'Pool by ready + '+S.wait+' min · indicative fare.',body,foot,true);
}
function setWait(v){S.wait=+v;var c=corridor(),f=fareFor(c,S.wait);
 var a=$('waitLbl'),b=$('waitFare'),d=$('waitSave'),e=$('footFare');
 if(a)a.textContent=S.wait+' min';if(b)b.textContent='₹'+f;if(e)e.textContent=f;
 if(d)d.textContent='INDICATIVE FARE · FINAL FARE AT LAUNCH';}
function toggleWomen(){
 if(S.gender==='male'){toast('Women-only pools are for women riders — update gender in Profile if this is wrong');return;}
 S.womenOnly=!S.womenOnly;render();
 toast(S.womenOnly?'Women-only pool on 👩':'Women-only pool off');
}
function goPools(){loading=true;S.screen='pools';render();
 later(function(){loading=false;if(S.screen==='pools')render();},750);}

/* ---------- STEP 4 · pool matching ---------- */
function poolBadges(p){
 var h='<span class="badge b-blue">Demo · forming (simulated)</span> ';
 if(p.extra.indexOf('women')>-1)h+='<span class="badge b-pink">👩 Women-only</span> ';
 if(p.extra.indexOf('almost')>-1)h+='<span class="badge b-amber">🔥 Almost full</span> ';
 if(p.custom)h+='<span class="badge b-blue">Your pool</span> ';
 return h;
}
function scrPools(){
 var c=corridor(),body='';
 if(loading){
  body='<div class="ccard" style="text-align:center;padding:22px"><div class="radar sm"><div class="core">🚕</div>'
   +'<span class="blip" style="top:26px;left:96px"></span><span class="blip" style="bottom:32px;left:34px;background:var(--green)"></span></div>'
   +'<b>Searching for pools (demo simulation)…</b><div class="step-sub">Arrival-ready time + corridor + seats/luggage</div></div>'
   +'<div class="skel" style="height:78px;margin:0"></div>';
 }else{
  var list=poolsFor();
  body+='<div class="ccard p1-honest" role="status"><b>Pools aren\'t live yet — this is a demo</b>'
   +'<div class="step-sub" style="margin-top:4px">States you will see at launch: <b>searching</b> → <b>forming</b> → matched, or <b>no pool yet</b> with waitlist / start-a-pool options. Cards below are simulated forming pools.</div>'
   +'<a class="btn ghost p1-waitlist" style="margin-top:12px;text-decoration:none" href="https://poolish.in/" target="_blank" rel="noopener">Join waitlist for this corridor →</a></div>';
  if(!list.length)body+='<div class="ccard" style="text-align:center;padding:28px 18px"><div style="font-size:40px">🌤️</div>'
   +'<b style="font-size:17px">No pool yet</b><p class="step-sub">No women-only pool is forming in this demo. Start one below, widen your wait, turn the filter off, or join the waitlist above.</p>'
   +'<button class="btn ghost" style="margin-top:10px" onclick="S.womenOnly=false;render()">Show all demo pools</button></div>';
  body+=list.map(function(p,i){
   var spots=Math.max(0,4-p.people.length-S.passengers);
   return '<div class="ccard" style="padding:18px 20px"><div class="row between"><div class="stack">'
    +p.people.map(function(x){return avatar(x.name,x.color,1);}).join('')
    +'<span class="avatar sm" style="background:var(--pale);color:var(--blue);border-style:dashed">+</span></div>'
    +'<div style="text-align:right"><span class="price" style="font-size:21px">₹'+p.fare+'</span> <span class="sub" style="font-size:11px">indicative</span></div></div>'
    +'<div style="font-weight:700;font-size:15.5px;margin-top:7px">'
    +p.people.map(function(x){return esc(x.name.split(' ')[0]);}).join(', ')+' + you</div>'
    +'<div class="sub" style="font-size:12.5px">📍 '+p.meet+' · ⏱ ~'+p.wait+' min · '+(spots>0?spots+' spot'+(spots>1?'s':'')+' left after your '+S.passengers+' seat'+(S.passengers>1?'s':''):'your seats fill this demo pool')+'</div>'
    +'<div class="row between" style="margin-top:8px"><span>'+poolBadges(p)+'</span>'
    +'<button class="btn sm blue" style="min-height:48px" onclick="openPool('+i+')">Preview →</button></div></div>';
  }).join('');
 }
 var foot='<button class="btn ghost" onclick="go(\'startpool\')">➕ Start a pool (demo)</button>';
 return stepShell('pools','Pools · '+c.name.split(' /')[0],
  (S.flight?S.flight.no+' · '+AP()+' · ':'')+'max wait '+S.wait+' min'+(S.womenOnly?' · women-only':''),body,foot,true);
}
function openPool(i){S.pool=poolsFor()[i];S.screen='poolpeople';render();}

/* ---------- STEP 4b · co-passengers & luggage ---------- */
function scrPoolPeople(){
 var p=S.pool||poolsFor()[0],c=corridor(),f=S.flight||FLIGHTS[0];
 var total=p.people.reduce(function(a,x){return a+x.bags;},0)+S.bags;
 var body='<div class="ccard"><div class="row between"><b style="font-size:16px">👥 Pool '+p.id+' · '+AP()+' → '+c.name+'</b>'
  +'<span class="badge b-blue">Demo pool</span></div>'
  +p.people.map(function(x){return '<div class="mini-row">'+avatar(x.name,x.color,1)
    +'<span class="grow">'+esc(x.name)+'<div class="sub" style="font-size:12.5px">★ '+(x.rating||'4.8')+' · '+x.flight+' · seat '+x.seat+' · '+x.bags+' bag'+(x.bags===1?'':'s')+'</div></span>'
    +(S.pm.blocked.indexOf(x.name)>-1?'<span class="badge b-pink">🚫 Blocked</span>'
      :'<span style="display:grid;gap:5px;text-align:right"><span class="badge b-blue">Demo rider</span>'
       +'<span><button class="link-btn" style="min-height:32px;padding:1px 4px;font-size:12px;color:var(--muted)" onclick="reportPerson(\''+x.name+'\')">Report</button>'
       +'<button class="link-btn" style="min-height:32px;padding:1px 4px;font-size:12px;color:#D64545" onclick="blockPerson(\''+x.name+'\')">Block</button></span></span>')
    +'</div>';}).join('')
  +'<div class="mini-row">'+avatar(S.name||'You','#FF7A1A',1)
  +'<span class="grow">'+esc(S.name||'You')+' (you)<div class="sub" style="font-size:12.5px">'+f.no+' · seat 14A · '+S.bags+' bag'+(S.bags===1?'':'s')+' · drop '+esc(S.drop)+'</div></span>'
  +'<span class="badge b-orange">Joining</span></div></div>';
 if(S.womenOnly||p.extra.indexOf('women')>-1)body+='<div class="ccard" style="background:#FDE7F1;border-color:transparent"><b>👩 Women-only pool (demo)</b><div class="step-sub" style="font-size:13px">At launch this needs ID verification for every rider — not active in this demo.</div></div>';
 body+='<div class="kv3"><div class="box"><div class="v">🧳 '+total+'</div><div class="k">Total bags</div></div>'
  +'<div class="box"><div class="v" style="color:var(--green)">Ertiga (demo)</div><div class="k">Boot space TBC</div></div>'
  +'<div class="box"><div class="v">~'+p.wait+' min</div><div class="k">Cab in</div></div></div>';
 body+='<div class="ccard" style="padding:18px 20px"><b style="font-size:15px">📍 Meet: '+p.meet+'</b>'
  +'<div class="step-sub" style="margin-top:3px">Ride vibe: <b style="text-transform:capitalize">'+S.vibe+'</b> · drop order by distance — fare split terms TBC at launch.</div></div>';
 body+='<div class="ccard"><b style="font-size:16px">Pay after the trip (demo)</b>'
  +'<div style="display:grid;gap:12px;margin-top:11px">'
  +'<button class="pick-row'+(S.payMethod==='upi'?' sel':'')+'" style="min-height:64px" aria-pressed="'+(S.payMethod==='upi')+'" onclick="S.payMethod=\'upi\';render()"><span style="font-size:21px">📱</span><span class="grow"><b>UPI</b><div class="sub" style="font-size:12.5px">Selection only — no charge or hold in this demo</div></span>'+(S.payMethod==='upi'?'<span class="badge b-blue">✓ Selected</span>':'')+'</button>'
  +'<button class="pick-row'+(S.payMethod==='card'?' sel':'')+'" style="min-height:64px" aria-pressed="'+(S.payMethod==='card')+'" onclick="S.payMethod=\'card\';render()"><span style="font-size:21px">💳</span><span class="grow"><b>Card</b><div class="sub" style="font-size:12.5px">Selection only — no charge or hold in this demo</div></span>'+(S.payMethod==='card'?'<span class="badge b-blue">✓ Selected</span>':'')+'</button>'
  +'</div><p class="step-sub" style="margin:11px 0 0;font-size:12.5px">Indicative estimate · final fare confirmed at launch. Free cancellation until a driver is assigned (planned policy).</p></div>';
 var foot='<button class="btn" onclick="go(\'identity\')">Confirm pool · ₹'+totalFare(p)+' indicative →</button>';
 return stepShell('poolpeople','Pool &amp; confirm',
  'Demo co-passengers, luggage and payment choice.',body,foot,true);
}

/* ---------- STEP 4c · confirm pool & payment method ---------- */
function fareBreakdown(fare,c,noBanner){
 var split=fare-10;
 return '<div class="fare-row"><span class="sub">Solo cab to '+c.name+' (illustrative)</span><span class="strike">₹'+c.solo+'</span></div>'
  +'<div class="fare-row"><span class="sub">Your split (illustrative demo)</span><span>₹'+split+'</span></div>'
  +'<div class="fare-row"><span class="sub">Service fee (illustrative)</span><span>₹10</span></div>'
  +'<div class="fare-row"><span class="sub">Toll &amp; airport parking</span><span>Terms TBC</span></div>'
  +'<div class="fare-row"><span class="sub">GST</span><span>Terms TBC</span></div>'
  +'<div class="fare-row"><span class="sub">Trip insurance</span><span>Terms to be confirmed</span></div>'
  +'<div class="fare-row total"><span>Pooled fare</span><span class="price">₹'+fare+'</span></div>'
  +(pmExtra()?'<div class="fare-row"><span class="sub">Booking extras (priority / stop / meet &amp; greet, once)</span><span>+₹'+pmExtra()+'</span></div>':'')
  +(noBanner?'':'<div class="row between" style="background:var(--greenbg);border-radius:15px;padding:11px 14px;margin-top:11px">'
  +'<b>Indicative estimate · final fare confirmed at launch</b></div>');
}
function scrPoolFare(){
 var p=S.pool||poolsFor()[0],c=corridor();
 var body='<div class="ccard"><b style="font-size:16px">Fare breakdown · Pool '+p.id+'</b>'
  +'<div style="margin-top:4px">'+fareBreakdown(p.fare,c)+'</div>'
  +'<p class="step-sub" style="font-size:12.5px;margin:10px 0 0">Per person · '+S.passengers+' passenger'+(S.passengers>1?'s':'')+' = <b class="price">₹'+totalFare(p)+' total</b>. Indicative estimate · final fare confirmed at launch. Free cancellation until a driver is assigned (planned policy).</p></div>';
 body+='<div class="ccard"><b style="font-size:16px">💳 Payment method</b>'
  +'<div style="display:grid;gap:13px;margin-top:11px">'
  +'<button class="pick-row'+(S.payMethod==='upi'?' sel':'')+'" style="min-height:66px" onclick="S.payMethod=\'upi\';render()">'
  +'<span style="font-size:21px">📱</span><span class="grow"><b>UPI</b><div class="sub" style="font-size:12.5px">In-app only · no charge or hold in this demo · pay-after-trip planned at launch</div></span>'
  +(S.payMethod==='upi'?'<span class="badge b-green">✓ Selected</span>':'')+'</button>'
  +'<button class="pick-row'+(S.payMethod==='card'?' sel':'')+'" style="min-height:66px" onclick="S.payMethod=\'card\';render()">'
  +'<span style="font-size:21px">💳</span><span class="grow"><b>Card</b><div class="sub" style="font-size:12.5px">Charged after the trip (demo)</div></span>'
  +(S.payMethod==='card'?'<span class="badge b-green">✓ Selected</span>':'')+'</button></div></div>';
 body+=lockCard(p);body+=trustBadges(true);body+=referralEntry(true);
 var foot='<button class="btn" onclick="go(\'identity\')">Confirm pool · pay ₹'+totalFare(p)+' later →</button>';
 return stepShell('poolfare','Confirm your pool',
  'Demo only — nothing is charged or held now.',body,foot,true);
}

/* ---------- STEP 4d · start your own pool ---------- */
function scrStartPool(){
 var c=corridor(),cu=S.custom;
 if(!cu.meet)cu.meet=meetPoint();
 var fare=fareFor(c,cu.wait)-(cu.size===4?18:0);
 var body='<div class="ccard"><label class="f" style="margin-top:0">Pool size (including you)</label>'
  +'<div class="seg"><button class="'+(cu.size===3?'on':'')+'" onclick="S.custom.size=3;render()">3 riders</button>'
  +'<button class="'+(cu.size===4?'on':'')+'" onclick="S.custom.size=4;render()">4 riders · cheaper</button></div>'
  +'<label class="f" for="cuWait">Max wait — <span style="color:var(--orange)">'+cu.wait+' min</span></label>'
  +'<input type="range" id="cuWait" min="5" max="30" step="5" value="'+cu.wait+'" oninput="S.custom.wait=+this.value;render()">'
  +'<div class="row between" style="margin-top:6px"><div><b>Women-only</b><div class="sub" style="font-size:12.5px">ID verification planned at launch; demo filter only</div></div>'
  +'<button class="switch pink'+(cu.women?' on':'')+'" role="switch" aria-checked="'+cu.women+'" aria-label="Women-only pool" onclick="toggleCustomWomen()"></button></div>'
  +'<label class="f" for="cuMeet">Meet point</label><select id="cuMeet" onchange="S.custom.meet=this.value">'
  +[meetPoint(),city().airport+' · Arrivals exit',pillar()+' · coffee point'].map(function(m){
     return '<option '+(cu.meet===m?'selected':'')+'>'+m+'</option>';}).join('')+'</select></div>';
 body+='<div class="ccard" style="background:var(--pale);border-color:transparent"><div class="row between">'
  +'<div><div class="eyebrow">Indicative fare preview (demo)</div><div class="sub" style="font-size:13px">'+cu.size+' riders · wait '+cu.wait+' min</div></div>'
  +'<div style="text-align:right"><span class="price" style="font-size:27px">₹'+fare+'</span> <span class="strike">₹'+c.solo+'</span>'
  +'<div><span class="badge b-blue">INDICATIVE</span></div></div></div></div>';
 var foot='<button class="btn" onclick="createPool('+fare+')">Create pool · ₹'+fare+' indicative →</button>';
 return stepShell('startpool','Start your own pool',
  AP()+' → '+c.name.split(' /')[0]+' · demo pool, verification planned at launch.',body,foot,true);
}
function toggleCustomWomen(){
 if(S.gender==='male'){toast('Women-only pools are for women riders');return;}
 S.custom.women=!S.custom.women;render();
}
function createPool(fare){
 var cu=S.custom;
 S.pool={id:'PL-YOU-'+Math.floor(100+Math.random()*900),people:[PEOPLE[2]],wait:cu.wait,
  meet:cu.meet,fare:fare,extra:cu.women?['women']:[],custom:true};
 S.screen='poolpeople';render();toast('Demo pool created — preview your simulated co-passengers');
}

/* ---------- STEP 4e · identity / mobile OTP ---------- */
function scrIdentity(){
 var p=S.pool||poolsFor()[0],c=corridor();
 var body='<div class="ccard" style="padding:18px 20px"><div class="row between"><span><b>Pool '+p.id+'</b>'
  +'<div class="sub" style="font-size:13px">'+AP()+' → '+c.name+' · '+esc(dropLabel())+'</div>'
  +'<div class="sub" style="font-size:13px">👥 '+S.passengers+' passenger'+(S.passengers>1?'s':'')+' · 🧳 '+S.bags+' bags · pay after trip ('+payLabel().toLowerCase()+')</div></span>'
  +'<span class="price" style="font-size:21px">₹'+totalFare(p)+'</span></div></div>';
 body+=antiFraud();
 body+='<div class="ccard"><b style="font-size:15.5px">🪪 Anti-fake-rider checks</b>'
  +'<div class="policy-row"><span>Phone OTP</span><b>'+(S.loggedIn&&!S.guest?'✓ Verified':'Required to book')+'</b></div>'
  +'<div class="policy-row"><span>Payment</span><b>Pay after trip · no hold in demo</b></div>'
  +'<div class="policy-row"><span>Device + flight/PNR check</span><b>Planned at launch (demo)</b></div>'
  +'<p class="step-sub" style="font-size:12.5px;margin:8px 0 0">Guests can browse but cannot book. Repeat fake bookings = device, payment &amp; phone ban. No hold is placed in this demo; refund terms are to be confirmed at launch.</p></div>';
 body+='<button class="pick-row" onclick="openVerify(\'identity\')"><span style="font-size:22px">🪪</span><span class="grow"><b>Identity verification</b><div class="sub" style="font-size:12.5px">'+(S.trust.idVerified?'✓ Govt ID verified':'Optional now · required for women-only pools')+'</div></span><span class="badge '+(S.trust.idVerified?'b-green':'b-blue')+'">'+(S.trust.idVerified?'✓ Done':'Verify →')+'</span></button>';
 if(S.loggedIn&&!S.guest){
  body+='<div class="ccard" style="background:var(--greenbg);border-color:transparent"><div class="row"><span style="font-size:26px">✅</span>'
   +'<div><b>Logged in as '+esc(S.name||'Traveller')+'</b><div class="step-sub">+91 '+esc(S.mobile)+' (demo) · demo boarding-pass check · free cancellation until a driver is assigned (planned policy)</div></div></div></div>'
   +'<div class="ccard" style="padding:17px 20px"><b style="font-size:15px">What happens next</b>'
   +'<div class="step-sub" style="margin-top:4px">1 · Pool wait screen — co-passengers join live<br>2 · Driver assigned with car, plate &amp; OTP<br>3 · Meet at '+p.meet+', then trip tracking (planned at launch) to your exact drop</div></div>';
  var foot2='<button class="btn" onclick="confirmDispatch()">Confirm booking — join pool →</button>';
  return stepShell('identity','Confirm your booking',
   'Demo only — nothing is charged or held. Indicative total ₹'+totalFare(p)+'.',body,foot2,true);
 }
 body+='<div class="ccard"><label class="f" style="margin-top:0" for="idName">Full name</label>'
  +'<input type="text" id="idName" value="'+esc(S.name)+'" placeholder="Your name" autocomplete="name" oninput="S.name=this.value">'
  +'<label class="f" for="idMobile">Mobile number</label>'
  +'<input type="tel" id="idMobile" value="'+esc(S.mobile)+'" placeholder="10-digit mobile" inputmode="numeric" autocomplete="tel" enterkeyhint="go" oninput="S.mobile=normMobile(this.value)" onkeydown="if(event.key===\'Enter\')(S.otpSent?confirmDispatch():sendOtp())">'
  +(!S.otpSent?'<button class="btn blue" style="margin-top:16px" onclick="sendOtp()">Send demo OTP</button>'
   :'<label class="f">Enter OTP</label><div class="otp">'
    +[0,1,2,3].map(function(i){return '<input type="tel" inputmode="numeric" aria-label="OTP digit '+(i+1)+'" id="otp'+i+'" '+(i===0?'autocomplete="one-time-code" ':'')+'enterkeyhint="go" oninput="otpNext(this,'+i+')" onkeydown="otpKey(event,this,'+i+')">';}).join('')
    +'</div><p class="step-sub" style="margin:11px 0 0">💡 Demo OTP is <b style="color:var(--orange)">1 2 3 4</b> · '
    +'<button class="link-btn" style="min-height:32px" onclick="sendOtp()">Resend</button></p>')+'</div>';
 var foot='<button class="btn'+(S.otpSent?'':' ghost')+'" aria-disabled="'+!S.otpSent+'" onclick="'+(S.otpSent?'confirmDispatch()':"toast('Send the demo OTP first, then enter 1234')")+'">Confirm &amp; find my driver →</button>';
 return stepShell('identity','One quick check',
  'Mobile OTP confirms it\'s you. Demo only.',body,foot,true);
}
function sendOtp(){
 var mEl=$('idMobile');if(mEl)S.mobile=normMobile(mEl.value);
 var nEl=$('idName');if(nEl&&nEl.value.trim())S.name=nEl.value.trim();
 if(!S.name.trim())S.name='Traveller';
 if(S.mobile.length!==10){toast('Enter a 10-digit mobile number');if(mEl)mEl.focus();return;}
 S.otpSent=true;render();toast('Demo OTP sent — use 1234');
 var el=$('otp0');if(el)el.focus();
}
function otpNext(el,i,mode){
 var digits=el.value.replace(/[^0-9]/g,''),pre=el.id.replace(/[0-9]$/,'');
 if(digits.length>1){
  for(var k=0;k<4-i;k++){var box=$(pre+(i+k));if(box)box.value=digits.charAt(k)||'';}
  var last=$(pre+Math.min(3,i+digits.length-1));if(last)last.focus();
 }else{
  el.value=digits;
  if(digits&&i<3){var n=$(pre+(i+1));if(n)n.focus();}
 }
 if(mode==='login'){
  var code=[0,1,2,3].map(function(j){var e=$('loginOtp'+j);return e?e.value:'';}).join('');
  if(code==='1234')verifyLogin();
 }
}
function otpKey(e,el,i,mode){
 if(e.key==='Enter'){e.preventDefault();if(mode==='login')verifyLogin();else confirmDispatch();}
 else if(e.key==='Backspace'&&!el.value&&i>0){
  var pre=el.id.replace(/[0-9]$/,''),prev=$(pre+(i-1));
  if(prev){e.preventDefault();prev.focus();prev.select();}
 }
}
function confirmDispatch(){
 if(S.womenOnly&&!S.trust.idVerified){toast('Women-only pools need ID verification first — self-declared gender is not enough');openVerify('identity');return;}
 if(!S.loggedIn||S.guest){
  var code=[0,1,2,3].map(function(i){var e=$('otp'+i);return e?e.value:'';}).join('');
  if(code!=='1234'){LK().otpAttempts++;if(LK().otpAttempts>=3){toast('🔒 Too many OTP attempts — locked 15 min (demo). One active device only; new login revokes the old.');}else toast('Wrong OTP — demo OTP is 1234 · attempt '+LK().otpAttempts+'/3');return;}
  S.loggedIn=true;
 }
 S.guest=false;LK().holdPlaced=true;S.cancelReason='';S.screen='poolwait';render();startPoolWait();
 toast('✓ Demo booking confirmed — no charge or hold, pool forming (simulated)');
}

/* ---------- STEP 5 · matching / dispatch (auto-advances) ---------- */
var dispatchCount=2;
function startDispatch(){
 clearTimers();dispatchCount=2;
 later(function(){if(S.screen==='dispatch'){dispatchCount=3;var e=$('scanCount');if(e)e.textContent=dispatchCount;
   var b=$('scanBar');if(b)b.style.width='86%';}},1700);
 later(function(){
  if(S.screen!=='dispatch')return;
  S.rideStep=2;S.completed=false;S.rating=0;S.checkedIn={};S.tripProgress=0;S.tripRecorded=false;S.paid=false;S.tip=0;S.tripPaused=false;S.tripSpeedX=1;S.tripDropped={};S.tripHoldTicks=0;S.tripFinished=false;
  S.screen='driver';render();toast('🎉 Demo driver assigned — '+DRIVER.name+', '+DRIVER.plate+' (simulated)');
 },3600);
}
function scrDispatch(){
 var p=S.pool||poolsFor()[0],c=corridor(),f=S.flight||FLIGHTS[0];
 var body=statusStrip(1)+'<div class="ccard grow-card" style="text-align:center;justify-content:center;padding:24px 20px">'
  +'<div class="radar"><div class="core">🚕</div>'
  +'<span class="blip" style="top:34px;left:126px"></span>'
  +'<span class="blip" style="bottom:42px;left:44px;background:var(--green)"></span>'
  +'<span class="blip" style="top:78px;right:30px;background:var(--blue)"></span></div>'
  +'<div class="row" style="justify-content:center;margin-top:8px"><span class="pulse"></span>'
  +'<b><span id="scanCount">'+dispatchCount+'</span> co-passengers confirmed</b></div>'
  +'<div class="bar" style="margin:15px 8px 6px"><i id="scanBar" style="width:64%"></i></div>'
  +'<p class="step-sub">Assigning your driver for '+AP()+' → '+c.name.split(' /')[0]+'<br>Meet: '+p.meet+' · indicative fare <b class="price">~₹'+totalFare(p)+'</b></p>'
  +(LK().soloTopup?'<p class="step-sub" style="font-size:12.5px">🚕 System-dispatched solo after deadline — you pay ₹'+soloPayTotal(p)+' (capped top-up included), driver payout capped ₹'+driverSoloPayout()+' funded only if a guarantee is approved.</p>':'')
  +'</div>';
 var foot='<button class="btn ghost" style="color:#D64545" onclick="openChangeCancel(\'dispatch\')">Change / cancel — free at this stage</button>';
 return stepShell('dispatch','Matched — assigning your driver…',
  'Demo simulation — this screen moves ahead on its own. No live driver is assigned.',body,foot,false);
}
function cancelDispatch(){clearTimers();S.screen='pools';render();toast('Matching cancelled — no charge (demo)');}

/* ---------- STEP 5b · driver assigned, OTP, meet ---------- */
function qrHtml(seed){
 var h='<div class="qr" aria-label="Demo QR-style ride pass code">',x=seed||7;
 for(var i=0;i<225;i++){x=(x*9301+49297)%233280;var on=(x/233280)>.52;
  var r=Math.floor(i/15),col=i%15;
  if((r<4&&col<4)||(r<4&&col>10)||(r>10&&col<4))on=(r===0||r===3||col===0||col===3||col===11||col===14||(r>0&&r<3&&col>0&&col<3)||(r>0&&r<3&&col>11&&col<14)||(r>11&&r<14&&col>0&&col<3));
  h+='<i class="'+(on?'':'o')+'"></i>';}
 return h+'</div>';
}
function showRidePass(){
 var p=S.pool||poolsFor()[0],c=corridor(),f=S.flight||FLIGHTS[0];
 openSheet('<div style="text-align:center"><div class="eyebrow">Ride pass · Pool '+p.id+'</div>'
  +'<div style="margin:14px 0">'+qrHtml(p.id.length*13)+'</div>'
  +'<div style="font-weight:700;font-size:19px;letter-spacing:.14em">'+p.id+'</div>'
  +'<p class="sub">'+AP()+' → '+c.name.split(' /')[0]+' · meet '+p.meet+'<br>'+esc(S.name||'You')+' · '+f.no+' · pay ₹'+p.fare+' after trip</p>'
  +'<div class="grid2" style="margin-top:14px"><button class="btn sm blue" style="min-height:48px" onclick="sharePass()">Share pass</button>'
  +'<button class="btn sm ghost" style="min-height:48px" onclick="copyText(\''+p.id+'\',\'Pool code copied ✓\')">Copy code</button></div>'
  +'<button class="btn ghost" style="margin-top:10px" onclick="closeSheet()">Close</button></div>');
}
function sharePass(){
 var p=S.pool||poolsFor()[0],c=corridor();
 var txt='Poolish '+p.id+': '+AP()+' → '+c.name+', meet at '+p.meet+', fare ₹'+p.fare+' (demo)';
 if(navigator.share){navigator.share({title:'Poolish ride pass',text:txt}).catch(function(){});}
 else copyText(txt,'Ride pass copied — share it anywhere ✓');
}
function callDriver(){toast('📞 Masked in-app call to '+DRIVER.name+' (demo) — real numbers stay hidden');}
function messageDriver(){
 var msgs=['I am at '+pillar()+' 👋','Collecting bags from the belt 🧳','2 minutes, please wait 🙏'];
 openSheet('<h2 class="title" style="font-size:23px">Message '+DRIVER.name+'</h2>'
  +'<p class="sub">Masked, in-app only — never share your number or pay outside Poolish (warning → penalty).</p><div style="display:grid;gap:14px;margin-top:16px">'
  +msgs.map(function(m){return '<button class="btn ghost" style="justify-content:flex-start" onclick="sendDriverMsg(\''+m.replace(/'/g,"\\'")+'\')">'+m+'</button>';}).join('')
  +'<button class="btn ghost" onclick="closeSheet()">Cancel</button></div>');
}
function sendDriverMsg(m){closeSheet();S.msgSent=true;toast('Sent: '+m);
 later(function(){toast('🧑‍✈️ '+DRIVER.name.split(' ')[0]+': Got it, see you at the bay 👍');},2200);}
function checkIn(i){S.checkedIn[i]=true;render();toast('Checked in at the meet point ✓');}
function scrDriver(){
 var p=S.pool||poolsFor()[0],c=corridor(),f=S.flight||FLIGHTS[0];
 var body=statusStrip(2)+routeStrip(AP()+' · '+meetPoint(),esc(dropLabel()),'ETA in driver card below')
  +'<div class="ccard" style="border:2px solid var(--orange)">'
  +'<div class="row between"><span class="badge b-orange">🧑‍✈️ DRIVER ASSIGNED</span>'
  +'<span class="badge b-amber">★ '+DRIVER.rating+' · '+'demo driver</span></div>'
  +'<div class="row" style="margin-top:12px">'+avatar(DRIVER.name,DRIVER.color)
  +'<div class="grow"><b style="font-size:18px">'+DRIVER.name+'</b>'
  +'<div class="sub" style="font-size:13.5px">'+DRIVER.car+'</div>'
  +'<div style="margin-top:5px"><span class="plate">'+DRIVER.plate+'</span></div></div>'
  +'<div style="text-align:right"><div class="sub" style="font-size:12px">Arriving in</div><b style="font-size:19px;color:var(--green)">~1 min</b></div></div>'
  +'<div class="row between" style="background:var(--pale);border-radius:16px;padding:16px 18px;margin-top:16px">'
  +'<span style="font-weight:700">OTP to start trip<br><span class="sub" style="font-size:12.5px">Share only after boarding</span></span>'
  +'<span class="otp-code">'+DRIVER.otp+'</span></div>'
  +'<div class="grid2" style="margin-top:12px">'
  +'<button class="btn green" style="min-height:50px" onclick="callDriver()">📞 Call driver</button>'
  +'<button class="btn ghost" style="min-height:50px" onclick="messageDriver()">💬 Message</button></div></div>';
 body+='<div class="ccard" style="padding:18px 20px"><div class="row between"><b style="font-size:15px">📍 Meet at '+p.meet+'</b>'
  +'<button class="link-btn" style="min-height:36px" onclick="showRidePass()">🎫 Ride pass</button></div>'
  +p.people.map(function(x,i){
    return '<div class="mini-row">'+avatar(x.name,x.color,1)
     +'<span class="grow" style="font-size:14.5px">'+esc(x.name)+'</span>'
     +(S.checkedIn[i]?'<span class="badge b-green">✓ At meet point</span>'
       :'<button class="btn sm ghost" style="min-height:44px" onclick="checkIn('+i+')">Check in</button>')+'</div>';}).join('')
  +'<div class="sub" style="font-size:12.5px;margin-top:7px">'+AP()+' → '+c.name.split(' /')[0]+' · '+esc(dropLabel())+' · pay ₹'+totalFare(p)+' after trip ('+payLabel().toLowerCase()+')</div></div>';
 body+='<button class="link-btn" style="color:var(--muted)" onclick="openScenario(\'drivercancel\')">Simulate: driver cancels → rematch</button>';
 var foot='<div class="action-bar"><button class="btn" onclick="goArriving()">🚕 Driver on the way — meet at '+pillar()+' →</button>'
  +'<button class="link-btn cancel-link" onclick="openChangeCancel(\'driver\')">Change / cancel booking</button></div>';
 return stepShell('driver','Your driver is coming',
  'Check the plate, meet, then share the OTP.',body,foot,false);
}
function startTrip(){
 if(typeof arrivingTimer!=='undefined'&&arrivingTimer){clearInterval(arrivingTimer);arrivingTimer=null;}
 S.rideStep=3;S.tripProgress=0;S.tripPaused=false;S.tripSpeedX=1;S.tripDropped={};
 S.tripHoldTicks=0;S.tripFinished=false;S.tripRecorded=false;S.completed=false;
 S.paid=false;S.rating=0;S.tip=0;S.screen='tracking';render();
 toast('🚕 OTP accepted — journey started, cab is leaving '+AP());
}
function confirmLeave(){
 openSheet('<h2 class="title" style="font-size:23px">Leave this pool?</h2>'
  +'<p class="sub">Your spot opens for another co-passenger. No charge in this demo, and your indicative fare hold is released.</p>'
  +'<div style="display:grid;gap:14px;margin-top:18px"><button class="btn" style="background:#D64545;box-shadow:none" onclick="leavePool()">Yes, leave pool</button>'
  +'<button class="btn ghost" onclick="closeSheet()">Stay in pool</button></div>');
}
function leavePool(){closeSheet();S.pool=null;S.rideStep=0;S.screen='pools';render();toast('You left the pool');}

/* ---------- STEP 6 · live trip tracking (main screen; scrolls only if short) ----------
   Journey simulation: startTrip() zeroes progress, then a 250ms timer moves
   the cab airport -> destination over ~60s at 1x (2x/4x selectable), with a
   visible ETA countdown, km-left, speed, co-passenger drop-offs at route
   thresholds (brief stop at each), pause/resume, and auto-arrival into
   pay -> rating. The cab is our own overlay positioned every tick between
   the airport/destination map pins (re-measured each tick, so a slow map,
   pan or zoom cannot freeze it); before/without map pins it follows a
   %-of-map curve, so the journey animates even on the static fallback. */
var tripTimer=null,tripLastTick=0;
var TRIP_TICK_MS=250,TRIP_DURATION_MS=60000;
function airportCoords(){return AIRPORTS[0];}
function routePoint(pr){
 var a=airportCoords(),c=dropDest();
 return{lat:a.lat+(c.lat-a.lat)*pr+Math.sin(pr*Math.PI)*0.008,
        lng:a.lng+(c.lng-a.lng)*pr+Math.sin(pr*Math.PI)*0.006};
}
function tripTotalMins(){var m=corridor().mins.match(/\d+/g);
 return m?(+m[0]+ +m[m.length-1])/2:45;}
function tripEtaMins(){return Math.max(0,Math.ceil((1-S.tripProgress)*tripTotalMins()));}
function tripEtaClock(){
 var secs=Math.max(0,Math.round((1-S.tripProgress)*tripTotalMins()*60));
 var mm=Math.floor(secs/60),ss=secs%60;
 return mm+':'+(ss<10?'0':'')+ss;
}
function tripDistKm(){return Math.max(0,parseFloat(corridor().km)*(1-S.tripProgress));}
function tripTraffic(){var pr=S.tripProgress;return pr<0.3?'Moderate':pr<0.65?'Heavy':pr<0.9?'Moving':'Smooth';}
function tripSpeed(){
 if(S.tripPaused||S.tripHoldTicks>0||S.tripProgress>=1)return 0;
 return Math.max(8,Math.round(26+Math.sin(S.tripProgress*14)*9+(tripTraffic()==='Heavy'?-8:6)));
}
/* Co-passengers drop first, evenly along the route; you are last (100%). */
function tripDrops(){
 var p=S.pool||poolsFor()[0],c=corridor(),people=p.people||[];
 return people.map(function(x,i){
  var place=c.drops[i%c.drops.length];
  if(place===S.drop)place=c.drops[(i+1)%c.drops.length];
  return{name:x.name,first:x.name.split(' ')[0],color:x.color,place:place,
         at:(i+1)/(people.length+1),done:!!(S.tripDropped&&S.tripDropped[i])};
 });
}
function tripStatusText(){
 if(S.tripProgress>=1)return '🏁 Arrived at '+S.drop;
 if(S.tripPaused)return '⏸ Paused — tap Resume when ready';
 if(S.tripHoldTicks>0){
  var d=tripDrops().filter(function(x){return x.done;}).pop();
  return '📍 Dropping '+(d?d.first:'co-passenger')+'…';
 }
 return '● Demo trip · simulated cab movement';
}
function dropRowsHtml(){
 var rows=tripDrops().map(function(d,i){
  return '<div class="drop-row'+(d.done?' done':'')+'" id="dropRow'+i+'">'
   +avatar(d.name,d.color,1)
   +'<span class="grow" style="font-size:14.5px"><b>'+esc(d.first)+'</b>'
   +'<span class="sub" style="font-size:12.5px"> · drop '+esc(d.place)+' · '+Math.round(d.at*100)+'% of route</span></span>'
   +'<span class="badge '+(d.done?'b-green':'b-blue')+'" id="dropStatus'+i+'">'
   +(d.done?'✓ Dropped':'In cab')+'</span></div>';
 }).join('');
 rows+='<div class="drop-row'+(S.tripProgress>=1?' done':'')+'">'
  +avatar(S.name||'You','#FF7A1A',1)
  +'<span class="grow" style="font-size:14.5px"><b>You</b>'
  +'<span class="sub" style="font-size:12.5px"> · final drop '+esc(S.drop)+'</span></span>'
  +'<span class="badge '+(S.tripProgress>=1?'b-green':'b-orange')+'" id="dropStatusYou">'
  +(S.tripProgress>=1?'✓ Arrived':'In cab')+'</span></div>';
 return rows;
}
function scrTracking(){
 var p=S.pool||poolsFor()[0],c=corridor(),f=S.flight||FLIGHTS[0];
 var body=statusStrip(5)+'<div class="ccard grow-card" style="padding:12px"><div class="track-map-wrap map-flex" id="trackWrap">'
  +'<div id="liveMap" class="live-map track" role="application" aria-label="Map preview: your cab travelling from '+cityName()+' Airport to '+c.name+'"></div>'
  +'<div id="trailLine"></div>'
  +'<div id="trackFallback" hidden style="height:100%;position:relative">'
  +staticMapImg('Map of '+cityName()+' showing your cab route from '+AP()+' to '+c.name)
  +'<div id="cabFallback" style="display:none">🚕</div></div>'
  +'<div id="cabOverlay" aria-hidden="true">🚕<span class="cab-tag">Your cab</span></div>'
  +'</div>'
  +'<div class="row between" style="margin-top:14px;padding:0 6px"><span class="sub" style="font-size:12.5px">✈️ '+AP()+' '+f.term+'</span>'
  +'<b id="progPct">'+Math.round(S.tripProgress*100)+'%</b>'
  +'<span class="sub" style="font-size:12.5px">📍 '+esc(S.drop)+'</span></div>'
  +'<div class="bar" style="margin:7px 4px 2px"><i id="progBar" style="width:'+Math.round(S.tripProgress*100)+'%"></i></div>'
  +'<div class="sub" id="liveStatus" style="font-size:13px;font-weight:700;padding:4px 6px 0">'+esc(tripStatusText())+'</div>'
  +'<div class="map-legend"><span>✈️ Pickup · '+AP()+'</span><span>🚕 Your cab</span><span>📍 Your drop · '+esc(S.drop)+'</span></div>'
  +MAP_ATTR+'</div>';
 body+='<div class="stat-grid">'
  +'<div class="stat-box"><div class="v" id="etaVal">'+tripEtaClock()+'</div><div class="k">ETA left · min:sec</div></div>'
  +'<div class="stat-box"><div class="v" id="distVal">'+tripDistKm().toFixed(1)+' km</div><div class="k">Distance left</div></div>'
  +'<div class="stat-box"><div class="v" id="speedVal">'+tripSpeed()+' km/h</div><div class="k">Speed</div></div></div>';
 body+='<div class="track-controls">'
  +'<button class="btn blue" id="pauseBtn" style="min-height:52px" onclick="toggleTripPause()">'
  +(S.tripPaused?'▶ Resume':'⏸ Pause')+'</button>'
  +'<button class="btn ghost" id="speedBtn" style="min-height:52px" onclick="cycleTripSpeed()">⏩ '+(S.tripSpeedX||1)+'× speed</button>'
  +'<button class="btn green" style="min-height:52px" onclick="fastForward()">🏁 Arrive now</button></div>';
 body+='<div class="ccard" style="padding:14px 18px"><b style="font-size:15.5px">Drop order</b>'
  +dropRowsHtml()+'</div>';
 body+='<div class="ccard" style="padding:17px 20px"><div class="row">'+avatar(DRIVER.name,DRIVER.color,1)
  +'<div class="grow"><b style="font-size:15px">'+DRIVER.name+' · ★ '+DRIVER.rating+'</b>'
  +'<div class="sub" style="font-size:12.5px">'+DRIVER.car.split(' (')[0]+' · '+DRIVER.plate+' · with '
  +p.people.map(function(x){return esc(x.name.split(' ')[0]);}).join(', ')+'</div></div>'
  +'<div style="text-align:right"><span class="price" style="font-size:18px">₹'+totalFare(p)+'</span>'
  +'<div class="sub" style="font-size:11.5px">save ₹'+totalSaved(p,c)+'</div></div></div>'
  +'<div class="sub" id="trafficLine" style="font-size:12.5px;margin-top:7px">🚦 Traffic: <b id="trafficVal">'+tripTraffic()+'</b> · 🛡️ ride-check on · drop: '+esc(dropLabel())+'</div></div>';
 body+='<div class="grid2">'
  +'<button class="btn blue" style="min-height:52px" onclick="shareLiveLocation()">📍 Share demo trip</button>'
  +'<button class="btn ghost" style="min-height:52px" onclick="openSupportChat()">💬 Support chat</button></div>'
  +'<div class="grid2"><button class="btn ghost" style="min-height:50px" onclick="openDestChange(\'tracking\')">📍 Change destination</button>'
  +'<button class="btn ghost" style="min-height:50px" onclick="reportOffApp()">⚠️ Report off-app ask</button></div>'
  +'<p class="sub" style="font-size:12px;margin:2px 4px 0">🔒 In-app payment only · masked contacts · destination change after start needs every co-rider’s consent + fare difference in-app.</p>'
    +'<div class="grid2"><button class="btn green" style="min-height:50px" onclick="whatsappShare()">💬 WhatsApp update</button>'
  +'<button class="btn ghost" style="min-height:50px" onclick="showOfflinePass()">📴 Offline pass</button></div>';
 var foot='<div class="action-bar"><button class="btn sos-btn" onclick="openSafety()" aria-label="SOS and Safety Shield. Demo only, this does not contact emergency services">🆘 SOS · Safety Shield</button>'
  +'<div class="sub sos-note">Demo — SOS here does not contact emergency services. In a real emergency, call 112.</div>'
  +'<div class="row between"><button class="link-btn" onclick="fastForward()">⏩ Fast-forward to drop-off</button>'
  +'<button class="link-btn cancel-link" onclick="openChangeCancel(\'tracking\')">Change / cancel</button></div></div>';
 return stepShell('tracking',AP()+' → '+c.name.split(' /')[0],
  '<span class="pulse" style="display:inline-block;vertical-align:middle;margin-right:6px"></span>Demo trip · Pool '+p.id+' · simulated cab, real map',body,foot,false);
}
function mountTrackingMap(){
 var el=$('liveMap');if(!el)return;
 if(el.clientWidth<40||el.clientHeight<40){
   el._mapRetry=(el._mapRetry||0)+1;
   if(el._mapRetry<=20)setTimeout(mountTrackingMap,180);
   else showTrackFallback();
   updateTrackDom();return;
 }
 if(liveMapHandle&&liveMapHandle.destroy){try{liveMapHandle.destroy();}catch(e){}liveMapHandle=null;}
 if(typeof MapHelpers==='undefined'){showTrackFallback();return;}
 var a=airportCoords(),c=corridor();
 var full=[],i,pt;
 for(i=0;i<=20;i++){pt=routePoint(i/20);full.push([pt.lng,pt.lat]);}
 var routes={type:'FeatureCollection',features:[
  {type:'Feature',properties:{id:'full',label:AP()+' → '+c.name},geometry:{type:'LineString',coordinates:full}}]};
 try{
  liveMapHandle=MapHelpers.mountMap(el,{
   places:[{label:AP(),lat:a.lat,lng:a.lng,kind:'airport',id:'bom'},
           {label:dropDest().label,lat:dropDest().lat,lng:dropDest().lng,kind:'corridor',id:c.id}],
   baseStyle:S.theme==='light'?'light':'dark',
   marker:function(place,index,selected){
     var icon=place.kind==='airport'?'✈':'📍';
     return '<div class="pl-pin '+place.kind+'" data-kind="'+place.kind+'" title="'+esc(place.label)+'">'
      +'<span class="dot"><span>'+icon+'</span></span><span class="lbl">'+esc(place.label)+'</span></div>';
   },
   overlays:[{id:'trip-route',data:routes,layers:[
     {id:'trip-full',type:'line',source:'trip-route',filter:['==',['get','id'],'full'],
      paint:{'line-color':'#1E88E5','line-width':3,'line-opacity':0.5,'line-dasharray':[2,1.4]}}]}],
   tooltip:function(feature){return (feature&&feature.properties&&feature.properties.label)||'';},
   onSelectPlace:function(index){
     var labels=[cityName()+' Airport — pickup '+pillar(),c.name+' — your drop'];
     if(labels[index])toast(labels[index]);
   }
  },showTrackFallback);
 }catch(e){showTrackFallback();}
 /* Watchdog: if the interactive map never paints its pins (blocked tiles /
    runtime), fall back to the static map image instead of a blank box.
    The cab overlay keeps moving either way. */
 setTimeout(function(){
   if(S.screen!=='tracking'||$('liveMap')!==el)return;
   var wrap=$('trackWrap');
   if(wrap&&!wrap.querySelector('[data-kind="airport"]'))showTrackFallback();
 },3500);
 updateTrackDom();
}
function showTrackFallback(){
 var m=$('liveMap'),f=$('trackFallback');
 if(m)m.style.display='none';
 if(f)f.hidden=false;
 updateTrackDom();
}
/* Cab pixel position: interpolate between the live airport/destination pins
   when they exist (re-measured every tick); otherwise a %-curve across the
   map area so the cab still visibly travels airport -> destination. */
function cabPixelPos(wrap,pr){
 var W=wrap.clientWidth||320,H=wrap.clientHeight||300;
 var bom=wrap.querySelector('[data-kind="airport"]'),
     dest=wrap.querySelector('[data-kind="corridor"]');
 var start,end;
 if(bom&&dest){
   var wr=wrap.getBoundingClientRect();
   var centre=function(el){var r=el.getBoundingClientRect();
     return{x:r.left-wr.left+r.width/2,y:r.top-wr.top+r.height/2};};
   start=centre(bom);end=centre(dest);
   if(Math.abs(end.x-start.x)+Math.abs(end.y-start.y)<30){start=null;end=null;}
 }
 if(!start){start={x:W*0.10,y:H*0.78};end={x:W*0.88,y:H*0.22};}
 var arc=Math.sin(pr*Math.PI)*Math.min(36,H*0.10);
 return{start:start,end:end,
        x:start.x+(end.x-start.x)*pr,
        y:start.y+(end.y-start.y)*pr-arc};
}
function updateTrackDom(){
 var pr=S.tripProgress,set=function(id,txt){var e=$(id);if(e)e.textContent=txt;};
 set('etaVal',tripEtaClock());
 set('distVal',tripDistKm().toFixed(1)+' km');set('speedVal',tripSpeed()+' km/h');
 set('trafficVal',tripTraffic());set('progPct',Math.round(pr*100)+'%');
 set('liveStatus',tripStatusText());
 var bar=$('progBar');if(bar)bar.style.width=Math.round(pr*100)+'%';
 var pb=$('pauseBtn');if(pb)pb.textContent=S.tripPaused?'▶ Resume':'⏸ Pause';
 var sb=$('speedBtn');if(sb)sb.textContent='⏩ '+(S.tripSpeedX||1)+'× speed';
 tripDrops().forEach(function(d,i){
   var st=$('dropStatus'+i),row=$('dropRow'+i);
   if(st){st.textContent=d.done?'✓ Dropped':'In cab';
          st.className='badge '+(d.done?'b-green':'b-blue');}
   if(row)row.classList.toggle('done',d.done);
 });
 var you=$('dropStatusYou');
 if(you){you.textContent=pr>=1?'✓ Arrived':'In cab';
         you.className='badge '+(pr>=1?'b-green':'b-orange');}
 var wrap=$('trackWrap'),cab=$('cabOverlay');
 if(wrap&&cab){
   var pos=cabPixelPos(wrap,pr);
   cab.style.left=pos.x+'px';cab.style.top=pos.y+'px';
   var line=$('trailLine');
   if(line){
     var dx=pos.x-pos.start.x,dy=pos.y-pos.start.y;
     line.style.left=pos.start.x+'px';line.style.top=(pos.start.y-2)+'px';
     line.style.width=Math.sqrt(dx*dx+dy*dy)+'px';
     line.style.transform='rotate('+Math.atan2(dy,dx)+'rad)';
   }
 }
 var fb=$('cabFallback');
 if(fb){fb.style.left=(10+pr*78)+'%';fb.style.top=(78-pr*56-Math.sin(pr*Math.PI)*8)+'%';}
}
function startTripSim(){
 stopTripSim();
 if(S.screen!=='tracking')return;
 tripLastTick=Date.now();
 updateTrackDom();
 tripTimer=setInterval(function(){tickTrip();},TRIP_TICK_MS);
}
function stopTripSim(){if(tripTimer){clearInterval(tripTimer);tripTimer=null;}}
function toggleTripPause(){
 if(S.screen!=='tracking'||S.tripProgress>=1)return;
 S.tripPaused=!S.tripPaused;tripLastTick=Date.now();updateTrackDom();
 toast(S.tripPaused?'⏸ Journey paused':'▶ Journey resumed — cab moving');
}
function cycleTripSpeed(){
 S.tripSpeedX=S.tripSpeedX>=4?1:(S.tripSpeedX||1)*2;
 tripLastTick=Date.now();updateTrackDom();
 toast('⏩ Journey speed '+S.tripSpeedX+'×');
}
/* dtMs is injectable for headless tests; live ticks use real elapsed time
   (capped so a backgrounded tab cannot jump straight to arrival). */
function tickTrip(dtMs){
 if(S.screen!=='tracking'){stopTripSim();return;}
 var now=Date.now();
 var dt=(typeof dtMs==='number')?dtMs:Math.min(1000,Math.max(0,now-tripLastTick));
 tripLastTick=now;
 if(S.tripPaused){updateTrackDom();return;}
 if(S.tripHoldTicks>0){S.tripHoldTicks--;updateTrackDom();return;}
 var before=S.tripProgress;
 S.tripProgress=Math.min(1,before+dt*(S.tripSpeedX||1)/TRIP_DURATION_MS);
 var droppedNow=null;
 tripDrops().forEach(function(d,i){
   if(!d.done&&before<d.at&&S.tripProgress>=d.at){
     S.tripDropped[i]=true;droppedNow=d;
   }
 });
 if(droppedNow&&S.tripProgress<1){
   S.tripHoldTicks=4; /* ~1s stop while the co-passenger gets out */
   toast('📍 '+droppedNow.first+' dropped at '+droppedNow.place+' — continuing to '+S.drop);
 }
 updateTrackDom();
 if(S.tripProgress>=1)finishTrip();
}
function fastForward(){
 if(S.screen!=='tracking')return;
 S.tripPaused=false;S.tripHoldTicks=0;
 tripDrops().forEach(function(d,i){S.tripDropped[i]=true;});
 S.tripProgress=1;updateTrackDom();finishTrip();
}
function finishTrip(){
 if(S.tripFinished)return;
 S.tripFinished=true;S.tripProgress=1;S.tripPaused=false;S.tripHoldTicks=0;
 stopTripSim();
 var p=S.pool||poolsFor()[0],c=corridor();
 S.rideStep=4;S.completed=true;
 if(!S.tripRecorded){
   S.tripRecorded=true;S.miles+=100;
   S.trips.unshift({id:p.id,city:S.city,route:AP()+' → '+c.name+' · '+S.drop,
     date:'Today',fare:totalFare(p),saved:totalSaved(p,c),flight:S.flight?S.flight.no:city().defaultFlight,
     corridorId:c.id,drop:S.drop,driver:DRIVER.name,plate:DRIVER.plate,
     payment:payLabel(),passengers:S.passengers,rating:0});
 }
 S.screen='pay';render();
 toast('🏁 Arrived! You saved ₹'+totalSaved(p,c)+' + earned 100 Miles');
}
function shareLiveLocation(){
 var p=S.pool||poolsFor()[0],c=corridor(),pt=routePoint(S.tripProgress);
 var txt='📍 DEMO (simulated) Poolish cab: '+AP()+' → '+c.name+' ('+S.drop+'), '
  +DRIVER.car.split(' (')[0]+' '+DRIVER.plate+', ETA '+tripEtaMins()+' min, pool '+p.id+'.';
 var url='';
 try{if(typeof MapHelpers!=='undefined')url=MapHelpers.mapsSearchUrl({label:'My cab',lat:pt.lat,lng:pt.lng})||'';}catch(e){}
 if(navigator.share){
   navigator.share({title:'My demo Poolish trip (simulated)',text:txt,url:url||undefined}).catch(function(){});
 }else copyText(txt+(url?' '+url:''),'Demo trip text copied — simulated location, not a live cab ✓');
}

function confirmCancelTrip(){
 openSheet('<h2 class="title" style="font-size:23px">Cancel this trip?</h2>'
  +'<p class="sub">Your pool spot opens for another passenger. No cancellation charge in this demo.</p>'
  +'<div style="display:grid;gap:14px;margin-top:18px">'
  +'<button class="btn sos-btn" onclick="cancelTrip()">Yes, cancel trip</button>'
  +'<button class="btn ghost" onclick="closeSheet()">Keep riding</button></div>');
}
function cancelTrip(){
 closeSheet();stopTripSim();
 S.pool=null;S.rideStep=0;S.tripProgress=0;S.completed=false;S.tripRecorded=false;S.tripPaused=false;S.tripDropped={};S.tripHoldTicks=0;S.tripFinished=false;
 S.screen='pools';render();toast('Trip cancelled — no charge (demo)');
}

/* ---------- STEP 7a · arrived → pay ---------- */
function scrPay(){
 var p=S.pool||poolsFor()[0],c=corridor(),f=S.flight||FLIGHTS[0];
 var method=payLabel();
 var body=statusStrip(6)+'<div class="ccard" style="text-align:center;padding:22px 20px"><div style="font-size:44px">🏁</div>'
  +'<b style="font-size:19px">You\'ve arrived at '+esc(S.drop)+'</b>'
  +'<div class="step-sub" style="margin-top:4px">'+AP()+' → '+c.name.split(' /')[0]+' · with '
  +p.people.map(function(x){return esc(x.name.split(' ')[0]);}).join(', ')+'</div>'
  +'<div class="kv3" style="margin-top:14px">'
  +'<div class="box"><div class="v" style="color:var(--green)">₹'+totalSaved(p,c)+'</div><div class="k">Saved vs solo</div></div>'
  +'<div class="box"><div class="v" style="color:var(--blue)">Demo</div><div class="k">CO₂ estimate TBC</div></div>'
  +'<div class="box"><div class="v" style="color:var(--orange)">+100</div><div class="k">Miles earned</div></div></div></div>';
 body+='<div class="ccard"><b style="font-size:16px">🧾 Fare summary</b><div style="margin-top:4px">'
  +fareBreakdown(p.fare,c)+'</div></div>';
 if(S.pm.groupSplit)body+='<div class="ccard" style="padding:16px 19px"><b style="font-size:15px">👥 Group split · '+S.pm.splitWays+' ways</b>'
  +'<div class="step-sub" style="margin-top:4px">₹'+Math.ceil(totalFare(p)/S.pm.splitWays)+' each (demo split; payment-link terms TBC) — unpaid shares would fall back to you.</div></div>';
 if(S.pm.corporate)body+='<div class="ccard" style="padding:16px 19px"><b style="font-size:15px">🏢 Corporate GST invoice</b>'
  +'<div class="step-sub" style="margin-top:4px">'+esc(S.pm.company||'Company')+' · GSTIN '+esc(S.pm.gstin||'-')+' · GST treatment and invoice breakup to be confirmed at launch (demo).</div></div>';
 body+='<p class="sub" style="font-size:12px;margin:2px 4px 0">🔒 In-app payment only — no cash, no payment links, masked contacts. Refund and promo terms to be confirmed at launch; no real payment in this demo.</p>';
 var foot='<div class="action-bar">'+(S.paid
  ?'<button class="btn" onclick="go(\'rate\')">Paid ✓ — rate your trip →</button>'
  :'<button class="btn" onclick="payNow()">Pay ₹'+totalFare(p)+' via '+method+' →</button>'
   +'<div class="row between"><button class="link-btn" onclick="S.payMethod=(S.payMethod===\'card\'?\'upi\':\'card\');render()">Switch to '+(S.payMethod==='card'?'UPI':'card')+'</button>'
   +'<button class="link-btn cancel-link" onclick="openScenario(\'payfail\')">Simulate payment failure</button></div>')+'</div>';
 return stepShell('pay','Trip complete!',
  'Pay now — rating, tip and invoice come right after.',body,foot,false);
}
function payNow(){
 S.paid=true;S.screen='rate';render();
 toast('✓ Paid ₹'+totalFare(S.pool||poolsFor()[0])+' via '+payLabel().toLowerCase()+' (demo — nothing charged)');
}

/* ---------- STEP 7b · rating & tip ---------- */
function rate(n){if(!S.rating&&S.paid)S.miles+=50;S.rating=n;if(S.trips[0]&&S.tripRecorded)S.trips[0].rating=n;render();toast('Rated '+n+'★ — thanks!');}
function setTip(tip){S.tip=tip;render();toast(tip?'Tip ₹'+tip+' added — thank you 💸':'Tip removed');}
function scrRate(){
 var p=S.pool||poolsFor()[0];
 var body='<div class="ccard" style="text-align:center;padding:24px 20px">'
  +avatar(DRIVER.name,DRIVER.color)
  +'<div style="font-weight:700;font-size:18px;margin-top:9px">Rate '+DRIVER.name.split(' ')[0]+' &amp; your pool</div>'
  +'<div class="sub" style="font-size:13px">'+DRIVER.car.split(' (')[0]+' · '+DRIVER.plate+'</div>'
  +'<div class="stars" style="margin-top:8px">'+[1,2,3,4,5].map(function(n){
     return '<button class="'+(n<=S.rating?'on':'')+'" aria-label="'+n+' stars" onclick="rate('+n+')">★</button>';}).join('')+'</div>'
  +(S.rating?'<p class="step-sub">Thanks for rating '+S.rating+'★ — +50 Miles added</p>':'<p class="step-sub">Tap a star</p>')+'</div>';
 body+='<div class="ccard"><b style="font-size:16px">💸 Tip your driver</b>'
  +'<div class="chips" style="margin-top:12px">'
  +[0,20,50,100].map(function(tip){
     return '<button class="chip'+(S.tip===tip?' on':'')+'" onclick="setTip('+tip+')">'+(tip===0?'No tip':'₹'+tip)+'</button>';}).join('')
  +'</div><p class="step-sub" style="margin:11px 0 0">Tip terms to be confirmed at launch (demo — no tip is charged). Selected tip is shown on the demo invoice only. Driver: '+DRIVER.name.split(' ')[0]+'.'
  +(S.tip?' Charged with your '+payLabel().toLowerCase()+' payment.':'')+'</p></div>';
 var foot='<button class="btn" onclick="go(\'invoice\')">'+(S.tip?'Add ₹'+S.tip+' tip &amp; see invoice →':'See invoice →')+'</button>';
 return stepShell('rate','How was the ride?',
  'Fare ₹'+totalFare(p)+' paid ✓ · tip is optional.',body,foot,false);
}

/* ---------- STEP 7c · invoice, help, rebook ---------- */
function invoiceText(){
 var p=S.pool||poolsFor()[0],c=corridor(),f=S.flight||FLIGHTS[0];
 return 'Poolish invoice (demo)\nPool: '+p.id+'\nRoute: '+AP()+' '+f.term+' -> '+c.name+' · '+S.drop
  +'\nFlight: '+f.no+'\nDriver: '+DRIVER.name+' · '+DRIVER.plate
  +'\nPassengers: '+S.passengers+'\nSolo fare: Rs '+(c.solo*S.passengers)+'\nYour pooled fare: Rs '+totalFare(p)
  +(S.tip?'\nDriver tip: Rs '+S.tip:'')
  +'\nTotal: Rs '+(totalFare(p)+S.tip)+'\nYou saved: Rs '+totalSaved(p,c)
  +'\nPayment: Paid via '+payLabel().toLowerCase()+' (demo)'
  +(S.rating?'\nRating: '+S.rating+'/5':'');
}
function copyInvoice(){copyText(invoiceText(),'Receipt copied ✓');}
function downloadInvoice(){
 try{
  var blob=new Blob([invoiceText()],{type:'text/plain'});
  var a=document.createElement('a');a.href=URL.createObjectURL(blob);
  a.download='poolish-invoice.txt';document.body.appendChild(a);a.click();a.remove();
  setTimeout(function(){URL.revokeObjectURL(a.href);},1500);
  toast('Invoice downloaded ⬇');
 }catch(e){copyInvoice();}
}
function helpSheet(){
 openSheet('<h2 class="title" style="font-size:23px">Help / lost item</h2>'
  +'<p class="sub">We connect you with your driver and pool first — most items are found within the hour.</p>'
  +'<div style="display:grid;gap:14px;margin-top:16px">'
  +'<button class="btn blue" onclick="closeSheet();toast(\'Demo: lost-item request sent to '+DRIVER.name.split(' ')[0]+'\')">🧳 I left something in the cab</button>'
  +'<button class="btn ghost" onclick="closeSheet();toast(\'Demo: fare review requested — receipt sent to support\')">🧾 Fare looks wrong</button>'
  +'<button class="btn ghost" onclick="closeSheet();openSafety()">🛡️ Safety concern</button>'
  +'<button class="btn ghost" onclick="openSupportChat()">💬 Chat with support</button>'
  +'<button class="btn ghost" onclick="closeSheet()">Close</button></div>');
}
function resetTripState(){
 S.pool=null;S.rideStep=0;S.completed=false;S.tripRecorded=false;
 S.tripProgress=0;S.tip=0;S.paid=false;S.rating=0;S.checkedIn={};S.tripPaused=false;S.tripSpeedX=1;S.tripDropped={};S.tripHoldTicks=0;S.tripFinished=false;
 S.poolWaitStage=0;S.imHere=false;S.driverArrived=false;S.dropReturn='';
}
function rebook(){
 resetTripState();
 S.screen='droppin';render();toast('Rebooking '+AP()+' → '+corridor().name+' — confirm your exact drop');
}
function scrInvoice(){
 var p=S.pool||poolsFor()[0],c=corridor(),f=S.flight||FLIGHTS[0],total=totalFare(p)+S.tip;
 var body='<div class="ccard"><div class="row between"><b style="font-size:16px">🧾 Invoice · '+p.id+'</b>'
  +'<span class="badge b-green">✓ PAID '+payLabel().toUpperCase()+'</span></div>'
  +'<div class="sub" style="font-size:13px;margin-top:5px">'+AP()+' → '+c.name.split(' /')[0]+' · '+esc(S.drop)+' · '+f.no
  +(S.rating?' · you rated '+S.rating+'★':'')+'</div><div style="margin-top:4px">'
  +fareBreakdown(p.fare,c,true)
  +(S.passengers>1?'<div class="fare-row"><span class="sub">Passengers</span><span>× '+S.passengers+' = ₹'+totalFare(p)+'</span></div>':'')
  +(S.tip?'<div class="fare-row"><span class="sub">Driver tip</span><span>₹'+S.tip+'</span></div>':'')
  +'<div class="fare-row total"><span>Total paid</span><span class="price">₹'+total+'</span></div></div>'
  +'<div class="grid2" style="margin-top:13px">'
  +'<button class="btn sm ghost" style="min-height:48px" onclick="downloadInvoice()">⬇ Invoice</button>'
  +'<button class="btn sm ghost" style="min-height:48px" onclick="copyInvoice()">Copy receipt</button></div>'
  +(S.pm.corporate?'<div class="fare-row"><span class="sub">🏢 '+esc(S.pm.company||'Corporate')+' · GSTIN '+esc(S.pm.gstin||'-')+'</span><span>GST terms TBC (demo)</span></div>':'')
  +'<button class="btn green" style="min-height:50px;margin-top:12px" onclick="whatsappShare()">💬 WhatsApp receipt / update</button></div>';
 body+='<div class="grid2">'
  +'<button class="btn ghost" style="min-height:52px" onclick="helpSheet()">🆘 Help</button>'
  +'<button class="btn blue" style="min-height:52px" onclick="rebook()">🔁 Rebook</button></div>';
 var foot='<button class="btn" onclick="resetTripState();goTab(\'trips\')">Done — view in Trips ✓</button>'
  +'<button class="btn ghost" style="min-height:46px" onclick="resetTripState();goTab(\'find\')">Pool another ride</button>';
 return stepShell('invoice','All done 🎉',
  'Demo receipt in Bookings · Miles balance (demo) '+S.miles.toLocaleString('en-IN'),body,foot,false);
}


/* ---------- rewards / trips / about / profile ---------- */
function scrRewards(){
 var tier=S.miles>=2000?'Gold':S.miles>=1000?'Silver':'Bronze';
 var next=S.miles>=2000?3000:S.miles>=1000?2000:1000;
 var pct=Math.min(100,Math.round(S.miles/next*100));
 var h=header(false);
 h+='<div class="eyebrow">'+t('rewards')+' · demo</div><h2 class="title">Poolish Miles (demo)</h2><p class="sub">Proposed rewards only — no Miles, credits or vouchers exist yet.</p>';
 h+='<div class="card" style="background:linear-gradient(135deg,#102A43,#1E88E5);color:#fff;border:none">'
  +'<div class="row between"><span style="font-weight:700;letter-spacing:.12em;font-size:12px">MILES BALANCE</span><span class="badge b-amber">★ '+tier.toUpperCase()+'</span></div>'
  +'<div style="font-size:46px;font-weight:700;margin:8px 0 2px">'+S.miles.toLocaleString('en-IN')+'</div>'
  +'<div style="opacity:.85;font-weight:700;font-size:14px">'+(next-S.miles).toLocaleString('en-IN')+' Miles to '+(tier==='Silver'?'Gold':tier==='Bronze'?'Silver':'Platinum')+'</div>'
  +'<div class="bar" style="background:rgba(255,255,255,.25);margin-top:14px"><i style="width:'+pct+'%;background:linear-gradient(90deg,#FF7A1A,#F5A623)"></i></div></div>';
 h+='<div class="card" style="border:2px solid var(--orange)"><div class="row between"><b style="font-size:16.5px">🎁 Win-back offer</b>'
  +(S.pm.winbackClaimed?'<span class="badge b-green">✓ Claimed</span>':'<span class="badge b-orange">₹100 CREDIT</span>')+'</div>'
  +'<p class="sub" style="margin:7px 0 13px">Proposed win-back (not approved): ₹100 credit + 100 Miles + priority matching on a retry, with expiry and anti-abuse terms to be confirmed.</p>'
  +(S.pm.winbackClaimed?'<button class="btn" onclick="goTab(\'find\')">Book with credit →</button>'
    :'<button class="btn" onclick="claimWinback()">Claim ₹100 + 100 Miles</button>')+'</div>';
 h+='<div class="card"><b style="font-size:16.5px">Earn Miles</b>'
  +[['🚕','Complete a pooled ride','+100'],['👥','Check in at the meet point','+25'],['⭐','Rate your pool','+50'],['👥','Refer a friend who rides','+250']]
   .map(function(r){return '<div class="menu-row"><span class="ic">'+r[0]+'</span><span class="grow">'+r[1]+'</span><b class="price">'+r[2]+'</b></div>';}).join('')+'</div>';
 var cat=[['₹50 off next pool',500,'🎟️'],['Free service fee (₹40)',400,'🧾'],['Priority matching',800,'⚡'],['Airport coffee voucher',650,'☕']];
 h+='<div class="card"><b style="font-size:16.5px">Redeem</b>'
  +cat.map(function(r,i){
    var done=S.redeemed.indexOf(i)>-1;
    return '<div class="menu-row"><span class="ic">'+r[2]+'</span><span class="grow">'+r[0]
     +'<div class="sub" style="font-size:12.5px">'+r[1]+' Miles</div></span>'
     +(done?'<span class="badge b-green">✓ Redeemed</span>'
       :'<button class="btn sm '+(S.miles>=r[1]?'':'ghost')+'" onclick="redeem('+i+','+r[1]+')">Redeem</button>')+'</div>';}).join('')+'</div>';
 h+='<div class="card"><b style="font-size:16.5px">Refer &amp; earn</b>'
  +'<p class="sub" style="margin:6px 0 13px">Proposed referral (demo): friends would get ₹50 off a first pool; you would get 250 Miles. Terms TBC.</p>'
  +'<div class="row"><div class="grow" style="background:var(--pale);border-radius:15px;padding:14px;text-align:center;font-weight:700;letter-spacing:.12em">'+S.referral+'</div>'
  +'<button class="btn sm blue" style="min-height:50px" onclick="copyText(\''+S.referral+'\',\'Referral code copied ✓\')">Copy</button>'
  +'<button class="btn sm" style="min-height:50px" onclick="shareReferral()">Share</button></div></div>';
 h+=referralEntry(false);
 h+='<div class="card"><b style="font-size:16.5px">Badges</b><div class="chips" style="margin-top:12px">'
  +['🌱 First pool','🔥 3-ride streak','👩 Safe rider','📍 Meet-point pro','🌍 CO₂ saver','⭐ 5-star passenger']
   .map(function(b){return '<span class="chip" style="cursor:default">'+b+'</span>';}).join('')+'</div></div>';
 var board=[['Ananya R.',4820],['Karthik V.',3910],['You',S.miles],['Sneha C.',980],['Vikram N.',760]]
  .sort(function(a,b){return b[1]-a[1];});
 h+='<div class="card"><b style="font-size:16.5px">🏆 '+AP()+' leaderboard</b>'
  +board.map(function(r,i){return '<div class="menu-row"><b style="width:30px;color:'+(i===0?'var(--amber)':'var(--muted)')+'">#'+(i+1)+'</b>'
    +avatar(r[0]==='You'?(S.name||'You'):r[0],r[0]==='You'?'#FF7A1A':'#1E88E5',1)
    +'<span class="grow">'+(r[0]==='You'?'You':r[0])+'</span><b>'+r[1].toLocaleString('en-IN')+' mi</b></div>';}).join('')+'</div>';
 return h;
}
function redeem(i,cost){
 try{var _sr=JSON.parse(localStorage.getItem('poolish-sr-v1')||'{}');if(_sr.promo){toast('One reward per booking — remove the active promo first');return;}}catch(e){}
 if(S.miles<cost){toast('Need '+(cost-S.miles)+' more Miles for this reward');return;}
 S.miles-=cost;S.redeemed.push(i);render();toast('Redeemed ✓ One reward per booking, expires 90 days, Miles clawed back on refund/fraud (demo)');
}
function shareReferral(){
 var txt='Pool your Vizag / Hyderabad airport cab with Poolish — use my code '+S.referral+' — ₹50 credit after your first completed paid ride (demo, one per device/payment)';
 if(navigator.share)navigator.share({title:'Poolish',text:txt}).catch(function(){});
 else copyText(txt,'Referral invite copied ✓');
}
function scrTrips(){
 var saved=S.trips.reduce(function(a,x){return a+x.saved;},0);
 var h=header(false);
 h+='<div class="eyebrow">'+t('trips')+'</div><h2 class="title">Your bookings</h2>'
  +'<button class="menu-row p1-fold-row" onclick="go(\'rewards\')"><span class="ic">★</span><span class="grow"><b>Rewards · Poolish Miles</b><div class="sub" style="font-size:12.5px">'+S.miles.toLocaleString('en-IN')+' Miles (demo)</div></span><span aria-hidden="true">→</span></button>';
 if(S.pool&&!S.completed&&S.screen!=='driver'){
  var c=corridor();
  h+='<div class="card" style="border-color:var(--orange);border-width:2px"><span class="badge b-orange">● ACTIVE POOL</span>'
   +'<div style="font-weight:700;font-size:17px;margin-top:9px">'+AP()+' → '+c.name+' · '+esc(S.drop)+'</div>'
   +'<div class="sub">Pool '+S.pool.id+' · meet at '+S.pool.meet+'</div>'
   +'<button class="btn" style="margin-top:14px" onclick="go(\''+(S.rideStep>=3?'tracking':'driver')+'\')">'+(S.rideStep>=3?'🚕 Resume trip tracking (planned at launch)':'Open driver & ride pass')+'</button></div>';
 }
 h+='<div class="grid2">'
  +'<div class="card flat" style="text-align:center"><div class="stat-num">'+S.trips.length+'</div><div class="sub">pooled trips</div></div>'
  +'<div class="card flat" style="text-align:center"><div class="stat-num" style="color:var(--green)">₹'+saved.toLocaleString('en-IN')+'</div><div class="sub">demo saved vs solo</div></div>'
  +'<div class="card flat" style="text-align:center"><div class="stat-num" style="color:var(--blue)">'+(S.trips.length*4.2).toFixed(1)+' kg</div><div class="sub">CO₂ saved (demo est. · TBC)</div></div>'
  +'<div class="card flat" style="text-align:center"><div class="stat-num" style="color:var(--orange)">'+S.miles.toLocaleString('en-IN')+'</div><div class="sub">Miles balance (demo)</div></div></div>';
 if(!S.trips.length){
  h+='<div class="card" style="text-align:center;padding:34px 20px"><div style="font-size:46px">🧳</div>'
   +'<b style="font-size:18px">No trips yet</b><p class="sub">Your pooled rides and savings will show up here.</p>'
   +'<button class="btn" onclick="goTab(\'find\')">Find your first pool</button></div>';
 }else{
  h+='<div class="card"><b style="font-size:16.5px">Past &amp; recent · demo receipts</b><p class="sub" style="margin:6px 0 0">Seeded demo bookings — not real trips or payments.</p>'
   +S.trips.map(function(x,i){return '<div style="padding:15px 0;border-bottom:1px solid var(--border)">'
     +'<div class="row"><span class="ic" style="width:46px;height:46px;border-radius:14px;background:var(--pale);display:flex;align-items:center;justify-content:center;font-size:19px;flex:none">🚕</span>'
     +'<span class="grow"><b>'+esc(x.route)+'</b><div class="sub" style="font-size:12.5px">'+x.date+' · '+x.flight+' · '+(x.id||'')+(x.rating?' · you rated '+x.rating+'★':'')+'</div></span>'
     +'<span style="text-align:right"><b>₹'+x.fare+'</b><div><span class="badge b-green">saved ₹'+x.saved+'</span></div></span></div>'
     +'<div class="grid2" style="margin-top:11px"><button class="btn sm ghost" style="min-height:46px" onclick="viewReceipt('+i+')">🧾 View receipt</button>'
     +'<button class="btn sm" style="min-height:46px" onclick="repeatTrip('+i+')">🔁 Repeat booking</button></div></div>';}).join('')+'</div>';
 }
 return h;
}
function viewReceipt(i){
 var x=S.trips[i];if(!x)return;
 openSheet('<div class="row between"><div><div class="eyebrow">Receipt · '+(x.id||'Poolish')+'</div>'
  +'<h2 class="title" style="font-size:22px;margin:2px 0 0">'+esc(x.route)+'</h2></div>'
  +'<span class="badge b-green">✓ PAID '+(x.payment||'UPI').toUpperCase()+'</span></div>'
  +'<div style="margin-top:14px">'
  +'<div class="fare-row"><span class="sub">Date · flight</span><span>'+x.date+' · '+x.flight+'</span></div>'
  +'<div class="fare-row"><span class="sub">Driver</span><span>'+esc(x.driver||DRIVER.name)+' · '+esc(x.plate||DRIVER.plate)+'</span></div>'
  +'<div class="fare-row"><span class="sub">Passengers</span><span>'+(x.passengers||1)+'</span></div>'
  +'<div class="fare-row"><span class="sub">You saved vs solo</span><span style="color:var(--green)">₹'+x.saved+'</span></div>'
  +(x.rating?'<div class="fare-row"><span class="sub">Your rating</span><span>'+x.rating+'★</span></div>':'')
  +'<div class="fare-row total"><span>Total paid</span><span class="price">₹'+x.fare+'</span></div></div>'
  +'<div class="grid2" style="margin-top:15px"><button class="btn sm ghost" style="min-height:48px" onclick="copyText(receiptText('+i+'),\'Receipt copied ✓\')">Copy receipt</button>'
  +'<button class="btn sm" style="min-height:48px" onclick="closeSheet();repeatTrip('+i+')">🔁 Repeat booking</button></div>'
  +'<button class="btn ghost" style="margin-top:11px" onclick="closeSheet()">Close</button>');
}
function receiptText(i){
 var x=S.trips[i];
 return 'Poolish receipt (demo)\nPool: '+(x.id||'-')+'\nRoute: '+x.route+'\nDate: '+x.date+' · Flight: '+x.flight
  +'\nDriver: '+(x.driver||DRIVER.name)+' · '+(x.plate||DRIVER.plate)
  +'\nTotal paid: Rs '+x.fare+' via '+(x.payment||'UPI')+'\nYou saved: Rs '+x.saved;
}
function repeatTrip(i){
 var x=S.trips[i];if(!x)return;
 if(!S.loggedIn){S.screen='login';render();toast('Login first — then we repeat this booking');return;}
 if(x.city&&x.city!==S.city){S.city=x.city;applyCity(true);}
 resetTripState();
 if(x.corridorId)S.corridor=x.corridorId;
 if(x.drop)S.drop=x.drop;
 S.flightInput=x.flight;S.passengers=x.passengers||1;
 S.screen='droppin';render();
 toast('🔁 Repeating '+x.route+' — confirm exact drop');
}
function scrAbout(){
 var h=header(false);
 h+='<div class="eyebrow">'+t('about')+'</div><h2 class="title">'+t('how')+'</h2>'
  +'<p class="sub" style="margin:0 0 16px">Launching in <b style="color:var(--ink)">Visakhapatnam (VTZ) &amp; Hyderabad (HYD)</b> first — Mumbai, Delhi, Bengaluru, Chennai, Kolkata, Pune &amp; Ahmedabad coming soon. Built by <b style="color:var(--ink)">Rohith Yadav Nambaru</b>.</p>'
  +'<div class="card" style="display:grid;gap:13px">'+cityPicker()+langPicker()+'</div>';
 h+='<div class="card">'
  +[['✈','1 · Enter your flight','We match by arrival-ready time + corridor at '+AP()+' — not your flight alone.'],
    ['📍','2 · Tell us your destination',CORRIDORS.map(function(c){return c.name;}).join(', ')+' — with a landmark drop point.'],
    ['👥','3 · Join or start a pool','Up to 4 riders share one cab from the designated pickup point (to be confirmed with the airport).'],
    ['🧑‍✈️','4 · Driver & OTP','Driver card with car, plate and OTP appears in the app.'],['🚕','5 · Trip tracking (planned at launch)','Moving cab on the map, ETA, share location and SOS until drop-off.'],['🧾','6 · Receipt & rebook','Rate, tip, download the invoice, or rebook the same corridor.']]
   .map(function(r){return '<div class="menu-row"><span class="ic">'+r[0]+'</span><span class="grow"><b>'+r[1]+'</b>'
     +'<div class="sub" style="font-size:13.5px">'+r[2]+'</div></span></div>';}).join('')+'</div>';
 h+='<div class="card"><b style="font-size:16.5px">Appearance</b>'
  +'<p class="sub" style="margin:7px 0 13px">Theme also sits below the language switch in the header, and in Profile.</p>'
  +'<div class="seg" role="group" aria-label="Theme">'
  +[['light','☀️ Light'],['dark','🌙 Dark'],['amoled','⬛ AMOLED']].map(function(th){
     return '<button class="'+(S.theme===th[0]?'on':'')+'" aria-pressed="'+(S.theme===th[0])+'" onclick="setTheme(\''+th[0]+'\')">'+th[1]+'</button>';}).join('')+'</div></div>';
 h+='<div class="card"><b style="font-size:16.5px">🏛️ Company, governance, security & scale</b>'
  +'<p class="sub" style="margin:7px 0 4px">Everything behind the app, in the app — check each one:</p>'
  +coMenuRows('about')+'</div>';
 h+='<div class="card"><b style="font-size:16.5px">🎬 Every flow, demoed</b>'
  +'<p class="sub" style="margin:7px 0 13px">No-pool outcome (terms TBC), flight disruption, driver rematch, payment failure, post-SOS, weather, pre-booking, return trips, parents, group split, corporate GST, accessibility, offline pass and more.</p>'
  +'<div class="grid2"><button class="btn" style="min-height:50px" onclick="go(\'scenarios\')">Demo scenarios</button>'
  +'<button class="btn ghost" style="min-height:50px" onclick="go(\'rules\')">Rules &amp; privacy</button></div>'
  +'<button class="btn ghost" style="min-height:50px;margin-top:11px" onclick="go(\'alerts\')">🔔 Notifications centre</button></div>';
 h+=whyCard(false);
 h+=savingsCard();
 h+='<div class="card"><b style="font-size:16.5px">💸 How fares will work</b>'
  +'<p class="sub" style="margin:8px 0 0">Matching is planned by arrival-ready time + corridor + seats/luggage. '
  +'Your per-person fare here is an <b style="color:var(--ink)">indicative estimate · final fare, fees and surge policy confirmed at launch</b>. '
  +'Waiting a little longer may lower the indicative fare in this demo.</p></div>';
 h+='<div class="card"><b style="font-size:16.5px">🛡️ Safety first</b>'
  +'<p class="sub" style="margin:8px 0 13px">Boarding-pass checks and a women-only pool option are planned at launch, '
  +'with designated pickup points to be confirmed with the airport. In a real emergency, call 112.</p>'
  +'<button class="btn green" onclick="go(\'safety\')">Open Safety centre</button></div>';
 h+=trustBadges(false);
 h+=pitchTeaserCard();
 var faqs=[
  ['What if my flight is delayed?','Planned matching uses arrival-ready time + corridor; delay handling and fare terms are to be confirmed at launch.'],
  ['Where do we meet?','At '+meetPoint()+' at the designated pickup point (TBC). Your ride pass shows the exact point.'],
  ['How do I pay?','In the full product, by UPI/card at ride end. This demo uses a mock payment — nothing is charged.'],
  ['Can I choose women-only?','Yes — toggle it in the corridor step or when starting a pool. ID verification for women-only pools is planned at launch; this demo is a filter only.'],
  ['What if no pool forms?','Proposed (not approved/funded): at the deadline you would choose to wait longer, go solo with a capped top-up shown upfront, or cancel for a refund. Terms TBC.']
 ];
 h+='<div class="card"><b style="font-size:16.5px">Frequently asked</b>'
  +faqs.map(function(f){return '<details><summary>'+f[0]+'</summary><p>'+f[1]+'</p></details>';}).join('')+'</div>';
 h+='<div class="card flat" style="background:var(--pale);border-color:transparent"><b>Honest demo note</b>'
  +'<p class="sub" style="margin:7px 0 0">This is a working demo with sample flights, pools, driver and payments. '
  +'No real bookings, SMS or charges happen. Theme and demo wallet/promo choices are stored on this device only.</p></div>';
 return h;
}
function scrProfile(){
 var h='<div class="pf-head">'+header(true)+'</div>';
 h+='<div class="pf-hero" style="text-align:center;margin-bottom:16px">'+avatar(S.name||'Traveller','#FF7A1A')
  +'<div style="font-size:22px;font-weight:700;margin-top:9px">'+esc(S.name||'Traveller')+'</div>'
  +'<div class="sub">'+(S.mobile?'+91 '+esc(S.mobile):'Add your mobile below')+' · '+S.miles.toLocaleString('en-IN')+' Miles</div></div>';
 h+='<div class="card"><b style="font-size:16.5px">'+t('profile')+'</b>'
  +'<label class="f" for="pfName">Name</label><input type="text" id="pfName" value="'+esc(S.name)+'" oninput="S.name=this.value">'
  +'<label class="f" for="pfMobile">Mobile</label><input type="tel" id="pfMobile" maxlength="10" value="'+esc(S.mobile)+'" oninput="S.mobile=this.value.replace(/[^0-9]/g,\'\')">'
  +'<label class="f">Gender (gates women-only pools)</label><div class="chips">'
  +[['female','👩 Female'],['male','👨 Male'],['other','🧑 Other / prefer not to say']].map(function(g){
     return '<button class="chip'+(S.gender===g[0]?' on':'')+'" onclick="setGender(\''+g[0]+'\')">'+g[1]+'</button>';}).join('')+'</div>'
  +'<label class="f" for="pfHome">Home corridor</label><select id="pfHome" onchange="S.homeCorridor=this.value;toast(\'Home corridor saved\')">'
  +CORRIDORS.map(function(c){return '<option value="'+c.id+'" '+(S.homeCorridor===c.id?'selected':'')+'>'+c.name+' · ₹'+c.fare+'</option>';}).join('')+'</select>'
  +'<label class="f" for="pfEmergency">Emergency contact</label>'
  +'<input type="tel" id="pfEmergency" placeholder="Family member\'s mobile" maxlength="10" inputmode="numeric" value="'+esc(S.emergency)+'" oninput="S.emergency=this.value.replace(/[^0-9]/g,\'\')">'
  +'<button class="btn blue" style="margin-top:18px" onclick="toast(\'Profile saved (demo) — mobile/gender changes need OTP + ID re-verification\');render()">Save profile</button></div>';
 h+='<div class="card"><b style="font-size:16.5px">Notifications</b>'
  +[['pools','Pool matches & driver updates'],['safety','Safety check-ins'],['offers','Offers & Miles updates']]
   .map(function(n){return '<div class="row between" style="padding:13px 0;border-bottom:1px solid var(--border)">'
     +'<span style="font-weight:700">'+n[1]+'</span>'
     +'<button class="switch'+(S.notif[n[0]]?' on':'')+'" role="switch" aria-checked="'+S.notif[n[0]]+'" aria-label="'+n[1]+'" onclick="S.notif.'+n[0]+'=!S.notif.'+n[0]+';render()"></button></div>';}).join('')
  +'</div>';
 h+='<div class="card" style="display:grid;gap:13px">'+cityPicker()+langPicker()+'</div>';
 /* Theme lives top beside language only (founder 2026-12-31); no middle Profile THEME card. */
 h+='<div class="card"><b style="font-size:16.5px">Trip tools</b>'
  +[['★','Rewards · Poolish Miles','Miles, referrals and badges (demo)',"go('rewards')"],
    ['ⓘ','About Poolish','How it works, cities, fares and FAQs',"go('about')"],
    ['🛡️','Safety centre','SOS, emergency contacts, incident report, block/report, privacy',"go('safety')"],
    ['🪪','Identity verification','Govt ID check for women-only pools',"openVerify('profile')"],
    ['🦈','Investor pitch','Shark Tank teaser, economics, risks & mitigation',"go('pitch')"],
    ['🔔','Notifications centre','Push, WhatsApp updates, offline pass',"go('alerts')"],
    ['🧭','Booking options','Pre-book, return, parents, group, corporate, accessibility',"openPlan('','profile')"],
    ['🧠','Matching, pricing, insurance & privacy','Rules in plain language + data controls',"go('rules')"],
    ['🎬','Demo scenarios','Every unhappy path, simulated',"go('scenarios')"]]
   .map(function(r){return '<button class="menu-row" onclick="'+r[3]+'"><span class="ic">'+r[0]+'</span><span class="grow"><b>'+r[1]+'</b>'
     +'<div class="sub" style="font-size:12.5px">'+r[2]+'</div></span><span style="color:var(--blue);font-weight:700">→</span></button>';}).join('')+'</div>';
 h+='<div class="card"><b style="font-size:16.5px">🏢 Company & trust</b>'+coMenuRows('profile')+'</div>';
 h+='<button class="btn ghost" style="color:#D64545" onclick="confirmReset()">Reset demo data</button>'
  +'<p class="sub" style="text-align:center;margin-top:14px;font-size:13px">Poolish demo · by Rohith Yadav Nambaru</p>';
 return h;
}
function setGender(g){S.gender=g;if(g==='male')S.womenOnly=false;render();
 toast(g==='female'?'Gender saved — women-only still needs ID verification at launch 👩':'Gender saved');}
function setTheme(th){S.theme=th;document.documentElement.setAttribute('data-theme',th);try{localStorage.setItem('poolish-theme-v1',th)}catch(e){}var _s=document.getElementById('poolishThemeToggle');if(_s)_s.value=th;render();
 toast(th==='light'?'Sky light theme ☀️':th==='dark'?'Dark theme 🌙':'AMOLED theme ⬛');}
function confirmReset(){
 openSheet('<h2 class="title" style="font-size:23px">Reset demo data?</h2>'
  +'<p class="sub">Name, trips, Miles and settings return to the starting demo state.</p>'
  +'<div style="display:grid;gap:14px;margin-top:18px"><button class="btn" style="background:#D64545;box-shadow:none" onclick="resetDemo()">Yes, reset everything</button>'
  +'<button class="btn ghost" onclick="closeSheet()">Keep my data</button></div>');
}
function resetDemo(){var lang=S.lang,theme=S.theme,cityId=S.city;S=freshState();S.lang=lang;S.theme=theme;S.city=cityId;applyCity(true);S.screen='login';closeSheet();render();toast('Demo reset — login to start fresh 🌤️');}
/* ---------- safety + sheets ---------- */
function openSheet(html){$('overlay').innerHTML='<div class="modal-bg" onclick="if(event.target===this)closeSheet()"><div class="sheet" role="dialog" aria-modal="true">'+html+'</div></div>';}
function closeSheet(){$('overlay').innerHTML='';S.supportOpen=false;}
function openSafety(){
 openSheet('<div class="row between"><div><div class="eyebrow">Safety Shield</div>'
  +'<h2 class="title" style="font-size:25px;margin:2px 0 0">You\'re covered 🛡️</h2></div>'
  +'<button class="icon-btn" aria-label="Close" onclick="closeSheet()">✕</button></div>'
  +'<p class="sub" style="margin:12px 0 0">Demo only — nothing here contacts emergency services or places a real call. In a real emergency, call 112 from your phone.</p>'
  +'<div style="display:grid;gap:14px;margin-top:18px">'
  +'<button class="btn sos-btn" onclick="toast(\'Demo: 112 is not actually called from this page\')">🚨 Call 112 (demo — no real call)</button>'
  +'<button class="btn blue" onclick="closeSheet();shareLiveLocation()">📍 Share demo trip with family</button>'
  +'<button class="btn ghost" onclick="closeSheet();openScenario(\'sos\')">🆘 Simulate post-SOS response →</button>'
  +'<button class="btn" style="background:var(--pink);box-shadow:none" onclick="safetyWomen()">👩 Switch to women-only pool</button>'
  +'<button class="btn ghost" onclick="closeSheet();go(\'safety\')">🛡️ Open Safety centre — contacts, incidents, privacy</button>'
  +'<button class="btn ghost" onclick="closeSheet();go(\'safety\')">⚠️ Report a concern</button>'
  +'<button class="btn ghost" onclick="closeSheet();openPolicy()">🔒 Fair-play rules — strikes, holds, appeals</button>'
  +'<button class="btn ghost" onclick="closeSheet();reportOffApp()">⚠️ Report off-app payment ask</button></div>'
  +'<div class="card flat" style="background:var(--greenbg);border-color:transparent;margin-top:16px"><b>Safety tips</b>'
  +'<p class="sub" style="margin:7px 0 0">Meet only at the Poolish designated pickup point (to be confirmed with the airport). '
  +'Check the pool code and car plate on your ride pass before boarding. Share your demo trip text with family (simulated).</p></div>');
}
function shareLiveTrip(){
 var p=S.pool,c=corridor();
 var txt='My Poolish trip (demo): '+AP()+' → '+c.name+(p?', pool '+p.id+', meet '+p.meet:'')+'. Track me until I reach '+S.drop+'.';
 copyText(txt,'Live-trip share text copied — send it to family ✓');
}
function safetyWomen(){
 closeSheet();
 if(S.gender==='male'){toast('Women-only pools are for women riders');return;}
 S.womenOnly=true;S.screen='corridor';render();toast('Women-only pool on 👩');
}

/* ---------- helpers for completed flow ---------- */
function dropLabel(){if(S.dropPlace)return S.dropPlace.name;return S.dropAddress&&S.dropAddress!==S.drop?S.dropAddress+' · '+S.drop:S.drop;}
function totalFare(p){return (p?p.fare:fareFor(corridor(),S.wait))*Math.max(1,S.passengers)+pmExtra();}
function totalSaved(p,c){return (c.solo-(p?p.fare:fareFor(c,S.wait)))*Math.max(1,S.passengers);}
function syncBags(){S.bags=S.cabinBags+S.checkinBags;}
function mmss(sec){sec=Math.max(0,sec);var m=Math.floor(sec/60),x=sec%60;return (m<10?'0':'')+m+':'+(x<10?'0':'')+x;}

/* ---------- STEP 0 · login / signup (phone + OTP, before booking) ---------- */
function scrLogin(){
 var body='<div class="ccard grow-card" style="justify-content:center">'
  +'<div style="text-align:center;margin-bottom:8px"><img class="splash-logo-img sm" src="'+LOGO_SRC+'" alt="Poolish logo">'
  +'<div style="font-weight:700;font-size:19px;margin-top:12px">Login or sign up</div>'
  +'<div class="step-sub">One account for pools, ride pass, receipts and Miles.</div></div>'
  +'<label class="f" for="loginName">Your name</label>'
  +'<input type="text" id="loginName" value="'+esc(S.name)+'" placeholder="Your name (optional)" autocomplete="name" enterkeyhint="next" oninput="S.name=this.value" onkeydown="if(event.key===\'Enter\'){var m=$(\'loginMobile\');if(m)m.focus();}">'
  +'<label class="f" for="loginMobile">Mobile number</label>'
  +'<div class="row"><span class="badge b-blue" style="padding:0 13px;font-size:15px;min-height:48px;display:inline-flex;align-items:center">+91</span>'
  +'<input type="tel" id="loginMobile" class="grow" value="'+esc(S.mobile)+'" placeholder="10-digit mobile" inputmode="numeric" autocomplete="tel" enterkeyhint="go" oninput="S.mobile=normMobile(this.value);loginErr(\'\')" onkeydown="if(event.key===\'Enter\')sendLoginOtp()"></div>'
  +'<div id="loginErr" class="err" role="alert" style="display:none;margin:14px 0 0"></div>';
 if(S.loginOtpSent){
  body+='<label class="f">Enter OTP sent to +91 '+esc(S.mobile)+'</label><div class="otp">'
   +[0,1,2,3].map(function(i){return '<input type="tel" inputmode="numeric" aria-label="Login OTP digit '+(i+1)+'" id="loginOtp'+i+'" '+(i===0?'autocomplete="one-time-code" ':'')+'enterkeyhint="go" oninput="otpNext(this,'+i+',\'login\')" onkeydown="otpKey(event,this,'+i+',\'login\')">';}).join('')
   +'</div><p class="step-sub" style="margin:11px 0 0">💡 Demo OTP is <b style="color:var(--orange)">1 2 3 4</b> · no SMS is sent · '
   +'<button class="link-btn" style="min-height:32px" onclick="sendLoginOtp()">Resend</button></p>';
 }
 body+='</div>';
 if(S.loginOtpSent)body+=antiFraud();
 body+='<details class="pm-more"><summary>Trust &amp; safety</summary>'+trustBadges(true)+'</details>';
 var foot=S.loginOtpSent
   ?'<button class="btn" onclick="verifyLogin()">Verify OTP &amp; start booking →</button>'
    +'<div class="grid2"><button class="btn ghost" onclick="demoLogin()">⚡ Demo OTP 1234</button>'
    +'<button class="btn ghost" onclick="guestLogin()">👋 Skip — guest</button></div>'
   :'<button class="btn" onclick="sendLoginOtp()">Send OTP →</button>'
    +'<div class="grid2"><button class="btn ghost" onclick="demoLogin()">⚡ One-tap login</button>'
    +'<button class="btn ghost" onclick="guestLogin()">👋 Skip — guest</button></div>';
 return stepShell('login','Welcome to Poolish',
   'Guest to browse — OTP only when you book.',body,foot,false);
}
function normMobile(v){
 var d=String(v||'').replace(/[^0-9]/g,'');
 if(d.length===12&&d.indexOf('91')===0)d=d.slice(2);
 else if(d.length===11&&d.charAt(0)==='0')d=d.slice(1);
 return d.slice(0,10);
}
function loginErr(msg){
 var e=$('loginErr');
 if(e){e.textContent=msg;e.style.display=msg?'block':'none';}
 if(msg)toast(msg);
}
function syncLoginFields(){
 var n=$('loginName'),m=$('loginMobile');
 if(n)S.name=n.value;
 if(m){S.mobile=normMobile(m.value);if(m.value!==S.mobile)m.value=S.mobile;}
}
function sendLoginOtp(){
 syncLoginFields();
 if(!S.name.trim())S.name='Traveller';
 if(S.mobile.length!==10){
  loginErr('Enter your 10-digit mobile number (without +91), then tap Send OTP.');
  var m=$('loginMobile');if(m)m.focus();return;
 }
 S.loginOtpSent=true;render();
 toast('Demo OTP sent to +91 '+S.mobile+' — use 1234');
 var el=$('loginOtp0');if(el)el.focus();
}
function demoLogin(){
 syncLoginFields();
 if(!S.name.trim())S.name='Traveller';
 if(S.mobile.length!==10)S.mobile='9876543210';
 S.loggedIn=true;S.otpSent=true;S.loginOtpSent=true;S.tab='find';S.screen='find';
 if(document.activeElement&&document.activeElement.blur)document.activeElement.blur();
 render();
 toast('✓ Demo login — now find your flight');
}
function guestLogin(){
 syncLoginFields();
 if(!S.name.trim())S.name='Guest';
 S.guest=true;S.loggedIn=true;S.tab='find';S.screen='find';
 if(document.activeElement&&document.activeElement.blur)document.activeElement.blur();
 render();
 toast('👋 Browsing as guest — verify your mobile before booking');
}
function verifyLogin(){
 var code=[0,1,2,3].map(function(i){var e=$('loginOtp'+i);return e?e.value:'';}).join('');
 if(code!=='1234'){
  LK().otpAttempts++;loginErr(LK().otpAttempts>=3?'🔒 Too many attempts — locked 15 min (demo).':'Wrong OTP — demo OTP is 1234 · attempt '+LK().otpAttempts+'/3');
  var el=$('loginOtp'+Math.min(code.length,3));if(el)el.focus();return;
 }
 S.loggedIn=true;S.otpSent=true;S.tab='find';S.screen='find';
 if(document.activeElement&&document.activeElement.blur)document.activeElement.blur();
 render();
 toast('✓ Logged in as '+S.name.split(' ')[0]+' — now find your flight');
}

/* ---------- STEP 3a · exact drop pin / address ---------- */
function scrDropPin(){
 var c=corridor();
 var body='<div class="ccard"><label class="f" style="margin-top:0" for="dropSearch">🔎 Search your exact drop</label>'
  +'<div class="place-wrap"><input type="text" id="dropSearch" autocomplete="off" '
  +'placeholder="e.g. GITAM college main gate" value="'+esc(S.dropQuery)+'" '
  +'oninput="onDropSearch(this)" onfocus="onDropSearch(this)" aria-label="Search exact drop location">'
  +'<div class="place-list" id="placeList" role="status" aria-live="polite" hidden></div></div>'
  +'<p class="step-sub" style="margin:10px 0 0;font-size:13px">Colleges, hospitals, malls, stations and landmarks in '+cityName()
  +' — start typing and tap a suggestion. Any other address works too: type it and use it exactly as written.</p></div>';
 if(S.dropPlace){
  var info=placeFareInfo(S.dropPlace);
  body+='<div class="place-sel">🎯 <b>'+esc(S.dropPlace.name)+'</b>'
   +'<div class="step-sub" style="margin-top:2px">'+esc(S.dropPlace.addr)+'</div>'
   +'<div style="margin-top:7px">~'+info.km+' km from '+AP()+' · '+c.name+' corridor · indicative pool fare <span class="price">₹'+info.fare+'</span>'
   +' <span class="strike">₹'+c.solo+' solo</span></div></div>';
 }else if(S.dropAddress){
  body+='<div class="place-sel">📍 <b>'+esc(S.drop)+'</b>'
   +'<div class="step-sub" style="margin-top:2px">'+c.name+' corridor · indicative pool fare <span class="price">₹'+fareFor(c,S.wait)+'</span>'
   +' — add a landmark below so the drop is clear in this demo.</div></div>';
 }
 body+='<div class="ccard" style="padding:12px"><div class="row between" style="padding:4px 6px 12px">'
  +'<span class="row" style="gap:7px"><span class="pulse"></span><b style="font-size:14px">Map · '+AP()+' → '
  +(S.dropPlace?esc(S.dropPlace.name):c.name)+'</b></span>'
  +'<button class="btn sm blue" style="min-height:44px" onclick="useMyLocation()">◎ My location</button></div>'
  +'<div id="liveMap" class="live-map" style="height:300px;margin-top:0" role="application" aria-label="Map of '+cityName()+' Airport, corridors and your exact drop"></div>'
  +'<div id="mapFallback" hidden>'+staticMapImg('Map of '+cityName()+' showing '+AP()+' airport and Poolish corridor pins')+'</div>'
  +MAP_ATTR
  +'<div class="map-info" id="mapInfo" style="margin-top:10px">'+mapInfoHtml()+'</div>'
  +'<div class="sub" id="mapStatus" style="margin-top:8px;font-size:12.5px">'
  +(S.mapMsg?esc(S.mapMsg):'Tap a corridor pin to switch corridor, or search above to pin your exact drop.')+'</div></div>';
 body+='<div class="ccard"><b style="font-size:15.5px">Popular drops in '+c.name+'</b>'
  +'<div class="chips" style="margin-top:11px">'+c.drops.map(function(d){
    return '<button class="chip'+(S.drop===d&&!S.dropPlace?' on':'')+'" onclick="pickPopularDrop(\''+d.replace(/'/g,"\\'")+'\')">'+d+'</button>';}).join('')+'</div>'
  +'<label class="f" for="dropLm">Landmark for the driver</label>'
  +'<input type="text" id="dropLm" value="'+esc(S.dropLandmark)+'" placeholder="e.g. Opposite the main gate security cabin" oninput="S.dropLandmark=this.value">'
  +'<label class="f">Pin spot</label><div class="chips">'
  +['Building entrance','Main gate','Main road'].map(function(x){
    return '<button class="chip'+(S.dropPinSpot===x?' on':'')+'" onclick="S.dropPinSpot=\''+x+'\';render()">'+x+'</button>';}).join('')
  +'</div><p class="step-sub" style="margin:12px 0 0;font-size:13px">Drop order would be planned around this pin at launch; fare-split terms TBC.</p></div>';
 var foot='<button class="btn" onclick="confirmDrop()">Confirm exact drop →</button>';
 return stepShell('droppin','Exact drop',
  'Search pins your exact door.',body,foot,true);
}
function pickPopularDrop(d){S.dropPlace=null;S.dropQuery='';S.drop=d;S.dropAddress='';render();}
function confirmDrop(){
 if(!S.dropPlace&&S.dropQuery.trim()&&S.dropQuery.trim()!==S.drop){S.drop=S.dropQuery.trim();S.dropAddress=S.drop;}
 var back=S.dropReturn;S.dropReturn='';
 if(back){S.screen=back;render();openDestChange('before');return;}
 go('party');
}

/* ---------- STEP 3b · passengers + luggage input ---------- */
function partyRow(icon,title,sub,val,field,min,max){
 return '<div class="row between" style="padding:15px 0;border-bottom:1px solid var(--border)">'
  +'<div class="row"><span style="font-size:23px">'+icon+'</span><div><b>'+title+'</b>'
  +'<div class="sub" style="font-size:12.5px">'+sub+'</div></div></div>'
  +'<div class="stepper"><button aria-label="Fewer '+title+'" onclick="stepParty(\''+field+'\',-1,'+min+','+max+')">−</button>'
  +'<b style="font-size:20px;min-width:24px;text-align:center">'+val+'</b>'
  +'<button aria-label="More '+title+'" onclick="stepParty(\''+field+'\',1,'+min+','+max+')">+</button></div></div>';
}
function scrParty(){
 var c=corridor(),per=fareFor(c,S.wait);
 var body='<div class="ccard" style="padding:8px 20px">'
  +partyRow('👥','Passengers','Seats you need in the pool (incl. you)',S.passengers,'passengers',1,4)
  +partyRow('🎒','Cabin bags','Small bags that stay with you',S.cabinBags,'cabinBags',0,4)
  +partyRow('🧳','Check-in bags','Large suitcases for the boot',S.checkinBags,'checkinBags',0,4)
  +'</div>';
 body+='<div class="ccard"><label class="f" style="margin-top:0">Max wait after you are ready</label>'
  +'<div class="chips" role="group" aria-label="Max wait preference">'
  +[10,15,20,30].map(function(w){return '<button class="chip'+(S.wait===w?' on':'')+'" style="min-height:44px" aria-pressed="'+(S.wait===w)+'" onclick="S.wait='+w+';render()">'+w+' min</button>';}).join('')
  +'</div><p class="step-sub" style="margin:9px 0 0;font-size:12.5px">A preference, not a guarantee — pooling matches people ready around your time on your corridor.</p>'
  +'<div class="row between" style="margin-top:14px"><div><b>Women-only pool</b>'
  +'<div class="sub" style="font-size:12.5px">'+(S.gender==='male'?'Unavailable — profile gender is male':'ID verification required at launch; demo filter only')+'</div></div>'
  +'<button class="switch pink'+(S.womenOnly?' on':'')+'" role="switch" aria-checked="'+S.womenOnly+'" aria-label="Women-only pool" onclick="toggleWomen()"></button></div></div>';
 body+='<div class="ccard" style="padding:17px 20px"><b style="font-size:15px">📍 '+esc(dropLabel())+'</b>'
  +'<div class="step-sub" style="margin-top:3px">'+esc(S.dropPinSpot)+(S.dropLandmark?' · '+esc(S.dropLandmark):'')+' · '+c.name
  +'. Baggage-aware matching is planned at launch for all '+S.bags+' of your bags plus co-passengers\' (demo only).</div></div>';
 var foot='<button class="btn" onclick="goPools()">See pools · ₹'+(per*S.passengers)+' indicative →</button>';
 return stepShell('party','Ride details',
  'Seats, bags and wait preference (demo).',body,foot,true);
}
function stepParty(field,delta,min,max){
 S[field]=Math.min(max,Math.max(min,S[field]+delta));syncBags();render();
}

/* ---------- STEP 4f · pool wait (live joining + countdown) ---------- */
var poolWaitTimer=null;
function scrPoolWait(){
 var p=S.pool||poolsFor()[0],c=corridor(),stage=S.poolWaitStage;
 var joined=p.people.slice();
 var extra=PEOPLE.filter(function(x){return joined.indexOf(x)<0;})[0];
 var row=function(name,color,sub,badge,cls){
   return '<div class="mini-row">'+avatar(name,color,1)+'<span class="grow">'+esc(name)
    +'<div class="sub" style="font-size:12.5px">'+sub+'</div></span><span class="badge '+cls+'">'+badge+'</span></div>';};
 var body=statusStrip(stage>=2?1:0)
  +'<div class="ccard" style="text-align:center;padding:22px 20px">'
  +'<span class="badge '+(stage>=2?'b-green':'b-orange')+'">'+(stage===3?'⏰ DEADLINE — POOL NOT FORMED':stage>=2?'✓ MATCHED — POOL FULL':'⏳ SEARCHING FOR CO-PASSENGERS')+'</span>'
  +'<div class="count-big" id="poolWaitClock" style="margin:14px 0 4px">'+mmss(S.poolWaitSecs)+'</div>'
  +'<div class="step-sub">demo timer — your max wait is <b>'+S.wait+' min</b> from ready time; this demo fills in seconds · indicative fare <b class="price">~₹'+totalFare(p)+'</b> either way</div>'
  +'<div class="bar" style="margin:16px 4px 4px"><i id="poolWaitBar" style="width:'+(stage>=2?100:stage===1?72:44)+'%"></i></div>'
  +'<div class="sub" style="font-size:12.5px">'+(stage>=2?'Everyone is in — finding your driver next':stage===1?'One more rider just joined…':'Demo riders from your ready-time window are joining (simulated)')+'</div></div>';
 body+='<div class="ccard"><b style="font-size:16px">👥 Pool '+p.id+' · '+AP()+' → '+c.name+'</b>'
  +row(S.name||'You','#FF7A1A',(S.flight?S.flight.no:'6E-204')+' · '+S.passengers+' seat'+(S.passengers>1?'s':'')+' · drop '+esc(S.drop),'✓ You are in','b-green')
  +joined.map(function(x){return row(x.name,x.color,'★ '+x.rating+' · '+x.flight+' · seat '+x.seat,'✓ Joined','b-green');}).join('')
  +(stage>=1&&extra?row(extra.name,extra.color,'★ '+extra.rating+' · '+extra.flight+' · seat '+extra.seat,'✓ Just joined','b-green')
    :row('Waiting…','#5B7186','Demo riders ready near your time (simulated)','⏳ Joining','b-amber'))
  +'<div class="sub" style="font-size:12.5px;margin-top:9px">📍 Meet: '+p.meet+' · exact drop: '+esc(dropLabel())+'</div></div>';
 if(stage===3){
  body+='<div class="ccard" style="border:2px solid var(--orange)"><b style="font-size:16px">⏰ Pool not formed by '+deadlineLabel()+'</b>'
   +'<p class="step-sub" style="margin:5px 0 12px">Indicative fare ₹'+p.fare+' (demo). Choose — nothing changes without your tap. Solo/guarantee terms are to be confirmed and funded before launch.</p>'
   +'<div style="display:grid;gap:11px">'
   +'<button class="btn blue" onclick="extendWaitFree()">⏳ Wait 10 more min — free, fare stays ₹'+p.fare+'</button>'
   +'<button class="btn" onclick="acceptSoloTopup()">🚕 Go solo — ₹'+p.fare+' + capped top-up ₹'+soloTopupCap(p)+' = ₹'+soloPayTotal(p)+' total</button>'
   +'<button class="btn ghost" onclick="cancelPoolNotFormed()">🧾 Cancel — full refund to source, ₹0 fee</button></div>'
   +'<p class="step-sub" style="font-size:12.5px;margin:11px 0 0">Driver solo payout capped at ₹'+driverSoloPayout()+' ('+c.name+'), an approved guarantee would cover ₹'+guaranteePays(p)+' — system-dispatched solo only.</p></div>';
 }else{
  body+=lockCard(p);
  body+='<button class="link-btn" style="color:var(--muted)" onclick="simulateDeadline()">Simulate: deadline reached, no pool forms →</button>';
 }
 var foot='<div class="action-bar"><button class="btn'+(stage===2?'':' ghost')+'" id="poolWaitCta" aria-disabled="'+(stage!==2)+'" onclick="'+(stage===2?'poolWaitDone()':stage===3?"toast('Pick an option above to continue')":"toast('Still matching — co-passengers are joining (demo)')")+'">'
  +(stage===3?'Pick an option above ↑':stage>=2?'Matched — find my driver →':'Searching for co-passengers…')+'</button>'
  +'<button class="link-btn cancel-link" onclick="openChangeCancel(\'poolwait\')">Change / cancel booking</button></div>';
 return stepShell('poolwait','Your pool is forming',
  'Demo simulation — co-passengers join, then a driver is assigned.',body,foot,false);
}
function startPoolWait(){
 S.poolWaitStage=0;S.poolWaitSecs=Math.max(60,S.wait*12);
 if(poolWaitTimer)clearInterval(poolWaitTimer);
 poolWaitTimer=setInterval(function(){
  if(S.screen!=='poolwait')return;
  if(S.poolWaitSecs>0&&S.poolWaitStage<2)S.poolWaitSecs--;
  var el=$('poolWaitClock');if(el)el.textContent=mmss(S.poolWaitSecs);
 },1000);
 later(function(){if(S.screen==='poolwait'&&S.poolWaitStage<1){S.poolWaitStage=1;render();toast('👥 A co-passenger just joined your pool');}},3800);
 later(function(){if(S.screen==='poolwait'&&S.poolWaitStage<2){S.poolWaitStage=2;render();toast('✓ Pool full — tap to find your driver');}},6000);
}
function stopPoolWait(){if(poolWaitTimer){clearInterval(poolWaitTimer);poolWaitTimer=null;}}
function poolWaitDone(){stopPoolWait();S.screen='dispatch';render();startDispatch();}

/* ---------- STEP 5c · driver arriving / meet driver ---------- */
var arrivingTimer=null;
function goArriving(){
 S.imHere=false;S.driverArrived=false;S.driverEtaSecs=60;S.screen='arriving';render();
 if(arrivingTimer)clearInterval(arrivingTimer);
 arrivingTimer=setInterval(function(){
  if(S.screen!=='arriving')return;
  if(S.driverEtaSecs>0)S.driverEtaSecs-=12;
  var el=$('driverEtaClock');if(el)el.textContent=S.driverArrived?'Arrived':mmss(S.driverEtaSecs);
 },1000);
 later(function(){
  if(S.screen==='arriving'&&!S.driverArrived){S.driverArrived=true;S.driverEtaSecs=0;render();
   toast('🚕 '+DRIVER.name.split(' ')[0]+' has reached '+pillar());}
 },5200);
}
function scrArriving(){
 var p=S.pool||poolsFor()[0],c=corridor(),f=S.flight||FLIGHTS[0];
 var body=statusStrip((S.imHere&&S.driverArrived)?4:3)+routeStrip(AP()+' · '+meetPoint(),esc(dropLabel()),S.driverArrived?'Driver is at the meet point':'Driver heading to the meet point')
  +'<div class="ccard" style="border:2px solid var(--orange);text-align:center;padding:22px 20px">'
  +'<span class="badge '+(S.driverArrived?'b-green':'b-orange')+'">'+(S.driverArrived?'✓ DRIVER AT MEET POINT':'🚕 DRIVER ON THE WAY')+'</span>'
  +'<div class="count-big" id="driverEtaClock" style="margin:14px 0 4px">'+(S.driverArrived?'Arrived':mmss(S.driverEtaSecs))+'</div>'
  +'<div class="step-sub">'+DRIVER.name+' · '+DRIVER.car.split(' (')[0]+' · <span class="plate">'+DRIVER.plate+'</span><br>heading to <b>'+meetPoint()+'</b></div>'
  +'<div class="grid2" style="margin-top:16px">'
  +'<button class="btn green" style="min-height:50px" onclick="callDriver()">📞 Call</button>'
  +'<button class="btn ghost" style="min-height:50px" onclick="messageDriver()">💬 Message</button></div></div>';
 body+='<div class="ccard"><b style="font-size:16px">Meet your pool at '+pillar()+'</b>'
  +p.people.map(function(x,i){
    return '<div class="mini-row">'+avatar(x.name,x.color,1)
     +'<span class="grow" style="font-size:14.5px">'+esc(x.name)+'<div class="sub" style="font-size:12.5px">'+x.flight+' · '+x.bags+' bag'+(x.bags===1?'':'s')+'</div></span>'
     +(S.checkedIn[i]?'<span class="badge b-green">✓ At meet point</span>'
       :'<button class="btn sm ghost" style="min-height:44px" onclick="checkIn('+i+')">Check in</button>')+'</div>';}).join('')
  +'<div class="mini-row">'+avatar(S.name||'You','#FF7A1A',1)
  +'<span class="grow" style="font-size:14.5px">'+esc(S.name||'You')+' (you)<div class="sub" style="font-size:12.5px">Drop: '+esc(dropLabel())+'</div></span>'
  +(S.imHere?'<span class="badge b-green">✓ I\'m here</span>':'<span class="badge b-amber">On your way</span>')+'</div></div>';
 body+='<div class="ccard" style="padding:17px 20px"><div class="row between"><span style="font-weight:700">OTP to start<br><span class="sub" style="font-size:12.5px">Share only after boarding · '+AP()+' → '+c.name+'</span></span>'
  +'<span class="otp-code">'+DRIVER.otp+'</span></div></div>';
 var ns=LK().noshow;
 body+='<div class="ccard"><b style="font-size:15.5px">👥 Co-passenger no-show — evidence first</b>'
  +'<p class="step-sub" style="font-size:12.5px;margin:5px 0 10px">5-minute grace at '+pillar()+'. Fee capped at <b>₹'+noshowFee(p)+'</b> (₹100 or 50% of ₹'+p.fare+', whichever is lower); <b>₹'+noshowRefund(p)+'</b> refunded to source. Same rule protects you. No proof = no fee.</p>'
  +[['grace','⏱️ 5-minute grace elapsed'],['otp','🔢 OTP attempt logged'],['gps','📍 GPS geofence at meet point'],['call','📞 Call log (masked, in-app)']].map(function(r){
     return '<button class="pick-row" style="min-height:52px;margin-bottom:8px" onclick="noshowStep(\''+r[0]+'\')">'
      +'<span class="grow"><b>'+r[1]+'</b></span><span class="badge '+(ns[r[0]]?'b-green':'b-amber')+'">'
      +(ns[r[0]]?'✓ Done':'Simulate')+'</span></button>';}).join('')
  +(ns.done?'<span class="badge b-green">✓ No-show confirmed — fee ₹'+noshowFee(p)+', refund ₹'+noshowRefund(p)+' to source</span>'
    :'<button class="btn ghost" aria-disabled="'+!noshowReady()+'" onclick="'+(noshowReady()?'confirmNoShow()':"toast('No-show fee stays locked until all 4 proofs are done')")+'">'
     +(noshowReady()?'Confirm no-show · leave without them':'Fee locked until all 4 proofs ✓')+'</button>')
  +'</div>';
 var ready=S.imHere&&S.driverArrived;
 var foot='<div class="action-bar">'
  +(!S.imHere
    ?'<button class="btn" onclick="imHereNow()">📍 I\'m here at '+pillar()+'</button>'
    :ready
      ?'<button class="btn" onclick="startTrip()">Share OTP &amp; start trip →</button>'
      :'<button class="btn ghost" disabled aria-disabled="true">✓ You are here — driver approaching, ETA '+(S.driverArrived?'now':mmss(S.driverEtaSecs))+'</button>')
  +'<button class="link-btn cancel-link" onclick="openChangeCancel(\'arriving\')">Change / cancel booking</button></div>';
 return stepShell('arriving','Meet your driver',
  ready?'Both at '+pillar()+' — check plate, share OTP.'
   :S.driverArrived?'Driver at '+meetPoint()+' — tap “I\'m here”.'
   :S.imHere?'Checked in — your driver is approaching.'
   :'Head to '+meetPoint()+', check the plate.',body,foot,false);
}
function imHereNow(){S.imHere=true;render();toast('✓ Demo GPS check at '+pillar()+' — simulated, no live location is sent');}

/* ---------- change / cancel with policy ---------- */
function cancelFeeFor(ctx){
 if(ctx==='tracking')return 100;
 if(ctx==='driver'||ctx==='arriving')return 50;
 return 0;
}
function openChangeCancel(ctx){
 var fee=cancelFeeFor(ctx),p=S.pool;
 var policy='<div class="ccard flat" style="background:var(--pale);border-color:transparent;margin:14px 0">'
  +'<b style="font-size:15px">Cancellation policy</b>'
  +'<div class="policy-row"><span>Before driver is assigned</span><b style="color:var(--green)">Free</b></div>'
  +'<div class="policy-row"><span>After driver assigned / arriving</span><b>₹50</b></div>'
  +'<div class="policy-row"><span>After trip starts (end early)</span><b>₹100 + distance covered</b></div>'
  +'<div class="policy-row"><span>Pool not formed by deadline</span><b style="color:var(--green)">Full refund to source</b></div>'
  +'<div class="policy-row"><span>No-show (5-min grace + OTP/GPS/call proof)</span><b>Max ₹'+noshowFee(p)+' · rest refunded</b></div>'
  +'<div class="policy-row"><span>Your fee if you cancel now</span><b style="color:'+(fee?'#D64545':'var(--green)')+'">'+(fee?'₹'+fee:'Free ✓')+'</b></div>'
  +'<p class="step-sub" style="font-size:12px;margin:8px 0 0">Refunds go to the original payment source only. Repeated late cancels/no-shows = strikes, booking pause + payment hold.</p></div>';
 openSheet('<h2 class="title" style="font-size:23px">Change or cancel</h2>'
  +'<p class="sub">'+(p?'Pool '+p.id+' · ':'')+AP()+' → '+corridor().name+' · '+esc(dropLabel())+'</p>'+policy
  +'<div style="display:grid;gap:13px">'
  +(ctx==='tracking'
    ?'<button class="btn ghost" style="justify-content:flex-start" onclick="closeSheet();openDestChange(\'tracking\')">📍 Change destination — fare diff + all co-rider consent</button>'
    :'<button class="btn ghost" style="justify-content:flex-start" onclick="changeDropFrom(\''+ctx+'\')">📍 Change destination — recalc + re-match before pickup</button>')
  +((ctx==='poolwait'||ctx==='dispatch')?'<div class="row between" style="font-weight:700"><span>⏱️ Max wait</span><span class="chips">'
    +[5,15,30].map(function(w){return '<button class="chip'+(S.wait===w?' on':'')+'" onclick="changeWait('+w+')">'+w+' min</button>';}).join('')+'</span></div>':'')
  +'<button class="btn ghost" style="justify-content:flex-start" onclick="openSupportChat()">💬 Chat with support</button>'
  +'<button class="btn" style="background:#D64545;box-shadow:none" onclick="openCancelReasons(\''+ctx+'\')">'
  +(ctx==='tracking'?'End trip early':'Cancel booking')+(fee?' · fee ₹'+fee:' · free')+'</button>'
  +'<button class="btn ghost" onclick="closeSheet()">Keep my booking</button></div>');
}
function changeWait(w){
 S.wait=w;closeSheet();render();
 toast('Max wait '+w+' min — indicative fare ₹'+lockFare(S.pool)+' (demo)');
}
function changeDropFrom(ctx){closeSheet();LK().destOld={corridor:S.corridor,drop:S.drop,dropAddress:S.dropAddress,dropPlace:S.dropPlace,dropQuery:S.dropQuery,fare:lockFare(S.pool)};S.dropReturn=ctx;go('droppin');}
function openCancelReasons(ctx){
 var fee=cancelFeeFor(ctx);
 var reasons=['Plans changed','Flight delayed / missed','Found another ride','Pool taking too long','Other'];
 openSheet('<h2 class="title" style="font-size:23px">'+(ctx==='tracking'?'End this trip early?':'Cancel this booking?')+'</h2>'
  +'<p class="sub">'+(fee?'A ₹'+fee+' cancellation fee applies at this stage (demo — nothing is charged).':'Free cancellation at this stage — no charge, full fare released.')
  +' Your spot opens for another co-passenger.</p>'
  +'<label class="f">Reason</label><div class="chips">'
  +reasons.map(function(r){return '<button class="chip'+(S.cancelReason===r?' on':'')+'" onclick="S.cancelReason=\''+r+'\';openCancelReasons(\''+ctx+'\')">'+r+'</button>';}).join('')
  +'</div><div style="display:grid;gap:13px;margin-top:20px">'
  +'<button class="btn" style="background:#D64545;box-shadow:none" onclick="confirmCancelBooking(\''+ctx+'\')">Yes, '+(ctx==='tracking'?'end trip':'cancel booking')+(fee?' · ₹'+fee:'')+'</button>'
  +'<button class="btn ghost" onclick="closeSheet()">Keep my booking</button></div>');
}
function confirmCancelBooking(ctx){
 closeSheet();stopPoolWait();stopTripSim();clearTimers();
 if(arrivingTimer){clearInterval(arrivingTimer);arrivingTimer=null;}
 S.cancelFee=cancelFeeFor(ctx);S.cancelStage=ctx;
 LK().cancels++;if(S.cancelFee>0)LK().lateCancels++;
 if(LK().lateCancels>=3)LK().strikes=Math.max(LK().strikes,2);
 if(!S.cancelReason)S.cancelReason='Plans changed';
 S.pool=null;S.rideStep=0;S.tripProgress=0;S.completed=false;S.tripRecorded=false;S.tripPaused=false;S.tripDropped={};S.tripHoldTicks=0;S.tripFinished=false;S.imHere=false;S.driverArrived=false;
 S.screen='cancelled';render();
}
function scrCancelled(){
 var body='<div class="ccard grow-card" style="text-align:center;justify-content:center;padding:28px 22px">'
  +'<div style="font-size:52px">🧾</div><b style="font-size:20px">Booking cancelled</b>'
  +'<p class="step-sub" style="margin:8px 0 0">'+AP()+' → '+corridor().name+' · '+esc(dropLabel())+'<br>Reason: '+esc(S.cancelReason)+'</p>'
  +'<div class="kv3" style="margin-top:18px;width:100%">'
  +'<div class="box"><div class="v" style="color:'+(S.cancelFee?'#D64545':'var(--green)')+'">'+(S.cancelFee?'₹'+S.cancelFee:'₹0')+'</div><div class="k">Cancel fee</div></div>'
  +'<div class="box"><div class="v" style="color:var(--green)">Full</div><div class="k">Fare released</div></div>'
  +'<div class="box"><div class="v">Demo</div><div class="k">Nothing charged</div></div></div>'
  +'<p class="step-sub" style="margin-top:14px;font-size:13px">Free before a driver is assigned · ₹50 after assignment · ₹100 + distance after trip start. Refund/hold release goes to your original payment source only — never cash or off-app. '+(LK().lateCancels>=3?'⚠️ Strike: booking pause + payment hold after repeated late cancels. Appeal within 7 days.':'')+'</p></div>';
 var foot='<button class="btn" onclick="goPools()">Find another pool →</button>'
  +'<button class="btn ghost" style="min-height:48px" onclick="goTab(\'trips\')">View my trips</button>';
 return stepShell('cancelled','Cancelled — no surprises',
  'Your co-passengers were notified and your spot was released.',body,foot,false);
}

/* ---------- support chat (during live trip & anytime) ---------- */
function seedSupport(){
 if(!S.supportMsgs.length)S.supportMsgs=[{who:'them',name:'Poolish Support',txt:'Hi '+(S.name?S.name.split(' ')[0]:'there')+' 👋 Demo support chat — no real support agent is connected and nothing is sent. How can the demo help?'}];
}
function openSupportChat(){
 seedSupport();S.supportOpen=true;
 var p=S.pool;
 openSheet('<div class="row between"><div><div class="eyebrow">Support chat'+(S.screen==='tracking'?' · live trip':'')+'</div>'
  +'<h2 class="title" style="font-size:23px;margin:2px 0 0">We are here 💬</h2></div>'
  +'<button class="icon-btn" aria-label="Close support chat" onclick="closeSheet()">✕</button></div>'
  +(p?'<div class="sub" style="font-size:13px;margin-top:6px">Pool '+p.id+' · '+AP()+' → '+corridor().name+' · '+DRIVER.plate+(S.screen==='tracking'?' · ETA '+tripEtaMins()+' min':'')+'</div>':'')
  +'<div class="chat-box" id="supportChatBox" style="margin-top:14px">'
  +S.supportMsgs.map(function(m){return '<div class="chat-msg '+m.who+'"><span class="who">'+esc(m.name)+'</span>'+esc(m.txt)+'</div>';}).join('')
  +'</div><div class="chips" style="margin-top:12px">'
  +['Driver took a wrong route','I left something in the cab','Fare looks wrong','Co-passenger issue'].map(function(q){
     return '<button class="chip" onclick="sendSupport(\''+q+'\')">'+q+'</button>';}).join('')
  +'</div><div class="row" style="margin-top:13px"><input type="text" id="supportInput" class="grow" placeholder="Type your message…" '
  +'onkeydown="if(event.key===\'Enter\')sendSupport()">'
  +'<button class="btn sm" style="min-height:52px" onclick="sendSupport()">Send</button></div>'
  +'<p class="sub" style="font-size:12px;margin:10px 0 0">Demo chat — replies are simulated. For emergencies use SOS / 112.</p>');
 var box=$('supportChatBox');if(box)box.scrollTop=box.scrollHeight;
}
function sendSupport(preset){
 var input=$('supportInput');
 var txt=(preset||(input?input.value:'')||'').trim();
 if(!txt){toast('Type a message first');return;}
 seedSupport();
 S.supportMsgs.push({who:'me',name:'You',txt:txt});
 openSupportChat();
 var low=txt.toLowerCase(),reply;
 if(low.indexOf('left')>-1||low.indexOf('lost')>-1)reply='Sorry to hear that — I have messaged '+DRIVER.name.split(' ')[0]+' ('+DRIVER.plate+') to check the cab at drop-off and keep the item safe. You will get a call within the hour.';
 else if(low.indexOf('fare')>-1||low.indexOf('charge')>-1)reply='Your indicative fare is ~₹'+(S.pool?totalFare(S.pool):fareFor(corridor(),S.wait))+' — split by drop order and distance. Final fare is confirmed at launch. I have attached the breakdown to your receipt for review.';
 else if(low.indexOf('route')>-1||low.indexOf('wrong')>-1)reply='Thanks for flagging — ride-check is watching this trip live. I can see the cab on the corridor route; if it deviates again we will alert you and the driver immediately.';
 else if(low.indexOf('co-passenger')>-1||low.indexOf('passenger')>-1)reply='Noted. Co-passenger PNR + OTP verification is planned at launch (demo only). If you feel unsafe in real life, call 112.';
 else reply='Got it — I am on it. I have your trip details here and will update you in this chat within a few minutes.';
 later(function(){
  S.supportMsgs.push({who:'them',name:'Poolish Support',txt:reply});
  if(S.supportOpen)openSupportChat();else toast('💬 Support replied — open chat to read it');
 },1300);
}


/* ---------- Portal screens (back to About; Apps tab removed 2026-12-31) ---------- */
function portalHead(icon,title,sub){
 return '<div class="portal-head"><button class="back-btn" onclick="goTab(\'about\')" aria-label="Back to About">‹ About</button>'
  +'<div class="grow"><div style="font-size:23px;font-weight:700;line-height:1.15">'+icon+' '+title+'</div>'
  +'<div class="sub" style="font-size:13px">'+sub+'</div></div>'
  +'<span class="badge b-green">● DEMO</span></div>';
}
/* ---------- Driver app ---------- */
function scrDriverApp(){
 var d=S.drv,pay=city().driverPayout,c0=CORRIDORS[0],h=portalHead('🧑‍✈️','Driver app',DRIVER.name+' · Ertiga · '+DRIVER.plate+' · '+cityName());
 var steps=['Login & KYC','Go online','Pickup & OTP','Demo trip','Earnings'];
 h+='<div class="steps">'+steps.map(function(l,i){
   return '<div class="step '+(i<d.step?'done':i===d.step?'now':'')+'"><div class="dot">'+(i<d.step?'✓':i+1)+'</div>'+l+'</div>';}).join('')+'</div>';
 if(d.step===0){
  var docs=[['licence','Driving licence','DL · '+(S.city==='vizag'?'AP-31':'TS-09')+' · valid to 2028'],['rc','Vehicle RC','Ertiga · '+DRIVER.plate],['insurance','Insurance','Comprehensive · renews yearly'],['permit','Airport permit',AP()+' pickup bay access']];
  var all=docs.every(function(x){return d.kyc[x[0]];});
  h+='<div class="card"><b style="font-size:16.5px">Documents &amp; KYC</b>'
   +docs.map(function(x){return '<div class="doc-row"><span style="font-size:21px">'+(d.kyc[x[0]]?'✅':'📄')+'</span>'
     +'<span class="grow">'+x[1]+'<div class="sub" style="font-size:12.5px">'+x[2]+'</div></span>'
     +(d.kyc[x[0]]?'<span class="badge b-green">Verified</span>'
       :'<button class="btn sm blue" onclick="drvVerify(\''+x[0]+'\')">Verify</button>')+'</div>';}).join('')
   +'<p class="sub" style="margin:12px 0 0">Background check ✓ · bank account for payouts ✓ · ★ 4.9 rating</p></div>'
   +driverExtra(0)
   +'<button class="btn" '+(all?'':'disabled')+' onclick="S.drv.step=1;render()">'+(all?'KYC complete — go to driver home →':'Verify all documents to continue')+'</button>';
 }else if(d.step===1){
  h+='<div class="card"><div class="row between"><div><b style="font-size:17px">'+(d.online?'🟢 You are online':'⚪ You are offline')+'</b>'
   +'<div class="sub" style="font-size:13px">'+AP()+' airport zone · '+cityName()+' · pool trips only</div></div>'
   +'<button class="switch'+(d.online?' on':'')+'" role="switch" aria-checked="'+d.online+'" aria-label="Go online" onclick="S.drv.online=!S.drv.online;render();toast(S.drv.online?\'Online — pool requests will appear here\':\'Offline — no new requests\')"></button></div>'
   +'<div class="kv3" style="margin-top:16px"><div class="box"><div class="v" style="color:var(--green)">₹'+d.earnings.toLocaleString('en-IN')+'</div><div class="k">Today</div></div>'
   +'<div class="box"><div class="v">'+d.tripsDone+'</div><div class="k">Trips today</div></div>'
   +'<div class="box"><div class="v" style="color:var(--amber)">★ 4.9</div><div class="k">Rating</div></div></div></div>';
  h+=driverExtra(1);
  h+='<div class="card" style="border:2px solid var(--orange)"><div class="row between"><span class="badge b-orange">🚕 NEW POOL REQUEST</span><span class="badge b-amber">⏱ 20s</span></div>'
   +'<div style="font-weight:700;font-size:18px;margin-top:11px">'+AP()+' '+pillar()+' → '+c0.name+'</div>'
   +'<div class="sub">3 demo riders · 4 bags · drops: '+c0.drops.join(', ')+' · '+c0.km+'</div>'
   +'<div class="row between" style="margin-top:12px"><span class="sub">Your payout</span><b class="price" style="font-size:21px">₹'+pay.toLocaleString('en-IN')+'</b></div>'
   +'<div class="grid2" style="margin-top:13px"><button class="btn ghost" onclick="toast(\'Request declined — next pool will be offered\')">Decline</button>'
   +'<button class="btn green" '+(d.online?'':'disabled')+' onclick="drvAccept()">'+(d.online?'Accept pool ✓':'Go online to accept')+'</button></div></div>';
 }else if(d.step===2){
  h+='<div class="card"><b style="font-size:16.5px">🧭 Navigate to pickup</b>'
   +'<div class="map-info" style="margin-top:11px">📍 <b>'+AP()+' · '+meetPoint()+'</b> · 6 min via airport bay road'
   +'<div class="sub" style="font-size:13px">Pool PL-'+c0.id.toUpperCase().slice(0,3)+'-482 · 3 riders waiting · exact drops pinned in order</div></div>'
   +[PEOPLE[0],PEOPLE[1]].map(function(x){return '<div class="mini-row">'+avatar(x.name,x.color,1)
     +'<span class="grow">'+esc(x.name)+'<div class="sub" style="font-size:12.5px">'+x.flight+' · '+x.bags+' bag'+(x.bags===1?'':'s')+' · ★ '+x.rating+'</div></span>'
     +'<span class="badge b-green">✓ At meet point</span></div>';}).join('')
   +'<div class="mini-row">'+avatar(S.name||'Rohith Yadav','#FF7A1A',1)
   +'<span class="grow">'+esc(S.name||'Rohith Yadav')+'<div class="sub" style="font-size:12.5px">Drop: '+esc(dropLabel())+'</div></span>'
   +'<span class="badge b-amber">Boarding</span></div></div>';
  h+='<div class="card"><label class="f" style="margin-top:0" for="drvOtp">Enter rider OTP to start</label>'
   +'<input type="tel" id="drvOtp" maxlength="4" inputmode="numeric" placeholder="4-digit OTP" value="'+esc(d.otp)+'" '
   +'style="text-align:center;font-size:24px;letter-spacing:.35em" oninput="S.drv.otp=this.value.replace(/[^0-9]/g,chr(39)+chr(39))">'
   +'<p class="sub" style="margin:10px 0 0">💡 Demo OTP is <b style="color:var(--orange)">4821</b> — same OTP the rider sees.</p></div>'
   +'<button class="btn" onclick="drvStartTrip()">Verify OTP &amp; start trip →</button>';
  h=h.replace("chr(39)+chr(39)","''");
 }else if(d.step===3){
  h+='<div class="card" style="text-align:center;padding:24px 20px"><span class="badge b-green">● LIVE TRIP</span>'
   +'<div style="font-size:44px;margin:12px 0 2px">🚕</div><b style="font-size:18px">'+AP()+' → '+c0.name+'</b>'
   +'<div class="sub">Drops: '+c0.drops.join(' · ')+'</div>'
   +'<div class="bar" style="margin:18px 4px 8px"><i style="width:'+d.progress+'%"></i></div>'
   +'<div class="sub"><b>'+d.progress+'%</b> · ETA '+Math.max(0,Math.ceil((100-d.progress)*0.55))+' min · riders can see you live</div></div>'
   +(d.progress<100?'<button class="btn blue" onclick="S.drv.progress=Math.min(100,S.drv.progress+34);render()">⏩ Simulate driving</button>'
     :'<button class="btn green" onclick="drvComplete()">🏁 Complete trip &amp; collect payout</button>')
   +'<button class="btn ghost" style="margin-top:12px" onclick="toast(\'Demo: rider notified — arriving soon\')">📍 Notify riders: arriving soon</button>';
 }else{
  h+='<div class="card" style="text-align:center;padding:24px 20px"><div style="font-size:44px">🎉</div>'
   +'<b style="font-size:19px">Trip complete · +₹'+pay.toLocaleString('en-IN')+'</b><div class="sub">Pool PL-'+c0.id.toUpperCase().slice(0,3)+'-482 · riders rated you ★ 5</div>'
   +'<div class="kv3" style="margin-top:16px"><div class="box"><div class="v" style="color:var(--green)">₹'+d.earnings.toLocaleString('en-IN')+'</div><div class="k">Today</div></div>'
   +'<div class="box"><div class="v">'+d.tripsDone+'</div><div class="k">Trips</div></div>'
   +'<div class="box"><div class="v" style="color:var(--amber)">★ 4.9</div><div class="k">Rating</div></div></div></div>'
   +'<div class="card"><b style="font-size:16px">💸 Payouts</b>'
   +'<div class="policy-row"><span>Today\'s earnings</span><b>₹'+d.earnings.toLocaleString('en-IN')+'</b></div>'
   +'<div class="policy-row"><span>Weekly payout (Mon)</span><b>₹11,240</b></div>'
   +'<div class="policy-row"><span>Peak-hour bonus earned</span><b style="color:var(--green)">+₹300</b></div></div>'
   +driverExtra(4)
   +'<button class="btn" onclick="S.drv.step=1;S.drv.progress=0;S.drv.otp=chr(39)+chr(39);render()">Next pool request →</button>'
   +'<button class="btn ghost" style="margin-top:12px" onclick="S.drv.online=false;S.drv.step=1;render();toast(\'You are offline. Earnings stay safe.\')">Go offline</button>';
  h=h.replace("chr(39)+chr(39)","''");
 }
 return h;
}
function drvVerify(k){S.drv.kyc[k]=true;render();toast('✓ Document verified (demo)');}
function drvAccept(){S.drv.accepted=true;S.drv.step=2;render();toast('✓ Pool accepted — navigate to '+pillar());}
function drvStartTrip(){
 if(S.drv.otp!=='4821'){toast('Wrong OTP — demo OTP is 4821');return;}
 S.drv.step=3;S.drv.progress=8;render();toast('🚕 Trip started — riders see trip tracking (planned at launch)');
}
function drvComplete(){
 var pay=city().driverPayout;
 S.drv.earnings+=pay;S.drv.tripsDone+=1;S.drv.step=4;render();
 toast('🏁 +₹'+pay.toLocaleString('en-IN')+' added to today\'s earnings');
}

/* ---------- Admin / Ops dashboard ---------- */
function scrAdmin(){
 var a=S.adm,h=portalHead('🛰️','Admin / Ops','Live control room · '+cityName()+' '+AP()+' · metros coming soon');
 h+='<div class="kv3"><div class="box"><div class="v">'+S.poolsToday+'</div><div class="k">Pools today</div></div>'
  +'<div class="box"><div class="v" style="color:var(--green)">'+a.driversOnline+'</div><div class="k">Drivers online</div></div>'
  +'<div class="box"><div class="v" style="color:var(--orange)">₹18.4k</div><div class="k">GMV today</div></div></div>';
 h+='<div class="card" style="margin-top:18px"><div class="row between"><b style="font-size:16.5px">🗺️ Live pools</b><span class="pulse"></span></div>'
  +CORRIDORS.slice(0,4).map(function(c,i){return ['PL-'+c.id.toUpperCase().slice(0,3)+'-'+(482+i*35),AP()+' → '+c.name,
     ['Live · ETA 24 min','Forming · 2/3 riders','Driver arriving '+pillar(),'Live · ETA 41 min'][i],
     ['b-green','b-amber','b-blue','b-green'][i]];})
   .map(function(r){return '<div class="mini-row"><span class="grow"><b>'+r[0]+'</b><div class="sub" style="font-size:12.5px">'+r[1]+'</div></span><span class="badge '+r[3]+'">'+r[2]+'</span></div>';}).join('')
  +'<div class="row between" style="margin-top:12px"><span style="font-weight:700">Drivers online</span>'
  +'<span class="stepper"><button aria-label="Fewer drivers" onclick="S.adm.driversOnline=Math.max(0,S.adm.driversOnline-1);render()">−</button><b>'+a.driversOnline+'</b>'
  +'<button aria-label="More drivers" onclick="S.adm.driversOnline++;render()">+</button></span></div></div>';
 h+='<div class="card"><b style="font-size:16.5px">💹 Pricing control (demo · policy TBC)</b>'
  +'<label class="f" for="surgeRange">Peak adjustment — <span style="color:var(--orange)">+'+a.surge+'%</span></label>'
  +'<input type="range" id="surgeRange" aria-label="Peak surge adjustment percent" min="0" max="30" step="5" value="'+a.surge+'" oninput="S.adm.surge=+this.value;render()">'
  +'<p class="sub" style="margin:6px 0 0">Example '+CORRIDORS[0].name+' pool fare: <b class="price">₹'+Math.round(CORRIDORS[0].fare*(1+a.surge/100))+'</b> '
  +'(base ₹'+CORRIDORS[0].fare+'). Riders already booked keep their quoted indicative fare.</p></div>';
 h+='<div class="card"><b style="font-size:16.5px">🧾 Disputes &amp; refunds</b>'
  +a.disputes.map(function(x,i){return '<div class="mini-row"><span class="grow"><b>'+x.id+'</b><div class="sub" style="font-size:12.5px">'+x.txt+'</div></span>'
    +(x.done?'<span class="badge b-green">✓ Resolved</span>'
      :'<button class="btn sm blue" onclick="S.adm.disputes['+i+'].done=true;render();toast(\''+x.id+' resolved — rider notified\')">Resolve</button>')+'</div>';}).join('')+'</div>';
 h+='<div class="card" style="border:2px solid #D64545"><div class="row between"><b style="font-size:16.5px">🆘 SOS alerts</b>'
  +(a.sosAck?'<span class="badge b-green">✓ Acknowledged</span>':'<span class="badge" style="background:#FDECEC;color:#D64545">1 ACTIVE</span>')+'</div>'
  +'<p class="sub" style="margin:8px 0 13px">Pool PL-'+CORRIDORS[1].id.toUpperCase().slice(0,3)+'-517 · rider pressed SOS 2 min ago · cab stationary near '+CORRIDORS[1].drops[0]+'. Support is on chat.</p>'
  +(a.sosAck?'<div class="badge b-green" style="padding:10px 15px">Ops + support handling it together</div>'
    :'<button class="btn sos-btn" onclick="S.adm.sosAck=true;render();toast(\'SOS acknowledged — support & ops notified\')">Acknowledge &amp; join response</button>')+'</div>';
 h+=adminExtra();
 return h;
}

/* ---------- Airport partner (permission pending) portal ---------- */
function scrPartner(){
 var h=portalHead('🛬','Airport partner (permission pending)','Arriving demand by flight · '+AP()+' '+cityName());
 var list=FLIGHTS;
 var total=list.reduce(function(x,f){return x+f.looking;},0);
 h+='<div class="card" style="display:grid;gap:13px">'+cityPicker()+'</div>';
 h+='<div class="kv3"><div class="box"><div class="v">'+total+'</div><div class="k">Looking now (demo)</div></div>'
  +'<div class="box"><div class="v" style="color:var(--green)">'+Math.ceil(total/3)+'</div><div class="k">Pools needed</div></div>'
  +'<div class="box"><div class="v" style="color:var(--orange)">82%</div><div class="k">Pool fill rate</div></div></div>';
 h+='<div class="card" style="margin-top:18px"><b style="font-size:16.5px">✈️ Demand by arriving flight</b>'
  +list.map(function(f){return '<div class="bar-row"><span>'+f.no+'<div class="sub" style="font-size:11.5px">'+f.time+' · '+f.status+'</div></span>'
    +'<span class="bar"><i style="width:'+Math.min(100,f.looking*7)+'%"></i></span><b>'+f.looking+'</b></div>';}).join('')
  +'<p class="sub" style="margin:10px 0 0">Passengers looking for a pool per flight, live. Airlines can push a Poolish link with the landing SMS; the airport sees bay demand before the rush.</p></div>';
 h+='<div class="card"><b style="font-size:16.5px">📍 Bay capacity</b>'
  +'<div class="policy-row"><span>'+pillar()+' designated pickup point (TBC)</span><b>6 cabs staged</b></div>'
  +'<div class="policy-row"><span>Peak window</span><b>Next 75 min</b></div>'
  +'<div class="policy-row"><span>Partner revenue share (demo)</span><b style="color:var(--green)">₹2,140 today</b></div>'
  +'<button class="btn blue" style="margin-top:14px" onclick="toast(\'Demand alert set for \'+AP()+\' peaks (demo)\')">🔔 Alert me at peak demand</button></div>';
 return h;
}

/* ---------- Corporate / Fleet portal ---------- */
function scrFleet(){
 var h=portalHead('🚐','Corporate / Fleet','SkyCab Fleet · vendor account');
 h+='<div class="kv3"><div class="box"><div class="v">'+S.fleet.drivers.length+'</div><div class="k">Drivers</div></div>'
  +'<div class="box"><div class="v" style="color:var(--green)">78%</div><div class="k">Utilisation</div></div>'
  +'<div class="box"><div class="v" style="color:var(--orange)">₹24.6k</div><div class="k">Payout due</div></div></div>';
 h+='<div class="card" style="margin-top:18px"><b style="font-size:16.5px">🧑‍✈️ Drivers &amp; cars</b>'
  +S.fleet.drivers.map(function(d){return '<div class="mini-row">'+avatar(d.name,'#1E88E5',1)
    +'<span class="grow">'+esc(d.name)+'<div class="sub" style="font-size:12.5px">'+esc(d.car)+' · '+esc(d.plate)+' · docs: '+esc(d.docs)+'</div></span>'
    +'<span class="badge '+(d.status==='On trip'?'b-green':d.status==='Online'?'b-blue':'b-grey')+'">'+d.status+'</span></div>';}).join('')+'</div>';
 h+='<div class="card"><b style="font-size:16.5px">➕ Add a driver</b>'
  +'<label class="f" for="fleetName">Driver name</label><input type="text" id="fleetName" placeholder="e.g. Anita Desai">'
  +'<label class="f" for="fleetPlate">Car plate</label><input type="text" id="fleetPlate" placeholder="AP-31-PL-0000" style="text-transform:uppercase">'
  +'<button class="btn" style="margin-top:16px" onclick="fleetAdd()">Add driver &amp; start KYC →</button></div>';
 h+='<div class="card"><b style="font-size:16.5px">💸 Fleet payouts</b>'
  +'<div class="policy-row"><span>This week</span><b>₹24,610</b></div>'
  +'<div class="policy-row"><span>Last week (paid)</span><b style="color:var(--green)">₹22,980 ✓</b></div>'
  +'<div class="policy-row"><span>Compliance</span><b style="color:#B97A06">1 insurance expiring</b></div></div>';
 return h;
}
function fleetAdd(){
 var name=($('fleetName').value||'').trim(),plate=($('fleetPlate').value||'').trim().toUpperCase();
 if(!name||plate.length<6){toast('Add the driver name and a valid plate');return;}
 S.fleet.drivers.push({name:name,car:'Ertiga',plate:plate,status:'Offline',docs:'KYC pending'});
 render();toast('✓ '+name+' added — KYC invite sent (demo)');
}

/* ---------- Public website ---------- */
function scrWebsite(){
 var h=portalHead('🌐','poolish.in','Public website · what new riders see');
 h+='<div class="card" style="background:linear-gradient(135deg,#102A43,#1E88E5);color:#fff;border:none;text-align:center;padding:30px 22px">'
  +'<div style="font-size:38px">✈️🚕</div><div style="font-size:27px;font-weight:700;line-height:1.2;margin:10px 0 6px">Land. Match. Go.</div>'
  +'<p style="opacity:.88;font-weight:700;margin:0">Share a cab from '+cityName()+' Airport ('+AP()+') with co-passengers matched by arrival-ready time + corridor. Vizag &amp; Hyderabad first (pilot, not yet live) — Mumbai, Delhi, Bengaluru, Chennai, Kolkata, Pune &amp; Ahmedabad coming soon. Indicative fares shown upfront · final fare confirmed at launch.</p>'
  +'<button class="btn" style="margin-top:18px" onclick="goTab(\'find\')">Try the rider app →</button>'
  +'<button class="btn ghost" style="margin-top:11px" onclick="go(\'driverapp\')">Drive with Poolish</button></div>';
 h+='<div class="card"><b style="font-size:16.5px">💸 Corridor pricing from '+AP()+' · '+cityName()+'</b>'
  +CORRIDORS.map(function(c){return '<div class="policy-row"><span>📍 '+c.name+' <span class="sub" style="font-size:12px">'+c.km+'</span></span>'
    +'<span><span class="price">₹'+c.fare+'</span> <span class="strike" style="font-size:12.5px">₹'+c.solo+' solo</span></span></div>';}).join('')+'</div>';
 h+='<div class="card"><b style="font-size:16.5px">How it works</b>'
  +[['✈️','Enter your flight','Login, verify your boarding pass.'],['👥','Join a verified pool','Same corridor, exact drop pin, bags counted.'],['🚕','Meet, OTP, live trip','Meet-point pickup, share live location, SOS.'],['🧾','Pay after, receipt saved','UPI/card, rating, tip and invoice in Trips.']]
   .map(function(r){return '<div class="menu-row"><span class="ic">'+r[0]+'</span><span class="grow"><b>'+r[1]+'</b><div class="sub" style="font-size:13px">'+r[2]+'</div></span></div>';}).join('')+'</div>';
 h+=whyCard(true);
 h+='<div class="card"><b style="font-size:16.5px">Frequently asked</b>'
  +[['What if my flight is delayed?','Your pool window shifts with actual landing time; indicative fare shown (demo).'],
    ['Is it safe?','PNR + OTP checks, women-only pools, Safety Shield, SOS and sharing are planned at launch — not live yet.'],
    ['Where do we meet?','Inside arrivals at '+meetPoint()+'.']]
   .map(function(f){return '<details><summary>'+f[0]+'</summary><p>'+f[1]+'</p></details>';}).join('')
  +'<button class="btn blue" style="margin-top:14px" onclick="goTab(\'about\')">Full FAQ &amp; savings calculator →</button></div>';
 return h;
}

/* ---------- Support console ---------- */
function scrSupportConsole(){
 var open=S.sup.tickets.filter(function(x){return !x.done;}).length;
 var h=portalHead('🎧','Support console','Rider care · demo queue');
 h+='<div class="kv3"><div class="box"><div class="v">'+open+'</div><div class="k">Open tickets</div></div>'
  +'<div class="box"><div class="v" style="color:var(--green)">4 min</div><div class="k">Avg first reply</div></div>'
  +'<div class="box"><div class="v" style="color:#D64545">'+(S.sup.sosAck?0:1)+'</div><div class="k">Active SOS</div></div></div>';
 h+='<div class="card" style="margin-top:18px"><b style="font-size:16.5px">🎫 Ticket queue</b>'
  +S.sup.tickets.map(function(x,i){
    return '<div class="mini-row"><span class="grow"><b>'+x.id+'</b> <span class="badge '+(x.pri==='High'?'b-pink':x.pri==='Medium'?'b-amber':'b-grey')+'">'+x.pri+'</span>'
     +'<div class="sub" style="font-size:12.5px">'+esc(x.txt)+' · '+esc(x.who)+'</div></span>'
     +(x.done?'<span class="badge b-green">✓ Resolved</span>'
       :'<span style="display:grid;gap:7px"><button class="btn sm ghost" style="min-height:44px" onclick="supAssign('+i+')">Assign to me</button>'
        +'<button class="btn sm blue" style="min-height:44px" onclick="supResolve('+i+')">Resolve</button></span>')+'</div>';}).join('')+'</div>';
 h+='<div class="card" style="border:2px solid #D64545"><div class="row between"><b style="font-size:16.5px">🆘 SOS · Pool PL-'+CORRIDORS[1].id.toUpperCase().slice(0,3)+'-517</b>'
  +(S.sup.sosAck?'<span class="badge b-green">✓ Handling</span>':'<span class="badge" style="background:#FDECEC;color:#D64545">ACTIVE</span>')+'</div>'
  +'<p class="sub" style="margin:8px 0 13px">Rider pressed SOS near '+CORRIDORS[1].drops[0]+'. Live location, driver and co-passengers attached. Ops already notified.</p>'
  +(S.sup.sosAck?'<button class="btn green" onclick="openSupportChat()">💬 Open rider chat</button>'
    :'<button class="btn sos-btn" onclick="S.sup.sosAck=true;S.adm.sosAck=true;render();toast(\'SOS picked up — calling rider now (demo)\')">Pick up SOS &amp; call rider</button>')+'</div>';
 h+='<div class="card"><b style="font-size:16.5px">🧳 Lost &amp; found</b>'
  +'<div class="policy-row"><span>Black backpack · Ertiga 4821</span><b>Driver confirmed</b></div>'
  +'<div class="policy-row"><span>Phone charger · Innova 5170</span><b>At '+AP()+' arrivals desk</b></div>'
  +'<button class="btn ghost" style="margin-top:13px" onclick="toast(\'Canned reply sent: item is safe, pickup arranged (demo)\')">Send “item found” reply</button></div>';
 return h;
}
function supAssign(i){S.sup.tickets[i].who='Assigned to you';render();toast(S.sup.tickets[i].id+' assigned to you');}
function supResolve(i){S.sup.tickets[i].done=true;render();toast(S.sup.tickets[i].id+' resolved — rider notified ✓');}

/* ---------- PM gap flows: booking options, alerts, rules, scenarios ---------- */
function pmExtra(){
 var x=0;
 if(S.pm.priority)x+=50;
 if(S.pm.extraStop)x+=60;
 if(S.pm.meetGreet)x+=99;
 return x;
}
function payLabel(){return S.payMethod==='card'?'Card':'UPI';}
function ensureDemoTrip(){
 if(!S.flight)S.flight=FLIGHTS[0];
 if(!S.pool)S.pool=poolsFor()[0];
 if(!S.name||S.name==='Guest')S.name='Traveller';
 if(S.mobile.length!==10)S.mobile='9876543210';
 S.loggedIn=true;S.otpSent=true;
}
function openPlan(preset,ret){
 if(preset==='prebook'){S.pm.whenMode='prebook';}
 if(preset==='return'){S.pm.direction='toAirport';S.pm.whenMode='prebook';if(!S.flight)S.flight=FLIGHTS[0];}
 if(preset==='parents'){S.pm.bookFor='parents';S.pm.nameBoard=true;}
 if(preset==='group'){S.pm.groupSplit=true;}
 if(preset==='corporate'){S.pm.corporate=true;}
 if(preset==='access'){S.pm.access.elderly=true;S.pm.access.extraTime=true;}
 if(preset==='priority'){S.pm.priority=true;}
 if(preset==='multistop'){S.pm.extraStop=true;}
 S.pm.planReturn=ret||'fare';
 S.screen='plan';render();
}
function toggleAccess(k){S.pm.access[k]=!S.pm.access[k];render();}
function planSummaryText(){
 var bits=[];
 bits.push(S.pm.direction==='toAirport'?'Home → '+AP()+' (return trip)':AP()+' → Home');
 bits.push(S.pm.whenMode==='prebook'?'Pre-booked · '+S.pm.preDate+' '+S.pm.preTime:'Land & go');
 if(S.pm.bookFor==='parents')bits.push('For '+(S.pm.guestName||'parent/elderly guest')+(S.pm.nameBoard?' · name board':''));
 if(S.pm.priority)bits.push('Priority pool');
 if(S.pm.extraStop)bits.push('Extra stop: '+(S.pm.extraStopName||'en route'));
 if(S.pm.groupSplit)bits.push('Split '+S.pm.splitWays+' ways');
 if(S.pm.corporate)bits.push('Corporate GST invoice');
 var acc=Object.keys(S.pm.access).filter(function(k){return S.pm.access[k];});
 if(acc.length)bits.push('Accessibility: '+acc.join(', '));
 return bits.join(' · ');
}
function savePlan(){
 if(S.pm.bookFor==='parents'&&!S.pm.guestName.trim()){toast('Add the traveller name for the name board');var e=$('guestName');if(e)e.focus();return;}
 if(S.pm.corporate&&!/^[0-9]{2}[A-Z]{5}[0-9]{4}[A-Z][1-9A-Z]Z[0-9A-Z]$/.test(S.pm.gstin.trim().toUpperCase())){toast('Enter a valid 15-character GSTIN — invoice issues only after a paid trip');var g=$('gstin');if(g)g.focus();return;}
 if(S.pm.extraStop&&!S.pm.extraStopName.trim())S.pm.extraStopName=corridor().drops[1]||'En-route stop';
 var ret=S.pm.planReturn||'fare';
 S.screen=ret;render();
 toast('✓ Saved: '+planSummaryText()+(pmExtra()?' · extras ₹'+pmExtra():''));
}
function scrPlan(){
 var c=corridor(),pm=S.pm,per=fareFor(c,S.wait),total=per*S.passengers+pmExtra();
 var seg=function(opts,cur,fn){
  return '<div class="seg">'+opts.map(function(o){
   return '<button class="'+(cur===o[0]?'on':'')+'" aria-pressed="'+(cur===o[0])+'" onclick="'+fn+'(\''+o[0]+'\')">'+o[1]+'</button>';}).join('')+'</div>';};
 var toggleRow=function(icon,title,sub,on,fn){
  return '<div class="row between" style="padding:13px 0;border-bottom:1px solid var(--border)"><div class="row"><span style="font-size:21px">'+icon+'</span>'
   +'<div><b>'+title+'</b><div class="sub" style="font-size:12.5px">'+sub+'</div></div></div>'
   +'<button class="switch'+(on?' on':'')+'" role="switch" aria-checked="'+on+'" aria-label="'+title+'" onclick="'+fn+'"></button></div>';};
 var body='<div class="ccard"><b style="font-size:16px">🧭 Direction &amp; timing</b>'
  +'<label class="f">Trip direction</label>'+seg([['fromAirport','✈️ '+AP()+' → Home'],['toAirport','↩ Home → '+AP()]],pm.direction,'setDirection')
  +'<label class="f">When</label>'+seg([['now','Land &amp; go'],['prebook','🗓 Pre-book']],pm.whenMode,'setWhenMode');
 if(pm.whenMode==='prebook'){
  body+='<label class="f">Pre-booking day</label><div class="chips">'
   +['Today','Tomorrow','Day after'].map(function(d){return '<button class="chip'+(pm.preDate===d?' on':'')+'" onclick="S.pm.preDate=\''+d+'\';render()">'+d+'</button>';}).join('')+'</div>'
   +'<label class="f" for="preTime">'+(pm.direction==='toAirport'?'Pickup from home at':'Flight lands at')+'</label>'
   +'<input type="time" id="preTime" value="'+pm.preTime+'" onchange="S.pm.preTime=this.value">'
   +'<p class="step-sub" style="margin:9px 0 0;font-size:13px">Demo pre-book: pool would form around your landing with an indicative fare upfront. Cancellation and delay terms are to be confirmed at launch.</p>';
 }
 body+='</div>';
 body+='<div class="ccard"><b style="font-size:16px">👨‍👩‍👧 Who is travelling?</b>'
  +'<label class="f">Booking for</label>'+seg([['self','Myself'],['parents','Parents / elderly']],pm.bookFor,'setBookFor');
 if(pm.bookFor==='parents'){
  body+='<label class="f" for="guestName">Traveller name (name board)</label>'
   +'<input type="text" id="guestName" value="'+esc(pm.guestName)+'" placeholder="e.g. Lakshmi Nambaru" oninput="S.pm.guestName=this.value">'
   +'<label class="f" for="guestMobile">Their mobile (WhatsApp updates)</label>'
   +'<input type="tel" id="guestMobile" maxlength="10" inputmode="numeric" value="'+esc(pm.guestMobile)+'" placeholder="10-digit mobile" oninput="S.pm.guestMobile=this.value.replace(/[^0-9]/g,\'\')">'
   +toggleRow('🪧','Name-board meet &amp; greet','Driver waits at '+pillar()+' holding their name',pm.nameBoard,'S.pm.nameBoard=!S.pm.nameBoard;render()')
   +toggleRow('🤝','Assisted meet &amp; greet (+₹99)','Driver helps with bags to the cab',pm.meetGreet,'S.pm.meetGreet=!S.pm.meetGreet;render()')
   +'<p class="step-sub" style="margin:10px 0 0;font-size:13px">You get WhatsApp updates; they just look for their name at '+meetPoint()+'.</p>';
 }
 body+='</div>';
 var accOpts=[['wheelchair','♿ Wheelchair / ramp vehicle'],['elderly','👵 Elderly assistance'],['minor','🧒 Unaccompanied minor (guardian OTP)'],['pet','🐾 Pet in carrier'],['extraTime','⏳ Extra boarding time']];
 body+='<div class="ccard"><b style="font-size:16px">♿ Accessibility needs</b>'
  +'<div class="chips" style="margin-top:12px">'+accOpts.map(function(o){
    return '<button class="chip'+(pm.access[o[0]]?' on':'')+'" aria-pressed="'+pm.access[o[0]]+'" onclick="toggleAccess(\''+o[0]+'\')">'+o[1]+'</button>';}).join('')+'</div>'
  +'<p class="step-sub" style="margin:11px 0 0;font-size:13px">Planned: matching would assign suitable vehicles and briefed drivers. Accessibility fare policy TBC — tell us the need in this demo.</p></div>';
 body+='<div class="ccard" style="padding:6px 20px"><b style="font-size:16px;display:block;padding-top:14px">➕ Stops, group &amp; billing</b>'
  +toggleRow('📍','Multi-stop drop (+₹60)','Drop someone en route, fare recalculates fairly',pm.extraStop,'S.pm.extraStop=!S.pm.extraStop;render()');
 if(pm.extraStop)body+='<label class="f" for="extraStopName">Extra stop</label><input type="text" id="extraStopName" value="'+esc(pm.extraStopName)+'" placeholder="e.g. '+(c.drops[1]||'En-route stop')+'" oninput="S.pm.extraStopName=this.value">';
 body+=toggleRow('👥','Group booking · split payment','Demo split — payment method terms TBC',pm.groupSplit,'S.pm.groupSplit=!S.pm.groupSplit;render()');
 if(pm.groupSplit){
  body+='<div class="row between" style="padding:13px 0;border-bottom:1px solid var(--border)"><span style="font-weight:700">Split between</span>'
   +'<span class="stepper"><button aria-label="Fewer people splitting" onclick="S.pm.splitWays=Math.max(2,S.pm.splitWays-1);render()">−</button><b>'+pm.splitWays+'</b>'
   +'<button aria-label="More people splitting" onclick="S.pm.splitWays=Math.min(4,S.pm.splitWays+1);render()">+</button></span></div>'
   +'<p class="step-sub" style="margin:10px 0;font-size:13px">Estimated total ₹'+total+' → <b class="price">₹'+Math.ceil(total/pm.splitWays)+' each</b>. Unpaid shares fall back to you before drop-off.</p>';
 }
 body+=toggleRow('🏢','Corporate account · GST billing','Company invoice with GST breakup',pm.corporate,'S.pm.corporate=!S.pm.corporate;render()');
 if(pm.corporate){
  body+='<label class="f" for="company">Company</label><input type="text" id="company" value="'+esc(pm.company)+'" placeholder="e.g. Acme Technologies" oninput="S.pm.company=this.value">'
   +'<label class="f" for="gstin">GSTIN</label><input type="text" id="gstin" value="'+esc(pm.gstin)+'" placeholder="e.g. 37AAACA1234A1Z5" style="text-transform:uppercase" oninput="S.pm.gstin=this.value.toUpperCase()">'
   +'<p class="step-sub" style="margin:10px 0;font-size:13px">GST invoice and tax treatment to be confirmed at launch (demo only).</p>';
 }
 body+=toggleRow('⚡','Priority pool (+₹50 demo)','Priority matching is proposed only — no guaranteed pool, timing or refund is approved yet',pm.priority,'S.pm.priority=!S.pm.priority;render()')
  +'</div>';
 body+='<div class="ccard" style="background:var(--pale);border-color:transparent"><div class="row between">'
  +'<div><div class="eyebrow">Booking summary</div><div class="sub" style="font-size:13px">'+esc(planSummaryText())+'</div></div>'
  +'<div style="text-align:right"><span class="price" style="font-size:24px">₹'+total+'</span>'
  +'<div class="sub" style="font-size:12px">est. total · incl. extras ₹'+pmExtra()+'</div></div></div>'
  +'<div class="row" style="margin-top:11px;gap:8px;flex-wrap:wrap"><span class="badge b-green">🛡️ Trip insurance terms to be confirmed</span>'
  +'<span class="badge b-blue">Indicative fare · final fare at launch</span></div></div>';
 var foot='<button class="btn" onclick="savePlan()">Save booking options →</button>'
  +'<button class="btn ghost" style="min-height:46px" onclick="go(\'scenarios\')">🎬 Try a demo scenario instead</button>';
 return stepShell('plan','Booking options',
  'Pre-book, return trip, parents, accessibility, group, corporate — set it once.',body,foot,true);
}
function setDirection(v){S.pm.direction=v;render();}
function setWhenMode(v){S.pm.whenMode=v;render();}
function setBookFor(v){S.pm.bookFor=v;if(v==='parents')S.pm.nameBoard=true;render();}

/* notifications centre + WhatsApp + offline */
function alertItems(){
 var f=S.flight||FLIGHTS[0],c=corridor();
 return [
  ['🛬','Terminal / meet-point change',AP()+' arrivals meet point is '+meetPoint()+' today. Follow airport pickup signage once permission is granted.','terminal'],
  ['🌧️','Weather watch · '+cityName(),(S.city==='vizag'?'Heavy rain near the coast':'Rain near Shamshabad')+' — demo alert — wait and fare terms in weather are TBC at launch.','weather'],
  ['✈️','Flight '+f.no+' · '+f.status,'Landing '+f.time+' · belt '+(f.belt||'2')+'. Matching by arrival-ready time + corridor (demo).','flightdisrupt'],
  ['👥','Pool forming to '+c.name,'Demo riders from your ready-time window are shown joining (simulated).',''],
  ['🧑‍✈️','Driver updates','In this demo they appear here; WhatsApp updates are planned, not live.',''],
  ['🧾','Receipt &amp; Miles','Invoice, rating and Miles land here after drop-off.','']
 ];
}
function whatsappText(){
 var p=S.pool,c=corridor(),f=S.flight||FLIGHTS[0];
 return 'Poolish update (demo)\n'+(S.pm.bookFor==='parents'&&S.pm.guestName?'For: '+S.pm.guestName+'\n':'')
  +'Flight: '+f.no+' → '+AP()+' · '+f.status+' '+f.time
  +'\nMeet: '+meetPoint()+(S.pm.nameBoard&&S.pm.bookFor==='parents'?' · driver holds a name board':'')
  +(p?'\nPool: '+p.id:'')+'\nRoute: '+AP()+' → '+c.name+' · '+dropLabel()
  +'\nDriver: '+DRIVER.name+' · '+DRIVER.car.split(' (')[0]+' '+DRIVER.plate+' · OTP stays in-app only, never shared'
  +'\nIndicative fare: ~₹'+(p?totalFare(p):fareFor(c,S.wait)+pmExtra())+' · final fare confirmed at launch';
}
function whatsappShare(){copyText(whatsappText(),'WhatsApp update copied — paste it to family ✓');}
function showOfflinePass(){
 ensureDemoTrip();
 var p=S.pool,c=corridor(),f=S.flight;
 S.pm.offlineSaved=true;
 openSheet('<div class="row between"><div><div class="eyebrow">Offline mode</div>'
  +'<h2 class="title" style="font-size:23px;margin:2px 0 0">Works without network 📴</h2></div>'
  +'<button class="icon-btn" aria-label="Close offline pass" onclick="closeSheet()">✕</button></div>'
  +'<div class="card flat" style="background:var(--pale);border-color:transparent;margin-top:16px;text-align:center">'
  +'<div class="eyebrow">Pool '+p.id+' · '+f.no+'</div>'
  +'<div class="otp-code" style="margin:10px 0">'+DRIVER.otp+'</div>'
  +'<div style="font-weight:700">'+DRIVER.name+' · <span class="plate">'+DRIVER.plate+'</span></div>'
  +'<div class="sub" style="margin-top:8px">Meet: '+meetPoint()+'<br>Drop: '+esc(dropLabel())+' · '+c.name
  +'<br>Indicative fare ~₹'+totalFare(p)+' · '+(S.pm.bookFor==='parents'&&S.pm.guestName?'Name board: '+esc(S.pm.guestName):'Show this screen to your driver')+'</div></div>'
  +'<p class="sub">Saved on this device for airport basements and dead zones. OTP, plate, meet point and drop stay visible with zero signal.</p>'
  +'<div style="display:grid;gap:12px;margin-top:14px"><button class="btn green" onclick="whatsappShare()">💬 Copy WhatsApp update</button>'
  +'<button class="btn ghost" onclick="closeSheet();render()">Done</button></div>');
}
function scrAlerts(){
 var pm=S.pm;
 var body='<div class="ccard" style="padding:6px 20px"><b style="font-size:16px;display:block;padding-top:14px">🔔 Push notifications</b>'
  +'<div class="row between" style="padding:13px 0;border-bottom:1px solid var(--border)"><div><b>Flight, pool &amp; driver alerts</b>'
  +'<div class="sub" style="font-size:12.5px">Delay, terminal change, pool forming, driver arriving</div></div>'
  +'<button class="switch'+(pm.push?' on':'')+'" role="switch" aria-checked="'+pm.push+'" aria-label="Push notifications" onclick="S.pm.push=!S.pm.push;render()"></button></div>'
  +'<div class="row between" style="padding:13px 0"><div><b>WhatsApp updates</b>'
  +'<div class="sub" style="font-size:12.5px">Booking, driver, OTP and receipt on WhatsApp — great for parents</div></div>'
  +'<button class="switch'+(pm.whatsapp?' on':'')+'" role="switch" aria-checked="'+pm.whatsapp+'" aria-label="WhatsApp updates" onclick="S.pm.whatsapp=!S.pm.whatsapp;render()"></button></div></div>';
 body+='<div class="ccard"><div class="row between"><b style="font-size:16px">📬 Notification centre</b>'
  +(pm.alertsRead?'<span class="badge b-green">✓ All read</span>':'<span class="badge b-orange">'+alertItems().length+' new</span>')+'</div>'
  +alertItems().map(function(a){
    return '<div class="feed-row"><span class="dot2">'+a[0]+'</span><span class="grow"><b>'+a[1]+'</b>'
     +'<div class="sub" style="font-size:12.5px">'+a[2]+'</div>'
     +(a[3]?'<button class="link-btn" style="min-height:34px;padding:2px 0;font-size:13px" onclick="openScenario(\''+a[3]+'\')">See what happens →</button>':'')
     +'</span>'+(pm.alertsRead?'':'<span class="pulse"></span>')+'</div>';}).join('')+'</div>';
 body+='<div class="ccard"><b style="font-size:16px">💬 WhatsApp preview</b>'
  +'<div class="chat-box" style="max-height:none;margin-top:12px"><div class="chat-msg them" style="white-space:pre-line;background:var(--greenbg)">'
  +'<span class="who">Poolish · WhatsApp</span>'+esc(whatsappText())+'</div></div>'
  +'<button class="btn green" style="margin-top:13px" onclick="whatsappShare()">💬 Copy / share WhatsApp update</button></div>';
 body+='<div class="ccard" style="border:2px solid var(--blue)"><div class="row between"><b style="font-size:16px">📴 Offline mode</b>'
  +(pm.offlineSaved?'<span class="badge b-green">✓ Pass saved</span>':'<span class="badge b-blue">Airport-proof</span>')+'</div>'
  +'<p class="step-sub" style="margin:8px 0 13px">No network in the arrivals basement? Your OTP, driver plate, meet point and drop stay on screen.</p>'
  +'<button class="btn blue" onclick="showOfflinePass()">'+(pm.offlineSaved?'View offline pass':'Save offline pass')+'</button></div>';
 var foot='<button class="btn" onclick="S.pm.alertsRead=true;render();toast(\'All notifications marked read ✓\')">Mark all read</button>'
  +'<button class="btn ghost" style="min-height:46px" onclick="go(\'scenarios\')">🎬 Demo scenarios</button>';
 return stepShell('alerts','Notifications centre',
  'Push + WhatsApp + offline pass — you never miss a pool update.',body,foot,true);
}

/* matching / pricing rules + insurance + privacy */
function scrRules(){
 var c=corridor(),pm=S.pm;
 var ruleRows=[
  ['📍','Same corridor, close drops','Riders pool only if drops sit on one corridor with max 12 min added detour, ordered by distance.'],
  ['✈️','Arrival-ready matching','Planned by arrival-ready time + corridor + seats/luggage — delay and fare terms TBC.'],
  ['🧳','Luggage &amp; seats first','Bags and passengers are counted before matching; boot space is reserved, bigger car if needed.'],
  ['👩','Preferences (planned)','Women-only, quiet/work vibe, accessibility needs and blocked riders are planned as hard filters at launch.'],
  ['⏱️','Wait tolerance','Your max-wait setting caps matching in this demo. Priority matching is proposed only — no queue jump is approved.'],
  ['⭐','Ratings &amp; blocks','Planned: low-rated or blocked co-passengers would not be re-matched with you.']
 ];
 var body='<div class="ccard"><b style="font-size:16.5px">🧠 How matching works</b>'
  +ruleRows.map(function(r){return '<div class="menu-row"><span class="ic">'+r[0]+'</span><span class="grow"><b>'+r[1]+'</b>'
    +'<div class="sub" style="font-size:13px">'+r[2]+'</div></span></div>';}).join('')+'</div>';
 body+='<div class="ccard"><b style="font-size:16.5px">₹ Pricing rules — proposed, terms TBC</b>'
  +'<div class="policy-row"><span>Base</span><b>Corridor meter fare</b></div>'
  +'<div class="policy-row"><span>Service fee</span><b>₹40, split between riders</b></div>'
  +'<div class="policy-row"><span>Toll &amp; airport parking</span><b>Passed through at cost, shown upfront</b></div>'
  +'<div class="policy-row"><span>Night charge</span><b style="color:var(--green)">None</b></div>'
  +'<div class="policy-row"><span>Fares</span><b>Indicative estimates · final fare confirmed at launch</b></div>'
  +'<div class="policy-row"><span>GST</span><b>5% included · breakup on invoice</b></div>'
  +'<div class="policy-row"><span>Example '+c.name+'</span><b class="price">₹'+fareFor(c,S.wait)+' pooled · ₹'+c.solo+' solo</b></div>'
  +'<p class="step-sub" style="margin:11px 0 0;font-size:13px">Pool not formed by deadline (ready + max wait): wait-extend free, solo with capped top-up shown upfront (never full solo fare), or cancel with full refund to source.</p></div>';
 body+=lockCard(S.pool||poolsFor()[0]);
 body+='<div class="ccard"><b style="font-size:16.5px">🔒 Fair-play rules — no loopholes</b>'+policyRowsHtml()+'</div>';
 body+='<div class="ccard" style="background:var(--greenbg);border-color:transparent"><div class="row"><span style="font-size:30px">🛡️</span>'
  +'<div class="grow"><b style="font-size:16px">Trip insurance terms to be confirmed</b>'
  +'<div class="step-sub" style="font-size:13px">Trip insurance amount, accident/delay cover and driver/vehicle insurance requirements are to be confirmed before launch — no policy exists in this demo.</div></div>'
  +'<span class="badge b-green">INCLUDED</span></div></div>';
 body+='<div class="ccard" style="padding:6px 20px"><b style="font-size:16.5px;display:block;padding-top:14px">🔐 Data &amp; privacy controls</b>'
  +[['location','Live location sharing','Only during an active trip, only with people you choose'],
    ['analytics','Product analytics','Anonymous funnel data to improve matching'],
    ['marketing','Offers &amp; marketing','Miles offers and city launch updates']]
   .map(function(r){return '<div class="row between" style="padding:13px 0;border-bottom:1px solid var(--border)"><div><b>'+r[1]+'</b>'
     +'<div class="sub" style="font-size:12.5px">'+r[2]+'</div></div>'
     +'<button class="switch'+(pm.privacy[r[0]]?' on':'')+'" role="switch" aria-checked="'+pm.privacy[r[0]]+'" aria-label="'+r[1]+'" onclick="S.pm.privacy.'+r[0]+'=!S.pm.privacy.'+r[0]+';render()"></button></div>';}).join('')
  +'<div class="row between" style="padding:13px 0;border-bottom:1px solid var(--border)"><div><b>Trip recording consent</b>'
  +'<div class="sub" style="font-size:12.5px">Dashcam/audio only with consent of everyone in the cab; auto-deleted after 30 days unless an incident is reported</div></div>'
  +'<button class="switch'+(S.trust.recording?' on':'')+'" role="switch" aria-checked="'+S.trust.recording+'" aria-label="Trip recording consent" onclick="S.trust.recording=!S.trust.recording;render();toast(S.trust.recording?\'Recording consent on — everyone in the cab is told\':\'Recording consent off\')"></button></div>'
  +'<p class="step-sub" style="margin:12px 0;font-size:13px">PNR and location history are kept only as long as needed for trips and safety, under India DPDP rules. This demo stores nothing beyond this session.</p>'
  +'<div class="grid2" style="padding-bottom:16px"><button class="btn sm ghost" style="min-height:48px" onclick="downloadMyData()">⬇ Download my data</button>'
  +'<button class="btn sm ghost" style="min-height:48px;color:#D64545" onclick="confirmReset()">Delete demo data</button></div></div>';
 var foot='<button class="btn" onclick="goTab(\'find\')">Back to booking →</button>'
  +'<button class="btn ghost" style="min-height:46px" onclick="go(\'scenarios\')">🎬 Demo scenarios</button>';
 return stepShell('rules','Rules, cover &amp; privacy',
  'Matching, pricing, insurance and your data — in plain language.',body,foot,true);
}
function downloadMyData(){
 var txt='Poolish demo data export\nName: '+(S.name||'-')+'\nMobile: '+(S.mobile||'-')
  +'\nCity: '+cityName()+' ('+AP()+')\nTrips: '+S.trips.length+'\nMiles: '+S.miles
  +'\nPrivacy: location '+(S.pm.privacy.location?'on':'off')+', analytics '+(S.pm.privacy.analytics?'on':'off')+', marketing '+(S.pm.privacy.marketing?'on':'off')
  +'\nBlocked riders: '+(S.pm.blocked.join(', ')||'none');
 copyText(txt,'Your demo data copied ✓');
}
function blockPerson(name){
 if(S.pm.blocked.indexOf(name)<0)S.pm.blocked.push(name);
 render();toast('🚫 '+name.split(' ')[0]+' blocked — never pooled with you again');
}
function reportPerson(name){
 if(S.pm.reported.indexOf(name)<0)S.pm.reported.push(name);
 render();toast('⚠️ Report sent for '+name.split(' ')[0]+' — safety team reviews within 24h (demo)');
}
function claimWinback(){
 if(S.pm.winbackClaimed)return;
 try{var _sr=JSON.parse(localStorage.getItem('poolish-sr-v1')||'{}');if(_sr.promo){toast('No stacking — remove the active promo before claiming win-back credit');return;}}catch(e){}
 S.pm.winbackClaimed=true;S.miles+=100;render();
 toast('🎁 ₹100 win-back credit (90-day expiry, one per device/payment, no promo stacking) + 100 Miles (demo)');
}

/* ---------- trust, safety centre, identity, pitch (Shark Tank + risk mitigation) ---------- */
function trustBadges(compact){
 var items=[['🛡️','Trip insurance terms TBC','Cover and amount to be confirmed at launch'],
  ['✓','Co-passenger verification planned at launch','Boarding-pass + OTP checks planned'],
  ['👩','Women-only (planned)','ID verification planned · demo filter only'],
  ['🆘','SOS + 112','Demo SOS here; call 112 in a real emergency'],
  ['🪪','Driver KYC (planned)','Licence, RC, permit, insurance checks planned'],
  ['🧾','Indicative fare','Final fare confirmed at launch']];
 if(compact)return '<div class="ccard" style="padding:14px 15px"><div class="row between"><b style="font-size:14.5px">🛡️ Trust &amp; safety</b>'
  +'<button class="link-btn" style="min-height:32px;padding:1px 0;font-size:13px" onclick="go(\'safety\')">Safety centre →</button></div>'
  +'<div class="chips" style="margin-top:9px;gap:7px">'
  +items.map(function(i){return '<span class="badge b-green" style="font-size:11.5px;padding:7px 11px"><span class="badge-ic">'+i[0]+'</span>'+i[1]+'</span>';}).join('')
  +'</div><div class="sub" style="font-size:11.5px;margin-top:8px">No insurance policy exists in this demo; terms TBC at launch.</div></div>';
 return '<div class="card"><div class="row between"><b style="font-size:16.5px">🛡️ Trust badges</b><span class="badge b-green">PLANNED · DEMO</span></div>'
  +'<div class="trust-grid" style="margin-top:13px">'
  +items.map(function(i){return '<div class="trust-item"><span class="trust-ic">'+i[0]+'</span><span class="grow">'+i[1]+'<div class="sub">'+i[2]+'</div></span></div>';}).join('')
  +'</div><p class="sub" style="font-size:12px;margin:11px 0 0">No insurance policy exists or is issued in this demo; cover terms are to be confirmed before launch.</p>'
  +'<button class="btn green" style="margin-top:13px;min-height:50px" onclick="go(\'safety\')">Open Safety centre →</button></div>';
}
function metricsStrip(){
 return '<div class="kv3">'
  +'<div class="box"><div class="v" style="color:var(--green)">'+S.poolsToday+'</div><div class="k">Pools today (demo)</div></div>'
  +'<div class="box"><div class="v">—</div><div class="k">Match rate (no live data)</div></div>'
  +'<div class="box"><div class="v" style="color:var(--orange)">—</div><div class="k">Avg wait (no live data)</div></div></div>';
}
function antiFraud(){
 return '<div class="warn-box">⚠️ <b>Never share your OTP.</b> Poolish staff and drivers never ask for your OTP, UPI PIN or a payment link by call or message. '
  +'The trip-start OTP is shown only in this app — share it in person, after boarding and checking the car plate.</div>';
}
function referralEntry(compact){
 var tr=S.trust;
 var inner='<b style="font-size:15.5px">🎟️ Referral / agent code</b>'
  +'<p class="sub" style="font-size:13px;margin:6px 0 11px">Friend, travel-agent, hotel-desk or airline QR code? ₹50 credit unlocks only after your first completed paid ride (demo). One per device + payment + phone, expires 30 days, no stacking with promos; agent partner is credited only after that ride too.</p>'
  +(tr.appliedCode
    ?'<div class="place-sel">✓ Code <b>'+esc(tr.appliedCode)+'</b> applied — ₹'+tr.codeCredit+' demo credit on your next pool.</div>'
    :'<div class="row"><input type="text" id="codeInput" class="grow" placeholder="e.g. FRIEND50 or AGENT-VTZ-12" style="text-transform:uppercase" value="'+esc(tr.codeInput)+'" oninput="S.trust.codeInput=this.value">'
     +'<button class="btn sm" style="min-height:54px" onclick="applyCode()">Apply code</button></div>');
 return '<div class="'+(compact?'ccard':'card')+'">'+inner+'</div>';
}
function applyCode(){
 var code=(S.trust.codeInput||'').trim().toUpperCase();
 var ISSUED=['FRIEND50','AGENT-VTZ-12','AGENT-HYD-12','HOTEL-VTZ-12'];
 if(S.trust.appliedCode){toast('One code per account/device/payment — already applied: '+S.trust.appliedCode);return;}
 try{var _sr=JSON.parse(localStorage.getItem('poolish-sr-v1')||'{}');if(_sr.promo){toast('No stacking — remove the active promo before using a referral/agent credit');return;}}catch(e){}
 if(code===S.referral){toast('Self-referral blocked — same account/device/payment cannot earn its own credit');return;}
 if(ISSUED.indexOf(code)<0){toast('That code was not issued (demo issued codes: FRIEND50, AGENT-VTZ-12) — invented codes earn nothing');return;}
 S.trust.appliedCode=code;S.trust.codeCredit=50;render();
 toast('✓ Code accepted — ₹50 credit stays PENDING until your first completed paid ride; expires 30 days, clawed back on cancel/refund/fraud, no stacking with promos');
}
function openVerify(from){S.trust.returnTo=from||'safety';go('verify');}
function completeVerify(){
 if(S.trust.idLast4.length!==4){toast('Enter the last 4 digits of your ID (demo)');return;}
 if(!S.trust.selfie){toast('Tap the selfie check first (demo)');return;}
 S.trust.idVerified=true;var back=S.trust.returnTo||'safety';go(back);
 toast('🪪 Identity verified (demo) — women-only pools unlocked where eligible');
}
function unblockPerson(name){
 S.pm.blocked=S.pm.blocked.filter(function(x){return x!==name;});render();
 toast(name.split(' ')[0]+' unblocked');
}
function submitIncident(){
 if(!(S.trust.incidentText||'').trim()){toast('Add a short description first');return;}
 S.trust.incidentSent=true;render();
 toast('⚠️ Incident PL-SAFE-4821 logged — safety team reviews within 24h (demo)');
}
function scrSafety(){
 var tr=S.trust,pm=S.pm;
 var body='<div class="ccard" style="background:#FDECEC;border-color:transparent">'
  +'<b style="font-size:16px;color:#9B2226">🆘 In an emergency</b>'
  +'<div class="step-sub" style="font-size:13px;margin:4px 0 12px">Planned SOS would freeze the trip record, share location with support/emergency contact, and start a callback. Demo — no real call or alert is placed here.</div>'
  +'<div class="grid2"><button class="btn sos-btn" style="min-height:52px" onclick="toast(\'Demo: 112 is not actually called from this page\')">🚨 Call 112</button>'
  +'<button class="btn blue" style="min-height:52px" onclick="shareLiveLocation()">📍 Share demo trip</button></div>'
  +'<button class="btn ghost" style="min-height:50px;margin-top:11px" onclick="openScenario(\'sos\')">Simulate post-SOS response →</button></div>';
 body+=trustBadges(true);
 body+='<div class="ccard"><b style="font-size:16px">👨‍👩‍👧 Emergency contacts</b>'
  +'<label class="f" for="emName">Contact name</label>'
  +'<input type="text" id="emName" placeholder="e.g. Amma" value="'+esc(tr.emergencyName)+'" oninput="S.trust.emergencyName=this.value">'
  +'<label class="f" for="emMobile">Contact mobile</label>'
  +'<input type="tel" id="emMobile" placeholder="10-digit mobile" maxlength="10" inputmode="numeric" value="'+esc(S.emergency)+'" oninput="S.emergency=this.value.replace(/[^0-9]/g,\'\')">'
  +'<div class="grid2" style="margin-top:14px"><button class="btn sm blue" style="min-height:50px" onclick="toast(S.emergency.length===10?\'Emergency contact saved for this demo session ✓\':\'Enter a 10-digit mobile first\')">Save contact</button>'
  +'<button class="btn sm ghost" style="min-height:50px" onclick="whatsappShare()">💬 WhatsApp trip update</button></div>'
  +'<p class="step-sub" style="font-size:12.5px;margin:10px 0 0">Planned sharing only — in this demo nothing is sent to them automatically.</p></div>';
 body+='<button class="pick-row" onclick="openVerify(\'safety\')"><span style="font-size:22px">🪪</span>'
  +'<span class="grow"><b>Identity verification</b><div class="sub" style="font-size:12.5px">'+(tr.idVerified?'✓ Demo ID check ('+esc(tr.idType)+' ····'+esc(tr.idLast4)+')':'Govt ID + selfie check — required for women-only pools')+'</div></span>'
  +'<span class="badge '+(tr.idVerified?'b-green':'b-amber')+'">'+(tr.idVerified?'✓ Done':'Verify →')+'</span></button>';
 body+='<div class="ccard" style="background:#FDE7F1;border-color:transparent"><b>👩 Women-only enforcement</b>'
  +'<div class="step-sub" style="font-size:13px;margin-top:4px">Not just a toggle: women-only pools require women-only verification planned at launch, PNR check for every co-passenger, and a driver (verification planned at launch). '
  +'Planned enforcement would block ineligible riders at matching. Report/block here is a demo filter only.</div></div>';
 body+='<div class="ccard"><b style="font-size:16px">⚠️ Report an incident</b>'
  +(tr.incidentSent
    ?'<div class="place-sel" style="margin-top:11px">✓ Incident <b>PL-SAFE-4821</b> logged ('+esc(tr.incidentType)+'). Demo report only — no trip record is frozen and no safety team is notified. Support SLAs are targets TBC at launch.</div>'
    :'<label class="f" for="incType">What happened?</label><select id="incType" onchange="S.trust.incidentType=this.value">'
     +['Safety concern','Co-passenger behaviour','Driver behaviour','Unsafe driving','Lost property','Payment / fraud attempt','Other']
      .map(function(x){return '<option '+(tr.incidentType===x?'selected':'')+'>'+x+'</option>';}).join('')+'</select>'
     +'<label class="f" for="incText">Details</label>'
     +'<input type="text" id="incText" placeholder="Short description — no OTPs or PINs, ever" value="'+esc(tr.incidentText)+'" oninput="S.trust.incidentText=this.value">'
     +'<button class="btn" style="margin-top:14px;min-height:52px" onclick="submitIncident()">Submit report</button>')
  +'</div>';
 body+='<div class="ccard"><b style="font-size:16px">🚫 Block / report co-passengers</b>'
  +PEOPLE.slice(0,4).map(function(x){
     var blocked=pm.blocked.indexOf(x.name)>-1,reported=pm.reported.indexOf(x.name)>-1;
     return '<div class="mini-row">'+avatar(x.name,x.color,1)
      +'<span class="grow">'+esc(x.name)+'<div class="sub" style="font-size:12.5px">★ '+x.rating+' · '+x.flight+' · Verification planned at launch —</div></span>'
      +(blocked?'<span style="display:grid;gap:5px;text-align:right"><span class="badge b-pink">🚫 Blocked</span>'
        +'<button class="link-btn" style="min-height:32px;padding:1px 4px;font-size:12px" onclick="unblockPerson(\''+x.name+'\')">Unblock</button></span>'
       :'<span style="display:grid;gap:5px;text-align:right">'+(reported?'<span class="badge b-amber">⚠️ Reported</span>':'<span class="badge b-blue">Demo rider</span>')
        +'<span><button class="link-btn" style="min-height:32px;padding:1px 4px;font-size:12px;color:var(--muted)" onclick="reportPerson(\''+x.name+'\')">Report</button>'
        +'<button class="link-btn" style="min-height:32px;padding:1px 4px;font-size:12px;color:#D64545" onclick="blockPerson(\''+x.name+'\')">Block</button></span></span>')
      +'</div>';}).join('')
  +'<p class="step-sub" style="font-size:12.5px;margin:10px 0 0">Blocked riders would be a hard filter at launch; here it is a demo preference.</p></div>';
 body+='<div class="ccard" style="padding:6px 20px"><b style="font-size:16px;display:block;padding-top:14px">🔐 Location privacy &amp; recording</b>'
  +[['location','Live location sharing','Only during an active trip, only with people you choose'],
    ['analytics','Product analytics','Anonymous funnel data to improve matching'],
    ['marketing','Offers &amp; marketing','Miles offers and city launch updates']]
   .map(function(r){return '<div class="row between" style="padding:13px 0;border-bottom:1px solid var(--border)"><div><b>'+r[1]+'</b>'
     +'<div class="sub" style="font-size:12.5px">'+r[2]+'</div></div>'
     +'<button class="switch'+(pm.privacy[r[0]]?' on':'')+'" role="switch" aria-checked="'+pm.privacy[r[0]]+'" aria-label="'+r[1]+'" onclick="S.pm.privacy.'+r[0]+'=!S.pm.privacy.'+r[0]+';render()"></button></div>';}).join('')
  +'<div class="row between" style="padding:13px 0"><div><b>Trip recording consent</b>'
  +'<div class="sub" style="font-size:12.5px">Dashcam/audio only with consent of everyone in the cab; auto-deleted after 30 days unless an incident is reported</div></div>'
  +'<button class="switch'+(tr.recording?' on':'')+'" role="switch" aria-checked="'+tr.recording+'" aria-label="Trip recording consent" onclick="S.trust.recording=!S.trust.recording;render();toast(S.trust.recording?\'Recording consent on — everyone in the cab is told\':\'Recording consent off\')"></button></div>'
  +'<p class="step-sub" style="font-size:12.5px;margin:0 0 14px">Location history is never sold and is kept only for trips and safety under India DPDP rules. <button class="link-btn" style="min-height:32px;padding:1px 2px;font-size:12.5px" onclick="go(\'rules\')">Rules &amp; privacy →</button></p></div>';
 body+=antiFraud();
 var foot='<button class="btn" onclick="goTab(\'find\')">Back to booking →</button>'
  +'<button class="btn ghost" style="min-height:48px" onclick="openSupportChat()">💬 Support chat</button>';
 return stepShell('safety','Safety centre',
  'SOS (demo), verification plans, emergency contacts, incidents and your privacy — in one place.',body,foot,true);
}
function scrVerify(){
 var tr=S.trust;
 var row=function(done,title,sub){return '<div class="mini-row"><span class="dot2" style="width:28px;height:28px;border-radius:50%;display:flex;align-items:center;justify-content:center;background:'+(done?'var(--greenbg)':'var(--pale)')+';color:'+(done?'var(--green)':'var(--muted)')+';font-weight:700;flex:none">'+(done?'✓':'•')+'</span>'
  +'<span class="grow"><b>'+title+'</b><div class="sub" style="font-size:12.5px">'+sub+'</div></span>'
  +'<span class="badge '+(done?'b-green':'b-grey')+'">'+(done?'Done':'Pending')+'</span></div>';};
 var body='<div class="ccard"><b style="font-size:16px">Verification checklist</b>'
  +row(S.loggedIn,'Mobile OTP',S.loggedIn?'+91 '+esc(S.mobile)+' (demo OTP)':'Login with mobile OTP first')
  +row(S.verified,'PNR / boarding pass',S.verified?'Demo flight check done (simulated)':'Demo check in the booking flow, step 2')
  +row(tr.idLast4.length===4,'Govt ID check','Last 4 digits only in this demo — nothing is stored')
  +row(tr.selfie,'Selfie match','Face matches the ID photo (demo)')
  +'</div>';
 body+='<div class="ccard"><label class="f" style="margin-top:0" for="idType">ID type</label>'
  +'<select id="idType" onchange="S.trust.idType=this.value">'
  +['Aadhaar','PAN','Driving licence','Passport','Voter ID'].map(function(x){
     return '<option '+(tr.idType===x?'selected':'')+'>'+x+'</option>';}).join('')+'</select>'
  +'<label class="f" for="idLast4">Last 4 digits</label>'
  +'<input type="tel" id="idLast4" maxlength="4" inputmode="numeric" placeholder="e.g. 4821" value="'+esc(tr.idLast4)+'" oninput="S.trust.idLast4=this.value.replace(/[^0-9]/g,\'\');var _b=document.querySelector(\'.step-foot .btn\');if(_b){var _r=S.trust.idLast4.length===4&&S.trust.selfie;_b.classList.toggle(\'ghost\',!_r);_b.setAttribute(\'aria-disabled\',!_r);_b.setAttribute(\'onclick\',_r?\'completeVerify()\':\'toast(&quot;Finish the demo selfie check first&quot;)\')}">'
  +'<button class="btn '+(tr.selfie?'green':'blue')+'" style="margin-top:15px;min-height:52px" onclick="S.trust.selfie=!S.trust.selfie;render();toast(S.trust.selfie?\'Selfie matched (demo) ✓\':\'Selfie check cleared\')">'
  +(tr.selfie?'✓ Selfie matched (demo)':'🤳 Demo selfie check')+'</button>'
  +'<p class="step-sub" style="font-size:12.5px;margin:11px 0 0">Demo only: no ID image is captured, uploaded or stored. In the full product, verification runs through a licensed KYC provider under DPDP consent.</p></div>';
 body+='<div class="ccard" style="background:#FDE7F1;border-color:transparent"><b>👩 Why this gates women-only pools</b>'
  +'<div class="step-sub" style="font-size:13px;margin-top:4px">Women-only matching requires women-only verification planned at launch'
  +(S.gender==='female'?' — your profile is set to female, so verification unlocks it.':S.gender?' — your profile gender is not female, so women-only pools stay unavailable.':' — set gender in Profile, then verify.')
  +' Co-passenger PNR checks and driver KYC (licence, RC, airport permit, insurance) are planned at launch — not active in this demo.</div></div>';
 body+=antiFraud();
 var ready=tr.idLast4.length===4&&tr.selfie;
 var foot='<button class="btn'+(ready?'':' ghost')+'" aria-disabled="'+!ready+'" onclick="'+(ready?'completeVerify()':"toast('Add last 4 ID digits and finish the demo selfie check first')")+'">'
  +(tr.idVerified?'Re-verify identity ✓':'Verify identity →')+'</button>'
  +'<button class="btn ghost" style="min-height:48px" onclick="go(\'safety\')">Safety centre</button>';
 return stepShell('verify','Identity verification',
  'Demo verification — real ID checks are planned at launch.',body,foot,true);
}
function pitchTeaserCard(){
 return '<div class="card" style="background:linear-gradient(135deg,#102A43,#1E88E5);color:#fff;border:none">'
  +'<div class="row between"><b style="font-size:17px">🦈 Investor pitch</b><span class="badge b-amber">SHARK TANK TEASER</span></div>'
  +'<p style="margin:8px 0 4px;font-weight:700;line-height:1.55;opacity:.92">Seeking ₹50 lakh for 5%. Airport pooling for Vizag &amp; Hyderabad first — '
  +'Illustrative model only (D1/D2 not approved): HYD pool ₹525 × 3 riders at an assumed 15% commission; break-even ~578 pools/day at an equal Vizag/HYD mix (~400 only if Hyderabad-heavy) — illustrative demo figures.</p>'
  +'<div class="grid2" style="margin-top:13px"><button class="btn" style="min-height:50px" onclick="go(\'pitch\')">See the pitch →</button>'
  +'<a class="btn ghost" style="min-height:50px;text-decoration:none" href="https://poolish.in/" target="_blank" rel="noopener">Website ↗</a></div></div>';
}
function scrPitch(){
 var body='<div class="ccard" style="background:linear-gradient(135deg,#102A43,#1E88E5);color:#fff;border:none">'
  +'<div class="row between"><span style="font-weight:700;letter-spacing:.12em;font-size:12px">THE ASK</span><span class="badge b-amber">🦈 SHARK TANK</span></div>'
  +'<div style="font-size:34px;font-weight:700;margin:8px 0 2px">₹50 lakh for 5%</div>'
  +'<p style="margin:0;font-weight:700;line-height:1.55;opacity:.92">Poolish pools airport cabs by flight and corridor — Vizag (VTZ) &amp; Hyderabad (HYD) first, all metros coming soon. '
  +'Passengers could save vs solo, drivers could earn closer to a full cab, airports could see fewer cars at arrivals — to be proven in a pilot.</p></div>';
 body+=metricsStrip();
 body+='<div class="sub" style="text-align:center;font-size:12px">Illustrative demo metrics — not audited operating data.</div>';
 body+='<div class="ccard"><b style="font-size:16px">💸 Unit economics (illustrative)</b>'
  +'<div class="policy-row"><span>HYD pool · HITEC City</span><b>₹525 × 3 = ₹1,575</b></div>'
  +'<div class="policy-row"><span>Assumed commission at 15% (not approved)</span><b class="price">₹236 / pool</b></div>'
  +'<div class="policy-row"><span>Vizag pool · MVP Colony (indicative)</span><b>₹380 × 3 = ₹1,140 · ₹171 at assumed 15%</b></div>'
  +'<div class="policy-row"><span>Break-even</span><b>~578 pools/day at equal VTZ/HYD mix</b></div>'
  +'<div class="policy-row"><span>Break-even, HYD-heavy mix</span><b>~400 pools/day (3 riders/pool)</b></div>'
  +'<div class="policy-row"><span>Role of each city</span><b>HYD = revenue · Vizag = pilot &amp; learning</b></div>'
  +'<p class="step-sub" style="font-size:13px;margin:11px 0 0">Commission is not approved yet (D2 open; 15% is only a planning assumption). No airport queue, earnings floor or dead-return promise is approved or funded.</p></div>';
 body+='<div class="ccard"><b style="font-size:16px">🦈 Sharks ask, founder answers</b>'
  +[['CAC? Airport riders do not repeat weekly.','Partnership CAC near zero: travel agents, hotel desks, airline QR, arrivals board. Every flight is fresh demand daily.'],
    ['Uber can copy this tomorrow. Moat?','Airport pickup partnership + flight-bank matching + corridor density + driver queue. Uber optimises city rides; arrivals pooling is a different machine.'],
    ['Vizag fares are thin. Bachta kya hai?','Hyderabad is the money (₹236/pool); Vizag is the 30-day pilot that proves match rate before HYD scale.'],
    ['Airport permission hai?','Phase 1 gate: formal proposal to VTZ/HYD authorities with revenue share. No launch without pickup rights — that permission is also the moat.'],
    ['1am, woman alone, strangers. Trust?','Co-passenger verification, ID-checked women-only pools, driver KYC, live share, SOS and trip insurance are planned/TBC — none is live yet. See the Safety centre.']]
   .map(function(q){return '<div class="menu-row"><span class="ic">🦈</span><span class="grow"><b>'+q[0]+'</b>'
     +'<div class="sub" style="font-size:13px">'+q[1]+'</div></span></div>';}).join('')+'</div>';
 body+='<div class="ccard"><b style="font-size:16px">⚠️ Risks → mitigation, built in</b>'
  +[['Airport permission / aggregator licence','LOI before launch; AP/Telangana licence + fare-cap compliance tracked in admin'],
    ['Safety incident at night','Verification, women-only enforcement, SOS + evidence freeze and insurance are planned/TBC, not live'],
    ['Trademark / IP','Poolish name + logo registration, original UI, licensed map/flight data'],
    ['Cold start','Driver earnings support is not approved/funded yet; supply-before-demand plan TBC'],
    ['DPDP / data','Consent-first location, retention limits, download/delete controls in app'],
    ['Copy risk (Uber/Ola/Rapido)','Speed + airport rights + driver network — the Blinkit/Zepto ending: prove the niche, become the acquisition target']]
   .map(function(r){return '<div class="policy-row"><span>'+r[0]+'</span><b style="text-align:right;max-width:58%">'+r[1]+'</b></div>';}).join('')
  +'</div>';
 body+='<div class="ccard"><b style="font-size:16px">🗺️ Roadmap</b>'
  +'<div class="policy-row"><span>Phase 1</span><b>Vizag pilot · airport LOI · 1,000 paid pools</b></div>'
  +'<div class="policy-row"><span>Phase 2</span><b>Hyderabad scale · pre-book + return trips</b></div>'
  +'<div class="policy-row"><span>Phase 3</span><b>Metros coming soon · OTA / airline bundles</b></div>'
  +'<p class="step-sub" style="font-size:12.5px;margin:11px 0 0">Demo teaser with illustrative figures — not an investment offer.</p></div>';
 body+='<div class="ccard"><b style="font-size:16px">🏢 Built like Ola / Rapido / Uber — inside this app</b>'
  +'<p class="step-sub" style="font-size:13px;margin:7px 0 12px">Corporate governance &amp; responsibility, 27-team organisation, security &amp; firewall, marketing/CAC plan, legal, support SOPs and app-store preparation — tap through each one.</p>'
  +'<div class="chips">'
  +'<button class="chip" onclick="openCo(\'governance\',\'pitch\')">🏛️ Governance &amp; RACI</button>'
  +'<button class="chip" onclick="openCo(\'org\',\'pitch\')">🏢 27 teams</button>'
  +'<button class="chip" onclick="openCo(\'security\',\'pitch\')">🔐 Security</button>'
  +'<button class="chip" onclick="openCo(\'marketing\',\'pitch\')">📣 Marketing & CAC</button>'
  +'<button class="chip" onclick="openCo(\'legal\',\'pitch\')">⚖️ Legal</button>'
  +'<button class="chip" onclick="openCo(\'support\',\'pitch\')">🎧 Support SOPs</button>'
  +'<button class="chip" onclick="openCo(\'appstore\',\'pitch\')">📱 App stores</button></div></div>';
 var foot='<a class="btn" style="text-decoration:none" href="https://poolish.in/" target="_blank" rel="noopener">Full pitch on the website ↗</a>'
  +'<button class="btn ghost" style="min-height:48px" onclick="goTab(\'find\')">Back to booking</button>';
 return stepShell('pitch','Investor pitch 🦈',
  'Why airport pooling, why Vizag + Hyderabad, and how the risks are covered.',body,foot,true);
}

/* unhappy-path scenario simulator */
function scenarioDef(id){
 var c=corridor(),f=S.flight||FLIGHTS[0];
 var D={
  nopool:{icon:'🌤️',title:'No pool forms',sub:'Deadline choices — indicative fare',
   situation:'Demo scenario: deadline reached ('+deadlineLabel()+') and no co-passenger joined the '+c.name+' pool. Indicative fare ₹'+fareFor(c,S.wait)+' (solo illustrative ₹'+c.solo+'); solo/guarantee terms are not approved yet.',
   choices:[
    ['🚕 Go solo · capped top-up ₹'+soloTopupCap(null),'Solo dispatched by Poolish','You pay ₹'+fareFor(c,S.wait)+' + capped top-up ₹'+soloTopupCap(null)+' = ₹'+soloPayTotal(null)+' total, shown upfront before booking. Driver payout capped at ₹'+driverSoloPayout()+', an approved guarantee would cover ₹'+guaranteePays(null)+' — system-dispatch only.','Find my solo driver →','soloDispatch'],
    ['⏳ Wait 10 more minutes — free','Wait extended free','We widen the landing window and keep matching. Indicative fare ₹'+fareFor(c,S.wait)+'; cancel free any time before a driver is assigned.','Back to pool wait →','poolwait'],
    ['🧾 Cancel with full refund','Cancelled, ₹0 charged','Full refund to your original payment source, payment hold released, no cancellation fee.','See Rewards →','winbackRewards']]},
  flightdisrupt:{icon:'✈️',title:'Flight delayed / cancelled / diverted',sub:'Your pool follows your flight',
   situation:f.no+' is now delayed 2 hours (demo alert). In the full product this comes from live flight data; here, pick what happened.',
   choices:[
    ['🕐 Delayed — shift my pool','Pool auto-shifted','Matching window moves to your new landing time. Same corridor, same indicative fare, co-passengers re-matched. Nothing to rebook.','View updated pickup →','pickup'],
    ['❌ Flight cancelled — refund','Full refund issued','Booking cancelled free, fare released in full, and we hold your corridor price for 7 days if you rebook.','See cancellation →','flightRefund'],
    ['🛬 Diverted to another city','Rebooked at arrival city','Pool cancelled free at '+AP()+'; if you land at Vizag/Hyderabad we offer a fresh pool at the same discount.','Pre-book the new arrival →','prebook']]},
  drivercancel:{icon:'🧑‍✈️',title:'Driver cancels',sub:'Instant rematch, same fare',
   situation:DRIVER.name+' ('+DRIVER.plate+') cancelled before reaching '+pillar()+'. Your pool and fare are safe.',
   choices:[
    ['🔁 Rematch me now','New driver assigned','A demo replacement driver takes the same pool at the same indicative fare. No airport queue exists yet.','Meet your new driver →','rematchDriver'],
    ['💬 Talk to support','Support is on it','Support sees your pool, driver history and meet point, and can priority dispatch once operations launch.','Open support chat →','support'],
    ['🧾 Cancel free','Cancelled, ₹0 charged','Driver-side cancellation is always free for riders, with a ₹50 credit for the delay.','Find another pool →','pools']]},
  copassnoshow:{icon:'👥',title:'Co-passenger no-show',sub:'5-min grace + proof, then go',
   situation:'One co-passenger has not reached '+meetPoint()+'. Fee needs 5-minute grace + OTP attempt + GPS geofence + masked call log — no proof, no fee.',
   choices:[
    ['⏱️ Start 5-minute grace','Grace timer running','Masked in-app call + OTP attempt logged, GPS geofence checked at the meet point. Your fare does not change.','Go to meet driver →','arrivingReady'],
    ['🚕 Leave without them (proof complete)','Pool departed','No-show fee capped at ₹'+noshowFee(null)+' (₹100 or 50%, whichever lower); ₹'+noshowRefund(null)+' refunded to their source. You pay nothing extra; drop order re-plans.','Start the trip →','tracking'],
    ['🔁 Swap in a waiting rider','Seat refilled','A demo rider from the next ready-time window takes the seat; fare split stays as quoted in this demo (terms TBC).','Back to pool →','poolpeople']]},
  payfail:{icon:'💳',title:'Payment failure',sub:'Retry, switch, or cash',
   situation:'Your '+payLabel().toLowerCase()+' payment of ₹'+totalFare(S.pool)+' failed after drop-off (demo). No double charge — the attempt is voided.',
   choices:[
    ['🔁 Retry payment','Paid ✓','Retry succeeds. Receipt, Miles and rating unlock as normal.','Rate your trip →','payRetry'],
    ['🔒 Pay in-app another way','In-app payment only','Cash/off-app payment is banned in this demo (insurance/refund terms TBC). Switch UPI/card/wallet inside the app — contacts stay masked.','Rate your trip →','payRetry'],
    ['🧾 Pay later in-app (24h)','In-app due added','No payment links by WhatsApp/SMS (phishing risk). The due sits in-app; new bookings pause until it clears.','View trips →','trips']]},
  sos:{icon:'🆘',title:'Safety incident · post-SOS',sub:'What happens after you press SOS',
   situation:'You pressed SOS during the live trip (demo — no real alert is sent). Here is the response chain.',
   choices:[
    ['📞 Safety team calls me','Call connected (demo)','Within 60 seconds: safety desk calls, live location and trip recording are frozen as evidence, driver is instructed to stop at a safe public place.','Open support chat →','support'],
    ['🚨 Escalate to 112','112 handoff (demo)','Location, plate '+DRIVER.plate+', driver and co-passenger details are packaged for police. Emergency contact is notified.','Back to live trip →','tracking'],
    ['✅ I am safe now','Incident closed safely','Trip ends at a safe spot, fare waived, follow-up check-in scheduled, and the driver/co-passenger are reviewed before their next pool.','Finish &amp; rate →','pay']]},
  weather:{icon:'🌧️',title:'Weather disruption',sub:(S.city==='vizag'?'Cyclone / heavy rain mode':'Flood / heavy rain mode'),
   situation:'Demo scenario: severe weather is disrupting '+cityName()+' roads. Weather wait, fare and surge terms are TBC at launch.',
   choices:[
    ['🗓 Reschedule free','Moved, price held','Pre-book the next safe window; corridor price held for 7 days and cancellation stays free.','Pre-book new time →','prebook'],
    ['⏳ Wait it out at airport','Safe wait activated','Pool holds at '+meetPoint()+' with live road updates every 10 minutes on push + WhatsApp.','Back to pool wait →','poolwait'],
    ['🧾 Cancel with full refund','Cancelled, ₹0 charged','Weather cancellations are always free with full fare release.','Find another pool →','pools']]},
  terminal:{icon:'🛬',title:'Terminal / meet-point change',sub:'Alert before you land',
   situation:'Airport ops moved Poolish pickups today. Old meet point will have no cabs.',
   choices:[
    ['📍 Show new meet point','Meet point updated','New meet point: '+meetPoint()+'. Your ride pass, driver and co-passengers all update together; WhatsApp copy sent.','View pickup →','pickup'],
    ['💬 Ask support','Support confirmed','Support confirms the new bay and stays on chat until you meet the driver.','Open support chat →','support']]},
  winback:{icon:'🎁',title:'Win-back offer',sub:'For riders whose first pool failed',
   situation:'Your first pool did not form last time — sorry. Here is a reason to try again on '+c.name+'.',
   choices:[
    ['🎁 Claim ₹100 credit','Credit claimed','₹100 off your next pool plus 100 Miles. Priority matching on the retry is proposed only — no pool is guaranteed.','Book with credit →','find'],
    ['⭐ See rewards first','Rewards opened','Miles, referral and badges are all in Rewards — credit waits there too.','Open Rewards →','rewards']]}
 };
 return D[id]||D.nopool;
}
function openScenario(id){
 ensureDemoTrip();
 S.pm.scenario=id;S.pm.stage=0;S.pm.choice=-1;
 S.screen='scenario';render();
}
function chooseScenario(i){
 S.pm.choice=i;S.pm.stage=1;render();
}
function scenarioAction(action){
 ensureDemoTrip();
 if(action==='soloDispatch'){S.screen='dispatch';render();startDispatch();toast('🚕 Demo solo at indicative fare ₹'+fareFor(corridor(),S.wait)+' — guarantee terms not approved yet');}
 else if(action==='poolwait'){S.screen='poolwait';render();startPoolWait();}
 else if(action==='winbackRewards'){claimWinbackSilent();go('rewards');}
 else if(action==='pickup'){S.screen='pickup';render();}
 else if(action==='flightRefund'){S.cancelFee=0;S.cancelReason='Flight cancelled';S.pool=null;S.screen='cancelled';render();}
 else if(action==='prebook'){openPlan('prebook','find');}
 else if(action==='rematchDriver'){
  if(S.city==='vizag'){DRIVER.name='Lakshmi Devi';DRIVER.plate='AP-31-PL-5170';DRIVER.car='Toyota Innova Crysta (7-seater)';}
  else{DRIVER.name='Imran Shaikh';DRIVER.plate='TS-09-PL-5591';DRIVER.car='Toyota Innova Crysta (7-seater)';}
  S.rideStep=2;S.screen='driver';render();toast('🔁 Rematched — '+DRIVER.name+', '+DRIVER.plate+', same fare');
 }
 else if(action==='support'){openSupportChat();}
 else if(action==='pools'){goPools();}
 else if(action==='arrivingReady'){goArriving();S.imHere=true;S.driverArrived=true;S.driverEtaSecs=0;render();}
 else if(action==='tracking'){S.rideStep=3;S.screen='tracking';render();}
 else if(action==='poolpeople'){S.screen='poolpeople';render();}
 else if(action==='payRetry'){S.paid=true;S.screen='rate';render();toast('✓ Payment succeeded on retry (demo)');}
 else if(action==='payCash'){S.payMethod='upi';S.paid=true;S.screen='rate';render();toast('🔒 Paid in-app via UPI — cash/off-app payment is banned');}
 else if(action==='trips'){goTab('trips');}
 else if(action==='pay'){S.screen='pay';render();}
 else if(action==='rewards'){go('rewards');}
 else if(action==='find'){if(S.pm.scenario==='winback')claimWinbackSilent();goTab('find');}
 else go('scenarios');
}
function claimWinbackSilent(){
 if(!S.pm.winbackClaimed){S.pm.winbackClaimed=true;S.miles+=100;}
}
function scrScenario(){
 var d=scenarioDef(S.pm.scenario),stage=S.pm.stage;
 var body;
 if(stage===0){
  body='<div class="ccard" style="text-align:center;padding:26px 22px"><div style="font-size:52px">'+d.icon+'</div>'
   +'<b style="font-size:19px">'+d.title+'</b><div class="step-sub" style="margin-top:6px">'+d.situation+'</div>'
   +'<div class="row" style="justify-content:center;gap:8px;flex-wrap:wrap;margin-top:14px">'
   +'<span class="badge b-blue">Demo simulation</span><span class="badge b-green">Indicative fare</span><span class="badge b-orange">'+AP()+' · '+cityName()+'</span></div></div>'
   +'<div style="display:grid;gap:13px">'+d.choices.map(function(ch,i){
     return '<button class="pick-row" onclick="chooseScenario('+i+')"><span class="grow"><b>'+ch[0]+'</b></span><span style="color:var(--blue);font-weight:700">→</span></button>';}).join('')+'</div>';
 }else{
  var ch=d.choices[S.pm.choice]||d.choices[0];
  body='<div class="ccard" style="text-align:center;padding:26px 22px"><div style="font-size:52px">✅</div>'
   +'<b style="font-size:19px">'+ch[1]+'</b><div class="step-sub" style="margin-top:6px">'+ch[2]+'</div></div>'
   +'<div class="ccard"><b style="font-size:15.5px">What Poolish did</b>'
   +['Indicative fare unchanged — no surprise','Co-passengers, driver and support updated together','Push + WhatsApp update sent'+(S.pm.whatsapp?'':' (WhatsApp off in settings)'),'Offline pass refreshed with the new details']
    .map(function(x){return '<div class="feed-row done"><span class="dot2">✓</span><span>'+x+'</span></div>';}).join('')+'</div>';
  var foot='<button class="btn" onclick="scenarioAction(\''+ch[4]+'\')">'+ch[3]+'</button>'
   +'<button class="btn ghost" style="min-height:46px" onclick="openScenario(\''+S.pm.scenario+'\')">↩ Try another choice</button>';
  return stepShell('scenario',d.icon+' '+d.title,d.sub,body,foot,true);
 }
 var foot0='<button class="btn ghost" onclick="go(\'scenarios\')">🎬 All demo scenarios</button>';
 return stepShell('scenario',d.icon+' '+d.title,d.sub,body,foot0,true);
}
function scrScenarios(){
 var groups=[
  ['🚨 Unhappy paths — try them',[
   ['nopool','🌤️','No pool forms','Wait free / capped solo top-up / full refund'],
   ['flightdisrupt','✈️','Flight delay / cancel / divert','Pool shifts, refund, rebook'],
   ['drivercancel','🧑‍✈️','Driver cancels','Instant rematch, same fare'],
   ['copassnoshow','👥','Co-passenger no-show','5-min grace + proof, capped fee'],
   ['payfail','💳','Payment failure','Retry in-app — no cash, no links'],
   ['sos','🆘','Safety incident post-SOS','Call, 112 handoff, evidence freeze'],
   ['weather','🌧️','Weather disruption','Weather terms TBC (demo)'],
   ['terminal','🛬','Terminal change alert','New meet point for everyone']]],
  ['🗓 Booking options',[
   ['plan:prebook','🗓','Pre-booking','Book before takeoff'],
   ['plan:return','↩','Return trip home → airport','Pool to '+AP()+' as well'],
   ['plan:parents','👨‍👩‍👧','Book for parents / elderly','Name board + meet & greet'],
   ['plan:group','👥','Group booking','Split payment by UPI links'],
   ['plan:corporate','🏢','Corporate GST billing','Company invoice with GST'],
   ['plan:access','♿','Accessibility needs','Wheelchair, minor, pet, extra time'],
   ['plan:','📍','Multi-stop + priority pool','Extra drop, first match']]],
  ['🔔 Trust, money & growth',[
   ['alerts','🔔','Notifications centre','Push + WhatsApp + offline pass'],
   ['rules','🧠','Matching & pricing rules','How pools and fares really work'],
   ['rules','🛡️','Insurance & privacy','Trip cover, data controls'],
   ['winback','🎁','Churn win-back','₹100 credit after a failed pool'],
   ['rewards','⭐','Referral & loyalty','Miles, refer & earn, badges']]]
 ];
 var body=groups.map(function(g){
  return '<div class="ccard"><b style="font-size:16px">'+g[0]+'</b><div style="margin-top:6px">'
   +g[1].map(function(r){
     var fn=r[0].indexOf('plan:')===0?'openPlan(\''+r[0].slice(5)+'\',\'fare\')'
       :r[0]==='alerts'?'go(\'alerts\')':r[0]==='rules'?'go(\'rules\')'
       :r[0]==='rewards'?'goTab(\'rewards\')':'openScenario(\''+r[0]+'\')';
     return '<button class="menu-row" onclick="'+fn+'"><span class="ic">'+r[1]+'</span>'
      +'<span class="grow"><b>'+r[2]+'</b><div class="sub" style="font-size:12.5px">'+r[3]+'</div></span>'
      +'<span style="color:var(--blue);font-weight:700">→</span></button>';}).join('')
   +'</div></div>';}).join('');
 body+='<div class="ccard" style="background:var(--pale);border-color:transparent"><b>Every flow, reachable</b>'
  +'<p class="step-sub" style="margin:6px 0 0;font-size:13px">These are demo simulations inside the rider app for '+cityName()+' ('+AP()+'). '
  +'The same flows also appear in context: pool wait, driver, arriving, demo trip, payment, Safety Shield and Rewards.</p></div>';
 var foot='<button class="btn" onclick="goTab(\'find\')">Back to booking →</button>';
 return stepShell('scenarios','🎬 Demo scenarios',
  'All PM gap flows in one menu — tap any to try it.',body,foot,true);
}

/* ---------- company & trust screens ----------
   Everything discussed for the real Poolish company, inside this app:
   security/firewall, legal, support SOPs + Telugu FAQ, the 27-team
   organisation, marketing & scale, and app-store/install preparation.
   Reachable from About, Profile and the investor pitch. */
var coReturn='about';
function openCo(scr,from){coReturn=from||'about';if(typeof BACK!=='undefined')BACK[scr]=coReturn;go(scr);}
function coHead(icon,title,sub){
 var back=coReturn==='about'?['‹ About',"goTab('about')"]
  :coReturn==='profile'?['‹ Profile',"go('profile')"]
  :coReturn==='pitch'?['‹ Pitch',"go('pitch')"]
  :['‹ About',"goTab('about')"];
 return '<div class="portal-head"><button class="back-btn" onclick="'+back[1]+'" aria-label="Back">'+back[0]+'</button>'
  +'<div class="grow"><div style="font-size:23px;font-weight:700;line-height:1.15">'+icon+' '+title+'</div>'
  +'<div class="sub" style="font-size:13px">'+sub+'</div></div>'
  +'<span class="badge b-green">● DEMO</span></div>';
}
function pr(k,v){return '<div class="policy-row"><span>'+k+'</span><b style="text-align:right;max-width:60%">'+v+'</b></div>';}
function mr(icon,title,sub){return '<div class="menu-row"><span class="ic">'+icon+'</span><span class="grow"><b>'+title+'</b>'
 +'<div class="sub" style="font-size:13px">'+sub+'</div></span></div>';}
function coMenuRows(from){
 return [['governance','🏛️','Corporate Governance & Responsibility','Board & committees, RACI, delegation checker, compliance, audit, ethics/POSH, ESOP, crisis/ESG, policy register'],
  ['security','🔐','Security & hacker protection','Firewall/WAF, OTP lockout, JWT, payment verification, backups, pen-test'],
  ['legal','⚖️','Legal & policies','Terms, privacy (DPDP), refunds, driver agreement, grievance officer'],
  ['support','🎧','Support, SOPs & Telugu FAQ','SLA table, meet-point SOP, incident playbook, తెలుగు ప్రశ్నలు'],
  ['org','🏢','Organisation — 27 teams','Ola/Rapido/Uber-style teams, round-table decisions, KPIs'],
  ['marketing','📣','Marketing & scale','Mana Vizag, influencers, CAC calculator, 90-day plan'],
  ['appstore','📱','Download & app stores','Website → PWA → Play Store → App Store, listing & data-safety prep']]
  .map(function(r){return '<button class="menu-row" onclick="openCo(\''+r[0]+'\',\''+from+'\')">'
   +'<span class="ic">'+r[1]+'</span><span class="grow"><b>'+r[2]+'</b>'
   +'<div class="sub" style="font-size:12.5px">'+r[3]+'</div></span>'
   +'<span style="color:var(--blue);font-weight:700">→</span></button>';}).join('');
}

/* ---------- Security & hacker protection ---------- */
function scrSecurity(){
 var h=coHead('🔐','Security & hacker protection','Planned backend defences — not live yet · Vizag first, Hyderabad second');
 h+='<div class="card" style="background:var(--greenbg);border-color:transparent"><b>🛡️ Planned for the pilot backend — not live</b>'
  +'<p class="sub" style="margin:7px 0 0">These are design requirements for launch, not live protections on this demo. '
  +'This demo page has no backend — no real bookings, OTPs or payments happen here; theme/demo wallet choices stay on this device.</p></div>';
 h+='<div class="card"><b style="font-size:16.5px">🧱 Firewall & perimeter</b>'
  +mr('🛡️','Cloudflare WAF + DDoS protection','Web application firewall in front of every Poolish domain; bot and flood traffic filtered before it reaches the app')
  +mr('🚦','Rate limiting everywhere','Per-IP and per-account limits on login, OTP, booking and payment endpoints — brute force gets throttled, then blocked')
  +mr('🔒','CORS locked to Poolish domains','Only poolish domains may call the API. A test request from an evil origin was blocked')
  +mr('🪖','Helmet security headers','HSTS, Content-Security-Policy and friends on every response — clickjacking and script-injection hardening')
  +'</div>';
 h+='<div class="card"><b style="font-size:16.5px">🔑 Accounts, OTP & payments</b>'
  +mr('📲','Hashed OTPs + 3-try lockout','OTPs are stored hashed, expire fast, and lock after 3 wrong tries. Never share your OTP — Poolish will never ask for it')
  +mr('🎫','JWT sessions, 1-hour expiry','Short-lived tokens; a stolen token dies within the hour and can be revoked server-side')
  +mr('💳','Razorpay webhook signature verification','Payments are confirmed only by signed webhooks — a forged “payment success” was tested and rejected')
  +mr('🧼','Input validation, injection-proof queries','Every field validated; parameterised SQL only, so SQL injection has nowhere to land')
  +mr('🎭','Masked phone numbers','Riders and drivers call through masked numbers — real mobiles are never exposed in a pool')
  +'</div>';
 h+='<div class="card"><b style="font-size:16.5px">🗂️ Data, privacy & recovery</b>'
  +pr('Location data','Auto-expires after the trip ends')
  +pr('DPDP consent','Purpose-wise consent, download & delete controls in app')
  +pr('Audit logs','Every admin action and fare change is logged with who + when')
  +pr('Device fraud flags','Emulators, rooted devices and OTP-abuse patterns flagged for review')
  +pr('Backups','Encrypted, daily, restore-tested')
  +pr('Incident response','Written playbook: detect → contain → notify → post-mortem')
  +pr('Penetration test','Budgeted before public launch + after every major release')
  +'</div>';
 h+='<div class="card"><b style="font-size:16.5px">🧪 Tested like a QA-led startup</b>'
  +mr('🎭','Playwright E2E','Full booking journey automated — including the GITAM exact-drop search')
  +mr('🔌','API contract tests (planned)','Matching, fare and payment contracts to be verified in CI before launch')
  +mr('📈','Load test','Peak flight-bank simulation — 500 concurrent riders')
  +mr('💥','Payment chaos tests','Failure, retry, double-charge and webhook-forgery cases')
  +'</div>';
 h+='<div class="card"><b style="font-size:16.5px">⚙️ Scale infrastructure (ready to switch on)</b>'
  +pr('Redis','OTP + rate-limit store at scale')
  +pr('WebSockets','Demo trip tracking without polling')
  +pr('Push notifications','Pool, driver and safety alerts')
  +pr('Sentry','Crash + error monitoring with alerts')
  +pr('CI/CD + staging','Every change tested before production; zero-downtime deploys')
  +'</div>';
 h+='<button class="btn blue" onclick="openCo(\'legal\',coReturn)">⚖️ Legal & privacy policies →</button>';
 return h;
}

/* ---------- Legal & policies ---------- */
function scrLegal(){
 var h=coHead('⚖️','Legal & policies','Draft summaries for the pilot — final legal review before launch');
 var docs=[
  ['📜 Terms of use (draft)','Draft only — not a live contract. Poolish plans to match airport passengers into shared cab pools by arrival-ready time + corridor. Fares here are indicative; final fare, guarantee, wait-window and meet-point rules are to be confirmed before launch. Riders would travel on the flight they checked, carry valid ID, and meet at the designated pickup point (TBC). Misuse — fake PNRs, OTP sharing, harassment — would lead to removal.'],
  ['🔐 Privacy policy (DPDP, draft)','Draft only. This demo has no backend and sends no booking data anywhere; theme and demo wallet/promo choices are stored on this device. At launch, Poolish would collect only what pooling needs, with DPDP consent, view/download/delete controls, masked numbers and location expiry — final policy after legal review.'],
  ['🧾 Refund & cancellation policy (draft)','Draft only — refund, cancellation, credit and no-show terms are not approved yet. Proposed direction: free cancellation until a driver is assigned, full release if Poolish/driver/flight cancels, and a wait / capped-solo / refund choice if no pool forms. Timelines and amounts TBC after legal and payments review.'],
  ['🧑‍✈️ Driver agreement (draft)','Draft only — no driver is onboarded yet. Drivers would be independent partners with licence, vehicle RC, insurance and airport-permit checks. Commission is not approved (D2 open; 15% is a planning assumption only) and no airport queue or earnings floor is approved or funded. Payout cycle, SOP, fatigue limits and appeal process TBC after legal review.'],
  ['🛡️ Insurance & liability (draft)','Draft only — no trip insurance policy exists yet and no amount is approved. Insurance, SOS evidence handling and failed-pool liability/guarantee terms are to be confirmed with insurers and legal review before launch. In a real emergency, call 112.'],
  ['📣 Grievance & nodal officer','In-app support first (see Support SLAs). If unresolved, escalate to the Grievance Officer — acknowledged within 24 hours, resolved within 15 days as required under consumer-protection and IT rules, with the nodal officer contact published in the app and on the website before launch. Every complaint gets a ticket ID you can track.']
 ];
 h+='<div class="card"><b style="font-size:16.5px">⚖️ Policy summaries</b>'
  +docs.map(function(d){return '<details><summary>'+d[0]+'</summary><p>'+d[1]+'</p></details>';}).join('')
  +'<p class="sub" style="margin:12px 0 0">Plain-language summaries of the drafted documents (terms, privacy, refund, driver agreement). '
  +'The signed versions ship with the pilot after legal review — nothing here is a live contract in this demo.</p></div>';
 h+='<div class="card"><b style="font-size:16.5px">🏛️ Compliance checklist before launch</b>'
  +pr('Airport permission','LOI with VTZ / HYD authorities — critical path, no launch without pickup rights')
  +pr('Aggregator licence','AP & Telangana rules + fare-cap compliance tracked in Admin')
  +pr('Trademark','Poolish name + logo registration filed')
  +pr('GST','5% included in fare, breakup on every invoice')
  +pr('Company & tax','Incorporation, GSTIN, TDS on driver payouts')
  +'</div>';
 h+='<button class="btn blue" onclick="openCo(\'support\',coReturn)">🎧 Support, SOPs & Telugu FAQ →</button>';
 return h;
}

/* ---------- Support, SOPs & Telugu FAQ ---------- */
function scrSupport(){
 var h=coHead('🎧','Support & SOPs','SLAs, meet-point SOP, incident playbook, తెలుగు FAQ');
 h+='<div class="card"><b style="font-size:16.5px">⏱️ Support SLA — what we promise</b>'
  +pr('🆘 SOS pickup','Under 60 seconds, 24×7')
  +pr('💬 Live-trip chat','First reply under 2 minutes')
  +pr('🎫 General ticket','First response under 4 hours')
  +pr('🧾 Refund decision','Under 48 hours')
  +pr('🧳 Lost & found update','Under 24 hours')
  +pr('📣 Grievance escalation','Acknowledged 24h · resolved 15 days')
  +'<p class="sub" style="margin:11px 0 0">Channels: in-app chat, WhatsApp updates, call (masked), email. Telugu and Hindi support from day one in Vizag & Hyderabad.</p></div>';
 h+='<div class="card"><b style="font-size:16.5px">📍 Meet-point SOP — every pool, same drill</b>'
  +[['1','Rider lands','Push + WhatsApp: belt, meet point ('+meetPoint()+'), pool code and driver plate.'],
    ['2','Riders check in','Tap “I\'m here” at the Poolish pillar at the designated pickup point (TBC); name board for parents/elderly bookings.'],
    ['3','Driver stages','Cab waits in the designated pickup point (TBC); driver sees rider count, bags and drop order.'],
    ['4','OTP start','Driver enters the pool OTP only when all riders are in; no OTP, no trip — no exceptions.'],
    ['5','Drop order','Exact drops in route order; fare already locked, nothing to negotiate.'],
    ['6','Close-out','Rating, invoice and Miles land in the app; lost-item check prompt to the driver.']]
   .map(function(s){return mr(s[0]+'️⃣',s[1],s[2]);}).join('')+'</div>';
 h+='<div class="card" style="border:2px solid #D64545"><b style="font-size:16.5px">🆘 Incident playbook — after SOS</b>'
  +mr('📞','0–60 seconds','Planned: safety desk calls the rider; location and trip record freeze as evidence (not live)')
  +mr('🚕','Driver instructed','Stop at the nearest safe public place; support stays on the line')
  +mr('🚨','112 handoff if needed','Location, plate, driver and co-passenger details packaged for police; emergency contact notified')
  +mr('✅','Aftercare','Fare waived, follow-up check-in, driver/co-passenger reviewed before their next pool, incident report filed')
  +'<button class="btn sos-btn" style="margin-top:13px" onclick="openScenario(\'sos\')">▶ Simulate the post-SOS flow</button></div>';
 h+='<div class="card"><b style="font-size:16.5px">🧳 Lost & found chain</b>'
  +pr('Report','In-app within 7 days of the trip')
  +pr('Driver check','Driver confirms item + photo within 4 hours')
  +pr('Handover','Arrivals desk pickup or courier at cost; ID checked')
  +pr('Unclaimed','Held 30 days, then donated/disposed with a record')
  +'</div>';
 var teFaqs=[
  ['నా ఫ్లైట్ ఆలస్యమైతే ఏమవుతుంది?','మీ పూల్ సమయం ఫ్లైట్‌తో పాటు ఆటోమేటిక్‌గా మారుతుంది. ఛార్జీ లాక్ అయి ఉంటుంది, మళ్లీ బుక్ చేయాల్సిన అవసరం లేదు.'],
  ['మేము ఎక్కడ కలుస్తాము?','అరైవల్స్ లోపల Poolish మీట్ పాయింట్ వద్ద. మీ రైడ్ పాస్‌లో ఖచ్చితమైన స్థలం, డ్రైవర్ నంబర్ ప్లేట్ మరియు OTP ఉంటాయి.'],
  ['మహిళల కోసమే పూల్ ఉందా?','ఉంది. ID ధృవీకరించిన మహిళా ప్రయాణికులు మాత్రమే ఆ పూల్‌లో చేరగలరు — మ్యాచింగ్‌లోనే కఠినంగా అమలు చేస్తాము.'],
  ['పూల్ ఏర్పడకపోతే?','పూల్ గ్యారంటీ: అదే ఛార్జీకి సోలో క్యాబ్, లేదా కొంచెం ఎక్కువ వేచి ఉండటం, లేదా ఉచితంగా రద్దు చేసి క్రెడిట్ పొందడం — మీ ఇష్టం.'],
  ['చెల్లింపు ఎలా చేయాలి?','ప్రయాణం తర్వాత UPI, కార్డ్ లేదా నగదుతో. ఛార్జీ ముందే లాక్ అవుతుంది, సర్జ్ ఉండదు. ఇన్వాయిస్ యాప్‌లోనే వస్తుంది.'],
  ['నా వస్తువు క్యాబ్‌లో మర్చిపోతే?','యాప్‌లో లాస్ట్ & ఫౌండ్‌లో రిపోర్ట్ చేయండి. డ్రైవర్ 4 గంటల్లో ధృవీకరిస్తారు, 24 గంటల్లో మీకు అప్‌డేట్ వస్తుంది.']
 ];
 h+='<div class="card"><b style="font-size:16.5px">🇮🇳 తెలుగులో తరచుగా అడిగే ప్రశ్నలు</b>'
  +teFaqs.map(function(f){return '<details><summary>'+f[0]+'</summary><p>'+f[1]+'</p></details>';}).join('')
  +'<p class="sub" style="margin:12px 0 0">हिन्दी सहायता भी उपलब्ध है — support in Hindi is available on chat and call for Hyderabad riders.</p></div>';
 h+='<div class="grid2"><button class="btn blue" style="min-height:52px" onclick="openSupportChat()">💬 Support chat</button>'
  +'<button class="btn ghost" style="min-height:52px" onclick="go(\'supportconsole\')">🎧 Support console</button></div>';
 return h;
}

/* ---------- Organisation — 27 teams ---------- */
function scrOrg(){
 var h=coHead('🏢','Organisation','27 teams, Ola/Rapido/Uber-style — functions first, headcount on KPI gates');
 h+='<div class="card" style="background:linear-gradient(135deg,#102A43,#1E88E5);color:#fff;border:none">'
  +'<b style="font-size:16.5px">🏢 The round-table principle</b>'
  +'<p style="margin:8px 0 0;font-weight:700;line-height:1.55;opacity:.94">Every function a big cab company has, owned from day one — '
  +'but people are hired only when a KPI gate is hit. That is how Rapido and Ola started lean. One owner per metric, weekly targets: pools/day, match rate, driver utilisation, CAC.</p></div>';
 var groups=[
  ['⚙️ Engineering · 8 teams',[
   ['Backend','Matching, fares, payments APIs · KPI: uptime, match latency'],
   ['Mobile','Rider + driver apps · KPI: crash-free sessions'],
   ['Web / PWA','Website, installable app, SEO · KPI: booking conversion'],
   ['QA & Automation','Playwright E2E, API contracts, load tests · KPI: escaped defects'],
   ['DevOps / SRE','CI/CD, Cloudflare, backups, alerts · KPI: zero downtime in flight banks'],
   ['Data Engineering','Funnel events, flight-bank demand forecast · KPI: forecast accuracy'],
   ['ML & Pricing','Wait-vs-save pricing, supply prediction · KPI: pool fill rate'],
   ['Security','WAF, pen-tests, fraud flags · KPI: incidents, OTP abuse rate']]],
  ['🧭 Product · 3 teams',[
   ['Product Management','Roadmap, kill features that do not move pools/day · KPI: match rate 80%'],
   ['Design (UI/UX)','One-step flow, Telugu-first, parents & students tested · KPI: booking completion'],
   ['User Research','FDE-style field work at VTZ arrivals, first 30 days · KPI: friction fixes/week']]],
  ['🛫 Operations · 7 teams',[
   ['City Ops — Vizag','Pilot city: 3 corridors first · KPI: pools/day'],
   ['City Ops — Hyderabad','Revenue city, HITEC corridor · KPI: commission/day'],
   ['Driver Supply','Onboarding, KYC, queue design, earnings-support design (TBC) · KPI: drivers online at banks'],
   ['Airport Ops','LOI, bay, meet-point SOP · KPI: pickup time'],
   ['Support / CX','Chat, WhatsApp, Telugu/Hindi · KPI: SLA adherence'],
   ['Trust & Safety','SOS desk, women-only enforcement, incidents · KPI: SOS pickup <60s'],
   ['Quality & Training','Driver training manual, audits · KPI: rider rating 4.8★']]],
  ['📣 Business · 4 teams',[
   ['Growth & Marketing','Mana Vizag, influencers, referrals · KPI: CAC under ₹150'],
   ['Partnerships','Airlines, OTAs, hotels, travel agents · KPI: partner pools/day'],
   ['Corporate Sales','GST billing accounts, fleet deals · KPI: corporate trips'],
   ['PR & Communications','Launch story, airport relations · KPI: earned reach']]],
  ['💰 Finance · 2 teams',[
   ['FP&A','Unit economics, break-even ~578 pools/day equal mix · KPI: burn vs plan'],
   ['Payments & Risk','Razorpay, refunds, fraud, GST/TDS · KPI: refund time, chargebacks']]],
  ['⚖️ Legal, People & Strategy · 3 teams',[
   ['Legal & Compliance','Aggregator licence, DPDP, contracts · KPI: zero compliance misses'],
   ['People / HR','First hires only on KPI gates · KPI: time-to-hire'],
   ['Strategy / Founder’s Office','Moat: airport rights + data; be acquirable · KPI: milestone gates']]]
 ];
 h+=groups.map(function(g){
  return '<div class="card"><b style="font-size:16.5px">'+g[0]+'</b>'
   +g[1].map(function(t){return mr('▸',t[0],t[1]);}).join('')+'</div>';
 }).join('');
 h+='<div class="card"><b style="font-size:16.5px">🎙️ Round-table decisions (12 roles)</b>'
  +pr('1 · Pilot first','Vizag → Hyderabad → metros; no metros until match rate 80%')
  +pr('2 · Airport LOI','Critical path — everything else is secondary until signed')
  +pr('3 · Safety before scale','Verification, women-only enforcement, SOS desk — planned, not live')
  +pr('4 · Data from day one','Every funnel step tracked; data is the acquisition moat')
  +pr('5 · Own the niche','Do not fight Uber city rides — own airport arrivals pooling')
  +pr('6 · Honest economics','Break-even ~578 pools/day at equal VTZ/HYD mix (~400 only if HYD-heavy)')
  +pr('7 · CAC discipline','Kill any channel above ₹150 CAC within 2 weeks')
  +pr('8 · Field first','Sit at VTZ arrivals for 30 days; fix friction the same day')
  +'</div>';
 h+='<div class="grid2"><button class="btn" style="min-height:54px" onclick="openCo(\'governance\',coReturn)">🏛️ Governance &amp; responsibility</button>'
  +'<button class="btn blue" style="min-height:54px" onclick="openCo(\'marketing\',coReturn)">📣 Marketing &amp; scale</button></div>';
 return h;
}

/* ---------- Corporate Governance & Responsibility ----------
   Full organisation-level governance inside the Combined app, matching
   Admin/Website: board & committees, RACI finder, delegation checker,
   India compliance calendar, internal controls & audit, whistleblower /
   POSH, ESOP & succession, crisis & ESG, investor reporting, the
   25-policy register and the 27-team responsibility map.
   Framework to adopt at incorporation — no invented directors, auditors
   or filings; CA/CS/legal counsel confirm before legal reliance. */
var gov={amt:75000,cat:'spend',raci:'airport',wbCat:'fraud',anon:true,wbText:'',wbSent:false,crisis:'safety'};
function govJump(id){var el=document.getElementById(id);if(el)el.scrollIntoView({behavior:'smooth',block:'start'});}
function govInr(n){return '₹'+Number(n).toLocaleString('en-IN');}
var GOV_RACI=[
 ['airport','Airport LOI / pickup rights','City Ops + Airport Ops','CEO','Legal, Finance, Trust & Safety','Board, all city teams'],
 ['fare','Fare or commission change','ML & Pricing + Product','CEO (Board if &gt;10% corridor impact)','Finance, Driver Supply, Support','Riders & drivers via app notice'],
 ['deactivate','Driver deactivation','Driver Supply + Quality','Head of Operations','Trust & Safety, Legal','Support (appeal window 7 days)'],
 ['safety','Safety incident / SOS escalation','Trust & Safety desk','Head of Trust & Safety','Legal, PR, City Ops','CEO immediately; Board if serious'],
 ['breach','Data breach / DPDP incident','Security team','DPO / CTO','Legal, PR, Support','Board; regulator assessment with counsel'],
 ['city','New city launch (metros)','Strategy + City Ops','Board','Finance, Legal, Growth','Investors, all teams'],
 ['refund','Refund exception above policy','Support / CX','Head of CX within delegation limits','Payments & Risk, Finance','Rider with ticket ID'],
 ['campaign','Marketing campaign / influencer deal','Growth & Marketing','CEO within delegation limits','Finance, Legal, Product','City Ops'],
 ['hire','Senior hire / ESOP grant','People / HR','Board via Nomination & Remuneration Committee','Finance, Legal','Team (role-level announcement)'],
 ['fundraise','Fundraise / investor terms','Founder / CEO','Board & shareholders as required','Legal, Finance (FP&A)','Employees at the right stage'],
 ['release','App release to production','Mobile + QA & Automation','Head of Engineering','Security, Product, Support','Drivers & riders via release notes'],
 ['partner','Airline / OTA / hotel partnership','Partnerships','CEO','Legal, Product, Finance','Board in monthly update']
];
var GOV_CRISIS={
 safety:['🆘 Safety incident','0–60s: SOS desk calls rider, location + trip record frozen as evidence','Driver stops at nearest safe public place; support stays on line','112 handoff pack: location, plate, driver, co-passengers; emergency contact notified','CEO informed same hour; Board + insurer within 24h if serious','Aftercare, fare waived, review before any party pools again, written post-mortem in 72h'],
 breach:['🔐 Data breach','Contain: revoke tokens/keys, isolate affected service, preserve logs','Security + DPO assess scope: what data, whose, how many','Legal assesses DPDP notification duties with counsel — no guessing','Affected users told plainly: what happened, what we did, what to do','Board notified; pen-test + control fixes tracked to closure'],
 outage:['📴 App / matching outage in a flight bank','SRE declares incident, status banner in app + WhatsApp to waiting pools','Manual fallback: support matches via masked in-app contact at meet point, deadline rules honoured','Drivers staged by queue position; no rider left without a cab plan','CEO update every 30 min until pools clear','Post-mortem in 72h: cause, blast radius, prevention owner'],
 protest:['🚕 Driver protest / supply shock','City Ops + Driver Supply meet driver reps same day — listen first','Check facts: earnings, queue fairness, dead-km data on the table','Interim guarantee top-up only with CEO approval under delegation','No retaliation for peaceful representation; deactivation rules unchanged','Written summary to drivers + Board note if city supply is at risk'],
 permission:['🛬 Airport permission / licence risk','Stop-and-check: no operations beyond what permission allows','Legal + CEO engage airport authority / transport dept with compliance file','Riders with bookings: proactive refund + alternative cab guidance','Board + investors informed with timeline and options','Restart only on written clearance — permission is the moat, protect it']
};
function govApprover(){
 if(gov.cat==='safety')return ['Head of Trust & Safety','Safety overrides spend limits. CEO informed immediately; Board within 24 hours if serious injury, police case or media attention.'];
 if(gov.cat==='data')return ['DPO / CTO + Security Lead','CEO and Board notified the same day. Legal assesses DPDP reporting with counsel before any external statement.'];
 if(gov.amt<=25000)return ['Team Lead','Within the ₹25,000 lead limit. Maker-checker still applies: requester ≠ approver, bill/invoice attached.'];
 if(gov.amt<=500000)return ['CEO','Above lead limit, within the ₹5 lakh CEO limit. Finance verifies budget head and GST/TDS treatment before release.'];
 return ['Board','Above ₹5 lakh: Board approval (or Board-approved budget line) required. Related-party interest must be declared and minuted.'];
}
function scrGovernance(){
 var back=coReturn==='about'?['‹ About',"goTab('about')"]
  :coReturn==='profile'?['‹ Profile',"go('profile')"]
  :coReturn==='pitch'?['‹ Pitch',"go('pitch')"]
  :['‹ About',"goTab('about')"];
 var body='';
 /* honest framing + stage gates */
 body+='<div class="ccard" style="background:linear-gradient(135deg,#102A43,#1E88E5);color:#fff;border:none">'
  +'<div class="row between"><b style="font-size:16.5px">🏛️ Governed like a real company, from day one</b><span class="badge b-amber">FRAMEWORK</span></div>'
  +'<p style="margin:8px 0 0;font-weight:700;line-height:1.55;opacity:.94">Board, committees, RACI, money limits, compliance, audit, ethics and investor reporting — '
  +'stage-gated from Vizag pilot to Hyderabad scale to metros. This is the framework to adopt at incorporation: no invented directors, auditors or filings, '
  +'and a CA / CS / lawyer confirms every legal item before reliance.</p></div>';
 body+='<div class="chips" role="navigation" aria-label="Governance sections">'
  +[['gov-board','🏛️ Board'],['gov-raci','🧭 RACI'],['gov-approve','💸 Approvals'],['gov-compliance','🗓️ Compliance'],
    ['gov-ethics','📣 Ethics & POSH'],['gov-people','🌱 ESOP & ESG'],['gov-policies','📜 Policies'],['gov-teams','🏢 27 teams']]
   .map(function(c){return '<button class="chip" onclick="govJump(\''+c[0]+'\')">'+c[1]+'</button>';}).join('')+'</div>';
 body+='<div class="ccard"><b style="font-size:16.5px">🪜 Governance maturity — stage gates</b>'
  +pr('Stage 1 · Vizag pilot','Founder + advisors · monthly governance review · delegation + maker-checker live')
  +pr('Stage 2 · Hyderabad scale','Board meets quarterly · Audit/Risk + Safety committees active · internal audit starts')
  +pr('Stage 3 · Fundraise / metros','Investor + independent director · full committee set · statutory audit · ESOP pool formalised')
  +pr('Rule','No metro launch until match rate 80%, safety SLA proven and compliance calendar green for 2 quarters')
  +'</div>';

 /* board & committees */
 body+='<div class="ccard gov-sec" id="gov-board"><b style="font-size:16.5px">🏛️ Board of Directors</b>'
  +mr('👤','Founder / CEO — Rohith Yadav Nambaru','Strategy, airport partnerships, product. Accountable to the Board for pools/day, safety and cash')
  +mr('💼','Investor director (post-fundraise)','Appointed under shareholder agreement; reserved matters need investor consent')
  +mr('🧑‍⚖️','Independent director (Stage 3)','Chairs Audit & Risk; no business relationship with the company')
  +mr('🗓️','Board rhythm','Quarterly meetings + monthly written update; 7-day notice, agenda + board pack in advance, minutes signed and stored')
  +mr('⚖️','Fiduciary basics','Declare conflicts, related-party transactions only at arm’s length with Board approval, no personal use of company assets')
  +'</div>';
 body+='<div class="ccard"><b style="font-size:16.5px">👥 Six Board committees</b>'
  +mr('🔍','1 · Audit & Risk','Quarterly · financials, internal controls, fraud, insurance, risk register')
  +mr('🌱','2 · Nomination & Remuneration','Half-yearly · senior hires, comp bands, ESOP grants, succession')
  +mr('🛡️','3 · Safety & Trust','Monthly in pilot · SOS SLA, women-only enforcement, incident reviews')
  +mr('🔐','4 · Technology & Data (DPDP)','Quarterly · security, pen-tests, data retention, AI/pricing fairness')
  +mr('📣','5 · Ethics, POSH & ICC','As needed + annual report · whistleblower cases, POSH complaints, code of conduct')
  +mr('🌍','6 · ESG & Driver Welfare','Half-yearly · EV share, dead-km, driver earnings support (TBC, not approved), accessibility')
  +'<p class="sub" style="margin:11px 0 0">Committees recommend; the Board decides. Every committee has a written charter, a named chair role and minutes.</p></div>';

 /* RACI finder */
 var raci=GOV_RACI.filter(function(r){return r[0]===gov.raci;})[0]||GOV_RACI[0];
 body+='<div class="ccard gov-sec" id="gov-raci"><b style="font-size:16.5px">🧭 RACI finder — who owns this decision?</b>'
  +'<p class="sub" style="margin:7px 0 0">32-decision RACI in the governance package; the 12 that matter most, here. One <b style="color:var(--ink)">A</b>ccountable owner per decision — never two.</p>'
  +'<label class="f" for="govRaciSel">Decision</label>'
  +'<select id="govRaciSel" onchange="gov.raci=this.value;render()">'
  +GOV_RACI.map(function(r){return '<option value="'+r[0]+'"'+(gov.raci===r[0]?' selected':'')+'>'+r[1]+'</option>';}).join('')+'</select>'
  +'<div style="margin-top:14px">'
  +pr('🟢 R — Responsible (does it)',raci[2])
  +pr('🟠 A — Accountable (owns it)',raci[3])
  +pr('🔵 C — Consulted (before)',raci[4])
  +pr('⚪ I — Informed (after)',raci[5])
  +'</div></div>';

 /* delegation checker */
 var ap=govApprover();
 body+='<div class="ccard gov-sec" id="gov-approve"><b style="font-size:16.5px">💸 Delegation checker — who can approve this?</b>'
  +'<label class="f" for="govCat">Type of decision</label>'
  +'<select id="govCat" onchange="gov.cat=this.value;render()">'
  +[['spend','Spend / purchase'],['contract','Contract / vendor commitment'],['hire','Hire / salary commitment'],
    ['refund','Refund / compensation exception'],['safety','Safety incident response'],['data','Data breach / security incident']]
   .map(function(c){return '<option value="'+c[0]+'"'+(gov.cat===c[0]?' selected':'')+'>'+c[1]+'</option>';}).join('')+'</select>'
  +'<label class="f" for="govAmt">Value / commitment — <span style="color:var(--orange)">'+govInr(gov.amt)+'</span></label>'
  +'<input type="range" id="govAmt" aria-label="Commitment value in rupees" min="5000" max="2000000" step="5000" value="'+gov.amt+'" oninput="gov.amt=+this.value;render()">'
  +'<div class="map-info" style="margin-top:6px">✅ Approver: <b>'+ap[0]+'</b><div class="sub" style="font-size:13.5px;margin-top:4px">'+ap[1]+'</div></div>'
  +'<div style="margin-top:12px">'
  +pr('Team Lead','Up to ₹25,000')
  +pr('CEO','₹25,001 – ₹5,00,000')
  +pr('Board','Above ₹5,00,000 · related-party items at any value')
  +pr('Never delegated','Safety stand-down, data-breach disclosure, airport-permission commitments')
  +'</div></div>';

 /* compliance calendar */
 body+='<div class="ccard gov-sec" id="gov-compliance"><b style="font-size:16.5px">🗓️ India compliance calendar</b>'
  +'<p class="sub" style="margin:7px 0 4px">Owner: Legal & Compliance, with external CA/CS. Dates confirmed by the CA/CS each year — this is the checklist, not legal advice.</p>'
  +pr('Monthly','GST returns & payment · TDS deduction/payment · PF/ESI (when applicable) · driver payout TDS')
  +pr('Quarterly','TDS returns · Board meeting & minutes · advance tax · aggregator-licence conditions review (AP & Telangana)')
  +pr('Half-yearly','DPDP consent & retention audit · access-rights review · BCP/DR drill · committee reports to Board')
  +pr('Annually','MCA annual filings & financial statements · statutory audit · income-tax return · POSH annual report · insurance renewal · trademark watch')
  +pr('Event-based','Director/share changes · ESOP grants · new city licence · data-breach assessment · airport LOI milestones')
  +pr('Always on','Fare-cap compliance · grievance SLA (ack 24h, resolve 15 days) · women-only enforcement audit')
  +'</div>';

 /* controls & audit */
 body+='<div class="ccard"><b style="font-size:16.5px">🔍 Internal controls & audit</b>'
  +mr('✋','Maker-checker on money','Requester ≠ approver ≠ payer for refunds, payouts and vendor payments')
  +mr('🧾','Fare & refund audit trail','Every fare change, surge and refund logged with who + when + reason')
  +mr('🔑','Access control','Least-privilege admin roles, quarterly access review, instant revocation on exit')
  +mr('📦','Reconciliations','Daily Razorpay ↔ bank ↔ trips; weekly driver payout statement; cash-deposit tracking')
  +mr('🧪','Internal audit','Quarterly from Stage 2: safety, refunds, driver KYC, data deletion requests')
  +mr('🏦','Statutory audit','Independent CA firm from first full financial year / fundraise, whichever is earlier')
  +'</div>';

 /* whistleblower + POSH */
 body+='<div class="ccard gov-sec" id="gov-ethics"><b style="font-size:16.5px">📣 Whistleblower & ethics</b>'
  +'<p class="sub" style="margin:7px 0 0">Fraud, safety cover-ups, bribery, harassment, data misuse — report without fear. '
  +'Anti-retaliation is Board policy: nobody is punished for a good-faith report. Cases go to the Audit & Risk / Ethics committee, not your manager.</p>'
  +'<label class="f">Category</label><div class="chips">'
  +[['fraud','💰 Fraud'],['safety','🛡️ Safety'],['bribery','🎁 Bribery / gifts'],['harassment','🚫 Harassment'],['data','🔐 Data misuse'],['other','📝 Other']]
   .map(function(c){return '<button class="chip'+(gov.wbCat===c[0]?' on':'')+'" onclick="gov.wbCat=\''+c[0]+'\';gov.wbSent=false;render()">'+c[1]+'</button>';}).join('')+'</div>'
  +'<div class="row between" style="padding:14px 0 4px"><span style="font-weight:700">Report anonymously</span>'
  +'<button class="switch'+(gov.anon?' on':'')+'" role="switch" aria-checked="'+gov.anon+'" aria-label="Report anonymously" onclick="gov.anon=!gov.anon;render()"></button></div>'
  +'<label class="f" for="govWbText">What happened? (demo — nothing is sent)</label>'
  +'<textarea id="govWbText" placeholder="Facts, dates, who was involved. Do not include passwords or OTPs." oninput="gov.wbText=this.value">'+esc(gov.wbText)+'</textarea>'
  +(gov.wbSent
    ?'<div class="map-info" style="margin-top:14px">✅ Demo report recorded · Ref <b>PL-GOV-DEMO-001</b> · '+(gov.anon?'Anonymous':'Named')+' · Category: '+gov.wbCat
      +'<div class="sub" style="font-size:13.5px;margin-top:4px">In the real system: acknowledged in 48 hours, investigated by the Ethics committee, outcome shared with the reporter where possible. Nothing was transmitted from this demo.</div></div>'
    :'<button class="btn blue" style="margin-top:14px" onclick="gov.wbSent=true;render();toast(\'Demo whistleblower report recorded — nothing sent\')">Submit demo report</button>')
  +'</div>';
 body+='<div class="ccard"><b style="font-size:16.5px">🚺 POSH — prevention of sexual harassment</b>'
  +pr('Internal Committee (ICC)','Constituted as POSH Act requires, with an external member; names published in office + app')
  +pr('Who can complain','Any employee, driver partner or rider — in-app, email or in person; Telugu/Hindi support')
  +pr('Timelines','Complaint window and inquiry timelines per POSH Act, confirmed by counsel; interim relief available')
  +pr('Confidentiality','Strict — identities protected; retaliation is a disciplinary offence')
  +pr('Training','Annual POSH + code-of-conduct training for staff and driver partners')
  +'</div>';

 /* ESOP, comp, succession */
 body+='<div class="ccard gov-sec" id="gov-people"><b style="font-size:16.5px">🌱 ESOP, compensation & succession</b>'
  +pr('ESOP pool','Created at fundraise (Board + shareholder approved); grants only via Nomination & Remuneration Committee')
  +pr('Vesting (illustrative)','4 years with 1-year cliff, monthly thereafter — final terms in the ESOP scheme document')
  +pr('Comp bands','Role-level bands, reviewed annually; no individual salary negotiation outside band without CEO + NRC')
  +pr('Founder comp','Set by Board/NRC, disclosed to investors — no informal drawings')
  +pr('Succession','Named deputy for CEO, City Ops and Trust & Safety; emergency authority matrix if a leader is unreachable')
  +pr('Key-person risk','Documented playbooks + shared credentials vault so no single person is a single point of failure')
  +'</div>';

 /* crisis drill + ESG */
 var cr=GOV_CRISIS[gov.crisis]||GOV_CRISIS.safety;
 body+='<div class="ccard"><b style="font-size:16.5px">🚨 Crisis drill — pick a scenario</b>'
  +'<div class="chips" style="margin-top:12px">'
  +Object.keys(GOV_CRISIS).map(function(k){return '<button class="chip'+(gov.crisis===k?' on':'')+'" onclick="gov.crisis=\''+k+'\';render()">'+GOV_CRISIS[k][0]+'</button>';}).join('')+'</div>'
  +cr.slice(1).map(function(step,i){return mr((i+1)+'️⃣',step,'');}).join('')
  +'<p class="sub" style="margin:11px 0 0">One spokesperson (CEO or nominee), facts only, no blame in public. Drill half-yearly; post-mortem within 72 hours of any real incident.</p></div>';
 body+='<div class="ccard"><b style="font-size:16.5px">🌍 ESG & responsibility</b>'
  +pr('Emissions','Pooling cuts cars per flight bank; report pools, shared km and estimated CO₂ saved (method disclosed)')
  +pr('EV transition','EV driver incentives + charging windows between flight banks; EV share tracked quarterly')
  +pr('Dead-km','Return-pool matching keeps empty running under 20% — good for drivers and air')
  +pr('Driver welfare','Earnings support TBC (not approved), fatigue cap, insurance, appeal rights, Telugu training — planned')
  +pr('Accessibility','Parents/elderly booking, wheelchair-aware matching, large-type + voice support')
  +pr('Community','Mana Vizag / Hyderabad hiring first; airport-area jobs and agent network')
  +'</div>';

 /* investor reporting */
 body+='<div class="ccard"><b style="font-size:16.5px">📈 Investor reporting</b>'
  +pr('Monthly update','Pools/day, match rate, CAC, commission/pool, cash runway, safety incidents, top 3 risks')
  +pr('Quarterly board pack','P&L vs plan, unit economics, compliance status, hiring vs KPI gates, decisions needed')
  +pr('Honest numbers','Break-even ~578 pools/day at equal VTZ/HYD mix (~400 only if HYD-heavy) — never rounded in our favour')
  +pr('Cap table','Single source of truth, updated on every grant/transfer; no side letters without Board knowledge')
  +pr('Data room','Incorporation, licences, LOI, contracts, audits, policy register — always investor-ready')
  +'<button class="btn ghost" style="margin-top:13px;min-height:50px" onclick="go(\'pitch\')">🦈 See the investor pitch</button></div>';

 /* policy register */
 var policies=[
  ['Code of conduct & ethics','People','Annual'],['Anti-bribery, gifts & hospitality','Legal','Annual'],
  ['Whistleblower & vigil mechanism','Audit & Risk Cttee','Annual'],['POSH','ICC / People','Annual'],
  ['DPDP privacy & data retention','DPO','Half-yearly'],['Information security','Security','Half-yearly'],
  ['IT acceptable use & assets','DevOps / SRE','Annual'],['Delegation of authority','Finance / Board','Annual'],
  ['Procurement & vendor management','Finance','Annual'],['Related-party transactions','Board','Annual'],
  ['Confidentiality & insider information','Legal','Annual'],['Driver partner code & deactivation appeals','Operations','Quarterly (pilot)'],
  ['Rider safety & women-only pools','Trust & Safety','Quarterly'],['Refunds & compensation','CX / Finance','Quarterly'],
  ['Grievance redressal','Grievance Officer','Quarterly'],['Social media & PR','Communications','Annual'],
  ['Hiring, compensation & ESOP','NRC / People','Annual'],['Performance & PIP','People','Annual'],
  ['Leave, attendance & remote work','People','Annual'],['Travel & expenses','Finance','Annual'],
  ['ESG, EV & driver welfare','Strategy / Ops','Annual'],['Business continuity & disaster recovery','SRE','Half-yearly drill'],
  ['Incident & crisis communication','CEO Office','Half-yearly drill'],['Records retention & audit','Finance / Legal','Annual'],
  ['Investor reporting & cap table','Founder Office','Quarterly']];
 body+='<div class="ccard gov-sec" id="gov-policies"><b style="font-size:16.5px">📜 Policy register — 25 policies</b>'
  +'<p class="sub" style="margin:7px 0 4px">Every policy has an owner and a review date. Overdue reviews escalate to the Board.</p>'
  +policies.map(function(pol,i){return pr((i+1)+'. '+pol[0],pol[1]+' · '+pol[2]);}).join('')
  +'</div>';

 /* 27-team responsibility map */
 var teams=[
  ['Backend','Eng Lead','Uptime, match latency'],['Mobile','Mobile Lead','Crash-free sessions'],
  ['Web / PWA','Web Lead','Booking conversion'],['QA & Automation','QA Lead','Escaped defects'],
  ['DevOps / SRE','SRE Lead','Zero downtime in flight banks'],['Data Engineering','Data Lead','Forecast accuracy'],
  ['ML & Pricing','Pricing Lead','Pool fill rate, fare fairness'],['Security','Security Lead','Incidents, OTP abuse'],
  ['Product Management','Product Head','Match rate 80%'],['Design (UI/UX)','Design Lead','Booking completion'],
  ['User Research','Research Lead','Friction fixes / week'],['City Ops — Vizag','Vizag City Head','Pools/day (pilot)'],
  ['City Ops — Hyderabad','HYD City Head','Commission/day'],['Driver Supply','Supply Head','Drivers online at banks'],
  ['Airport Ops','Airport Ops Lead','Pickup time, LOI milestones'],['Support / CX','CX Head','SLA adherence'],
  ['Trust & Safety','Head of T&S','SOS pickup under 60s'],['Quality & Training','Quality Lead','Rider rating 4.8★'],
  ['Growth & Marketing','Growth Head','CAC under ₹150'],['Partnerships','Partnerships Lead','Partner pools/day'],
  ['Corporate Sales','Sales Lead','Corporate trips'],['PR & Communications','Comms Lead','Earned reach, crisis comms'],
  ['FP&A','Finance Head','Burn vs plan, break-even path'],['Payments & Risk','Payments Lead','Refund time, chargebacks'],
  ['Legal & Compliance','Legal Head / CS','Zero compliance misses'],['People / HR','People Head','Time-to-hire, POSH training'],
  ['Strategy / Founder Office','CEO','Milestone gates, investor updates']];
 body+='<div class="ccard gov-sec" id="gov-teams"><b style="font-size:16.5px">🏢 27-team responsibility map</b>'
  +'<p class="sub" style="margin:7px 0 4px">One accountable owner role per team, one headline KPI, escalation to the CEO — then the Board. Headcount only on KPI gates.</p>'
  +teams.map(function(tm,i){return pr((i+1)+'. '+tm[0],tm[1]+' · '+tm[2]);}).join('')
  +'<button class="btn ghost" style="margin-top:13px;min-height:50px" onclick="openCo(\'org\',coReturn)">🏢 Full 27-team organisation</button></div>';
 body+='<div class="ccard" style="background:var(--pale);border-color:transparent"><b>Honest status</b>'
  +'<p class="sub" style="margin:7px 0 0">Governance framework for the pilot-to-scale journey, mirrored in Admin and on the website. '
  +'Directors, committees, ICC and auditors are appointed at incorporation / fundraise — nothing here claims they already exist. '
  +'CA, CS and legal counsel confirm filings, POSH and DPDP duties before launch.</p></div>';

 var foot='<button class="btn" onclick="openCo(\'org\',coReturn)">🏢 27-team responsibility in full →</button>'
  +'<button class="btn ghost" style="min-height:48px" onclick="'+back[1]+'">'+back[0].replace('‹ ','Back to ')+'</button>';
 return '<div class="step"><div class="step-head"><div class="prog-row">'
  +'<button class="back-btn" onclick="'+back[1]+'" aria-label="Back">'+back[0]+'</button>'
  +'<div class="prog-track" role="progressbar" aria-valuenow="100" aria-valuemin="0" aria-valuemax="100"><i style="width:100%"></i></div>'
  +'<span class="prog-lbl">Governance</span></div>'
  +'<div class="step-title">Corporate Governance &amp; Responsibility 🏛️</div>'
  +'<div class="step-sub">Board, RACI, money limits, compliance, ethics and accountability — the company behind the cab, inside the app.</div>'
  +'</div><div class="step-body">'+body+'</div>'
  +'<div class="step-foot">'+foot+'</div></div>';
}

/* ---------- Marketing & scale ---------- */
var mkt={budget:100000,cac:150};
function scrMarketing(){
 var h=coHead('📣','Marketing & scale','Mana Vizag, influencers, agents, referrals — CAC under ₹150 or kill it');
 var riders=Math.round(mkt.budget/mkt.cac);
 var poolsDay=Math.round(riders/3/30);
 h+='<div class="card"><b style="font-size:16.5px">🧮 CAC calculator</b>'
  +'<label class="f" for="mktBudget">Monthly marketing budget — <span style="color:var(--orange)">₹'+mkt.budget.toLocaleString('en-IN')+'</span></label>'
  +'<input type="range" id="mktBudget" aria-label="Monthly marketing budget in rupees" min="10000" max="500000" step="10000" value="'+mkt.budget+'" oninput="mkt.budget=+this.value;render()">'
  +'<label class="f" for="mktCac">Cost per new rider (CAC) — <span style="color:var(--orange)">₹'+mkt.cac+'</span></label>'
  +'<input type="range" id="mktCac" aria-label="Cost per new rider in rupees" min="50" max="500" step="10" value="'+mkt.cac+'" oninput="mkt.cac=+this.value;render()">'
  +'<div class="kv3" style="margin-top:14px"><div class="box"><div class="v" style="color:var(--green)">'+riders.toLocaleString('en-IN')+'</div><div class="k">New riders / month</div></div>'
  +'<div class="box"><div class="v">~'+poolsDay+'</div><div class="k">Pools/day added</div></div>'
  +'<div class="box"><div class="v" style="color:var(--orange)">'+Math.round(poolsDay/578*100)+'%</div><div class="k">Of break-even 578</div></div></div>'
  +'<p class="sub" style="margin:11px 0 0">Illustrative: 3 riders per pool, one trip each. Partnership channels (agents, airline QR, hotel desks) aim for near-zero CAC — '
  +'every flight is fresh demand, daily. Rule: any channel above ₹150 CAC is killed within 2 weeks.</p></div>';
 h+='<div class="card"><b style="font-size:16.5px">📱 Channels, in launch order</b>'
  +mr('🌊','Mana Vizag & Vizag pages','Reels at VTZ arrivals: “Indicative ₹380–470 to MVP Colony, compatible co-passengers” — hyperlocal trust first')
  +mr('🏙️','Hyderabad pages & influencers','HITEC City / Gachibowli creators, airport-hack content, Telugu + Hindi cuts')
  +mr('🎓','GITAM & student pages','Exact-drop pooling to campus gates; semester-start campaigns')
  +mr('🧳','Travel agents','₹50 per booked pool — agents already sell the flight, add the cab')
  +mr('🏨','Hotel desks & airline QR','Landing SMS / boarding-pass QR: “Pool home from '+AP()+'”')
  +mr('🎁','Referral','₹100 credit to both sides; win-back ₹100 after a failed first pool')
  +mr('🛬','Arrivals board & bay branding','The meet point itself is the ad — every landing passenger walks past it')
  +'</div>';
 h+='<div class="card"><b style="font-size:16.5px">🗓️ 90-day scale plan</b>'
  +pr('Days 1–30 · Vizag pilot','3 corridors, airport LOI, Mana Vizag reels, FDE at arrivals. Gate: match rate 80%')
  +pr('Days 31–60 · Hyderabad','HITEC corridor, HYD pages + influencers, agent network. Gate: HYD pools/day climbing')
  +pr('Days 61–90 · Both cities','Referral push, corporate GST accounts, OTA/airline bundle talks')
  +pr('After proof','Metros coming soon: Mumbai, Delhi, Bengaluru, Chennai, Kolkata, Pune, Ahmedabad')
  +pr('Competitor clock','Ola/Uber/Rapido are big in city rides but weak at arrivals pooling — speed + airport rights is the moat')
  +'</div>';
 h+='<div class="card"><b style="font-size:16.5px">💸 What to spend, honestly</b>'
  +pr('Pilot marketing','₹50k–₹1L/month test budget, channel-wise CAC tracked weekly')
  +pr('Influencer posts','Pay per completed booking where possible, not per view (planned)')
  +pr('Agent commission (proposed)','₹50/pool — only on completed trips; terms TBC')
  +pr('Referral','₹100 + ₹100 — only after the friend’s first paid pool')
  +pr('Kill rule','CAC > ₹150 for 2 weeks → channel paused, budget moved')
  +'</div>';
 h+='<button class="btn blue" onclick="openCo(\'appstore\',coReturn)">📱 Download & app-store plan →</button>';
 return h;
}

/* ---------- Download & app stores ---------- */
function scrAppStore(){
 var h=coHead('📱','Download & app stores','Website first, then PWA, then Play Store & App Store');
 h+='<div class="card"><b style="font-size:16.5px">🪜 Launch sequence</b>'
  +mr('1️⃣','Website','poolish.in — waitlist and indicative corridor fares. No live booking yet.')
  +mr('2️⃣','Installable PWA','Add to Home Screen on Android & iPhone — app icon, offline pass, push-ready')
  +mr('3️⃣','Google Play','Android app for Play Store discovery; $25 one-time developer fee (approx.)')
  +mr('4️⃣','Apple App Store','iOS app; $99/year developer programme (approx.). Review-ready privacy labels below')
  +'</div>';
 h+='<div class="card"><b style="font-size:16.5px">📲 Install the PWA (no store needed)</b>'
  +pr('Android · Chrome','Menu ⋮ → “Install app” / “Add to Home screen”')
  +pr('iPhone · Safari','Share ⎋ → “Add to Home Screen”')
  +pr('Offline pass','OTP, plate, meet point & drop visible with zero signal')
  +'<button class="btn" style="margin-top:13px" onclick="showOfflinePass()">📴 Preview the offline pass</button></div>';
 h+='<div class="card"><b style="font-size:16.5px">🏪 Store listing — prepared</b>'
  +pr('App name','Poolish — Airport Cab Sharing')
  +pr('Short description','Pool your airport cab with compatible co-passengers (verification planned). Indicative fares, final fare confirmed at launch.')
  +pr('Keywords','airport cab, cab sharing, Vizag, Hyderabad, VTZ, HYD, pool, taxi share')
  +pr('Screenshots','1 Flight → 2 Corridor fare → 3 Co-passengers → 4 Driver OTP → 5 Trip tracking (planned at launch) → 6 Invoice')
  +pr('Languages','English, తెలుగు, हिन्दी listing + in-app')
  +'<button class="btn ghost" style="margin-top:13px" onclick="copyText(\'Poolish — Airport Cab Sharing. Pool your airport cab with compatible co-passengers (verification planned at launch). Indicative fares, women-only pools and trip tracking planned at launch. Vizag (VTZ) & Hyderabad (HYD) first.\',\'Store listing copy copied ✓\')">📋 Copy listing text</button></div>';
 h+='<div class="card"><b style="font-size:16.5px">🔐 Data safety & privacy labels</b>'
  +pr('Play Data Safety','Location (trip only), phone, payment via Razorpay — declared, encrypted in transit')
  +pr('Apple privacy label','Data linked to you: contact, location during trip. No tracking, no data sold')
  +pr('Permissions','Location (demo trip), notifications (pool alerts) — planned — asked in context, never upfront')
  +pr('Accessibility','Large tap targets, screen-reader labels, Telugu/Hindi, works on low-end Android')
  +'</div>';
 h+='<div class="card"><b style="font-size:16.5px">✅ Store-review readiness</b>'
  +pr('Demo account','Reviewer login with sample flight + pool preloaded')
  +pr('Safety','SOS, block/report, women-only enforcement demonstrable in review')
  +pr('Payments','Test-mode Razorpay + clear refund policy link')
  +pr('Support','In-app chat + grievance officer contact published')
  +'</div>';
 h+='<a class="btn" style="text-decoration:none" href="https://poolish.in/" target="_blank" rel="noopener">🌐 Open the Poolish website ↗</a>';
 return h;
}

/* ---------- deeper driver app + admin (appended in-flow) ---------- */
var drvInsp={tyres:true,ac:true,boot:false,board:false};
function driverExtra(step){
 var h='';
 if(step===0){
  h+='<div class="card" style="border:2px solid var(--amber)"><b style="font-size:16px">⏰ Document expiry alerts</b>'
   +pr('Insurance','<span style="color:#B97A06">Expires in 9 days</span>')
   +pr('Airport permit','Valid · renews with LOI cycle')
   +pr('Driving licence','Valid to 2028')
   +'<button class="btn ghost" style="margin-top:12px;min-height:50px" onclick="toast(\'Renewal link sent on WhatsApp (demo)\')">Renew insurance →</button></div>';
  h+='<div class="card"><b style="font-size:16px">🎓 Driver training manual</b>'
   +'<details><summary>Meet-point etiquette</summary><p>Stage in the designated pickup point (TBC), hold the name board for parents/elderly bookings, help with bags, confirm drop order before OTP start.</p></details>'
   +'<details><summary>Women-only pool conduct</summary><p>Verified women riders only — never add a walk-in passenger. Masked calls only, no personal number exchange.</p></details>'
   +'<details><summary>SOS protocol</summary><p>On SOS: stop at the nearest safe public place, stay calm, support desk calls within 60 seconds and guides you.</p></details>'
   +'<details><summary>Telugu phrases for riders</summary><p>“మీట్ పాయింట్ వద్ద ఉన్నాను” — I am at the meet point. “OTP చెప్పండి” — please share the OTP.</p></details></div>';
 }
 if(step===1){
  h+='<div class="card"><div class="row between"><b style="font-size:16px">🛬 Airport queue (demo)</b><span class="badge b-blue">NO LIVE QUEUE</span></div>'
   +pr('Queue at '+AP(),'3rd of 14 cabs · next pool est. 12 min')
   +pr('Earnings support','Not approved/funded — no floor promised')
   +pr('Dead-km saver','Return pools matched so you rarely drive back empty')
   +'</div>';
  h+='<div class="card"><div class="row between"><b style="font-size:16px">🎯 Weekly quest</b><span class="badge b-amber">₹500 BONUS</span></div>'
   +'<p class="sub" style="margin:8px 0 4px">Complete 8 pool trips this week — you are at 6/8.</p>'
   +'<div class="bar" style="margin:10px 2px"><i style="width:75%"></i></div>'
   +'<button class="btn ghost" style="min-height:50px" onclick="toast(\'2 more pool trips to unlock ₹500 (demo)\')">Quest progress 6/8 →</button></div>';
  h+='<div class="card"><b style="font-size:16px">🔧 Vehicle inspection — today</b>'
   +[['tyres','Tyres & spare checked'],['ac','AC working'],['boot','Boot empty & clean for bags'],['board','Name board in cab']]
    .map(function(x){return '<div class="row between" style="padding:11px 0;border-bottom:1px solid var(--border)">'
     +'<span style="font-weight:700">'+(drvInsp[x[0]]?'✅':'⬜')+' '+x[1]+'</span>'
     +'<button class="switch'+(drvInsp[x[0]]?' on':'')+'" role="switch" aria-checked="'+drvInsp[x[0]]+'" aria-label="'+x[1]+'" onclick="drvInsp.'+x[0]+'=!drvInsp.'+x[0]+';render()"></button></div>';}).join('')
   +'<p class="sub" style="margin:10px 0 0">All four green before the first pool of the day — quality team spot-checks at the bay.</p></div>';
 }
 if(step===4){
  h+='<div class="card"><b style="font-size:16px">🧾 Cash reconciliation — today</b>'
   +pr('UPI / card collected','₹1,240 · settled to payout')
   +pr('Cash collected','₹0 · cash/off-app payment banned — in-app only')
   +pr('Commission (15%)','−₹276')
   +pr('Net today','₹1,564 + quest progress')
   +'</div>';
  h+='<div class="card"><b style="font-size:16px">🔋 EV, fatigue & appeals</b>'
   +pr('EV scheduling','Charge window suggested between flight banks; range checked before long corridors')
   +pr('Fatigue limit','11 driving hours/day max · break reminder after 4 pool trips')
   +pr('Dead-km today','18% · return matching keeps it under 20%')
   +'<button class="btn ghost" style="margin-top:12px;min-height:50px" onclick="toast(\'Rating appeal filed — quality team reviews in 48h (demo)\')">⚖️ Appeal a rating / deactivation</button></div>';
 }
 return h;
}
var admGrowth={coupon:true,plus:false,winback:true};
function adminExtra(){
 var looking=FLIGHTS.reduce(function(x,f){return x+f.looking;},0);
 var h='<div class="card"><b style="font-size:16.5px">🧠 Matching & pricing engine rules</b>'
  +pr('Match window','Arrival-ready time + corridor · delay terms TBC')
  +pr('Hard filters (planned)','Women-only = ID-checked women only · baggage-aware boot space')
  +pr('Indicative fare','Estimate shown upfront · final fare confirmed at launch')
  +pr('Fare changes','Any change is shown before you confirm')
  +pr('Pool deadline','No pool → wait free / capped solo top-up / full refund; driver payout capped, funded only if a guarantee is approved, system-dispatch only')
  +'</div>';
 h+='<div class="card"><b style="font-size:16.5px">✈️ Flight-bank supply forecast</b>'
  +pr('Riders looking now (demo)',looking+' across '+FLIGHTS.length+' flights')
  +pr('Pools needed this bank','~'+Math.ceil(looking/3)+' · stage '+Math.ceil(looking/3)+' cabs')
  +pr('Capture scenario','13 flights/day at 4% capture ≈ 84 pools/day (illustrative)')
  +pr('Peak playbook','Drivers staged before banks (planned) · queue/guarantee terms TBC')
  +'</div>';
 h+='<div class="card"><b style="font-size:16.5px">🛡️ Fraud, refunds & compliance ops</b>'
  +pr('OTP abuse','Lockout + device flags queue for review')
  +pr('Refund queue','Decision SLA 48h · auto-approve driver-cancel cases')
  +pr('GST / TDS','5% GST on invoices · TDS deducted on driver payouts')
  +pr('DPDP ops','Data download/delete requests tracked to closure')
  +pr('Licence & fares','Aggregator licence + fare-cap compliance checklist')
  +'</div>';
 h+='<div class="card"><b style="font-size:16.5px">📊 Funnel & growth ops (illustrative)</b>'
  +[['Searched flight',100],['Verified PNR',72],['Joined pool',54],['Paid & rated',51]]
   .map(function(f){return '<div class="bar-row"><span>'+f[0]+'</span><span class="bar"><i style="width:'+f[1]+'%"></i></span><b>'+f[1]+'</b></div>';}).join('')
  +[['coupon','🎟️ Coupons','Corridor-wise offers, CAC-capped'],['plus','⭐ Poolish Plus','Priority matching subscription'],['winback','🎁 Win-back','₹100 after a failed first pool']]
   .map(function(g){return '<div class="row between" style="padding:11px 0;border-bottom:1px solid var(--border)">'
    +'<span><b>'+g[1]+'</b><div class="sub" style="font-size:12.5px">'+g[2]+'</div></span>'
    +'<button class="switch'+(admGrowth[g[0]]?' on':'')+'" role="switch" aria-checked="'+admGrowth[g[0]]+'" aria-label="'+g[1]+'" onclick="admGrowth.'+g[0]+'=!admGrowth.'+g[0]+';render()"></button></div>';}).join('')
  +pr('Referral / agent','₹100 both sides · ₹50 per agent pool')
  +pr('A/B tests','Wait-window and fare-display experiments, guardrail: match rate')
  +'</div>';
 h+='<div class="card"><b style="font-size:16.5px">🎯 SLA & investor metrics</b>'
  +pr('Match rate target','80% before metro expansion')
  +pr('SOS pickup (target TBC)','<60s · support first reply <2 min — targets, not live SLAs')
  +pr('Assumed commission / pool','HYD ₹236 · Vizag ₹171 at assumed 15% (not approved, illustrative)')
  +pr('Break-even','~578 pools/day equal VTZ/HYD mix · ~400 only if HYD-heavy')
  +pr('CAC ceiling','₹150 · channel killed after 2 weeks above it')
  +pr('Lost property','Driver confirm 4h · rider update 24h · held 30 days')
  +'</div>';
 h+='<div class="card"><b style="font-size:16.5px">🤝 Partnerships pipeline & risks</b>'
  +pr('Airport LOI','VTZ + HYD — critical path')
  +pr('Airlines / OTAs','Landing-SMS QR, bundle talks after pilot proof')
  +pr('Hotels & agents','Desk cards + ₹50/agent pool live in pilot plan')
  +pr('Top risks','Permission delay · safety incident · copy by Uber/Ola — mitigations in pitch')
  +'<div class="grid2" style="margin-top:13px"><button class="btn ghost" style="min-height:50px" onclick="openCo(\'org\',\'about\')">🏢 27 teams</button>'
  +'<button class="btn ghost" style="min-height:50px" onclick="openCo(\'security\',\'about\')">🔐 Security</button>'
  +'<button class="btn ghost" style="min-height:50px" onclick="openCo(\'governance\',\'about\')">🏛️ Governance</button></div></div>';
 return h;
}

/* ---------- router ---------- */
var SCREENS={onboard:scrOnboard,login:scrLogin,find:scrFind,flights:scrFlights,boarding:scrBoarding,
 pickup:scrPickup,corridor:scrCorridor,droppin:scrDropPin,party:scrParty,fare:scrFare,pools:scrPools,poolpeople:scrPoolPeople,
 poolfare:scrPoolFare,startpool:scrStartPool,identity:scrIdentity,poolwait:scrPoolWait,dispatch:scrDispatch,
 driver:scrDriver,arriving:scrArriving,tracking:scrTracking,pay:scrPay,rate:scrRate,invoice:scrInvoice,cancelled:scrCancelled,
 plan:scrPlan,alerts:scrAlerts,rules:scrRules,scenarios:scrScenarios,scenario:scrScenario,safety:scrSafety,verify:scrVerify,pitch:scrPitch,
 rewards:scrRewards,trips:scrTrips,about:scrAbout,profile:scrProfile,
 driverapp:scrDriverApp,admin:scrAdmin,partner:scrPartner,fleet:scrFleet,website:scrWebsite,supportconsole:scrSupportConsole,
 security:scrSecurity,legal:scrLegal,support:scrSupport,org:scrOrg,marketing:scrMarketing,appstore:scrAppStore,governance:scrGovernance};
var BACK={flights:'find',boarding:'flights',pickup:'boarding',corridor:'boarding',
 droppin:'corridor',party:'corridor',fare:'party',pools:'party',poolpeople:'pools',poolfare:'poolpeople',startpool:'pools',
 identity:'poolpeople',rewards:'profile',about:'profile',profile:'find',governance:'about',plan:'find',alerts:'find',rules:'profile',scenarios:'find',scenario:'scenarios',safety:'find',verify:'safety',pitch:'profile'};
function go(screen){
 if(['apps','driverapp','admin','partner','fleet','website','supportconsole'].indexOf(screen)>-1)screen='profile';
 if(screen==='flights'&&!loading){loading=true;S.screen=screen;render();
  later(function(){loading=false;if(S.screen==='flights')render();},650);return;}
 S.screen=screen;render();
}
function goBack(){go(BACK[S.screen]||'find');}
function goTab(tab){
 /* P1: 3 tabs — Home / Bookings / Profile. Rewards & About live inside Profile (and Bookings). */
 if(tab==='apps'||tab==='about'||tab==='rewards')tab='profile';
 if(tab==='find'&&!S.loggedIn){S.tab='find';S.screen='login';render();toast('Login first — then you can book');return;}
 S.tab=tab;S.screen=tab;render();
}
function renderTabs(){
 var tabs=[['find','⌂',t('find')],['trips','🧳',t('trips')],['profile','👤',t('profile')]];
 var active=S.screen==='trips'?'trips'
  :['profile','rewards','about','rules','pitch','driverapp','admin','partner','fleet','website','supportconsole','security','legal','support','org','marketing','appstore','governance'].indexOf(S.screen)>-1?'profile':'find';
 $('tabbar').innerHTML=tabs.map(function(x){
  return '<button class="'+(active===x[0]?'on':'')+'" onclick="goTab(\''+x[0]+'\')" aria-current="'+(active===x[0])+'">'
   +'<span class="ic">'+x[1]+'</span>'+x[2]+'</button>';}).join('');
 var hideTabs=S.screen==='onboard'||S.screen==='login';
 $('tabbar').style.display=hideTabs?'none':'flex';
 $('phone').classList.toggle('no-tabbar',hideTabs);
}
var renderedScreen=null;
function render(){
 var fn=SCREENS[S.screen]||scrFind;
 /* Re-rendering the same screen (tapping a chip/tile while scrolled down)
    keeps your place; moving to a new step starts at its top. */
 var keepScroll=0;
 if(renderedScreen===S.screen){
  var old=document.querySelector('#screen .step-body, #screen .page');
  if(old)keepScroll=old.scrollTop;
 }
 if(liveMapHandle&&liveMapHandle.destroy){try{liveMapHandle.destroy();}catch(e){}liveMapHandle=null;}
 var html=fn();
 if(['rewards','trips','about','profile','driverapp','admin','partner','fleet','website','supportconsole','security','legal','support','org','marketing','appstore'].indexOf(S.screen)>-1)html='<div class="page">'+html+'</div>';
 $('screen').innerHTML=localize(html);
 renderedScreen=S.screen;
 if(keepScroll){
  var sc=document.querySelector('#screen .step-body, #screen .page');
  if(sc){try{sc.scrollTo({top:keepScroll,behavior:'instant'});}catch(e){sc.scrollTop=keepScroll;}}
 }
 renderTabs();
 if($('liveMap')){
  var mountNow=function(){if(!$('liveMap'))return;
    if(S.screen==='tracking')mountTrackingMap();else mountLiveMap();};
  if(window.requestAnimationFrame)requestAnimationFrame(function(){requestAnimationFrame(mountNow);});
  else setTimeout(mountNow,30);
 }
 if(S.screen==='tracking')startTripSim();else stopTripSim();
}
/* live ticking counters (demo) */
setInterval(function(){
 if(S.screen==='flights'&&!loading){
  FLIGHTS.forEach(function(f){
   if(Math.random()<.45)f.looking=Math.max(3,f.looking+(Math.random()<.6?1:-1));
   var el=document.querySelector('[data-looking="'+f.no+'"]');
   if(el)el.textContent=f.looking;
  });
 }
 if(S.screen==='find'&&Math.random()<.4){
  S.poolsToday+=1;var e=$('poolsToday');if(e)e.textContent=S.poolsToday;
 }
},3200);
document.addEventListener('keydown',function(e){if(e.key==='Escape')closeSheet();});
render();
if('serviceWorker' in navigator){navigator.serviceWorker.getRegistrations().then(function(rs){rs.forEach(function(r){r.unregister();});}).catch(function(){});}


/*POOLISH-SR-START*/
(function(){
/* No run-once guard: deploy_fp.py duplicates the main script, which
   redefines render/totalFare/etc. The overlay re-runs with it and
   re-wraps the fresh functions (wrap flags below); state is shared. */
var LS='poolish-sr-v1';
var SR=window.__srState||{wallet:250,promo:null,saved:{},recents:{}};
window.__srState=SR;
try{var raw=window.__srLoaded?null:localStorage.getItem(LS);window.__srLoaded=1;
if(raw){var parsed=JSON.parse(raw);
 if(parsed&&typeof parsed==='object'){SR.wallet=typeof parsed.wallet==='number'?parsed.wallet:250;
  SR.promo=parsed.promo||null;SR.saved=parsed.saved||{};SR.recents=parsed.recents||{};SR.usedPromos=Array.isArray(parsed.usedPromos)?parsed.usedPromos:[];SR.wallet=Math.max(0,Math.min(2000,SR.wallet));}}}catch(e){}
function save(){try{localStorage.setItem(LS,JSON.stringify(SR));}catch(e){}}
var PROMOS={'POOL50':{amt:50,exp:'demo — expiry TBC at launch'},'FIRSTPOOL':{amt:75,exp:'demo — expiry TBC at launch'},
 'POOLISH100':{amt:100,exp:'demo — expiry TBC at launch'},'VTZ100':{amt:100,city:'vizag',exp:'demo — expiry TBC at launch'},
 'HYD100':{amt:100,city:'hyderabad',exp:'demo — expiry TBC at launch'}};
if(!SR.usedPromos)SR.usedPromos=[];
function promoMeta(){return SR.promo?PROMOS[SR.promo]:null;}
function discountFor(base){var m=promoMeta();if(!m)return 0;
 if(m.city&&m.city!==S.city)return 0;
 if(SR.usedPromos.indexOf(SR.promo)>-1)return 0;
 return Math.min(m.amt,Math.round((base||0)*0.30));}
function discount(){var p=S.pool||poolsFor()[0];
 return discountFor((p?p.fare:fareFor(corridor(),S.wait))*Math.max(1,S.passengers)+pmExtra());}
function defaults(){
 if(!SR.saved.vizag)SR.saved.vizag={
  home:{name:'MVP Double Road',corridor:'mvp'},
  work:{name:'GITAM University — Main Gate',place:true}};
 if(!SR.saved.hyderabad)SR.saved.hyderabad={
  home:{name:'Madhapur',corridor:'hitec'},
  work:{name:'Cyber Towers',corridor:'hitec'}};
 if(!SR.recents.vizag)SR.recents.vizag=['GITAM University — Main Gate','MVP Double Road','RK Beach'];
 if(!SR.recents.hyderabad)SR.recents.hyderabad=['Cyber Towers','Financial District','Secunderabad Station'];
}
defaults();
function saved(){defaults();return SR.saved[S.city]||SR.saved.vizag;}
function recents(){defaults();return SR.recents[S.city]||[];}
function recordRecent(name){
 if(!name)return;defaults();
 var list=(SR.recents[S.city]||[]).filter(function(x){return x!==name;});
 list.unshift(name);SR.recents[S.city]=list.slice(0,6);save();
}
/* ---- wrap fare / payment labels so promo, wallet and cash are real ---- */
if(!totalFare.__sr){var _totalFare=totalFare;
 totalFare=function(p){var base=_totalFare(p);return Math.max(0,base-discountFor(base));};
 totalFare.__sr=1;}
if(!payLabel.__sr){var _payLabel=payLabel;
 payLabel=function(){
  if(S.payMethod==='wallet')return 'Poolish Wallet';
  return _payLabel();};
 payLabel.__sr=1;}
if(!payNow.__sr){var _payNow=payNow;
 payNow=function(){
  if(!S.paid&&S.payMethod==='wallet'){
   var due=totalFare(S.pool||poolsFor()[0]);
   if(SR.wallet<due){toast('👛 Wallet ₹'+SR.wallet+' is short of ₹'+due+' — top up in-app or switch to UPI/card. No partial free ride.');return;}
   SR.wallet-=due;save();
  }
  if(!S.paid&&SR.promo&&discount()>0){SR.usedPromos.push(SR.promo);SR.promo=null;save();}
  _payNow();};
 payNow.__sr=1;}
/* ---- record recent searches from the existing drop flow ---- */
if(!selectDropPlace.__sr){var _selectDropPlace=selectDropPlace;
 selectDropPlace=function(name){recordRecent(name);_selectDropPlace(name);};
 selectDropPlace.__sr=1;}
if(!useTypedDrop.__sr){var _useTypedDrop=useTypedDrop;
 useTypedDrop=function(){var t=(S.dropQuery||'').trim();if(t)recordRecent(t);_useTypedDrop();};
 useTypedDrop.__sr=1;}
if(!pickPopularDrop.__sr){var _pickPopularDrop=pickPopularDrop;
 pickPopularDrop=function(d){recordRecent(d);_pickPopularDrop(d);};
 pickPopularDrop.__sr=1;}
/* ---- apply a saved / recent / searched place, keeping the journey order ---- */
function applyPlace(name,corridorId){
 var pl=cityPlaces().filter(function(x){return x.name===name;})[0];
 if(pl){
  var info=placeFareInfo(pl);
  S.dropPlace=pl;S.corridor=info.corridor.id;S.drop=pl.name;
  S.dropAddress=pl.addr;S.dropQuery=pl.name;
 }else{
  var corr=null;
  CORRIDORS.forEach(function(c){
   if(corridorId&&c.id===corridorId)corr=c;
   if(c.drops.indexOf(name)>-1)corr=c;});
  if(corr)S.corridor=corr.id;
  S.dropPlace=null;S.drop=name;S.dropAddress='';S.dropQuery=name;
 }
 recordRecent(name);render();
 toast('📍 Drop set: '+name+' — '+(S.screen==='find'
  ?'now confirm your flight below':'exact drop updated'));
 if(S.screen==='find'){var f=document.getElementById('flightNo');
  if(f&&window.innerWidth>700)f.focus();}
}
window.srApplySaved=function(kind){
 var s=saved()[kind];if(s)applyPlace(s.name,s.corridor);};
window.srEditSaved=function(kind){
 var s=saved()[kind]||{name:''};
 openSheet('<div class="eyebrow">Saved place</div>'
  +'<h2 class="title" style="font-size:24px;margin:4px 0 8px">'
  +(kind==='home'?'🏠 Home':'💼 Work')+'</h2>'
  +'<p class="sub">Type a place or address in '+cityName()
  +', or use your current drop ('+esc(S.drop)+').</p>'
  +'<label class="f" for="srSavedInput">'+(kind==='home'?'Home':'Work')+' address</label>'
  +'<input type="text" id="srSavedInput" value="'+esc(s.name)+'" autocomplete="off" '
  +'placeholder="e.g. GITAM college main gate">'
  +'<div style="display:grid;gap:8px;margin-top:16px">'
  +'<button class="btn" onclick="srSaveSaved(\''+kind+'\')">Save '+(kind==='home'?'Home':'Work')+'</button>'
  +'<button class="btn ghost" onclick="srUseCurrent(\''+kind+'\')">Use current drop · '+esc(S.drop)+'</button>'
  +'<button class="btn ghost" onclick="closeSheet()">Cancel</button></div>');
};
window.srSaveSaved=function(kind){
 var inp=document.getElementById('srSavedInput');
 var name=inp?inp.value.trim():'';
 if(!name){toast('Type a place first');return;}
 var pl=searchPlaces(name)[0];
 var hay=pl?(pl.name+' '+pl.addr+' '+(pl.alias||'')).toLowerCase():'';
 var allWords=pl&&name.toLowerCase().split(/\s+/).every(function(w){
  return hay.indexOf(w)>-1;});
 var entry=allWords?{name:pl.name,place:true}:{name:name,corridor:S.corridor};
 defaults();SR.saved[S.city][kind]=entry;save();closeSheet();render();
 toast((kind==='home'?'🏠 Home':'💼 Work')+' saved: '+entry.name);
};
window.srUseCurrent=function(kind){
 defaults();
 SR.saved[S.city][kind]=S.dropPlace
  ?{name:S.dropPlace.name,place:true}:{name:S.drop,corridor:S.corridor};
 save();closeSheet();render();
 toast((kind==='home'?'🏠 Home':'💼 Work')+' saved: '+SR.saved[S.city][kind].name);
};
function refreshWalletDom(){
 document.querySelectorAll('.sr-wallet .bal').forEach(function(e){e.textContent='₹'+SR.wallet;});
 var sheet=document.querySelector('#overlay .sheet');
 if(sheet){
  var heads=sheet.querySelectorAll('h3');
  heads.forEach(function(h){
   if((h.textContent||'').indexOf('Promo code')>-1&&h.parentNode){
    var wrap=document.createElement('div');wrap.innerHTML=(typeof localize==='function'?localize(promoHtml()):promoHtml());
    h.parentNode.replaceWith(wrap.firstChild);
   }});
 }
}
window.srTopUp=function(){
 if(SR.wallet>=2000){toast('👛 Wallet cap ₹2,000 reached — non-transferable, non-cashable (demo)');return;}
 SR.wallet=Math.min(2000,SR.wallet+100);save();render();refreshWalletDom();
 toast('👛 ₹100 added via in-app payment (demo) — balance ₹'+SR.wallet+' · cap ₹2,000 · promo credits expire 90 days');};
window.srSetPay=function(m){
 if(m==='cash'){toast('🔒 Cash/off-app payment is banned — pay in-app (UPI/card/wallet), contacts stay masked');return;}
 S.payMethod=m;render();
 toast(m==='wallet'?'👛 Poolish Wallet selected — balance ₹'+SR.wallet:'Payment method updated');};
window.srApplyPromo=function(){
 var inp=document.getElementById('srPromo');
 var code=inp?inp.value.trim().toUpperCase():'';
 if(!code){toast('Enter a promo code — try POOL50');return;}
 if(!PROMOS[code]){toast('That promo code is not valid (demo codes: POOL50, FIRSTPOOL, POOLISH100)');return;}
 if(SR.usedPromos.indexOf(code)>-1){toast('🎟️ '+code+' already used — one use per device + payment + phone');return;}
 if(PROMOS[code].city&&PROMOS[code].city!==S.city){toast('🎟️ '+code+' is for '+(PROMOS[code].city==='vizag'?'Vizag':'Hyderabad')+' only');return;}
 if(S.trust&&S.trust.appliedCode){toast('🎟️ No stacking — a referral/agent credit is already on this account');return;}
 SR.promo=code;save();render();refreshWalletDom();
 toast('🎟️ '+code+' applied — up to ₹'+PROMOS[code].amt+' off, capped at 30% of fare, expires '+PROMOS[code].exp+', consumed only when you pay');};
window.srRemovePromo=function(){SR.promo=null;save();render();refreshWalletDom();toast('Promo removed');};
window.srRetryOffline=function(){
 updateOffline();
 toast(navigator.onLine?'✓ Back online — everything synced (demo)'
  :'Still offline — your pool and ride pass stay saved on this device');};
/* ---- offline banner ---- */
function updateOffline(){
 var el=document.getElementById('srOffline');if(!el)return;
 el.classList.toggle('show',!navigator.onLine);
}
function ensureOffline(){
 if(document.getElementById('srOffline')){updateOffline();return;}
 var phone=document.getElementById('phone');if(!phone)return;
 var el=document.createElement('div');el.id='srOffline';el.setAttribute('role','alert');
 el.innerHTML='<span style="flex:1">📴 <b>You’re offline.</b> Your pool, ride pass '
  +'and drop pin are saved on this device — trip tracking (planned at launch) resumes when you reconnect.</span>'
  +'<button type="button" onclick="srRetryOffline()">Retry</button>';
 phone.insertBefore(el,phone.firstChild);
 updateOffline();
}
if(!window.__srOfflineBound){window.__srOfflineBound=1;
 window.addEventListener('offline',updateOffline);
 window.addEventListener('online',function(){updateOffline();
  toast('✓ Back online — trip tracking (planned at launch) resumed');});}
/* ---- injected blocks ---- */
function savedHtml(){
 var s=saved();
 function cell(kind,icon,label){
  var v=s[kind]||{name:'Add address'};
  return '<div class="sr-place"><button type="button" data-sr-saved="'+kind+'" '
   +'style="display:flex;align-items:center;gap:8px;flex:1;min-width:0;text-align:left;color:inherit;padding:0">'
   +'<span class="ic">'+icon+'</span><span style="min-width:0"><b>'+label+'</b>'
   +'<span class="sub2">'+esc(v.name)+'</span></span></button>'
   +'<button type="button" class="edit" data-sr-edit="'+kind+'" aria-label="Edit '+label+'">✎</button></div>';
 }
 return '<div class="sr-saved">'+cell('home','🏠','Home')+cell('work','💼','Work')+'</div>';
}
function recentsHtml(){
 var list=recents();if(!list.length)return '';
 return '<div class="sr-recents"><h3>Recent searches</h3>'
  +list.slice(0,3).map(function(name){
    return '<button type="button" class="sr-recent" data-sr-recent="'+esc(name)+'">'
     +'<span class="clock">↺</span><span style="flex:1;min-width:0">'+esc(name)+'</span>'
     +'<span aria-hidden="true">›</span></button>';}).join('')
  +'</div>';
}
function lockBarHtml(){
 return '<div class="sr-lockbar" data-sr="lock"><span>🔒</span><span>'
  +'<b>Indicative fare.</b> Final fare, fees and surge policy are confirmed at launch.</span></div>';
}
function walletHtml(){
 return '<div class="sr-wallet"><span style="font-size:26px">👛</span>'
  +'<span style="flex:1;min-width:0"><span class="lbl">POOLISH WALLET (DEMO)</span>'
  +'<div class="bal">₹'+SR.wallet+'</div>'
  +'<span style="font-size:12px;opacity:.85;font-weight:600">Demo balance only · cap ₹2,000 · non-transferable · refund terms TBC</span></span>'
  +'<button type="button" onclick="srTopUp()">+ ₹100</button></div>';
}
function promoHtml(){
 if(SR.promo&&discount()){
  return '<div><h3>🎟️ Promo code</h3>'
   +'<div class="sr-lockbar" style="margin-top:8px"><span>✓</span><span style="flex:1">'
   +'<b>'+esc(SR.promo)+'</b> applied — ₹'+discount()+' off (cap 30% of fare, expires '+(promoMeta()?promoMeta().exp:'')+', one use per device/payment).</span>'
   +'<button type="button" class="link-btn" style="min-height:36px" onclick="srRemovePromo()">Remove</button></div></div>';
 }
 return '<div><h3>🎟️ Promo code</h3>'
  +'<div class="sr-promo-row" style="margin-top:8px">'
  +'<input type="text" id="srPromo" placeholder="e.g. POOL50" autocomplete="off" aria-label="Promo code">'
  +'<button type="button" class="btn" onclick="srApplyPromo()">Apply</button></div>'
  +'<p class="sr-hint" style="margin:8px 0 0">Demo codes: POOL50 (₹50 off) · '
  +'FIRSTPOOL (₹75 off) · POOLISH100 (₹100 off) · cap 30% of fare · one use per device/payment · no stacking</p></div>';
}
function methodsHtml(){
 function row(m,icon,title,sub){
  var sel=S.payMethod===m;
  return '<button type="button" class="sr-method'+(sel?' sel':'')+'" '
   +'onclick="srSetPay(\''+m+'\')" aria-pressed="'+sel+'">'
   +'<span class="ic">'+icon+'</span><span style="flex:1;min-width:0"><b>'+title+'</b>'
   +'<div class="sub" style="font-size:12px">'+sub+'</div></span>'
   +(sel?'<span class="badge b-green">✓ Selected</span>':'')+'</button>';
 }
 var due=totalFare(S.pool||poolsFor()[0]);
 return '<div style="display:grid;gap:8px"><h3>More ways to pay</h3>'
  +row('wallet','👛','Poolish Wallet','Balance ₹'+SR.wallet
    +(SR.wallet>=due?' · covers this ₹'+due+' demo fare in full'
      :' · short of ₹'+due+' — top up (demo) or switch to UPI/card; no split payment)'))
  +row('upi','🔒','In-app payment only','No cash / off-app payment — masked contacts, warning → penalty for off-app asks')
  +'</div>';
}
function payCardHtml(){
 return '<div class="ccard sr-pay" data-sr="pay">'
  +lockBarHtml()+walletHtml()+promoHtml()+methodsHtml()+'</div>';
}
function bindPlaces(root){
 root.querySelectorAll('[data-sr-saved]').forEach(function(b){
  b.addEventListener('click',function(){srApplySaved(b.getAttribute('data-sr-saved'));});});
 root.querySelectorAll('[data-sr-edit]').forEach(function(b){
  b.addEventListener('click',function(){srEditSaved(b.getAttribute('data-sr-edit'));});});
 root.querySelectorAll('[data-sr-recent]').forEach(function(b){
  b.addEventListener('click',function(){applyPlace(b.getAttribute('data-sr-recent'));});});
}
function whereHtml(){
 return '<section class="sr-where" data-sr="where" aria-label="Where to">'
  +'<div style="display:flex;justify-content:flex-end"><span class="sr-lock">Indicative fare</span></div>'
  +'<div class="sr-sheetcard"><p class="sr-where-label">Where to?</p>'
  +'<div class="sr-search"><span aria-hidden="true">🔎</span>'
  +'<input type="text" id="srWhere" autocomplete="off" enterkeyhint="search" '
  +'placeholder="Search your drop — e.g. GITAM college main gate" aria-label="Where to">'
  +'</div><div class="sr-sugg" id="srSugg" role="status" aria-live="polite"></div>'
  +'<div class="svc-circles"><button onclick="var _w=document.getElementById(\'srWhere\');if(_w)_w.focus()"><i>🚖</i>Pool</button><button aria-pressed="'+S.womenOnly+'" onclick="toggleWomen()"><i>🛡️</i>Women-only</button><button onclick="openPlan(\'priority\',\'find\')"><i>⚡</i>Priority</button><button onclick="openPlan(\'prebook\',\'find\')"><i>🗓️</i>Schedule</button></div>'
  +(S.dropPlace?'<div class="pm-selected">📍 <b>'+esc(S.dropPlace.name)+'</b> · pool <b>₹'
    +placeFareInfo(S.dropPlace).fare+'</b> · indicative estimate — now add your flight below</div>':'')
  +savedHtml()+recentsHtml()
  +'</div></section>';
}
function bindWhere(root){
 var inp=root.querySelector('#srWhere'),box=root.querySelector('#srSugg');
 if(!inp||!box)return;
 var timer=null;
 inp.addEventListener('input',function(){
  var q=inp.value.trim();
  clearTimeout(timer);
  if(q.length<2){box.innerHTML='';return;}
  box.innerHTML='<div class="skel sr-skel-row"></div><div class="skel sr-skel-row"></div>';
  timer=setTimeout(function(){
   var hits=searchPlaces(q);
   var html=hits.map(function(pl){
    var info=placeFareInfo(pl);
    return '<button type="button" data-sr-place="'+esc(pl.name)+'">'
     +'<span>'+pl.icon+'</span><span style="flex:1;min-width:0">'+esc(pl.name)
     +'<span class="psub">'+esc(pl.addr)+' · ~'+info.km+' km · pool ₹'+info.fare+'</span></span>'
     +'<span aria-hidden="true">›</span></button>';}).join('');
   if(!hits.length)html+='<div class="place-item" role="status"><span class="pic">🔎</span><span class="grow">No matching landmark in '+cityName()+'<span class="psub">Check the spelling, or use your typed address below.</span></span></div>';
   html+='<button type="button" data-sr-typed="1"><span>📍</span>'
    +'<span style="flex:1;min-width:0">Use “'+esc(q)+'” as my exact drop'
    +'<span class="psub">Demo drop as written — corridor/fare confirmed at launch</span></span></button>';
   box.innerHTML=html;
   box.querySelectorAll('[data-sr-place]').forEach(function(b){
    b.addEventListener('click',function(){applyPlace(b.getAttribute('data-sr-place'));});});
   var typed=box.querySelector('[data-sr-typed]');
   if(typed)typed.addEventListener('click',function(){applyPlace(q);});
  },180);
 });
 inp.addEventListener('keydown',function(e){
  if(e.key==='Enter'&&inp.value.trim())applyPlace(inp.value.trim());});
}
function insertHtml(parent,html,before){
 var wrap=document.createElement('div');wrap.innerHTML=(typeof localize==='function'?localize(html):html);
 var node=wrap.firstChild;if(!node)return null;
 if(before&&before.parentNode===parent)parent.insertBefore(node,before);
 else parent.appendChild(node);
 return node;
}
function enhance(){
 ensureOffline();
 var screen=document.getElementById('screen');if(!screen)return;
 var body=screen.querySelector('.step-body');
 var page=screen.querySelector('.page');
 if(S.screen==='find'&&body&&!body.querySelector('[data-sr="where"]')){
  var node=insertHtml(body,whereHtml(),body.firstChild);
  if(node){bindWhere(node);bindPlaces(node);}
 }
 if(S.screen==='droppin'&&body&&!body.querySelector('[data-sr="places"]')){
  var places=insertHtml(body,'<div class="ccard" data-sr="places">'
   +'<b style="font-size:16px">Saved &amp; recent drops</b>'
   +savedHtml()+recentsHtml()+'</div>',body.firstChild);
  if(places)bindPlaces(places);
 }
 if(['pools','poolfare','pay'].indexOf(S.screen)>-1&&body
    &&!body.querySelector('[data-sr="lock"]')&&S.screen!=='poolfare'&&S.screen!=='pay'){
  insertHtml(body,lockBarHtml(),body.firstChild);
 }
 if((S.screen==='poolfare'||S.screen==='pay')&&body
    &&!body.querySelector('[data-sr="pay"]')){
  insertHtml(body,payCardHtml());
  if(S.screen==='pay'&&!S.paid&&S.payMethod==='wallet'){
   var footBtn=screen.querySelector('.step-foot .btn');
   if(footBtn)footBtn.textContent='Pay ₹'+totalFare(S.pool||poolsFor()[0])+' from Poolish Wallet →';
  }
 }
 if(page&&(S.screen==='rewards'||S.screen==='profile'||S.screen==='trips')
    &&!page.querySelector('[data-sr="wallet"]')){
  /* Wallet placement: below the primary content, never at the top.
     Profile: after Guest/Edit profile/Settings/Theme, before Trip tools.
     Rewards: after Miles balance + win-back, before Earn Miles.
     Bookings: appended after the bookings list (anchor null). */
  var anchor=null;
  var pageKids=Array.prototype.slice.call(page.children);
  var kidWith=function(txt){return pageKids.filter(function(c){
   return (c.textContent||'').indexOf(txt)>-1;})[0]||null;};
  if(S.screen==='profile')anchor=kidWith('Trip tools');
  else if(S.screen==='rewards')anchor=kidWith('Earn Miles');
  var card=insertHtml(page,'<div class="card sr-pay" data-sr="wallet">'
   +walletHtml()+promoHtml()
   +'<div><h3>Saved places</h3>'+savedHtml()+recentsHtml()+'</div></div>',anchor);
  if(card)bindPlaces(card);
 }
}
/* ---- hook every render, keep the original journey + trip sim intact ---- */
if(!render.__sr){var _render=render;
 render=function(){_render();if(window.requestAnimationFrame)requestAnimationFrame(enhance);
  else setTimeout(enhance,0);};
 render.__sr=1;}
enhance();
})();
/*POOLISH-SR-END*/
;

/* ===== poolish app.js part 2/8 (canonical inline script, verbatim) ===== */
/*POOLISH-COMPACT-START*/
(function(){
/* Slim top bar: logo + Namaste (left), small language switch (right). */
function buildTop(){
 var bar=document.body&&document.body.firstElementChild;
 if(!bar||bar.id==='poolishTop')return;
 var img=bar.querySelector('img');
 bar.id='poolishTop';
 bar.innerHTML='';
 var wrap=document.createElement('div');wrap.className='poolish-top-wrap';
 if(img){img.alt='Poolish';img.src='../assets/app/logo-lane-nopin.png';var ow=document.createElement('span');ow.className='poolish-o-wrap';ow.appendChild(img);var orb=document.createElement('span');orb.innerHTML='<span class="poolish-o-lane poolish-o-lane--full" aria-hidden="true"><svg viewBox="0 0 100 100" aria-hidden="true"><defs><mask id="poolishLaneMaskHeader"><rect x="-10" y="-10" width="130" height="120" fill="#fff"/><circle cx="103.9" cy="51.1" r="40.8" fill="none" stroke="#000" stroke-width="17.2"/></mask></defs><g mask="url(#poolishLaneMaskHeader)"><circle class="poolish-o-dashes" cx="50" cy="50" r="40.6" fill="none" stroke-width="2.8" stroke-dasharray="6.4 7.77" stroke-linecap="round"/></g><g transform="translate(33.5 71.5) rotate(34)"><g class="poolish-o-rock"><g transform="translate(-24 -12) scale(.66)"><path d="M3.6 23.4C3.1 19.6 5.6 16.9 11 15.7L19.4 13.9C23.4 8.3 29 4.9 36.5 4.9C44 4.9 49.6 8.1 54.6 13.1L62.4 15.1C67.4 16.3 69.9 19.1 69.5 23.2C69.3 26 67.3 27.6 64.5 27.6L61.3 27.6A6.9 6.9 0 0 0 47.5 27.6L25.5 27.6A6.9 6.9 0 0 0 11.7 27.6L7.3 27.6C5.1 27.6 3.9 26.1 3.6 23.4Z" fill="#F97316"/><path d="M3.8 23.8C10 25.6 20 26.2 36 26.2C50 26.2 62 25.4 69.4 23.4C69.2 26 67.3 27.6 64.5 27.6L61.3 27.6A6.9 6.9 0 0 0 47.5 27.6L25.5 27.6A6.9 6.9 0 0 0 11.7 27.6L7.3 27.6C5.2 27.6 4 26.2 3.8 23.8Z" fill="#EA580C" opacity=".55"/><path d="M23.2 13.1C26.2 9.1 30.2 6.9 35.2 6.8L35.2 13.1Z" fill="#173F63"/><path d="M37.6 6.8C43.1 7 47.6 9.3 51.1 13.1L37.6 13.1Z" fill="#173F63"/><path d="M25.5 12.6L31.5 7.6L33.6 7.4L28.2 12.6Z" fill="#DFF2FE" opacity=".5"/><path d="M40.5 12.6L46 8.2L47.8 9.2L43.4 12.6Z" fill="#DFF2FE" opacity=".4"/><path d="M8 19.5C20 17.8 44 17.6 64 19.8" fill="none" stroke="#FFEDD5" stroke-width="1.1" stroke-linecap="round" opacity=".65"/><path d="M36.4 14.6L36.4 25.4" stroke="#C2410C" stroke-width=".9" opacity=".55"/><rect x="39.5" y="16" width="4.6" height="1.3" rx=".65" fill="#9A3412" opacity=".7"/><path d="M63.8 17.2C66.2 17.7 67.8 18.8 68.4 20.4L63.6 20.2Z" fill="#FEF3C7"/><path d="M4.6 18.6L8.2 17.9L8 20.4L4.8 20.6Z" fill="#DC2626" opacity=".85"/><circle cx="18.6" cy="27.6" r="5.7" fill="#102A43"/><circle cx="18.6" cy="27.6" r="2.9" fill="#E8F2FA"/><circle cx="18.6" cy="27.6" r="1" fill="#7C93A8"/><path d="M18.6 25.2L18.6 30M16.2 27.6L21 27.6M16.9 25.9L20.3 29.3M20.3 25.9L16.9 29.3" stroke="#7C93A8" stroke-width=".8"/><circle cx="54.4" cy="27.6" r="5.7" fill="#102A43"/><circle cx="54.4" cy="27.6" r="2.9" fill="#E8F2FA"/><circle cx="54.4" cy="27.6" r="1" fill="#7C93A8"/><path d="M54.4 25.2L54.4 30M52 27.6L56.8 27.6M52.7 25.9L56.1 29.3M56.1 25.9L52.7 29.3" stroke="#7C93A8" stroke-width=".8"/></g></g></g></svg></span>';ow.appendChild(orb.firstChild);var pin=document.createElement('span');pin.innerHTML='<span class="poolish-pin-glow" aria-hidden="true"></span><svg class="poolish-pin poolish-pin--header" viewBox="0 0 24 32" aria-hidden="true"><path fill-rule="evenodd" fill="#F97316" d="M12 31.2C12 31.2 2.2 20.6 2.2 12.2a9.8 9.8 0 1 1 19.6 0C21.8 20.6 12 31.2 12 31.2ZM12 16.4a4.2 4.2 0 1 0 0-8.4 4.2 4.2 0 0 0 0 8.4Z"/></svg>';while(pin.firstChild)ow.appendChild(pin.firstChild);wrap.appendChild(ow);}
 var left=document.createElement('div');
 left.innerHTML='<strong id="poolishNamaste">Namaste 🙏</strong>'
  +'<div style="color:#e05e00">Poolish • hop in, split the fare</div>';
 wrap.appendChild(left);
 bar.appendChild(wrap);
 var nav=document.createElement('nav');
 nav.id='poolishLang';nav.setAttribute('aria-label','Language');
 [['en','EN','English'],['te','తెలుగు','Telugu'],['hi','हिन्दी','Hindi']].forEach(function(l){
  var b=document.createElement('button');
  b.type='button';b.textContent=l[1];b.title=l[2];
  b.setAttribute('aria-label','Language: '+l[2]);
  b.dataset.lang=l[0];
  b.onclick=function(){if(typeof setLang==='function')setLang(l[0]);syncTop();};
  nav.appendChild(b);
 });
 bar.appendChild(nav);
 syncTop();
}
function syncTop(){
 var lang=(typeof S!=='undefined'&&S.lang)||'en';
 document.querySelectorAll('#poolishLang button').forEach(function(b){
  var on=b.dataset.lang===lang;
  b.classList.toggle('on',on);b.setAttribute('aria-pressed',on);
 });
 var n=document.getElementById('poolishNamaste');
 if(n){
  var first=(typeof S!=='undefined'&&S.name&&!S.guest&&S.name!=='Guest'&&S.name!=='Traveller')?S.name.split(' ')[0]:'';
  n.textContent='Namaste 🙏'+(first?', '+first:'');
 }
}
/* Accordions: move secondary blocks into a closed dropdown. */
function collapse(parent,label,nodes){
 nodes=nodes.filter(function(n){return n&&n.parentNode;});
 if(!parent||!nodes.length)return;
 var d=document.createElement('details');
 d.className='compact-acc';
 var s=document.createElement('summary');s.textContent=(typeof localize==='function'?localize(label):label);d.appendChild(s);
 nodes[0].parentNode.insertBefore(d,nodes[0]);
 nodes.forEach(function(n){d.appendChild(n);});
}
function byText(parent,texts){
 if(!parent)return[];
 var out=[];
 Array.prototype.forEach.call(parent.children,function(c){
  var t=c.textContent||'';
  if(texts.some(function(x){return t.indexOf(x)>-1;}))out.push(c);
 });
 return out;
}
function compactEnhance(){
 syncTop();
 var screen=document.getElementById('screen');if(!screen)return;
 var body=screen.querySelector('.step-body')||screen.querySelector('.page');
 if(!body||body.dataset.compactDone)return;
 body.dataset.compactDone='1';
 var scr=(typeof S!=='undefined'&&S.screen)||'';
 /* map only on pickup / drop-pin / live trip */
 if(['pickup','droppin','tracking'].indexOf(scr)===-1){
  var lm=screen.querySelector('#liveMap');
  if(lm){var card=lm.closest('.card,.ccard');if(card)card.style.display='none';}
 }
 switch(scr){
  case 'find':{
   var sheet=body.querySelector('.sr-sheetcard');
   if(sheet)collapse(sheet,'Saved & recent drops',
     Array.prototype.slice.call(sheet.querySelectorAll('.sr-saved,.sr-recents')));
   break;}
  case 'flights':
   collapse(body,'Flight alerts',byText(body,['Flight alerts']));break;
  case 'boarding':
   collapse(body,'Enter PNR manually',byText(body,['Or enter PNR manually']));break;
  case 'droppin':
   collapse(body,'Saved & recent drops',byText(body,['Saved & recent drops']));
   collapse(body,'Popular drops nearby',byText(body,['Popular drops']));break;
  case 'party':
   if(body.children.length>2)collapse(body,'Drop details',[body.lastElementChild]);break;
  case 'fare':
   collapse(body,'Booking options & safety',byText(body,['Booking options','trip insurance']));break;
  case 'poolfare':
   collapse(body,'No-pool terms, trust & referral code',
     byText(body,['If your pool does not form','Trust & safety','Referral / agent code']));break;
  case 'identity':
   collapse(body,'Verification & what happens next',
     byText(body,['Anti-fake-rider','Identity verification','Logged in as','What happens next']));break;
  case 'poolwait':
   collapse(body,'If your pool does not form',byText(body,['If your pool does not form']));break;
  case 'arriving':
   collapse(body,'Co-passenger no-show rules',byText(body,['no-show']));break;
  case 'tracking':
   collapse(body,'Trip options, driver & support',
     byText(body,['Drop order','Share live location','Change destination',
       'In-app payment only','WhatsApp update']));break;
  case 'pay': break; /* fare breakdown stays readable inline; CTA is pinned */
  case 'plan':
   collapse(body,'Accessibility, stops & billing',
     byText(body,['Accessibility needs','Stops, group']));break;
  case 'rewards':
   collapse(body,'Earn, redeem & more',
     byText(body,['Earn Miles','Redeem','Refer & earn','Referral / agent code','Badges','leaderboard']));break;
  case 'about':
   collapse(body,'More about Poolish',
     byText(body,['full Poolish platform','Company, governance','Every flow, demoed',
       'Why Poolish','Savings calculator','How fares work','Safety first',
       'Trust badges','Investor pitch','Frequently asked','Honest demo note']));break;
  case 'profile':
   collapse(body,'Settings',byText(body,['Notifications','Your city','నోటిఫికేషన్లు','सूचनाएँ']));break;
 }
}
/* Wrap render (after the SR overlay) so accordions apply every phase. */
if(typeof render==='function'&&!render.__compact){
 var _render=render;
 render=function(){
  _render();
  if(window.requestAnimationFrame)requestAnimationFrame(function(){requestAnimationFrame(compactEnhance);});
  else setTimeout(compactEnhance,0);
 };
 render.__compact=1;
}
buildTop();
compactEnhance();
})();
/*POOLISH-COMPACT-END*/
;

/* ===== poolish app.js part 3/8 (canonical inline script, verbatim) ===== */
/*POOLISH-FLOATING: sheets/dropdowns overlay. Moves original DOM nodes into
  floating sheets (features/handlers preserved), upgrades openSheet/closeSheet. */
(function(){
if(window.__poolishFloating)return;window.__poolishFloating=1;
var overlay=document.getElementById('overlay'),phone=document.getElementById('phone');
if(!overlay||!phone)return;
var store=document.createElement('div');store.id='pfStore';store.setAttribute('aria-hidden','true');
phone.appendChild(store);
var token=0,nodeSheet=null,lastFocus=null,ddMenu=null,ddBtn=null;
var reduced=window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches;
function $(id){return document.getElementById(id);}
function escH(s){return String(s==null?'':s).replace(/[&<>"']/g,function(c){
 return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c];});}

/* ---------- dropdowns ---------- */
function closeDropdown(){if(ddMenu){ddMenu.remove();ddMenu=null;}
 if(ddBtn){ddBtn.setAttribute('aria-expanded','false');ddBtn=null;}}
function openDropdown(btn,sel){
 closeDropdown();
 var r=btn.getBoundingClientRect(),menu=document.createElement('div');
 menu.className='pf-dd-menu';menu.setAttribute('role','listbox');
 menu.setAttribute('aria-label',sel.getAttribute('aria-label')||'Choose an option');
 function addOpt(o){
  var b=document.createElement('button');b.type='button';b.setAttribute('role','option');
  b.setAttribute('aria-selected',o.selected?'true':'false');
  b.innerHTML='<span style="flex:1;min-width:0">'+escH(o.textContent.trim())+'</span>'
   +(o.selected?'<span aria-hidden="true">✓</span>':'');
  b.onclick=function(){var v=o.value;closeDropdown();
   sel.value=v;sel.dispatchEvent(new Event('input',{bubbles:true}));
   sel.dispatchEvent(new Event('change',{bubbles:true}));
   syncDdLabel(btn,sel);try{btn.focus();}catch(e){}};
  menu.appendChild(b);
 }
 Array.prototype.forEach.call(sel.children,function(ch){
  if(ch.tagName==='OPTGROUP'){var g=document.createElement('div');g.className='pf-dd-group';
   g.textContent=ch.label;menu.appendChild(g);
   Array.prototype.forEach.call(ch.children,addOpt);}
  else if(ch.tagName==='OPTION')addOpt(ch);
 });
 document.body.appendChild(menu);
 var w=Math.min(Math.max(r.width,220),Math.max(180,window.innerWidth-20)),left=Math.min(r.left,window.innerWidth-w-10);
 menu.style.width=w+'px';menu.style.left=Math.max(10,left)+'px';
 var below=window.innerHeight-r.bottom-12,mh=menu.offsetHeight;
 if(mh>below&&r.top>below)menu.style.top=Math.max(10,r.top-mh-6)+'px';
 else menu.style.top=(r.bottom+6)+'px';
 ddMenu=menu;ddBtn=btn;btn.setAttribute('aria-expanded','true');
 var cur=menu.querySelector('[aria-selected="true"]');if(cur)cur.focus();
}
function syncDdLabel(btn,sel){
 var o=sel.options[sel.selectedIndex],lab=btn.querySelector('.pf-dd-label');
 if(lab)lab.textContent=o?o.textContent.trim():'Select';
}
function enhanceDropdowns(root){
 if(!root)return;
 Array.prototype.forEach.call(root.querySelectorAll('select'),function(sel){
  if(sel.dataset.pfDd||sel.id==='poolishThemeToggle')return;
  sel.dataset.pfDd='1';
  var wrap=document.createElement('span');wrap.className='pf-dd-wrap';
  sel.parentNode.insertBefore(wrap,sel);wrap.appendChild(sel);
  sel.classList.add('pf-native');sel.setAttribute('tabindex','-1');sel.setAttribute('aria-hidden','true');
  var btn=document.createElement('button');btn.type='button';btn.className='pf-dd';
  btn.setAttribute('aria-haspopup','listbox');btn.setAttribute('aria-expanded','false');
  var lbl=sel.id?document.querySelector('label[for="'+sel.id+'"]'):null;
  btn.setAttribute('aria-label',(lbl?lbl.textContent.trim()+': ':'')+'choose');
  btn.innerHTML='<span class="pf-dd-label"></span><span class="pf-dd-chev" aria-hidden="true">▾</span>';
  wrap.insertBefore(btn,sel);syncDdLabel(btn,sel);
  btn.addEventListener('click',function(e){e.preventDefault();e.stopPropagation();
   if(ddBtn===btn)closeDropdown();else openDropdown(btn,sel);});
  sel.addEventListener('change',function(){syncDdLabel(btn,sel);});
 });
}
document.addEventListener('click',function(e){
 if(ddMenu&&!ddMenu.contains(e.target)&&e.target!==ddBtn&&!(ddBtn&&ddBtn.contains(e.target)))
  closeDropdown();
},true);
document.addEventListener('keydown',function(e){
 if(e.key==='Escape'){if(ddMenu){closeDropdown();if(ddBtn)ddBtn.focus();}
  else if(overlay.querySelector('.sheet'))pfClose();}
});
window.addEventListener('resize',closeDropdown);

/* ---------- floating sheet engine (upgrades openSheet/closeSheet) ---------- */
function pfOpen(html){
 token++;closeDropdown();
 if(!overlay.querySelector('.sheet'))lastFocus=document.activeElement;
 nodeSheet=null;
 overlay.innerHTML='<div class="modal-bg pf-bg"><div class="sheet pf-sheet" role="dialog" '
  +'aria-modal="true" tabindex="-1"><button type="button" class="pf-x" aria-label="Close">✕</button>'
  +html+'</div></div>';
 var bg=overlay.firstChild,sheet=bg.firstChild;
 phone.classList.add('pf-lock');
 bg.addEventListener('click',function(e){if(e.target===bg)pfClose();});
 sheet.querySelector('.pf-x').addEventListener('click',pfClose);
 /* swipe / drag down to dismiss (only from top of sheet content) */
 var startY=null,dy=0;
 sheet.addEventListener('touchstart',function(e){
  startY=(sheet.scrollTop<=0)?e.touches[0].clientY:null;dy=0;},{passive:true});
 sheet.addEventListener('touchmove',function(e){
  if(startY==null)return;dy=e.touches[0].clientY-startY;
  if(dy>0)sheet.style.transform='translateY('+Math.min(dy,180)+'px)';},{passive:true});
 sheet.addEventListener('touchend',function(){
  sheet.style.transform='';if(dy>72)pfClose();startY=null;dy=0;});
 enhanceDropdowns(sheet);
 try{sheet.focus({preventScroll:true});}catch(e){}
 return sheet;
}
function pfClose(){
 var bg=overlay.querySelector('.pf-bg');if(!bg)return;
 closeDropdown();
 var my=++token,ns=nodeSheet;nodeSheet=null;
 if(typeof S!=='undefined')S.supportOpen=false;
 var finish=function(){
  if(my!==token)return; /* a newer sheet replaced this one */
  if(ns)ns.nodes.forEach(function(n){ns.holder.appendChild(n);});
  overlay.innerHTML='';phone.classList.remove('pf-lock');
  if(lastFocus&&document.contains(lastFocus)){try{lastFocus.focus({preventScroll:true});}catch(e){}}
  lastFocus=null;pfEnhance();
 };
 if(reduced){finish();return;}
 bg.classList.add('pf-closing');setTimeout(finish,240);
}
window.openSheet=pfOpen;window.closeSheet=pfClose;
/* Disappear after use: navigation + save/submit actions inside a sheet close it.
   Sheet-opening actions replace content themselves (token guard keeps them). */
overlay.addEventListener('click',function(e){
 var b=e.target.closest?e.target.closest('button,a'):null;if(!b)return;
 var oc=b.getAttribute('onclick')||'';
 if(/closeSheet\s*\(/.test(oc))return;
 if(/\b(go|goTab|goBack|openPlan|openVerify|openCo|payNow|leavePool|cancelTrip|confirmCancelBooking|resetDemo|repeatTrip|rebook)\s*\(/.test(oc)){
  pfClose();return;}
 if(nodeSheet&&/^(✓\s*)?(Save|Submit|Done|Apply code)/i.test((b.textContent||'').trim()))
  setTimeout(pfClose,420);
},true);

/* ---------- node sheets: original blocks, floated ---------- */
function openNodeSheet(title,holder){
 var nodes=Array.prototype.slice.call(holder.children);
 var sheet=pfOpen('<div class="pf-head"><h2>'+escH(title)+'</h2></div>'
  +'<div class="pf-nodes"></div>'
  +'<button type="button" class="btn pf-done">Done</button>');
 var box=sheet.querySelector('.pf-nodes');
 nodes.forEach(function(n){box.appendChild(n);});
 nodeSheet={holder:holder,nodes:nodes};
 sheet.querySelector('.pf-done').addEventListener('click',pfClose);
 enhanceDropdowns(sheet);
}
function makeTrigger(icon,label,sub,nodes,beforeEl){
 nodes=nodes.filter(function(n){return n&&n.parentNode;});
 if(!nodes.length)return null;
 var holder=document.createElement('div');store.appendChild(holder);
 var btn=document.createElement('button');btn.type='button';btn.className='pf-trigger';
 btn.setAttribute('aria-haspopup','dialog');
 if(window.__pfCompact)btn.classList.add('pf-compact');
 btn.innerHTML='<span class="pf-ic" aria-hidden="true">'+icon+'</span>'
  +'<span class="pf-grow"><b>'+escH(typeof localize==='function'?localize(label):label)+'</b>'
  +(sub?'<span class="pf-sub">'+escH(typeof localize==='function'?localize(sub):sub)+'</span>':'')+'</span>'
  +'<span class="pf-chev" aria-hidden="true">›</span>';
 var anchor=beforeEl||nodes[0];
 anchor.parentNode.insertBefore(btn,anchor);
 nodes.forEach(function(n){holder.appendChild(n);});
 btn.addEventListener('click',function(){lastFocus=btn;openNodeSheet(typeof localize==='function'?localize(label):label,holder);});
 return btn;
}
function kids(body){return Array.prototype.slice.call(body.children);}
function byText(body,texts){
 return kids(body).filter(function(c){var t=c.textContent||'';
  return texts.some(function(x){return t.indexOf(x)>-1;});});
}
function firstByText(body,texts){var r=byText(body,texts);return r.length?[r[0]]:[];}

/* Rescue a card that an earlier accordion swallowed by text match. */
function rescueCard(body,text){
 var cards=Array.prototype.slice.call(body.querySelectorAll('.card,.ccard'));
 var card=cards.filter(function(c){return (c.textContent||'').indexOf(text)>-1
  &&!c.querySelector('.card,.ccard');})[0];
 if(card&&card.parentNode!==body){
  var reset=Array.prototype.find.call(body.children,function(c){
   return c.tagName==='BUTTON'&&/Reset demo/.test(c.textContent||'');});
  if(reset)body.insertBefore(card,reset);else body.appendChild(card);
 }
 return card&&card.parentNode===body?[card]:[];
}
/* ---------- per-screen transform ---------- */
function pfEnhance(){
 if(overlay.querySelector('.sheet'))return; /* defer until sheet closes */
 var screen=$('screen');if(!screen)return;
 var body=screen.querySelector('.step-body')||screen.querySelector('.page');
 if(!body||body.dataset.pfDone)return;
 /* Some screens emit a stray closing tag, leaving later cards as siblings
    of .page outside the scroll area; re-home them inside it. */
 if(body.classList.contains('page')&&body.parentNode===screen){
  Array.prototype.slice.call(screen.children).forEach(function(c){
   if(c!==body)body.appendChild(c);});
 }
 body.dataset.pfDone='1';
 store.innerHTML='';closeDropdown();
 var scr=(typeof S!=='undefined'&&S.screen)||'';
 if(scr==='profile'){
  window.__pfCompact=1;
  makeTrigger('👤','Edit profile','Name, mobile, gender, home corridor, emergency contact',
   firstByText(body,['Home corridor']));
  var wallet=body.querySelector('[data-sr="wallet"]');
  if(wallet)makeTrigger('👛','Wallet, promos & saved places','Balance, codes, saved & recent drops',[wallet]);
  makeTrigger('🧭','Trip tools','Safety, identity, booking options, rules, scenarios',
   rescueCard(body,'Trip tools'));
  makeTrigger('🏢','Company & trust','Governance, security, legal, support, marketing',
   rescueCard(body,'Company & trust'));
  window.__pfCompact=0;
 }
 /* 1) compact accordions -> floating sheet triggers (same label/content) */
 Array.prototype.forEach.call(body.querySelectorAll('details.compact-acc'),function(d){
  var sum=d.querySelector('summary');
  var label=sum?sum.textContent.trim():'More options';
  var nodes=Array.prototype.slice.call(d.children).filter(function(c){return c!==sum;});
  if(!nodes.length)return;
  var holder=document.createElement('div');store.appendChild(holder);
  var btn=document.createElement('button');btn.type='button';btn.className='pf-trigger';
  btn.setAttribute('aria-haspopup','dialog');
  btn.innerHTML='<span class="pf-ic" aria-hidden="true">⚙️</span>'
   +'<span class="pf-grow"><b>'+escH(label)+'</b>'
   +'<span class="pf-sub">Tap to open — closes when you are done</span></span>'
   +'<span class="pf-chev" aria-hidden="true">›</span>';
  d.parentNode.insertBefore(btn,d);
  nodes.forEach(function(n){holder.appendChild(n);});
  d.remove();
  btn.addEventListener('click',function(){lastFocus=btn;openNodeSheet(label,holder);});
 });
 /* 2) named secondary blocks per screen; primary step stays inline */
 /* fare breakdown stays readable inline on poolfare + pay; CTA is pinned */
 if(scr==='pay'||scr==='poolfare'){
  var payNodes=[];
  var srPay=body.querySelector('[data-sr="pay"]');if(srPay)payNodes.push(srPay);
  payNodes=payNodes.concat(byText(body,['Payment method','Group split ·','Corporate GST invoice','In-app payment only — no cash']));
  payNodes=payNodes.filter(function(n,i){return payNodes.indexOf(n)===i;});
  makeTrigger('💳','Payment options','UPI, card, wallet, promos & split — pay after the trip',payNodes);
 }
 if(scr==='safety'){
  window.__pfCompact=1;
  makeTrigger('🛡️','Trust & cover','Insurance TBC, verification planned, women-only, SOS',
   firstByText(body,['Trust & safety']));
  makeTrigger('👨‍👩‍👧','Emergency contacts','Who would get your trip when you share or SOS (planned)',
   firstByText(body,['Emergency contacts']));
  makeTrigger('👩','Women-only enforcement','How the hard filter actually works',
   firstByText(body,['Women-only enforcement']));
  makeTrigger('⚠️','Report an incident','Logged with the trip record frozen as evidence',
   firstByText(body,['Report an incident']));
  makeTrigger('🚫','Block / report co-passengers','Blocked riders are never re-matched with you',
   firstByText(body,['Block / report co-passengers']));
  makeTrigger('🔐','Location privacy & recording','Sharing, analytics, marketing, dashcam consent',
   firstByText(body,['Location privacy']));
  makeTrigger('⚠️','OTP safety','Never share your OTP, PIN or payment link',
   byText(body,['Never share your OTP']));
  window.__pfCompact=0;
 }
 if(scr==='trips'||scr==='rewards'){
  var w2=body.querySelector('[data-sr="wallet"]');
  if(w2)makeTrigger('👛','Wallet, promos & saved places','Balance, codes, saved & recent drops',[w2]);
 }
 enhanceDropdowns(body);
 if(window.__pfLastScr!==scr){window.__pfLastScr=scr;try{body.scrollTop=0;}catch(e){}}
}
window.__pfEnhance=pfEnhance;
if(typeof render==='function'&&!render.__pf){
 var _render=render;
 render=function(){_render();
  if(window.requestAnimationFrame)
   requestAnimationFrame(function(){requestAnimationFrame(function(){
    requestAnimationFrame(pfEnhance);});});
  else setTimeout(pfEnhance,0);};
 render.__pf=1;
}
setTimeout(pfEnhance,350);
})();
;

/* ===== poolish app.js part 4/8 (canonical inline script, verbatim) ===== */
(function(){var KEY='poolish-theme-v1',sel=document.getElementById('poolishThemeToggle');
function apply(t){if(['light','dark','amoled'].indexOf(t)<0)t='light';document.documentElement.setAttribute('data-theme',t);sel.value=t;try{localStorage.setItem(KEY,t)}catch(e){}if(window.S)S.theme=t;var img=document.getElementById('poolishSplashLogo');if(img)img.src=(t==='light'?'../assets/app/splash-logo-light-lane-nopin.png':'../assets/app/splash-logo-dark-lane-nopin.png');var m=document.querySelector('meta[name="theme-color"]');if(m)m.setAttribute('content',t==='amoled'?'#000000':t==='dark'?'#0B2239':'#dff1fd');}
var saved='light';try{saved=localStorage.getItem(KEY)||'light'}catch(e){}apply(saved);
sel.addEventListener('change',function(){apply(sel.value);if(typeof render==='function')render();});
window.addEventListener('storage',function(e){if(e.key===KEY)apply(e.newValue||'light')});
})();
;

/* ===== poolish app.js part 5/8 (canonical inline script, verbatim) ===== */
/* Premium icons: swap emoji glyphs for consistent stroke SVGs (labels/handlers untouched). */
(function(){"use strict";
var P={
"🔎":'<circle cx="11" cy="11" r="7"/><path d="m20 20-3.8-3.8"/>',
"🔍":'<circle cx="11" cy="11" r="7"/><path d="m20 20-3.8-3.8"/>',
"★":'<path d="m12 3 2.7 5.6 6.1.8-4.4 4.3 1 6.1-5.4-2.9-5.4 2.9 1-6.1L3.2 9.4l6.1-.8z"/>',
"🧳":'<rect x="4" y="8" width="16" height="12" rx="3"/><path d="M9 8V6a3 3 0 0 1 6 0v2M9 13v3M15 13v3"/>',
"▦":'<rect x="4" y="4" width="7" height="7" rx="2"/><rect x="13" y="4" width="7" height="7" rx="2"/><rect x="4" y="13" width="7" height="7" rx="2"/><rect x="13" y="13" width="7" height="7" rx="2"/>',
"ⓘ":'<circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 8h.01"/>',
"🚖":'<path d="M5 16 6.5 9.5A2 2 0 0 1 8.4 8h7.2a2 2 0 0 1 1.9 1.5L19 16"/><rect x="3" y="16" width="18" height="4" rx="1.5"/><circle cx="7.5" cy="20" r="1.6"/><circle cx="16.5" cy="20" r="1.6"/>',
"🛡️":'<path d="M12 3 5 5.8v5.4c0 4.6 3 7.7 7 9.3 4-1.6 7-4.7 7-9.3V5.8z"/><path d="m9.2 12 2 2 3.8-4"/>',
"🛡":'<path d="M12 3 5 5.8v5.4c0 4.6 3 7.7 7 9.3 4-1.6 7-4.7 7-9.3V5.8z"/><path d="m9.2 12 2 2 3.8-4"/>',
"⚡":'<path d="M13 2 4.5 13.5H11L9.5 22 19 10h-6.5z"/>',
"🗓️":'<rect x="3.5" y="5" width="17" height="16" rx="3"/><path d="M3.5 10h17M8 3v4M16 3v4"/>',
"🗓":'<rect x="3.5" y="5" width="17" height="16" rx="3"/><path d="M3.5 10h17M8 3v4M16 3v4"/>',
"⚙️":'<path d="M5 7h9M18 7h1M5 12h3M12 12h7M5 17h11M20 17h-1"/><circle cx="16" cy="7" r="2.2"/><circle cx="10" cy="12" r="2.2"/><circle cx="18" cy="17" r="2.2"/>',
"⚙":'<path d="M5 7h9M18 7h1M5 12h3M12 12h7M5 17h11M20 17h-1"/><circle cx="16" cy="7" r="2.2"/><circle cx="10" cy="12" r="2.2"/><circle cx="18" cy="17" r="2.2"/>',
"🔔":'<path d="M6 16v-5a6 6 0 0 1 12 0v5l1.5 3h-15z"/><path d="M10 21a2.2 2.2 0 0 0 4 0"/>',
"👛":'<rect x="3" y="6" width="18" height="13" rx="3"/><path d="M3 10h18M16.5 15h.01"/>',
"💳":'<rect x="3" y="5" width="18" height="14" rx="3"/><path d="M3 10h18"/>',
"👤":'<circle cx="12" cy="8" r="4"/><path d="M4.5 20.5a7.5 7.5 0 0 1 15 0"/>',
"🧭":'<circle cx="12" cy="12" r="9"/><path d="m15.5 8.5-2 5-5 2 2-5z"/>',
"🏢":'<rect x="5" y="3" width="14" height="18" rx="2"/><path d="M9 7h2M13 7h2M9 11h2M13 11h2M9 15h2M13 15h2"/>',
"🔒":'<rect x="5" y="11" width="14" height="9" rx="2.5"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/>',
"✈️":'<path d="M10.5 13.5 3 11l1.5-1.5L11 11l3.8-6.2a2 2 0 0 1 3.4 2L14.5 13l1.8 6.5L14.8 21l-3-3.8-4.3 1.3-1.3-1.3z"/>',
"📷":'<rect x="3" y="7" width="18" height="13" rx="3"/><circle cx="12" cy="13.5" r="3.5"/><path d="M8.5 7 10 4h4l1.5 3"/>',
"🎁":'<rect x="4" y="10" width="16" height="10" rx="2"/><path d="M12 10v10M4 14h16M12 10a3 3 0 1 1 3-3c0 2-3 3-3 3zm0 0a3 3 0 1 0-3-3c0 2 3 3 3 3z"/>',
"📍":'<path d="M12 21s7-5.6 7-11a7 7 0 1 0-14 0c0 5.4 7 11 7 11z"/><circle cx="12" cy="10" r="2.6"/>',
"🕐":'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3.5 2"/>',
"👥":'<circle cx="9" cy="8.5" r="3.5"/><path d="M2.5 20a6.5 6.5 0 0 1 13 0M16 5.6a3.5 3.5 0 0 1 0 6.3M17.5 14.2a6.5 6.5 0 0 1 4 5.8"/>',
"🏠":'<path d="m4 11 8-7 8 7M6 9.5V20h12V9.5"/>',
"❤️":'<path d="M12 20.5S4 15.5 4 9.8A4.6 4.6 0 0 1 12 7a4.6 4.6 0 0 1 8 2.8c0 5.7-8 10.7-8 10.7z"/>',
"🎬":'<rect x="3" y="5" width="18" height="14" rx="3"/><path d="M3 9h18M7.5 5v14M16.5 5v14"/>',
"🦈":'<path d="M3 17c4-6 9-9 18-9-2 2-3 4-3 6 0 3-3 5-7 5-3 0-6-.7-8-2z"/><circle cx="16.5" cy="12" r=".6"/>',
"♿":'<circle cx="13" cy="4.5" r="1.8"/><path d="M13 8v5h5l2 5M13 11h4M15.5 16.5a5 5 0 1 1-6.8-5"/>',
"↩":'<path d="M9 14 4 9l5-5M4 9h9a7 7 0 0 1 0 14h-3"/>',
"✓":'<path d="m5 12.5 4.5 4.5L19 7.5"/>',
"👩":'<circle cx="12" cy="8" r="4"/><path d="M4.5 20.5a7.5 7.5 0 0 1 15 0"/>',
"🆘":'<path d="M12 4 3.5 19h17z"/><path d="M12 10v4M12 17h.01"/>',
"🪪":'<rect x="3" y="5" width="18" height="14" rx="3"/><circle cx="8.5" cy="11" r="2"/><path d="M5.5 17a3.2 3.2 0 0 1 6 0M14 9.5h4M14 13.5h4"/>',
"🧾":'<path d="M6 3h12v18l-2-1.4L14 21l-2-1.4L10 21l-2-1.4L6 21z"/><path d="M9 8h6M9 12h6"/>',
"⚖️":'<path d="M12 3v18M6 21h12M12 6 6 6m6 0 6 0M6 6l-2.5 6a3.5 3.5 0 0 0 5 0zM18 6l-2.5 6a3.5 3.5 0 0 0 5 0z"/>'
};
function svg(p){return '<span class="prem-ic" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round">'+p+'</svg></span>'}
function swap(root){
 root.querySelectorAll('.ic,.pf-ic,.trust-ic,.badge-ic').forEach(function(el){
  if(el.dataset.prem)return; var t=el.textContent.trim();
  if(P[t]){el.dataset.prem="1";el.innerHTML=svg(P[t]);}
 });
 /* mode tiles / standalone emoji spans inside buttons */
 root.querySelectorAll('button span,button i').forEach(function(el){
  if(el.dataset.prem||el.children.length)return; var t=el.textContent.trim();
  if(P[t]&&el.className.indexOf('prem')<0){el.dataset.prem="1";el.innerHTML=svg(P[t]);}
 });
}
function run(){swap(document);
 document.querySelectorAll('#topbar,header').forEach(function(h){
  h.childNodes.forEach(function(n){});
 });
 document.querySelectorAll('input[placeholder*="GITAM"]').forEach(function(i){i.placeholder='Search drop — e.g. GITAM'});
 var w=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT);
 var nodes=[];while(w.nextNode()){if(w.currentNode.nodeValue.indexOf('Namaste 🙏')>-1)nodes.push(w.currentNode)}
 nodes.forEach(function(n){n.nodeValue=n.nodeValue.replace('Namaste 🙏','Namaste')});
}
var __premTimer;function queue(){clearTimeout(__premTimer);__premTimer=setTimeout(run,60)}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',run);else run();
new MutationObserver(queue).observe(document.body,{childList:true,subtree:true});
})();
;

/* ===== poolish app.js part 6/8 (canonical inline script, verbatim) ===== */
(function(){function mv(){var t=document.getElementById('poolishThemeToggle'),bar=document.body&&document.body.firstElementChild;if(t&&bar&&t.parentElement!==bar)bar.appendChild(t);}if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',mv);else mv();})();
;

/* ===== poolish app.js part 7/8 (canonical inline script, verbatim) ===== */
(function(){
 /* Theme select: keep for state sync, never visible/floating. Profile/About own it. */
 var t=document.getElementById('poolishThemeToggle');
 if(t){t.hidden=true;t.setAttribute('aria-hidden','true');t.tabIndex=-1;t.style.display='none';
  if(t.parentNode!==document.body)document.body.appendChild(t);}
})();
;

/* Poolish single splash controller 2026-12-31 */
(function(){var TOTAL=3800,LEAVE=3250;var reduced=window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches;if(reduced){TOTAL=400;LEAVE=150;}var sp=document.getElementById('poolishSplash');if(!sp)return;var done=false,leaving=false;function leave(){if(leaving)return;leaving=true;sp.classList.add('poolish38-leaving');}function finish(){if(done)return;done=true;leave();if(sp.parentNode)sp.remove();}sp.setAttribute('title','Tap to skip');sp.addEventListener('click',finish);document.addEventListener('keydown',function(e){if(e.key==='Escape'||e.key==='Enter')finish();},{once:true});setTimeout(leave,LEAVE);setTimeout(finish,TOTAL);})();
;
