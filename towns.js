'use strict';
// Қазақстан қалаларының нақты дерегі. p: халқы (мың адам, негізінен 2025 жылғы 1 қаңтар), a: қала аумағы (км²). Дереккөз: Уикипедия, ҚР Ұлттық статистика бюросы.
// c×r: орам саны (халық санының квадрат түбіріне қарай), rc: өзен бағаны, sea: батысындағы су, air: 0 тікұшақ алаңы, 1 әуежай, 2 халықаралық әуежай
// sk: зәулім үй орамдары, lm: көрікті жерлері («+» — бір алаңда), ind: өндірісі, fa: егістік, fix: белгілі орны бар орамдар
const TOWN={
  astana:{p:1529,a:797,c:9,r:7,rc:5,rw:2.6,air:2,sk:9,lm:['nuralem','opera','mangilik','meshit','zhotel+tz'],fix:{'0,3':'hanshatyr','2,3':'baiterek','4,3':'aqordap','6,3':'beibit','7,3':'qazaqeli+murajai'},ind:['jes','zavto','zqoima']},
  shymkent:{p:1256,a:1170,c:8,r:7,rc:-1,air:2,sk:2,lm:['baidibek','asar','meshit','teatr+subq2','zoopark','tz'],ind:['zmunai','zkiim','zmetal','jes'],fa:3},
  aqtobe:{p:585,a:233,c:8,r:5,rc:2,air:1,sk:2,lm:['nurgasyr','shirkeu','teatr+subq2'],ind:['zmetal','zelektr','jes','munaisorgy'],fa:1},
  qaragandy:{p:526,a:279,c:6,r:6,rc:-1,air:1,sk:1,lm:['kenshi','tsirk','meshit','shirkeu'],ind:['shahta','shahta','jes','zmetal'],lake:1},
  taraz:{p:436,a:318,c:7,r:5,rc:1,air:1,sk:0,lm:['aisha','asar','obelisk+subq2','mejitk'],ind:['zqant','jes','zkonserv'],fa:3},
  oskemen:{p:358,a:540,c:6,r:5,rc:2,rw:2.9,air:1,sk:0,lm:['meshit','murajai+shirkeu','stadion'],ind:['zmetal','gidro','zmetal','jes']},
  pavlodar:{p:337,a:353,c:6,r:5,rc:0,rw:2.9,air:1,sk:0,lm:['mashhur','shirkeu','teatr+esaqyn'],ind:['zmunai','zmetal','jes']},
  atyrau:{p:326,a:0,c:6,r:5,rc:3,rw:2.9,air:1,sk:2,lm:['meshit','shirkeu'],fix:{'2,2':'shekara+subq2','4,2':'akimdik'},ind:['zmunai','zmunai','jes','munaisorgy']},
  semei:{p:314,a:210,c:7,r:4,rc:3,rw:2.9,br:1,air:1,sk:0,lm:['murajai+esaqyn','mejitk+shirkeu','teatr'],ind:['znan','zkirpish','jes'],fa:1},
  aqtau:{p:286,a:76,c:4,r:7,rc:-1,sea:1,air:1,sk:1,lm:['mayakuy+tulpar','meshit','stadion'],ind:['zmunai','atom','munaisorgy'],flats:1},
  qyzylorda:{p:286,a:240,c:7,r:4,rc:1,air:1,sk:0,lm:['meshit','shirkeu+murajai','teatr'],ind:['zqagaz','munaisorgy','znan'],fa:3},
  qostanai:{p:273,a:244,c:5,r:5,rc:1,air:1,sk:0,lm:['shirkeu','teatr+subq2','mejitk+murajai'],ind:['znan','zavto','silos'],fa:4},
  oral:{p:260,a:210,c:5,r:5,rc:3,rw:2.6,air:1,sk:0,lm:['altynsh','murajai+shirkeu','teatr'],ind:['zavto','jes','znan'],fa:1},
  turkistan:{p:238,a:196,c:6,r:4,rc:-1,air:1,sk:0,lm:['iassaui','turan','kitaphana+esatqosh','stadion'],ind:['zkiim','zkonserv'],fa:2},
  petropavl:{p:222,a:225,c:6,r:4,rc:0,air:1,sk:0,lm:['abylai','shirkeu','murajai+esaqyn'],ind:['zelektr','jes','zsut'],fa:3},
  kokshetau:{p:180,a:234,c:5,r:4,rc:-1,air:1,sk:0,lm:['burabai','mejitk+shirkeu','teatr'],ind:['znan','zavto'],lake:1,fa:2},
  taldyqorgan:{p:171,a:74,c:5,r:4,rc:1,air:1,sk:0,lm:['meshit','teatr+tulpar','shirkeu'],ind:['zelektr','zsut'],fa:3},
  janaozen:{p:152,a:516,c:5,r:4,rc:-1,air:0,sk:0,lm:['meshit','murajai'],ind:['munaisorgy','munaisorgy','zmunai','munaisorgy','munaisorgy']},
  ekibastuz:{p:128,a:188,c:6,r:3,rc:-1,air:1,sk:0,lm:['meshit','shirkeu+murajai'],ind:['gres','shahta','shahta','jes'],lake:1},
  jezqazgan:{p:89,a:47,c:5,r:3,rc:-1,air:1,sk:0,lm:['shirkeu+murajai','teatr'],ind:['zmetal','shahta','jes'],lake:1},
  baiqonyr:{p:76,a:55,c:5,r:3,rc:0,air:1,sk:0,lm:['raketa','kosmos','shirkeu+mejitk'],ind:['jes','spudnik']},
  balqash:{p:74,a:230,c:4,r:4,rc:-1,sea:1,air:1,sk:0,lm:['mejitk+shirkeu','murajai'],ind:['zmetal','jes','zkonserv']},
  qulsary:{p:66,a:52,c:4,r:3,rc:-1,air:0,sk:0,lm:['mejitk+murajai'],ind:['munaisorgy','munaisorgy','jes','munaisorgy']},
  qonaev:{p:56,a:56,c:4,r:3,rc:-1,sea:1,air:0,sk:0,lm:['akvapark','kazino+subq2'],ind:['zshyny','zirim'],fa:1},
  jarkent:{p:53,a:30,c:4,r:3,rc:-1,air:0,sk:0,lm:['jarkentm','bazar+shirkeu'],ind:['zkonserv'],fa:3,low:1},
  ayagoz:{p:42,a:161,c:5,r:2,rc:3,air:1,sk:0,lm:['qozykorp+mejitk'],ind:['zqoima','znan'],fa:1,low:1},
  aral:{p:37,a:26,c:5,r:2,rc:-1,air:0,sk:0,lm:['aralkeme','mejitk+murajai'],ind:['zkonserv','zqoima'],low:1},
  arqalyq:{p:29,a:10,c:3,r:3,rc:-1,air:1,sk:0,lm:['mejitk+murajai'],ind:['shahta','znan'],fa:1}
};
