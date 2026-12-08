const $ = (s, root=document) => root.querySelector(s);
const $$ = (s, root=document) => [...root.querySelectorAll(s)];
const STORAGE = {bookings:"agencyRideBookings", drivers:"agencyRideDrivers", buses:"agencyRidePrivateBuses"};
const UPI_ID = "7672080866-2@ybl";
let bookingType = "seat";
let language = "en";
let toastTimer;
let activeTrackId = "";
let mapSyncTimer;

const translations = {
  en: {
    workspace:"WORKSPACE",overview:"Overview",bookRide:"Book a ride",myBookings:"My bookings",driverHub:"Driver hub",adminPanel:"Admin panel",needHelp:"Need a ride?",helpText:"Your village. Your route. Your ride.",contactSupport:"Contact support ↗",demoAccount:"Demo account",platform:"Platform",agencyRegion:"Alluri Region",voiceBtnLabel:"Voice",voiceAssistTitle:"Voice Assistant",mobilityMadeSimple:"MOBILITY MADE SIMPLE",hello:"Hello, Santhosh.",whereTo:"Where are you going?",heroSub:"Reliable rides for every village road and every journey ahead.",nowServing:"NOW SERVING AGENCY AREAS",heroTitle:"Your journey<br>starts <em>closer.</em>",heroText:"Book a shared seat or reserve an entire vehicle. Travel on your time, your way.",startBooking:"Start booking",metricVillages:"Villages Connected",metricStartFare:"Starting Fare",metricSupport:"Local Dispatch",popularRoutes:"POPULAR ROUTES",tapRouteHint:"Tap a corridor to pre-fill booking",findTrackTitle:"FIND & TRACK YOUR RIDE",findTrackSub:"Enter Booking ID (e.g. AR-123456) or 10-digit mobile number to track live status.",trackNowBtn:"Find & Track",routeMapTitle:"AGENCY ROUTE MAP",routeMapHeading:"ASR Ghat Network & Directions",weatherTitle:"WEATHER CONDITION",weatherHeading:"Live Valley Weather",windLabel:"Wind",humidityLabel:"Humidity",visibilityLabel:"Ghat Visibility",quickAccess:"QUICK ACCESS",yourRideYourWay:"Your ride, your way",viewAllOptions:"View all options ↗",sharedSeat:"Shared seat",sharedDesc:"Book one or more seats",sharedTag:"From ₹180",fullVehicle:"Full vehicle",fullDesc:"Reserve a private ride",fullTag:"Up to 12 Guests",trackRide:"Track a booking",trackDesc:"See your trip details",trackTag:"Live History",serviceNetwork:"SERVICE NETWORK",travelOptions:"Travel options",chooseVehicle:"Choose what moves you",jeep:"Jeep",jeepDesc:"Rugged village routes",car:"Car",carDesc:"Comfortable private trips",auto:"Auto",autoDesc:"Short-distance travel",bus:"Private Bus",busDesc:"Luxury AC & express coaches",privateBusEyebrow:"PRIVATE COACH LOGS",privateBusHeading:"Private Bus Departures & Fleet Logs",privateBusAdminTitle:"Private Bus Logs Manager",privateBusAdminSub:"Log private coach departures, registration numbers & live boarding status.",van:"Van",vanDesc:"Group journeys",transparentFaresTitle:"Transparent estimates",transparentFaresDesc:"Preview route fare ranges before confirming your seat or private cab.",bilingualTitle:"English & తెలుగు",bilingualDesc:"Switch languages anytime across booking, driver hub, and trip history.",planYourTrip:"PLAN YOUR TRIP",bookYourRide:"Book your ride",bookSub:"A few details, and your next journey is underway.",seatBooking:"Seat booking",vehicleBooking:"Full vehicle",routeDetails:"Route details",routeSub:"Where should we pick you up?",pickup:"Pickup location",drop:"Drop location",pickupHint:"Enter your village or town",travelDate:"Travel date",preferredTime:"Preferred time",ridePreferences:"Ride preferences",rideSub:"Select the vehicle and passenger count.",vehicleType:"Vehicle type",seats:"Number of seats",passengers:"Passengers",yourName:"Your name",phoneNumber:"Mobile number",paymentMethod:"Payment method",paymentSub:"Choose how you would like to pay.",cash:"Cash",payAtRide:"Pay directly to driver",online:"Online payment",onlineDemo:"UPI QR • PhonePe / GPay / Paytm",scanQrTitle:"Scan & Pay via UPI QR",qrHint:"Pay using PhonePe, Google Pay, Paytm or BHIM and optionally enter your UTR reference below.",demoNote:"Cash or UPI QR payment supported",confirmBooking:"Confirm booking",tripPreview:"TRIP PREVIEW",journeySummary:"Your journey",from:"FROM",to:"TO",estimatedFare:"Estimated fare",fareDisclaimer:"Indicative demo estimate. Final fare is agreed with the driver.",localFirst:"Local routes. Local drivers.",localText:"Designed around the transport needs of Agency communities.",yourJourney:"YOUR JOURNEY",bookingHistory:"Booking history",bookingHistorySub:"Your upcoming and previous rides in one place.",trackSectionEyebrow:"FIND & TRACK RIDE",trackSectionTitle:"Search by Booking ID, Mobile Number, or Village",findBtn:"Find Booking",resetBtn:"Reset",newBooking:"New booking",totalBookings:"Total bookings",allTime:"All time",upcomingTrips:"Upcoming trips",readyToGo:"Ready to go",totalSpent:"Estimated total",demoOnly:"Demo records only",recentBookings:"Recent bookings",manageTrips:"Manage your ride requests",bookingId:"BOOKING ID",route:"ROUTE",ride:"RIDE",date:"DATE",fare:"FARE",status:"STATUS",driverWorkspace:"DRIVER WORKSPACE",driverHubTitle:"Driver hub",driverHubSub:"A simple space to manage your vehicle and trip requests.",demoMode:"DEMO MODE",driveWithUs:"Drive local. Earn with purpose.",driverBannerText:"Register your vehicle and help connect nearby communities.",driverRegistration:"Driver registration",driverFormSub:"Add your details to the local demo directory.",fullName:"Full name",mobile:"Mobile number",vehicle:"Vehicle",vehicleNumber:"Vehicle registration number",serviceRoute:"Preferred service route",registerAsDriver:"Register as driver",partnerBenefits:"Partner benefits",benefitOne:"Reach passengers looking for local transport",benefitTwo:"Manage trip requests in one place",benefitThree:"Support dependable rural mobility",important:"Important",driverNotice:"This is a frontend prototype. Driver verification and live trip dispatch are not connected.",registeredDrivers:"Registered demo drivers",driverListSub:"Drivers added on this browser",driver:"DRIVER",registration:"REGISTRATION",controlCenter:"CONTROL CENTER",adminDashboard:"Admin dashboard",adminSub:"A high-level view of this browser's demo activity.",localDemoData:"LOCAL DEMO DATA",bookings:"Bookings",drivers:"Drivers",bookingValue:"Booking value",pendingRequests:"Pending requests",allRequests:"All ride requests",registeredPartners:"Registered partners",estimatedOnly:"Estimated only",awaitingAction:"Awaiting action",allRideRequests:"All ride requests",adminBookingsSub:"Review and update demo booking status.",exportCsv:"Export CSV",passenger:"PASSENGER",action:"ACTION",adminDisclaimer:"Prototype note: This admin panel is not password protected. Do not use it to manage real passenger data.",clearDemoData:"Clear demo data",footerText:"Built for better rural connections.",bookingConfirmed:"BOOKING CONFIRMED",youAreAllSet:"You're all set!",bookingSaved:"Your demo booking has been saved in this browser.",viewMyBookings:"View my bookings"
  },
  te: {
    workspace:"వర్క్‌స్పేస్",overview:"అవలోకనం",bookRide:"రైడ్ బుక్ చేయండి",myBookings:"నా బుకింగ్‌లు",driverHub:"డ్రైవర్ విభాగం",adminPanel:"అడ్మిన్ ప్యానెల్",needHelp:"రైడ్ కావాలా?",helpText:"మీ గ్రామం. మీ మార్గం. మీ ప్రయాణం.",contactSupport:"సహాయాన్ని సంప్రదించండి ↗",demoAccount:"డెమో ఖాతా",platform:"ప్లాట్‌ఫారమ్",agencyRegion:"ఏజెన్సీ ప్రాంతం",voiceBtnLabel:"వాయిస్",voiceAssistTitle:"వాయిస్ అసిస్టెంట్",mobilityMadeSimple:"ప్రయాణం ఇప్పుడు సులభం",hello:"నమస్కారం, సంతోష్.",whereTo:"మీరు ఎక్కడికి వెళ్తున్నారు?",heroSub:"ప్రతి గ్రామ రహదారికి, ప్రతి ప్రయాణానికి నమ్మకమైన రవాణా.",nowServing:"ఏజెన్సీ ప్రాంతాల్లో సేవలు",heroTitle:"మీ ప్రయాణం<br><em>ఇక్కడే</em> మొదలు.",heroText:"ఒక సీటు బుక్ చేయండి లేదా మొత్తం వాహనాన్ని రిజర్వ్ చేయండి.",startBooking:"బుకింగ్ ప్రారంభించండి",metricVillages:"కనెక్ట్ అయిన గ్రామాలు",metricStartFare:"ప్రారంభ ధర",metricSupport:"స్థానిక సహాయం",popularRoutes:"ప్రధాన మార్గాలు",tapRouteHint:"బుకింగ్ కోసం మార్గాన్ని ఎంచుకోండి",findTrackTitle:"రైడ్‌ను వెతకండి & ట్రాక్ చేయండి",findTrackSub:"లైవ్ స్థితి చూడటానికి బుకింగ్ ఐడి (AR-...) లేదా ఫోన్ నంబర్ ఇవ్వండి.",trackNowBtn:"వెతకండి & ట్రాక్",routeMapTitle:"ఏజెన్సీ రూట్ మ్యాప్",routeMapHeading:"ASR ఘాట్ మార్గాలు & దిశలు",weatherTitle:"వాతావరణ పరిస్థితి",weatherHeading:"లైవ్ లోయ వాతావరణం",windLabel:"గాలి వేగం",humidityLabel:"తేమ",visibilityLabel:"దృశ్యమానత",quickAccess:"త్వరిత ఎంపికలు",yourRideYourWay:"మీకు నచ్చిన ప్రయాణం",viewAllOptions:"అన్ని ఎంపికలు ↗",sharedSeat:"షేర్‌డ్ సీటు",sharedDesc:"ఒకటి లేదా ఎక్కువ సీట్లు బుక్ చేయండి",sharedTag:"₹180 నుండి",fullVehicle:"మొత్తం వాహనం",fullDesc:"ప్రైవేట్ ప్రయాణాన్ని రిజర్వ్ చేయండి",fullTag:"12 మంది వరకు",trackRide:"బుకింగ్ వివరాలు",trackDesc:"మీ ప్రయాణ వివరాలు చూడండి",trackTag:"లైవ్ చరిత్ర",serviceNetwork:"రవాణా సేవలు",travelOptions:"ప్రయాణ వాహనాలు",chooseVehicle:"మీ వాహనాన్ని ఎంచుకోండి",jeep:"జీప్",jeepDesc:"గ్రామీణ మార్గాలకు",car:"కారు",carDesc:"సౌకర్యవంతమైన ప్రయాణం",auto:"ఆటో",autoDesc:"తక్కువ దూర ప్రయాణం",bus:"ప్రైవేట్ బస్సు",busDesc:"లగ్జరీ AC & ఎక్స్‌ప్రెస్ కోచ్‌లు",privateBusEyebrow:"ప్రైవేట్ బస్సు లాగ్స్",privateBusHeading:"ప్రైవేట్ బస్సు సమయాలు & కోచ్ వివరాలు",privateBusAdminTitle:"ప్రైవేట్ బస్సు లాగ్స్ నిర్వహణ",privateBusAdminSub:"ప్రైవేట్ బస్సుల నంబర్లు, మార్గాలు మరియు బోర్డింగ్ స్థితిని నిర్వహించండి.",van:"వ్యాన్",vanDesc:"సమూహ ప్రయాణాలు",transparentFaresTitle:"పారదర్శక ధర అంచనాలు",transparentFaresDesc:"సీటు లేదా వాహనం బుక్ చేసే ముందే అంచనా ధర చూడండి.",bilingualTitle:"ఇంగ్లీష్ & తెలుగు",bilingualDesc:"బుకింగ్ మరియు డ్రైవర్ విభాగాలలో ఎప్పుడైనా భాషను మార్చుకోండి.",planYourTrip:"మీ ప్రయాణాన్ని ప్లాన్ చేయండి",bookYourRide:"మీ రైడ్ బుక్ చేయండి",bookSub:"కొన్ని వివరాలు ఇవ్వండి, మీ ప్రయాణం సిద్ధమవుతుంది.",seatBooking:"సీటు బుకింగ్",vehicleBooking:"మొత్తం వాహనం",routeDetails:"మార్గ వివరాలు",routeSub:"మిమ్మల్ని ఎక్కడి నుంచి తీసుకెళ్లాలి?",pickup:"పికప్ ప్రదేశం",drop:"దిగే ప్రదేశం",pickupHint:"గ్రామం లేదా పట్టణం నమోదు చేయండి",travelDate:"ప్రయాణ తేదీ",preferredTime:"ప్రయాణ సమయం",ridePreferences:"ప్రయాణ ఎంపికలు",rideSub:"వాహనం మరియు ప్రయాణికుల సంఖ్య ఎంచుకోండి.",vehicleType:"వాహనం రకం",seats:"సీట్ల సంఖ్య",passengers:"ప్రయాణికులు",yourName:"మీ పేరు",phoneNumber:"మొబైల్ నంబర్",paymentMethod:"చెల్లింపు విధానం",paymentSub:"చెల్లింపు విధానాన్ని ఎంచుకోండి.",cash:"నగదు",payAtRide:"డ్రైవర్‌కు నేరుగా చెల్లించండి",online:"ఆన్‌లైన్ చెల్లింపు",onlineDemo:"UPI QR • PhonePe / GPay / Paytm",scanQrTitle:"UPI QR స్కాన్ చేసి చెల్లించండి",qrHint:"PhonePe, GPay, Paytm లేదా BHIM ద్వారా చెల్లించి UTR నంబర్ నమోదు చేయవచ్చు.",demoNote:"నగదు లేదా UPI QR చెల్లింపు అందుబాటులో ఉంది",confirmBooking:"బుకింగ్ నిర్ధారించండి",tripPreview:"ప్రయాణ అంచనా",journeySummary:"మీ ప్రయాణం",from:"నుంచి",to:"వరకు",estimatedFare:"అంచనా ధర",fareDisclaimer:"ఇది డెమో అంచనా మాత్రమే. తుది ధర డ్రైవర్‌తో నిర్ణయించాలి.",localFirst:"స్థానిక మార్గాలు. స్థానిక డ్రైవర్లు.",localText:"ఏజెన్సీ ప్రాంతాల రవాణా అవసరాల కోసం రూపొందించబడింది.",yourJourney:"మీ ప్రయాణం",bookingHistory:"బుకింగ్ చరిత్ర",bookingHistorySub:"మీ రాబోయే మరియు గత ప్రయాణాలు ఒకేచోట.",trackSectionEyebrow:"రైడ్ వెతకండి & ట్రాక్ చేయండి",trackSectionTitle:"బుకింగ్ ఐడి, ఫోన్ నంబర్ లేదా గ్రామం పేరుతో వెతకండి",findBtn:"వెతకండి",resetBtn:"రీసెట్",newBooking:"కొత్త బుకింగ్",totalBookings:"మొత్తం బుకింగ్‌లు",allTime:"మొత్తం",upcomingTrips:"రాబోయే ప్రయాణాలు",readyToGo:"ప్రయాణానికి సిద్ధం",totalSpent:"అంచనా మొత్తం",demoOnly:"డెమో వివరాలు మాత్రమే",recentBookings:"ఇటీవలి బుకింగ్‌లు",manageTrips:"మీ ప్రయాణ అభ్యర్థనలను నిర్వహించండి",bookingId:"బుకింగ్ ఐడి",route:"మార్గం",ride:"వాహనం",date:"తేదీ",fare:"ధర",status:"స్థితి",driverWorkspace:"డ్రైవర్ వర్క్‌స్పేస్",driverHubTitle:"డ్రైవర్ విభాగం",driverHubSub:"మీ వాహనం మరియు ప్రయాణ అభ్యర్థనలను నిర్వహించండి.",demoMode:"డెమో మోడ్",driveWithUs:"స్థానికంగా నడపండి. ఆదాయం పొందండి.",driverBannerText:"మీ వాహనాన్ని నమోదు చేసి సమీప గ్రామాలకు సేవ చేయండి.",driverRegistration:"డ్రైవర్ నమోదు",driverFormSub:"డెమో జాబితాలో మీ వివరాలు జోడించండి.",fullName:"పూర్తి పేరు",mobile:"మొబైల్ నంబర్",vehicle:"వాహనం",vehicleNumber:"వాహన రిజిస్ట్రేషన్ నంబర్",serviceRoute:"మీ సేవా మార్గం",registerAsDriver:"డ్రైవర్‌గా నమోదు",partnerBenefits:"భాగస్వామి ప్రయోజనాలు",benefitOne:"స్థానిక రవాణా కోసం ప్రయాణికులను చేరుకోండి",benefitTwo:"ప్రయాణ అభ్యర్థనలను ఒకేచోట నిర్వహించండి",benefitThree:"గ్రామీణ రవాణాకు తోడ్పడండి",important:"ముఖ్య గమనిక",driverNotice:"ఇది ఫ్రంట్‌ఎండ్ నమూనా మాత్రమే. డ్రైవర్ ధృవీకరణ, లైవ్ ట్రిప్ సేవలు లేవు.",registeredDrivers:"నమోదైన డెమో డ్రైవర్లు",driverListSub:"ఈ బ్రౌజర్‌లో జోడించిన డ్రైవర్లు",driver:"డ్రైవర్",registration:"రిజిస్ట్రేషన్",controlCenter:"నియంత్రణ కేంద్రం",adminDashboard:"అడ్మిన్ డ్యాష్‌బోర్డ్",adminSub:"ఈ బ్రౌజర్‌లోని డెమో కార్యకలాపాల వివరాలు.",localDemoData:"లోకల్ డెమో డేటా",bookings:"బుకింగ్‌లు",drivers:"డ్రైవర్లు",bookingValue:"బుకింగ్ విలువ",pendingRequests:"పెండింగ్ అభ్యర్థనలు",allRequests:"అన్ని రైడ్ అభ్యర్థనలు",registeredPartners:"నమోదైన భాగస్వాములు",estimatedOnly:"అంచనా మాత్రమే",awaitingAction:"చర్య కోసం వేచి ఉన్నాయి",allRideRequests:"అన్ని రైడ్ అభ్యర్థనలు",adminBookingsSub:"డెమో బుకింగ్ స్థితిని పరిశీలించి మార్చండి.",exportCsv:"CSV ఎగుమతి",passenger:"ప్రయాణికుడు",action:"చర్య",adminDisclaimer:"గమనిక: ఈ అడ్మిన్ ప్యానెల్‌కు పాస్‌వర్డ్ లేదు. నిజమైన ప్రయాణికుల డేటా కోసం ఉపయోగించవద్దు.",clearDemoData:"డెమో డేటా తొలగించండి",footerText:"మెరుగైన గ్రామీణ అనుసంధానం కోసం.",bookingConfirmed:"బుకింగ్ నిర్ధారించబడింది",youAreAllSet:"మీ బుకింగ్ సిద్ధంగా ఉంది!",bookingSaved:"మీ డెమో బుకింగ్ ఈ బ్రౌజర్‌లో సేవ్ చేయబడింది.",viewMyBookings:"నా బుకింగ్‌లు చూడండి"
  }
};

