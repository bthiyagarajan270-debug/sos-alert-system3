function sendSOS(){

navigator.geolocation.getCurrentPosition(function(position){

let lat = position.coords.latitude;
let lon = position.coords.longitude;

let mapLink = "https://www.google.com/maps?q="+lat+","+lon;

let message =
"🚨 EMERGENCY SOS ALERT\n"+
"Latitude: "+lat+"\n"+
"Longitude: "+lon+"\n"+
"Map: "+mapLink;

let token = "8690706559:AAGCGG_mYoqHjGyD6meNgfsOfZhrwodf4lQ";

let chatIds = [
"8615979049",
"1069526051",
"7097984933",
"6316674388",
"7168338061"
];

chatIds.forEach(function(id){

let url =
"https://api.telegram.org/bot"+token+
"/sendMessage?chat_id="+id+
"&text="+encodeURIComponent(message);

fetch(url);

});

alert("SOS Alert Sent!");

});

}