const AGENCY_TOWNS = {
  Paderu: { lat: 18.0815, lon: 82.6621, baseTemp: 21, cond: "Mist & Cool Breeze" },
  Araku: { lat: 18.3273, lon: 82.8775, baseTemp: 20, cond: "Clear Valley Sun" },
  Lambasingi: { lat: 17.8195, lon: 82.4957, baseTemp: 17, cond: "Crisp Hill Fog" },
  Chintapalli: { lat: 17.8712, lon: 82.3536, baseTemp: 22, cond: "Partly Cloudy" },
  "GK Veedhi": { lat: 17.8825, lon: 82.2286, baseTemp: 22, cond: "Hill Breeze & Mist" },
  Dharakonda: { lat: 17.7858, lon: 82.1384, baseTemp: 23, cond: "Clear Valley View" },
  Ananthagiri: { lat: 18.2345, lon: 83.0156, baseTemp: 23, cond: "Light Ghat Wind" },
  Rampachodavaram: { lat: 17.4418, lon: 81.7764, baseTemp: 25, cond: "Warm Forest Breeze" },
  Sileru: { lat: 18.0462, lon: 82.0375, baseTemp: 22, cond: "Reservoir Cool Mist" },
  Donkarai: { lat: 17.9261, lon: 81.8096, baseTemp: 23, cond: "Lake Valley Haze" },
  Maredumilli: { lat: 17.5979, lon: 81.7165, baseTemp: 24, cond: "Forest Canopy Shade" }
};

const ROUTE_METRICS = {
  "Paderu|Chintapalli": "38 km • ~1 hr Valley Road",
  "Chintapalli|Paderu": "38 km • ~1 hr Valley Road",
  "Paderu|GK Veedhi": "58 km • ~1 hr 35 min via Chintapalli",
  "GK Veedhi|Paderu": "58 km • ~1 hr 35 min via Chintapalli",
  "Paderu|Dharakonda": "78 km • ~2 hrs 10 min Forest Ghat",
  "Dharakonda|Paderu": "78 km • ~2 hrs 10 min Forest Ghat",
  "Paderu|Araku": "48 km • ~1 hr 15 min Ghat Road",
  "Araku|Paderu": "48 km • ~1 hr 15 min Ghat Road",
  "Paderu|Ananthagiri": "52 km • ~1 hr 30 min Hill Road",
  "Ananthagiri|Paderu": "52 km • ~1 hr 30 min Hill Road",
  "Paderu|Rampachodavaram": "165 km • ~4 hrs 30 min ASR Agency Corridor",
  "Rampachodavaram|Paderu": "165 km • ~4 hrs 30 min ASR Agency Corridor",
  "Paderu|Sileru": "105 km • ~2 hrs 50 min Dam Ghat Route",
  "Sileru|Paderu": "105 km • ~2 hrs 50 min Dam Ghat Route",
  "Sileru|Donkarai": "22 km • ~45 min Hydro Valley Road",
  "Donkarai|Sileru": "22 km • ~45 min Hydro Valley Road",
  "Paderu|Donkarai": "125 km • ~3 hrs 20 min via Sileru",
  "Chintapalli|Lambasingi": "24 km • ~40 min Forest Ghat",
  "Lambasingi|Chintapalli": "24 km • ~40 min Forest Ghat",
  "Ananthagiri|Vizag": "86 km • ~2 hrs Highway & Ghat",
  "Vizag|Ananthagiri": "86 km • ~2 hrs Highway & Ghat",
  "Maredumilli|Rampachodavaram": "28 km • ~50 min Valley Road",
  "Rampachodavaram|Maredumilli": "28 km • ~50 min Valley Road",
  "Paderu|Lambasingi": "34 km • ~55 min Hill Road",
  "Lambasingi|Paderu": "34 km • ~55 min Hill Road"
};

function readStore(key){try{return JSON.parse(localStorage.getItem(key))||[]}catch{return []}}
function writeStore(key,data){localStorage.setItem(key,JSON.stringify(data))}
function money(n){return "₹"+Number(n||0).toLocaleString("en-IN")}
function escapeHTML(value){return String(value??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]))}
function showToast(message){const el=$("#toast");el.textContent=message;el.classList.add("show");clearTimeout(toastTimer);toastTimer=setTimeout(()=>el.classList.remove("show"),2800)}

function go(view){
  $$(".view").forEach(v=>v.classList.toggle("active",v.id==="view-"+view));
  $$(".nav-link").forEach(b=>b.classList.toggle("active",b.dataset.view===view));
  const label=$(`[data-view="${view}"]`)?.innerText||"Overview";
  $("#currentSection").textContent=label.trim();
  $("#sidebar").classList.remove("open");
  if(view==="trips"||view==="admin"||view==="driver")renderAll();
  if(view==="book")syncBookRouteMap();
  window.scrollTo({top:0,behavior:"smooth"});
}

$$("[data-view]").forEach(b=>b.addEventListener("click",()=>go(b.dataset.view)));
$$("[data-go]").forEach(b=>b.addEventListener("click",()=>go(b.dataset.go)));
$("#mobileMenu").addEventListener("click",()=>$("#sidebar").classList.toggle("open"));
$("#languageToggle").addEventListener("click",()=>{language=language==="en"?"te":"en";applyLanguage()});

function applyLanguage(){
  document.documentElement.lang=language==="te"?"te":"en";
  $$("[data-i18n]").forEach(el=>{
    const key=el.dataset.i18n;
    if(translations[language][key])el.innerHTML=translations[language][key];
  });
  $("#languageToggle").textContent=language==="en"?"తెలుగు":"English";
  $("#currentSection").textContent=$(".nav-link.active")?.innerText.trim()||"Overview";
}

function setBookingType(type){
  bookingType=type;
  $$(".booking-tab").forEach(b=>b.classList.toggle("active",b.dataset.type===type));
  $("#seatCountWrap").classList.toggle("hidden",type!=="seat");
  $("#passengerCountWrap").classList.toggle("hidden",type!=="vehicle");
  updateFare();
}

$$(".booking-tab").forEach(b=>b.addEventListener("click",()=>setBookingType(b.dataset.type)));
$$("[data-booktype]").forEach(b=>b.addEventListener("click",()=>{go("book");setBookingType(b.dataset.booktype)}));

function togglePaymentQr(mode){
  const panel=$("#onlineQrPanel");
  if(panel)panel.classList.toggle("hidden",mode!=="Online");
}

$$(".payment-option").forEach(option=>option.addEventListener("click",()=>{
  $$(".payment-option").forEach(x=>x.classList.remove("selected"));
  option.classList.add("selected");
  const input=option.querySelector("input");
  input.checked=true;
  togglePaymentQr(input.value);
}));

if($("#copyUpiBtn")){
  $("#copyUpiBtn").addEventListener("click",()=>{
    if(navigator.clipboard?.writeText){
      navigator.clipboard.writeText(UPI_ID).then(()=>showToast(`UPI ID copied: ${UPI_ID}`)).catch(()=>showToast(`UPI ID: ${UPI_ID}`));
    }else{
      const tmp=document.createElement("textarea");tmp.value=UPI_ID;document.body.appendChild(tmp);tmp.select();document.execCommand("copy");tmp.remove();
      showToast(`UPI ID copied: ${UPI_ID}`);
    }
  });
}

function buildRouteEmbedUrl(from,to){
  const q=from&&to?`${from}, Andhra Pradesh to ${to}, Andhra Pradesh`:`${from||to||"Paderu"}, Andhra Pradesh`;
  return `https://maps.google.com/maps?q=${encodeURIComponent(q)}&t=&z=10&ie=UTF8&iwloc=&output=embed`;
}

function buildDirectionsUrl(from,to){
  const o=encodeURIComponent(`${from||"Paderu"}, Andhra Pradesh`);
  const d=encodeURIComponent(`${to||"Araku Valley"}, Andhra Pradesh`);
  return `https://www.google.com/maps/dir/?api=1&origin=${o}&destination=${d}`;
}

function setHomeRouteMap(from,to){
  const meta=ROUTE_METRICS[`${from}|${to}`]||`${from} → ${to} • Agency Ghat Route`;
  if($("#homeMapMeta"))$("#homeMapMeta").textContent=`${from} → ${to} • ${meta}`;
  if($("#homeMapExtLink"))$("#homeMapExtLink").href=buildDirectionsUrl(from,to);
  if($("#homeMapFrame"))$("#homeMapFrame").src=buildRouteEmbedUrl(from,to);
  $$(".map-node").forEach(node=>{
    const t=node.dataset.mapTown;
    node.classList.toggle("active",t===from||t===to);
  });
}

let mapClickFrom="Paderu";
$$(".map-node").forEach(node=>{
  const activate=()=>{
    const town=node.dataset.mapTown;
    if(!town||town===mapClickFrom)return;
    const from=mapClickFrom, to=town;
    mapClickFrom=town;
    setHomeRouteMap(from,to);
    showToast(`Map route: ${from} → ${to}`);
  };
  node.addEventListener("click",activate);
  node.addEventListener("keydown",e=>{if(e.key==="Enter"||e.key===" "){e.preventDefault();activate();}});
});

if($("#homeMapRouteSelect")){
  $("#homeMapRouteSelect").addEventListener("change",e=>{
    const [from,to]=e.target.value.split("|");
    if(from&&to)setHomeRouteMap(from,to);
  });
}

function syncBookRouteMap(){
  const from=$("#pickup")?.value.trim()||"Paderu";
  const to=$("#drop")?.value.trim()||"Araku";
  const metric=ROUTE_METRICS[`${from}|${to}`]||`${from} → ${to}`;
  if($("#bookRouteDistance"))$("#bookRouteDistance").textContent=`🗺️ ${metric}`;
  if($("#bookDirectionsLink"))$("#bookDirectionsLink").href=buildDirectionsUrl(from,to);
  if($("#bookMapFrame"))$("#bookMapFrame").src=buildRouteEmbedUrl(from,to);
  const townKey=Object.keys(AGENCY_TOWNS).find(k=>from.toLowerCase().includes(k.toLowerCase()))||"Paderu";
  loadWeatherForTown(townKey,true);
}

function scheduleBookMapSync(){
  clearTimeout(mapSyncTimer);
  mapSyncTimer=setTimeout(syncBookRouteMap,350);
}

$("#pickup").addEventListener("input",e=>{$("#previewPickup").textContent=e.target.value||"Pickup location";scheduleBookMapSync();});
$("#drop").addEventListener("input",e=>{$("#previewDrop").textContent=e.target.value||"Drop location";scheduleBookMapSync();});
$("#vehicleType").addEventListener("change",updateFare);
$("#seatCount").addEventListener("change",updateFare);
$("#passengerCount").addEventListener("change",updateFare);

function updateFare(){
  const type=$("#vehicleType").value;
  const base={Jeep:300,Car:450,Auto:180,Bus:550,Van:650}[type]||300;
  const qty=bookingType==="seat"?Number($("#seatCount").value):Math.max(1,Number($("#passengerCount").value)/4);
  const low=Math.round(base*qty*.8/10)*10,high=Math.round(base*qty*1.25/10)*10;
  $("#fareEstimate").textContent=`${money(low)} – ${money(high)}`;
  if($("#upiDeepLink")){
    $("#upiDeepLink").href=`upi://pay?pa=${encodeURIComponent(UPI_ID)}&pn=${encodeURIComponent("ALLURI RIDE")}&am=${low}&cu=INR&tn=${encodeURIComponent("Agency Ride Booking")}`;
  }
}

function describeWmoWeather(code){
  if(code===0)return{icon:"☀️",label:"Clear Sky",visibility:"Excellent • 10+ km",advisory:"Ideal weather for Paderu–Araku ghat driving."};
  if(code>=1&&code<=3)return{icon:"⛅",label:"Partly Cloudy Breeze",visibility:"Good • 8 km",advisory:"Pleasant valley breeze. Good road grip on curves."};
  if(code===45||code===48)return{icon:"🌫️",label:"Ghat Fog / Mist",visibility:"Moderate • 2–4 km",advisory:"Early valley mist ahead. Keep low-beam fog lights on."};
  if((code>=51&&code<=67)||(code>=80&&code<=82))return{icon:"🌧️",label:"Light Hill Showers",visibility:"Fair • Wet Roads",advisory:"Wet ghat curves — drive cautiously on hairpin bends."};
  if(code>=95)return{icon:"⛈️",label:"Thunderstorm Alert",visibility:"Low • Heavy Rain",advisory:"Possible heavy hill rain. Allow extra travel time."};
  return{icon:"⛅",label:"Pleasant Hill Weather",visibility:"Clear • Good",advisory:"Safe visibility across Agency village roads."};
}

async function loadWeatherForTown(town="Paderu",asideOnly=false){
  const info=AGENCY_TOWNS[town]||AGENCY_TOWNS.Paderu;
  let temp=info.baseTemp, wind=11, humidity=74, desc={icon:"⛅",label:info.cond,visibility:"Clear • Good",advisory:`Good visibility around ${town} ghat roads. Morning mist clears early.`};
  try{
    const url=`https://api.open-meteo.com/v1/forecast?latitude=${info.lat}&longitude=${info.lon}&current=temperature_2m,relative_humidity_2m,weather_code,wind_speed_10m&timezone=Asia%2FKolkata`;
    const res=await fetch(url,{signal:AbortSignal.timeout(5000)});
    if(res.ok){
      const data=await res.json();
      if(data&&data.current){
        temp=Math.round(data.current.temperature_2m);
        wind=Math.round(data.current.wind_speed_10m);
        humidity=Math.round(data.current.relative_humidity_2m);
        desc=describeWmoWeather(Number(data.current.weather_code));
      }
    }
  }catch{
    // Keep crisp regional fallback telemetry when offline
  }
  if($("#bookWeatherBadge")){
    $("#bookWeatherBadge").textContent=`${desc.icon} ${town} Weather: ${temp}°C • ${desc.label}`;
  }
  if(asideOnly)return;
  if($("#weatherIcon"))$("#weatherIcon").textContent=desc.icon;
  if($("#weatherTemp"))$("#weatherTemp").textContent=`${temp}°C`;
  if($("#weatherCondition"))$("#weatherCondition").textContent=`${town}: ${desc.label}`;
  if($("#weatherWind"))$("#weatherWind").textContent=`${wind} km/h`;
  if($("#weatherHumidity"))$("#weatherHumidity").textContent=`${humidity}%`;
  if($("#weatherVisibility"))$("#weatherVisibility").textContent=desc.visibility;
  if($("#weatherAdvisory"))$("#weatherAdvisory").innerHTML=`<strong>🚗 Road Advisory:</strong><span>${escapeHTML(desc.advisory)}</span>`;
}

if($("#weatherTownSelect")){
  $("#weatherTownSelect").addEventListener("change",e=>loadWeatherForTown(e.target.value));
}
if($("#refreshWeatherBtn")){
  $("#refreshWeatherBtn").addEventListener("click",()=>{
    const town=$("#weatherTownSelect")?.value||"Paderu";
    loadWeatherForTown(town);
    showToast(`Weather synced for ${town}`);
  });
}

$("#travelDate").min=new Date().toISOString().split("T")[0];
$("#travelDate").value=new Date().toISOString().split("T")[0];
$("#todayLabel").textContent=new Date().toLocaleDateString("en-IN",{weekday:"short",day:"numeric",month:"short",year:"numeric"});

$("#bookingForm").addEventListener("submit",e=>{
  e.preventDefault();
  const phone=$("#customerPhone").value.trim();
  if(!/^\d{10}$/.test(phone)){showToast("Please enter a valid 10-digit mobile number.");return}
  const date=$("#travelDate").value;
  if(!date){showToast("Please choose a travel date.");return}
  const fareText=$("#fareEstimate").textContent;
  const fare=Number(fareText.match(/\d[\d,]*/)?.[0].replace(/,/g,"")||0);
  const payMode=$('input[name="payment"]:checked').value;
  const utrRef=payMode==="Online"&&$("#upiRefInput")?$("#upiRefInput").value.trim():"";
  const list=readStore(STORAGE.bookings);
  const id="AR-"+String(Date.now()).slice(-6);
  const booking={
    id,
    type:bookingType==="seat"?"Shared seat":"Full vehicle",
    pickup:$("#pickup").value.trim(),
    drop:$("#drop").value.trim(),
    date,
    time:$("#travelTime").value,
    vehicle:$("#vehicleType").value,
    quantity:bookingType==="seat"?$("#seatCount").value+" seat(s)":$("#passengerCount").value+" passenger(s)",
    name:$("#customerName").value.trim(),
    phone,
    payment:utrRef?`${payMode} (UTR: ${utrRef})`:payMode,
    fare,
    status:"Upcoming",
    createdAt:new Date().toISOString()
  };
  list.unshift(booking);
  writeStore(STORAGE.bookings,list);
  activeTrackId=id;
  $("#modalBookingId").textContent=id;
  $("#modalRoute").textContent=`${booking.pickup} → ${booking.drop} · ${booking.date}`;
  $("#detailModal").classList.remove("hidden");
  renderAll();
  e.target.reset();
  if($("#upiRefInput"))$("#upiRefInput").value="";
  $$(".payment-option").forEach((x,idx)=>x.classList.toggle("selected",idx===0));
  togglePaymentQr("Cash");
  $("#travelDate").value=new Date().toISOString().split("T")[0];
  $("#previewPickup").textContent="Pickup location";
  $("#previewDrop").textContent="Drop location";
  setBookingType("seat");
});

$("#closeModal").addEventListener("click",()=>$("#detailModal").classList.add("hidden"));
$("#modalDone").addEventListener("click",()=>{
  $("#detailModal").classList.add("hidden");
  go("trips");
  if(activeTrackId)findAndTrackBooking(activeTrackId);
});
$("#detailModal").addEventListener("click",e=>{if(e.target.id==="detailModal")$("#detailModal").classList.add("hidden")});

$("#driverForm").addEventListener("submit",e=>{
  e.preventDefault();
  const phone=$("#driverPhone").value.trim();
  if(!/^\d{10}$/.test(phone)){showToast("Please enter a valid 10-digit mobile number.");return}
  const drivers=readStore(STORAGE.drivers);
  drivers.unshift({
    name:$("#driverName").value.trim(),
    phone,
    vehicle:$("#driverVehicle").value,
    number:$("#vehicleNumber").value.trim().toUpperCase(),
    route:$("#serviceRoute").value.trim(),
    status:"Pending"
  });
  writeStore(STORAGE.drivers,drivers);
  e.target.reset();
  renderAll();
  showToast("Driver details saved in this browser.");
});

function renderTrackCard(booking,query=""){
  const box=$("#trackResultBox");
  if(!box)return;
  if(!booking){
    box.classList.remove("hidden");
    box.innerHTML=`<div class="track-result-top"><div><span class="eyebrow">NOT FOUND</span><h4>No matching ride for "${escapeHTML(query)}"</h4><p class="muted">Check your Booking ID (e.g. AR-123456), phone number, or book a new ride.</p></div><button type="button" class="primary-btn small-btn" data-go="book">Book Ride <b>↗</b></button></div>`;
    box.querySelector("[data-go='book']")?.addEventListener("click",()=>go("book"));
    return;
  }
  const isDone=booking.status==="Completed";
  const isCancelled=booking.status==="Cancelled";
  const steps=isCancelled
    ? ["Booking Placed","Cancelled by Guest / Desk","Refund / No Charge","Closed"]
    : ["✓ Booking Confirmed",isDone?"✓ Driver Assigned":"Driver En Route",isDone?"✓ Pickup Completed":"Pickup Ready",isDone?"✓ Trip Completed":"Arrival Pending"];
  box.classList.remove("hidden");
  box.innerHTML=`
    <div class="track-result-top">
      <div>
        <span class="eyebrow">LIVE RIDE TRACKER</span>
        <h4>${escapeHTML(booking.id)} • ${escapeHTML(booking.pickup)} → ${escapeHTML(booking.drop)}</h4>
      </div>
      <span class="status ${escapeHTML(booking.status)}">${escapeHTML(booking.status)}</span>
    </div>
    <div class="track-meta-grid">
      <div class="track-meta-cell"><small>Passenger</small><strong>${escapeHTML(booking.name)} (${escapeHTML(booking.phone)})</strong></div>
      <div class="track-meta-cell"><small>Vehicle & Seats</small><strong>${escapeHTML(booking.vehicle)} · ${escapeHTML(booking.quantity)}</strong></div>
      <div class="track-meta-cell"><small>Schedule</small><strong>${escapeHTML(booking.date)} · ${escapeHTML(booking.time)}</strong></div>
      <div class="track-meta-cell"><small>Fare & Payment</small><strong>${money(booking.fare)} · ${escapeHTML(booking.payment)}</strong></div>
    </div>
    <div class="track-stepper">
      ${steps.map((lbl,i)=>{
        const cls=isCancelled?(i===0?"done":i===1?"current":""):isDone?"done":(i<2?"done":i===2?"current":"");
        return `<div class="track-step ${cls}">${escapeHTML(lbl)}</div>`;
      }).join("")}
    </div>
  `;
}

function findAndTrackBooking(rawQuery){
  const q=String(rawQuery||"").trim().toLowerCase();
  if(!q){
    activeTrackId="";
    $("#trackResultBox")?.classList.add("hidden");
    renderBookings();
    return;
  }
  const list=readStore(STORAGE.bookings);
  const match=list.find(b=>
    b.id.toLowerCase()===q ||
    b.id.toLowerCase().includes(q) ||
    String(b.phone||"").includes(q) ||
    String(b.name||"").toLowerCase().includes(q) ||
    String(b.pickup||"").toLowerCase().includes(q) ||
    String(b.drop||"").toLowerCase().includes(q)
  );
  activeTrackId=match?match.id:"";
  renderBookings();
  renderTrackCard(match,rawQuery);
}

if($("#homeTrackForm")){
  $("#homeTrackForm").addEventListener("submit",e=>{
    e.preventDefault();
    const val=$("#homeTrackInput").value.trim();
    if(!val){showToast("Enter a Booking ID, phone, or village name.");return}
    if($("#trackSearchInput"))$("#trackSearchInput").value=val;
    go("trips");
    findAndTrackBooking(val);
  });
}

if($("#trackSearchForm")){
  $("#trackSearchForm").addEventListener("submit",e=>{
    e.preventDefault();
    const val=$("#trackSearchInput").value.trim();
    if(!val){showToast("Enter Booking ID, mobile number, or village.");return}
    findAndTrackBooking(val);
  });
}

if($("#trackResetBtn")){
  $("#trackResetBtn").addEventListener("click",()=>{
    if($("#trackSearchInput"))$("#trackSearchInput").value="";
    activeTrackId="";
    $("#trackResultBox")?.classList.add("hidden");
    renderBookings();
  });
}

function renderBookings(){
  const list=readStore(STORAGE.bookings);
  const filter=$("#bookingFilter").value;
  const filtered=list.filter(b=>filter==="all"||b.status===filter);
  $("#totalBookings").textContent=list.length;
  $("#upcomingTrips").textContent=list.filter(b=>b.status==="Upcoming").length;
  $("#totalSpent").textContent=money(list.reduce((a,b)=>a+Number(b.fare||0),0));
  $("#bookingRows").innerHTML=filtered.length?filtered.map(b=>`<tr class="${activeTrackId===b.id?"track-highlight":""}"><td><span class="table-id">${escapeHTML(b.id)}</span></td><td><span class="route-cell">${escapeHTML(b.pickup)} → ${escapeHTML(b.drop)}</span></td><td>${escapeHTML(b.vehicle)} · ${escapeHTML(b.type)}</td><td>${escapeHTML(b.date)}<br><small>${escapeHTML(b.time)}</small></td><td><b>${money(b.fare)}</b></td><td><span class="status ${escapeHTML(b.status)}">${escapeHTML(b.status)}</span></td><td style="display:flex;gap:10px;"><button class="table-action" data-track="${escapeHTML(b.id)}">Track</button><button class="table-action" data-cancel="${escapeHTML(b.id)}">${b.status==="Upcoming"?"Cancel":"Details"}</button></td></tr>`).join(""):`<tr class="empty-row"><td colspan="7">No bookings found.</td></tr>`;
}

function renderDrivers(){
  const drivers=readStore(STORAGE.drivers);
  $("#driverRows").innerHTML=drivers.length?drivers.map(d=>`<tr><td><strong>${escapeHTML(d.name)}</strong><br><small>${escapeHTML(d.phone)}</small></td><td>${escapeHTML(d.vehicle)}</td><td>${escapeHTML(d.number)}</td><td>${escapeHTML(d.route)}</td><td><span class="status Upcoming">${escapeHTML(d.status)}</span></td></tr>`).join(""):`<tr class="empty-row"><td colspan="5">No driver registrations yet.</td></tr>`;
}

const DEFAULT_PRIVATE_BUS_LOGS = [
  { id: "PB-101", operator: "Agency Ride Gold", badge: "AR", theme: "", reg: "AP 39 PB 4509", route: "Paderu → Visakhapatnam", departure: "06:30 AM", tier: "Luxury AC Seater", seats: 14, fare: 420, status: "Boarding" },
  { id: "PB-102", operator: "Araku Hills Express", badge: "AH", theme: "emerald", reg: "AP 31 TX 8821", route: "Paderu → Araku", departure: "08:00 AM", tier: "Mini Executive Coach", seats: 9, fare: 180, status: "Scheduled" },
  { id: "PB-103", operator: "Sri Sai Ghat Travels", badge: "SS", theme: "crimson", reg: "AP 39 UB 2710", route: "Paderu → Chintapalli", departure: "09:15 AM", tier: "AC Pushback Coach", seats: 21, fare: 150, status: "Scheduled" },
  { id: "PB-104", operator: "Manyam Royal Coach", badge: "MR", theme: "indigo", reg: "AP 31 RC 6104", route: "Paderu → Rampachodavaram", departure: "01:30 PM", tier: "AC Sleeper Coach", seats: 11, fare: 490, status: "In Transit" }
];

function getPrivateBusLogs(){
  const saved=readStore(STORAGE.buses);
  if(saved.length)return saved;
  writeStore(STORAGE.buses,DEFAULT_PRIVATE_BUS_LOGS);
  return DEFAULT_PRIVATE_BUS_LOGS;
}

function renderPrivateBusLogs(){
  const logs=getPrivateBusLogs();
  const filter=$("#privateBusFilter")?.value||"all";
  const visible=logs.filter(b=>filter==="all"||b.status===filter);
  const homeGrid=$("#homePrivateBusLogs");
  if(homeGrid){
    homeGrid.innerHTML=visible.length?visible.map(b=>{
      const statusCls=String(b.status||"Scheduled").replace(/\s+/g,"");
      return `
        <div class="bus-log-card">
          <div class="bus-log-top">
            <div class="bus-operator-wrap">
              <div class="bus-op-logo ${escapeHTML(b.theme||"")}">${escapeHTML(b.badge||b.operator.slice(0,2).toUpperCase())}</div>
              <div>
                <strong>${escapeHTML(b.operator)}</strong>
                <small>${escapeHTML(b.reg)} • ${escapeHTML(b.tier)}</small>
              </div>
            </div>
            <span class="bus-status-pill ${escapeHTML(statusCls)}">${escapeHTML(b.status)}</span>
          </div>
          <div class="bus-log-meta">
            <div><small>Route</small><strong>${escapeHTML(b.route)}</strong></div>
            <div><small>Departure</small><strong>${escapeHTML(b.departure)}</strong></div>
            <div><small>Seats Free</small><strong>${escapeHTML(b.seats)} Seats</strong></div>
          </div>
          <div class="bus-log-footer">
            <span>Coach Fare: <b>${money(b.fare||350)}</b> / seat</span>
            <button type="button" class="outline-btn" data-book-bus="${escapeHTML(b.id)}">Book Coach ↗</button>
          </div>
        </div>
      `;
    }).join(""):`<div class="panel" style="padding:20px;grid-column:1/-1;text-align:center;color:var(--muted);">No private bus logs match this status.</div>`;
  }

  const adminRows=$("#privateBusAdminRows");
  if(adminRows){
    adminRows.innerHTML=logs.length?logs.map(b=>`
      <tr>
        <td><div style="display:flex;align-items:center;gap:10px;"><span class="bus-op-logo ${escapeHTML(b.theme||"")}" style="width:32px;height:32px;font-size:11px;border-radius:8px;">${escapeHTML(b.badge||b.operator.slice(0,2).toUpperCase())}</span><strong>${escapeHTML(b.operator)}</strong></div></td>
        <td><span class="table-id">${escapeHTML(b.reg)}</span></td>
        <td><span class="route-cell">${escapeHTML(b.route)}</span></td>
        <td>${escapeHTML(b.departure)}</td>
        <td>${escapeHTML(b.tier)}<br><small>${escapeHTML(b.seats)} seats</small></td>
        <td><select class="filter-select" data-bus-status="${escapeHTML(b.id)}"><option ${b.status==="Boarding"?"selected":""}>Boarding</option><option ${b.status==="Scheduled"?"selected":""}>Scheduled</option><option ${b.status==="In Transit"?"selected":""}>In Transit</option></select></td>
        <td><button type="button" class="table-action" data-bus-delete="${escapeHTML(b.id)}">Remove</button></td>
      </tr>
    `).join(""):`<tr class="empty-row"><td colspan="7">No private bus logs recorded.</td></tr>`;
  }
}

function renderAdmin(){
  const bookings=readStore(STORAGE.bookings),drivers=readStore(STORAGE.drivers);
  $("#adminBookings").textContent=bookings.length;
  $("#adminDrivers").textContent=drivers.length;
  $("#adminRevenue").textContent=money(bookings.reduce((a,b)=>a+Number(b.fare||0),0));
  $("#adminPending").textContent=bookings.filter(b=>b.status==="Upcoming").length;
  $("#adminRows").innerHTML=bookings.length?bookings.map(b=>`<tr><td><span class="table-id">${escapeHTML(b.id)}</span></td><td><strong>${escapeHTML(b.name)}</strong><br><small>${escapeHTML(b.phone)}</small></td><td>${escapeHTML(b.pickup)} → ${escapeHTML(b.drop)}</td><td>${escapeHTML(b.vehicle)}<br><small>${escapeHTML(b.type)}</small></td><td>${escapeHTML(b.date)}</td><td><span class="status ${escapeHTML(b.status)}">${escapeHTML(b.status)}</span></td><td><select class="filter-select status-select" data-status="${escapeHTML(b.id)}"><option ${b.status==="Upcoming"?"selected":""}>Upcoming</option><option ${b.status==="Completed"?"selected":""}>Completed</option><option ${b.status==="Cancelled"?"selected":""}>Cancelled</option></select></td></tr>`).join(""):`<tr class="empty-row"><td colspan="7">No ride requests available.</td></tr>`;
}

function renderAll(){renderBookings();renderDrivers();renderAdmin();renderPrivateBusLogs();}

if($("#privateBusFilter")){
  $("#privateBusFilter").addEventListener("change",renderPrivateBusLogs);
}

if($("#homePrivateBusLogs")){
  $("#homePrivateBusLogs").addEventListener("click",e=>{
    const busId=e.target.closest("[data-book-bus]")?.dataset.bookBus;
    if(!busId)return;
    const coach=getPrivateBusLogs().find(x=>x.id===busId);
    if(!coach)return;
    const parts=String(coach.route||"").split(/→|->|-/).map(s=>s.trim()).filter(Boolean);
    const from=parts[0]||"Paderu", to=parts[1]||"Araku";
    $("#pickup").value=from; $("#drop").value=to;
    $("#previewPickup").textContent=from; $("#previewDrop").textContent=to;
    $("#vehicleType").value="Bus";
    setBookingType("seat");
    updateFare();
    setHomeRouteMap(from,to);
    go("book");
    showToast(`Selected ${coach.operator} (${coach.reg})`);
  });
}

if($("#privateBusForm")){
  $("#privateBusForm").addEventListener("submit",e=>{
    e.preventDefault();
    const op=$("#busOperatorInput").value.trim();
    const reg=$("#busRegInput").value.trim().toUpperCase();
    const route=$("#busRouteInput").value.trim();
    const dep=$("#busTimeInput").value.trim();
    const tier=$("#busTierInput").value;
    const seats=Math.max(1,Number($("#busSeatsInput").value)||16);
    if(!op||!reg||!route||!dep)return;
    const themes=["","emerald","crimson","indigo"];
    const logs=getPrivateBusLogs();
    const badge=op.split(/\s+/).slice(0,2).map(w=>w[0]).join("").toUpperCase()||"PB";
    logs.unshift({
      id:`PB-${Date.now().toString().slice(-4)}`,
      operator:op,
      badge,
      theme:themes[logs.length%themes.length],
      reg,
      route,
      departure:dep,
      tier,
      seats,
      fare:380,
      status:"Scheduled"
    });
    writeStore(STORAGE.buses,logs);
    e.target.reset();
    $("#busSeatsInput").value="18";
    renderPrivateBusLogs();
    showToast(`Private bus logged: ${op} (${reg})`);
  });
}

if($("#privateBusAdminRows")){
  $("#privateBusAdminRows").addEventListener("change",e=>{
    const id=e.target.dataset.busStatus;
    if(!id)return;
    const logs=getPrivateBusLogs();
    const target=logs.find(x=>x.id===id);
    if(target){
      target.status=e.target.value;
      writeStore(STORAGE.buses,logs);
      renderPrivateBusLogs();
      showToast(`${target.operator} status updated to ${target.status}`);
    }
  });
  $("#privateBusAdminRows").addEventListener("click",e=>{
    const delId=e.target.dataset.busDelete;
    if(!delId)return;
    const logs=getPrivateBusLogs().filter(x=>x.id!==delId);
    writeStore(STORAGE.buses,logs);
    renderPrivateBusLogs();
    showToast("Private bus log removed.");
  });
}

$("#bookingRows").addEventListener("click",e=>{
  const trackId=e.target.dataset.track;
  if(trackId){
    if($("#trackSearchInput"))$("#trackSearchInput").value=trackId;
    findAndTrackBooking(trackId);
    $("#trackResultBox")?.scrollIntoView({behavior:"smooth",block:"nearest"});
    return;
  }
  const id=e.target.dataset.cancel;
  if(!id)return;
  const list=readStore(STORAGE.bookings);
  const b=list.find(x=>x.id===id);
  if(b&&b.status==="Upcoming"){
    if(confirm("Cancel this demo booking?")){
      b.status="Cancelled";
      writeStore(STORAGE.bookings,list);
      renderAll();
      if(activeTrackId===b.id)renderTrackCard(b);
      showToast("Booking cancelled.");
    }
  }else if(b){
    showToast(`${b.id}: ${b.pickup} to ${b.drop}`);
  }
});

$("#bookingFilter").addEventListener("change",renderBookings);
$("#adminRows").addEventListener("change",e=>{
  const id=e.target.dataset.status;
  if(!id)return;
  const list=readStore(STORAGE.bookings);
  const b=list.find(x=>x.id===id);
  if(b){
    b.status=e.target.value;
    writeStore(STORAGE.bookings,list);
    renderAll();
    if(activeTrackId===b.id)renderTrackCard(b);
    showToast("Booking status updated.");
  }
});

$("#exportBtn").addEventListener("click",()=>{
  const list=readStore(STORAGE.bookings);
  if(!list.length){showToast("There are no bookings to export.");return}
  const cols=["id","name","phone","pickup","drop","date","time","vehicle","type","quantity","fare","payment","status"];
  const csv=[cols.join(","),...list.map(b=>cols.map(k=>`"${String(b[k]??"").replace(/"/g,'""')}"`).join(","))].join("\n");
  const blob=new Blob([csv],{type:"text/csv;charset=utf-8"});
  const url=URL.createObjectURL(blob);
  const a=document.createElement("a");a.href=url;a.download="agency-ride-bookings.csv";a.click();
  URL.revokeObjectURL(url);
  showToast("CSV export downloaded.");
});

$("#clearDataBtn").addEventListener("click",()=>{
  if(confirm("Delete all demo bookings and driver registrations from this browser?")){
    localStorage.removeItem(STORAGE.bookings);
    localStorage.removeItem(STORAGE.drivers);
    activeTrackId="";
    $("#trackResultBox")?.classList.add("hidden");
    renderAll();
    showToast("Demo data cleared.");
  }
});

$("#notificationBtn").addEventListener("click",()=>showToast("You're all caught up!"));

$$("[data-route-from]").forEach(btn=>btn.addEventListener("click",()=>{
  const from=btn.dataset.routeFrom||"", to=btn.dataset.routeTo||"";
  $("#pickup").value=from; $("#drop").value=to;
  $("#previewPickup").textContent=from||"Pickup location"; $("#previewDrop").textContent=to||"Drop location";
  setHomeRouteMap(from,to);
  go("book");
  showToast(`Route selected: ${from} → ${to}`);
}));

$$("[data-select-vehicle]").forEach(btn=>btn.addEventListener("click",()=>{
  const raw=btn.dataset.selectVehicle||"";
  const v=raw?raw.charAt(0).toUpperCase()+raw.slice(1).toLowerCase():"";
  if(v){ $("#vehicleType").value=v; updateFare(); go("book"); showToast(`Vehicle selected: ${v}`); }
}));

applyLanguage();
renderAll();
updateFare();
setHomeRouteMap("Paderu","Araku");
loadWeatherForTown("Paderu");

// Voice Assistant (Web Speech API + Spoken Responses + Natural Route Parsing)
(function initVoiceAssistant(){
  const fab=$("#voiceFab"), navBtn=$("#voiceNavBtn"), panel=$("#voicePanel"), closeBtn=$("#voiceCloseBtn");
  const micBtn=$("#voiceMicBtn"), micText=$("#voiceMicText"), statusLbl=$("#voiceStatusLabel");
  const transcriptBox=$("#voiceTranscript"), replyBox=$("#voiceReply"), speakToggle=$("#voiceSpeakToggle");
  const textForm=$("#voiceTextForm"), textInput=$("#voiceTextInput");
  if(!panel||!micBtn)return;

  let voiceSpeechEnabled=true;
  let isListening=false;
  let recognition=null;

  const TOWN_ALIASES=[
    {key:"Paderu",patterns:["paderu"]},
    {key:"Chintapalli",patterns:["chintapalli","chinthapalli"]},
    {key:"GK Veedhi",patterns:["gk veedhi","gk veedi","gudem kotha veedhi"]},
    {key:"Dharakonda",patterns:["dharakonda","dara konda","darakonda"]},
    {key:"Araku",patterns:["araku","aruku","araku valley"]},
    {key:"Ananthagiri",patterns:["ananthagiri","anathagiri","anathafiri","anantagiri"]},
    {key:"Rampachodavaram",patterns:["rampachodavaram","rampa"]},
    {key:"Sileru",patterns:["sileru"]},
    {key:"Donkarai",patterns:["donkarai","donkarayi"]},
    {key:"Lambasingi",patterns:["lambasingi","lammasingi"]},
    {key:"Maredumilli",patterns:["maredumilli"]},
    {key:"Vizag",patterns:["vizag","visakhapatnam"]}
  ];

  function speak(msg){
    if(replyBox){
      replyBox.textContent=msg;
      replyBox.classList.remove("hidden");
    }
    if(!voiceSpeechEnabled||!("speechSynthesis" in window))return;
    try{
      window.speechSynthesis.cancel();
      const utter=new SpeechSynthesisUtterance(msg);
      utter.lang=language==="te"?"te-IN":"en-IN";
      utter.rate=1;
      window.speechSynthesis.speak(utter);
    }catch{}
  }

  function setListeningUi(active){
    isListening=active;
    micBtn.classList.toggle("listening",active);
    fab?.classList.toggle("listening",active);
    navBtn?.classList.toggle("listening",active);
    micText.textContent=active?"Listening... Tap to Stop":"Start Listening";
    statusLbl.textContent=active?"Listening for your command...":"Tap the mic and speak your route";
  }

  function togglePanel(forceOpen){
    const open=typeof forceOpen==="boolean"?forceOpen:panel.classList.contains("hidden");
    panel.classList.toggle("hidden",!open);
    if(!open&&isListening&&recognition){
      try{recognition.stop();}catch{}
    }
  }

  function handleVoiceCommand(rawText){
    const text=String(rawText||"").trim();
    if(!text)return;
    if(transcriptBox)transcriptBox.textContent=`“${text}”`;
    const lower=text.toLowerCase();

    if(/\b(telugu|తెలుగు)\b/.test(lower)){
      language="te"; applyLanguage();
      speak("Switched to Telugu language.");
      return;
    }
    if(/\benglish\b/.test(lower)){
      language="en"; applyLanguage();
      speak("Switched to English language.");
      return;
    }
    if(/\b(weather|wether|climate|rain|fog|temperature)\b/.test(lower)){
      const foundTown=TOWN_ALIASES.find(t=>t.patterns.some(p=>lower.includes(p)))?.key||$("#weatherTownSelect")?.value||"Paderu";
      if($("#weatherTownSelect"))$("#weatherTownSelect").value=foundTown;
      loadWeatherForTown(foundTown);
      go("home");
      setTimeout(()=>$(".weather-panel")?.scrollIntoView({behavior:"smooth",block:"center"}),120);
      const t=$("#weatherTemp")?.textContent||"22°C";
      const c=$("#weatherCondition")?.textContent||`${foundTown} Valley Weather`;
      speak(`Live weather for ${c} is ${t}. Road advisory updated on screen.`);
      return;
    }
    if(/\b(track|status|find booking|my booking|bookings)\b/.test(lower)||/\bar-\d{4,}\b/i.test(lower)){
      const idMatch=text.match(/ar-\d+/i);
      const query=idMatch?idMatch[0]:(readStore(STORAGE.bookings)[0]?.id||"");
      go("trips");
      if(query){
        if($("#trackSearchInput"))$("#trackSearchInput").value=query;
        findAndTrackBooking(query);
        speak(`Showing live ride tracking for ${query}.`);
      }else{
        speak("Opened My Bookings. Enter your booking ID or phone number to track.");
      }
      return;
    }
    if(/\b(driver|partner|register driver)\b/.test(lower)){
      go("driver");
      speak("Opened Driver Hub.");
      return;
    }
    if(/\b(admin|dashboard|export)\b/.test(lower)){
      go("admin");
      speak("Opened Admin Dashboard.");
      return;
    }
    if(/\b(qr|upi|online payment|pay online|phonepe|gpay)\b/.test(lower)){
      go("book");
      const onlineOption=$$(".payment-option").find(el=>el.querySelector("input")?.value==="Online");
      onlineOption?.click();
      speak(`Opened Online UPI QR payment for ID ${UPI_ID}.`);
      return;
    }
    if(/\b(map|route map|directions)\b/.test(lower)&&!/\bbook\b/.test(lower)){
      go("home");
      setTimeout(()=>$(".route-map-panel")?.scrollIntoView({behavior:"smooth",block:"center"}),120);
      speak("Showing the Agency Route Map and Google Maps directions.");
      return;
    }

    const foundTowns=[];
    TOWN_ALIASES.forEach(t=>{
      for(const p of t.patterns){
        const idx=lower.indexOf(p);
        if(idx!==-1){ foundTowns.push({key:t.key,idx}); break; }
      }
    });
    foundTowns.sort((a,b)=>a.idx-b.idx);

    const hasVehicle=/\b(jeep|car|auto|bus|van)\b/.exec(lower);
    const isFullVehicle=/\b(full|private|entire|family)\b/.test(lower);

    if(foundTowns.length>=1||/\bbook\b/.test(lower)){
      const from=foundTowns.length>=2?foundTowns[0].key:(foundTowns.length===1?"Paderu":"Paderu");
      const to=foundTowns.length>=2?foundTowns[1].key:(foundTowns.length===1?foundTowns[0].key:"Araku");
      if(from===to){
        $("#pickup").value=from; $("#previewPickup").textContent=from;
      }else{
        $("#pickup").value=from; $("#drop").value=to;
        $("#previewPickup").textContent=from; $("#previewDrop").textContent=to;
        setHomeRouteMap(from,to);
      }
      if(hasVehicle){
        const cap=hasVehicle[1].charAt(0).toUpperCase()+hasVehicle[1].slice(1);
        $("#vehicleType").value=cap;
      }
      if(isFullVehicle)setBookingType("vehicle");
      else setBookingType("seat");
      updateFare();
      go("book");
      const fare=$("#fareEstimate")?.textContent||"";
      speak(`Prepared ${hasVehicle?hasVehicle[1]:"ride"} booking from ${from} to ${to}. Estimated fare ${fare}.`);
      return;
    }

    if(/\b(home|overview)\b/.test(lower)){
      go("home");
      speak("Returned to Alluri Ride overview.");
      return;
    }

    speak(`Heard "${text}". Try saying "Paderu to Araku", "Weather", "Track booking", or "Open QR".`);
  }

  function startSpeechRecognition(){
    const SpeechRec=window.SpeechRecognition||window.webkitSpeechRecognition;
    if(!SpeechRec){
      statusLbl.textContent="Browser mic unavailable — use chips or type below";
      speak("Microphone speech recognition is not supported in this browser. Type a command or tap a quick button below.");
      return;
    }
    if(isListening&&recognition){
      try{recognition.stop();}catch{}
      return;
    }
    recognition=new SpeechRec();
    recognition.lang=language==="te"?"te-IN":"en-IN";
    recognition.interimResults=false;
    recognition.maxAlternatives=1;
    recognition.onstart=()=>setListeningUi(true);
    recognition.onresult=e=>{
      const spoken=e.results?.[0]?.[0]?.transcript||"";
      handleVoiceCommand(spoken);
    };
    recognition.onerror=err=>{
      setListeningUi(false);
      statusLbl.textContent=`Mic error (${err.error||"blocked"}) — try typing below`;
      showToast("Microphone unavailable. You can type or tap a voice chip.");
    };
    recognition.onend=()=>setListeningUi(false);
    try{recognition.start();}catch{setListeningUi(false);}
  }

  fab?.addEventListener("click",()=>togglePanel());
  navBtn?.addEventListener("click",()=>togglePanel(true));
  closeBtn?.addEventListener("click",()=>togglePanel(false));
  micBtn.addEventListener("click",startSpeechRecognition);

  speakToggle?.addEventListener("click",()=>{
    voiceSpeechEnabled=!voiceSpeechEnabled;
    speakToggle.textContent=voiceSpeechEnabled?"🔊 Voice On":"🔇 Muted";
    if(!voiceSpeechEnabled&&"speechSynthesis" in window)window.speechSynthesis.cancel();
  });

  $$("[data-voice-cmd]",panel).forEach(chip=>chip.addEventListener("click",()=>{
    handleVoiceCommand(chip.dataset.voiceCmd||chip.textContent);
  }));

  textForm?.addEventListener("submit",e=>{
    e.preventDefault();
    const val=textInput?.value.trim();
    if(!val)return;
    handleVoiceCommand(val);
    textInput.value="";
  });
})();
