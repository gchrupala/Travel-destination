// Made by tools/make_cities.py. Do not edit by hand.
// name|country, then ~ and what it is if not a city|latitude|longitude|12 daytime highs and 12 counts of rainy days, one sign each|other names
const CITIES = `Amsterdam|nl|52.37|4.89|RSVZ_bdeaZVS713/00222667|Aemstelredamme;Aemsterdam;Amestelledamme;Amesterdã;Âmesterdâm;Amesterdão;Amistardam;Amseutereudam;Amstadem;Amstardām;Amstèdam;Amstehrdam;Amsteladamum;Amstelodamum;Amstelodhámon;Amsterdã;Amsterdama;Amsterdamas;Amstèrdame;Amsterdami;Amsterdamo;Amsterdams;Amsterdamu;Ámsterdan;Amsterntam;Amsterodam;Amstyerdam;Amszterdam;Amusitedan;Amusuterudamu;Damsko;I-Amsterdami;Mokum;Mokum Aleph
Rotterdam|nl|51.92|4.48|SSWZ_beea[VT722/10222657|Ratehrdam;Róterdam;Roterdama;Roterdamas;Roterdami;Roterdamo;Róterdan;Roterdão;Roterntam;Roterodamum;Rtdm
The Hague|nl|52.08|4.30|SSVZ^bddaZVT712/00223667|'s-Gravenhage;A Haia;An Háig;Chage;De Haach;Den Haag;Gaaga;Haag;Hāga;Hago;Khag;Khaga;La Haia;La Haya;La Haye;Lahey
Utrecht|nl|52.09|5.12|RSVZ_ceea[VS823/01223668|Magaalada Utrecht;Outrechte;Owtrext;Traiectum ad Rhenum;Utert;Utrech;Utrechtas;Utrehkht;Utreht;Utrehta;Utreĥto;Utrei;Utrekht;Utrekht khot;Utreque;Utrext
Schiermonnikoog|nl~Island|53.48|6.15|QRUZ^bddaZUR934022544779|Skiermûntseach
Maastricht|nl|50.85|5.69|RSW[adffb[VR854232433668|Maastrikht;Maastrixt;Maastrykht;Maestricht;Mastrichtas;Māstrihta;Mastrikht;Mastrique;Mastrixt;Mestreech;Traiectum Mosae
Brussels|be|50.85|4.35|RTW[adffb[VS743121332667|An Bhruiséil;Brasels;Bréissel;Brisel;Brisele;Briuselis;Brjuksel;Brueksel;Bruessel;Bruesszel;Bruiseal;Brüksel;Bruksela;Brukseli;Brukselo;Brusel;Brusela;Bruselas;Bruseles;Bruselj;Bruselo;Brüssel;Brussele;Bruxel;Bruxelas;Bruxellae;Bruxelles;Brwsel;Bryssel;Bryusel;Bryxelles;Brüsszel;Città di Bruxelles;City of Brussels;Kota Brusel
Bruges|be|51.21|3.22|SSVZ^bdea[VS742110212667|Brügge;Brige;Briugė;Briž;Brizh;Brjuge;Brjugge;Broegge;Brudje;Bruegge;Brugae;Brugeh;Bruggy;Brugia;Bruĝo;Bruhhe;Brujas;Bruxas;Bruza;Brycg;Brygge;Bryugge;Bryz;Brögge
Ghent|be|51.05|3.72|SSWZ_ceeb[VS742110222667|Gent;Gaent;Gand;Gandavum;Gandawa;Gande;Gant;Gante;Ganti;Gend;Gentas;Gente;Gento;Gint;Gænt
Antwerp|be|51.22|4.40|STW[acffb[VS732010332667|Amberes;Amberis;Amversa;Anberes;Antuairp;Antuerpen;Antuérpia;Antverpen;Antverpenas;Antverpene;Antverpeno;Antverpens;Antverpia;Antverpy;Antwarp;Antwerpa;Antwerpe;Antwerpen;Antwerpia;Antwerpium;Antwerpn;Antwyrpijo;Anvèrs;Anversa;Anvérse;Kota Antwerpen;On-thit-vi-phu
Paris|fr|48.85|2.35|SUX]aeggc]WT52222////344|Baariis;Bahliz;Baris;Bariz;Lungsod ng Paris;Lutèce;Lutetia;Lutetia Parisorum;Pa-ri;Paarys;Palika;Paname;Pantruche;Paraeis;Páras;Parī;Paries;Parigge;Pariggi;Parighji;Parigi;Pariis;Pariisi;Pariižu;Parij;Parijs;Parisi;Parixe;Paříž;Parīze;Parizh;Parizh osh;Parizo;Párizs;Parys;Paryż;Paryzh;Paryžius;Paräis;Ville-Lumière
Nice|fr|43.70|7.27|VVX[adghd_YW-,,/.,)*./0-|Niça;Nicaea;Nicc;Nicca;Niccae;Nicea;Nico;Nikaia;Nìsa;Nissa;Nissa Marìtima;Nitza;Niza;Nizza
Lyon|fr|45.75|4.85|RTY]bfiid^VS30123/./0243|León do Roine;Lijon;Lión;Liona;Lionas;Lione;Lioni;Liono;Liun;Liyon;Lugdunum;Lyons
Marseille|fr|43.30|5.38|WX[_dikkfb[W.,,--*(),./-|Marseggia;Marsegia;Marseglia;Marseilla;Marseilles;Marsej;Marsèja;Marsejlo;Marsel;Marseļa;Marsêle;Marselha;Marselis;Marsella;Marsella - Marseille;Marselye;Marsêy;Marseya;Marseyl;Marsiella;Marsigghia;Marsiglia;Marsiho;Marsilha;Marsilia;Marsilija;Marsilya;Marsylia;Marsylijo;Massalia;Massilia
Bordeaux|fr|44.84|-0.58|WX[_cfiifaZW522330001254|Bardo;Bordele;Bordeos;Bordèu;Bordéus;Bordò;Bordôx;Bordozo;Bornto;Bourdel;Burdeos;Burdeus;Burdigala
Strasbourg|fr|48.58|7.75|QSX^cfhhc[UQ322041220335|Argentoratum;Estrasborg;Estrasbou;Estrasburg;Estrasburgo;Estrasburgu;Lungsod ng Strasbourg;Shtrazburg;Sjtraasburg;Straasburch;Straasbuurich;Straatsburg;Strasbôrg;Strasborgh;Strasbourgo;Strasbur;Strasbūra;Strasbūras;Strasburg;Strasburgo;Strasburgu;Strasburk;Strasburq;Strasbwrg;Strassborg;Strassbourg;Strassburg;Straszburg;Strazbur;Strazburg;Strażburgu;Straßborg;Straßburg;Stroatsburg;Stroosburi;Stroossbuerg;Strossburg;Strǣtburg
Toulouse|fr|43.60|1.44|VX[_dhkjgbZV2/122.--.021|Lapangan Terbang Blagnac;Tolosa;Tolosa Okzitania;Tolosa de Francia;Tolosa de Llenguadoc;Toloxa;Tólóza;Toulouz;Toulouzi;Tołoxa;Tuluz;Tulūza;Tuluzae;Tuluzo
Avignon|fr|43.95|4.81|WX]aejllgb[W.,-..*))-//-|Abinion;Avennio;Avignone;Avignuni;Avinhão;Avinhon;Avinjonas;Avinjono;Aviñón;Aviņona;Avinyó;Avinyón;Awinion
London|gb-eng|51.51|-0.13|STWZ^beda[VT4100/../.243|ILondon;Lākana;Landan;Landen;Ljondan;Llundain;Lodoni;Londain;Londan;Londar;Londe;Londen;Londin;Londinium;Londino;Londn;London osh;Londona;Londonas;Londoni;Londono;Londons;Londonu;Londra;Londres;Londrez;Londri;Londro;Londye;Londýn;Lonn;Lonton;Lontoo;Lontra;Loundres;Luan GJon;Lûn-tun;Lunden;Lundra;Lůndůn;Lundúnir;Lùng-dŭng;Lunnainn;Lunnin;Lunnon;Luân Đôn;Rānana
Oxford|gb-eng|51.75|-1.26|STWZ^bdda[WT4100/./0/334|Àth nan Damh;OExnafurda;Oksfard;Oksford;Oksforda;Oksfordas;Oksfordo;Oksfuords;Oxenaford;Oxenaforda;Oxenford;Oxnaford;Oxneford;Oxônia;Oxonium;Oxphorde;Rhedicina;Rhydychen;Rysoghen;Uxavad;Uxavað;Öxnafurða
Bath|gb-eng|51.38|-2.36|STVY^bdcaZVT5100/.///345|Aquae Sulis;Badanceaster;Batas;Baðanceaster;Caerfaddon
Liverpool|gb-eng|53.41|-2.98|STVY^acc_ZVT632111122577|Learpholl;Lerphoyll;Lerpwl;Liberpoul;Liverpolium;Liverpuil;Liverpul;Liverpūle;Liverpulis;Liverpulo;Livurpul;Liwérpol
Manchester|gb-eng|53.48|-2.24|SSVY]abb_ZVS732111222577|Mameceaster;Manceinion;Mančesteris;Mančestra;Manĉestro;Manchain;Manchehstehr;Manchestur;Manchêtre;Manchuin;Mancunium;Mantsester
York|gb-eng|53.96|-1.08|STVY]acc_ZVS5310/0000355|Aebura;Eabhrac;Eabhraig;Eboracum;Efrog;Eoforwic;Évèroui;Evrek;Giork;Jork;Jorka;Jorkas;Jorko;Jórvík
Brighton|gb-eng|50.83|-0.14|TTWZ^bdda[WT42//.--./234|Braiton;Braitona;Braitonas;Brajtan;Brajton;Brajtono;Brajtun;Brightonia
Edinburgh|gb-sct|55.95|-3.20|QRTWZ]__[XTR865323444788|Caeredin;Dinedin;Doon Edin;Dún Éideann;Ebora;Edimborg;Edimborgh;Édimbourg;Edimbourgo;Edimburg;Edimbùrgh;Edimburgo;Edimburgu;Edimburgum;Edinbo;Edinboarch;Edinborg;Edinburc;Edinburg;Edinburga;Edinburgas;Edinburgo;Edinburq;Edinburrie;Edynburg;Ehdinburg;Ehdynburg;Embra;Etinpurk;Idinburg
Glasgow|gb-sct|55.87|-4.26|RRTW[^__]XTR965333545899|Glascho;Glaschú;Glasgovo;Glasgua;Glaskobe;Glazga;Glazgas;Glazgo;Glazgos;Glazgou;Glazgov;Glāzgova;Glázgua;Glesga;Kak-la-su-ko;Qlazqo
Cardiff|gb-wls|51.48|-3.18|TTVY]acc_ZWT732100011567|Caerdydd;Cairdiff;Cardiffa;Cayr Deeth;Kadif;Kardif;Kārdifa;Kardifas;Kardiff;Kardip;Kardydh;Kardyf;Karntif;Kerdiz
Belfast|gb-nir|54.60|-5.93|STUXZ^__]YVT865322454789|Béal Feirste;Beeal Feirshtey;Belfast City;Belfāsta;Belfastas;Belfasto;Belfastum;Belffast;Belpas;Beul-Feirste;Mpelphast
Dublin|ie|53.33|-6.25|TTVX[^aa^YVT743332443567|Baile Átha Cliath;Ciudá de Dublín;Dablin;Diblin;Difelin;Divlyn;Doublino;Dublin city;Dublina;Dublinas;Dublini;Dublino;Dublinu;Dueblin;Dulenn;Dulyn;Dyflinn;Eblana
Galway|ie|53.27|-9.05|TUWY[^aa^ZWU<98664888:<<|Gaillimh;Galway - Gaillimh;Galway city;Goluehj;Goluej;Golveja;Golvėjus
Berlin|de|52.52|13.41|OQU[begfaZTP311/11311214|Beirlín;Belin;Berlëno;Berlien;Berliin;Berliini;Berlijn;Berlim;Berlīne;Berlini;Berlino;Berlyn;Berlynas;Berolino;Berolinum;Birlinu;Estat de Berlín;Perlin
Munich|de|48.14|11.58|OQV[aeggaZTO534254431336|Lungsod ng Muenchen;Lungsod ng München;Minca;Minche;Minga;Minhen;Minhene;Minkhen;Miunchenas;Miwnix;Mjunkhen;Mníchov;Mnichow;Monachium;Monacho;Monaco de Baviera;Monaco di Baviera;Monaco e Baviera;Mònacu;Monacu di Baviera;Monacum;Muenchen;Muenegh;Muenhen;Muenih;München;Münhen;Múnic;Mùnich ëd Baviera;Münih;Munike;Munique;Munix;Munkeno;Munkhen;Mynihu;Myunxén;Münegh
Hamburg|de|53.55|9.99|PQTZ_ceeaZTQ533022543546|Amborg;Ambourgo;Amburgo;Amburgu;Augusta Gambriviorum;Gamburg;Hamboarch;Hamboerg;Hamboerj;Hambörg;Hambourg;Hamburch;Hamburga;Hamburgas;Hamburgo;Hamburgu;Hamburgum;Hambùrk;Hamburq;Hambuurich;Hambörj;Hamepuka;Hampuri;Hanburgo;Khamburg
Cologne|de|50.93|6.95|QSW[adffb[UQ743133543558|Köln;Augusta Ubiorum;Cologna;Colonha;Colônia;Colonia Agrippina;Colonia Agrippinensis;Colonia Claudia Ara Agrippinensium;Cołogna;Culonia;Cwlen;Keln;Kelnas;Kelne;Këlni;Keulen;Kiolns;Koelle;Koeln;Kolín nad Rýnem;Kolín nad Rýnom;Koloin;Kolon;Kolonia;Kolonjo;Kyoln;Kölle;Lungsod ng Cologne;Oppidum Ubiorum
Dresden|de|51.05|13.74|OQU[beggbZTP311/11311214|Drážďany;Drazgany;Drehzdehn;Drèsda;Dresde;Dresdenas;Dresdeno;Dresdn;Drezda;Drézdén;Drēzdene;Drezno;Drježdźany
Heidelberg|de|49.41|8.69|QSX^cfhhc[UQ422032320325|Chaidelvergi;Edelberga;Haidlbaersch;Haidlbärsch;Hajdelberg;Hajdelbergo;Heidelbaerg;Heidelbärg;Heidelberch;Heidelberga;Heidelbergas;Heidelburg;Heidlbeag;Heidlberg;Hejdelbergo;Héydélbérg;Heydelberq;Khajdelberg
Nuremberg|de|49.45|11.08|NPV[aeggaZSO633142320236|Neurenberch;Neurenberg;Niamberg;Nirnberg;Nirnberga;Niurnbergas;Njurnberg;Norimberg;Norimbèrga;Norimberk;Norymberga;Nuernbarg;Nuernberg;Nuernberq;Nuremberga;Nurembergo;Nuremburg;Nurenberg;Nurenbergo;Nurenburg;Nürnberg;Nyrëmberg;Nyremberge;Nyremvergi;Nyurnbérg;Nürnbarg;Nürnberq
Leipzig|de|51.34|12.37|PQU[beggbZTP311/21421214|Laeipcig;Lajpcig;Lajpcigu;Lajpcik;Leipciga;Leipcigas;Leipsia;Lejpcig;Lejpcyg;Leypsiq;Léypzig;Libsia;Lipcse;Lipekika;Lipsca;Lípsia;Lipsk;Lipsko;Läipcig
Frankfurt|de|50.12|8.68|PRV]beggbZTP422021310326|Frankfurt am Main;Fráncfort;Francfort - Frankfurt am Main;Fráncfort del Meno;Francfòrt sul Main;Francfort-sur-le-Main;Franckfurt;Francoforte;Francoforte sul Meno;Francofurtum ad Moenum;Francuforti suprô Menu;Frankfet;Frankford-on-Main;Frankfort;Frankfort on the Main;Frankfurt del Main;Frankfurt na Majn;Frankfurt na Majni;Frankfurt nad Menem;Frankfurt nad Mohanem;Frankfurt nad Mohanom;Frankfurt-na-Majne;Frankfurtas prie Maino;Frankfurte pie Mainas;Frankfurto ĉe Majno
Vienna|at|48.21|16.37|OQW^cgiic[UP1/0021200012|Bech;Bécs;Bienne;Dunaj;Fiena;Veen;Vena;Vídeň;Viedeň;Viên;Viena;Vienne;Vieno;Viin;Vínarborg;Vindobona;Vīne;Viyana;Vjena;Vjenna;Vyana;Wean;Wene;Wenen;Wiedeń;Wien;Wjedźyń
Salzburg|at|47.80|13.04|NPTY^cee_YSO314356653325|Estado de Salzburgo;Ijolati Zaltsburg;Lungsod ng Salzburg;Såizburg;Salcburg;Salcburk;Salisburgh;Salisburgium;Salisburgo;Salisburgu;Salisburgum;Saltsmpournk;Saltzburg;Salzborg;Salzbourg;Salzburgi liidumaa;Salzburgo;Salzbursko;Sałisburgo;Zalcburg;Zalcburga;Zalcburgas;Zaltsburq
Innsbruck|at|47.26|11.39|LLPTX]__YUOL424467874335|Innschbruck;Insbruc;Insbruk;Insbruka;Insbrukas;Insmprouk;Inzbruk;Oenipontum;Pons Aeni
Graz|at|47.07|15.44|MOTY_cee_YRM//0143421010|Grác;Grāca;Gracas;Graco;Gradac;Gradec;Graecia;Gratz;Nkrats;Qras;Styrsky Hradec
Zurich|ch|47.37|8.55|OPUZ^cee_YSP313354552334|Cīrihe;Cirikh;Ciurichas;Cjurikh;Cjurikh khot;Cjurykh;Cuerih;Curych;Cürih;Lungsod ng Zuerich;Lungsod ng Zürich;Su-la-sie;Suerix;Syurix;Sürix;Tsuerix;Tsurique;Tsürix;Turicum;Turitg;Zeurich;Zirich;Zirik;Zuerich;Zuerigh;Zuerih;Zúric;Zurìcu;Zürigh;Zurigo;Zuriko;Zurique;Zurych;Zyriche;Zyrihu;Zürih
Geneva|ch|46.20|6.15|PQVZ_dffaZTP201242112333|Cenevre;Cinewra;Genava;Genebe;Genebra;Geneue;Genève;Genevi;Genevo;Genevra;Genewa;Genf;Genua;Ginebra;Ginevra;Janeva;Jenewa;Jenwe;Xenebra;Zeneva;Zhehneva;Zheneva;Znev
Lucerne|ch|47.05|8.31|PQV[_dfe_YTP213354442334|Luzern;Canton Lucerne;Liucerna;Ljucehrn;Ljucern;Loukerne;Lucern;Lucerna;Lucerni;Lucerno;Luezerna;Luxerna;Lüzerna;Lyutsen;Lyutsern
Bern|ch|46.95|7.45|NOSX]bdc^XSO313354332334|Bann;Beirn;Bern osh;Bèrna;Bernas;Berne;Berno;Bundesstadt
Basel|ch|47.56|7.57|OQV[_dffaZTP323253331335|Bâla;Bâle;Basilèa;Basileia;Basilej;Basilia;Basle;Baxilea;Baxiłea;Baza;Bázel;Bāzele;Bazeli;Bazelis;Bazelo;Bazilej;Bazylea;Robur;Vasileia
Rome|it|41.89|12.51|XY[_eilmhd]Y2002.-)*.032|An Róimh;Erroma;Hrom;Lungsod ng Roma;Mji wa Roma;Råmma;Rhufain;Roeme;Róma;Romma;Romo;Rooma;Roum;Rzym;Urbs
Venice|it|45.44|12.33|SVZaeilkfaYT-,-/1/-..0/.|Benátky;Benetia;Benetke;Benezia;Feneyjar;Mleci;Velence;Venècia;Venecia - Venezia;Venecija;Venecio;Venedeg;Venedig;Venedik;Venediku;Venèsia;Venesiya;Veneția;Venetië;Venetik;Venetsia;Veneza;Venezia;Venezsia;Venies;Venise;Venizia;Vignesie;Vinezzia;Wenecja
Florence|it|43.78|11.25|UWZ_eillgbZV/-.10-*+.131|Fflorens;Firenca;Firence;Firense;Firenz;Firenze;Firenzi;Flarehncyja;Flórans;Floransa;Florenc;Florença;Florencėjė;Florenci;Florencie;Florencij;Florencija;Florencja;Florenco;Flórens;Florénsa;Florensiya;Florensya;Florența;Florentia;Florentzia;Florenz;Lungsod ng Florencia;Sciorenza
Milan|it|45.46|9.19|SV[aejlkgaXS.-/02/-./220|Lungsod ng Milano;Mailand;Mediolan;Mediolanum;Milà;Milaan;Milāna;Milanas;Mílanó;Milanu;Milão
Naples|it|40.85|14.27|YY]aeilmhd^Z3023.,))./32|Napels;Nápoles;Nápoli;Napolo;Nápols;Nápoly;Nappoli;Napul;Napule;Nàpuli;Napulj;Neapel;Neapelj;Neapol;Neapole;Neapolis;Noapels;Nàpułi;Parthenope
Turin|it|45.07|7.69|RTY^cgjid^WS-,-141//001-|Augusta Taurinorum;Julia Augusta Taurinorum;Lungsod ng Turino;Torí;Torin;Tórínó;Torinu;Tueri;Turén;Turijn;Turim;Turīna;Turinas;Turino;Turinu;Turyn;Türì
Bologna|it|44.49|11.34|QSW]bgjjd]WR/-.11.,,.030|Bologne;Boloňa;Bolonha;Bolonia;Bolonija;Bolonja;Bolonjo;Bolonya;Bononia;Bulåggna;Bulogna
Verona|it|45.44|10.99|RU[afjllgaXS-,,-/.+---0.|Vérone;Werona
Pisa|it|43.71|10.40|WX[adillgb]X0..0/,)*.131|Pisae;Pise;Piza;Pizo
Palermo|it|38.12|13.36|YY[_dhklhd_Z0..-+'&&+-00|Palerm;Palerma;Palermas;Palerme;Palermu;Panormus;Pałermo
Genoa|it|44.40|8.94|TUY]bfhid_YV.-.11.+,012.|Cenova;Dženova;Gênes;Génova;Genovo;Genuja;Janov;Jenova;Xenova - Genova;Xénova;Zena
Siena|it|43.32|11.33|VWZ_dhllgb[W0..1/-)*.131|Saena Iulia;Saena Julia;Séna;Sien-a;Sienna;Sienne;Sieno
Barcelona|es|41.39|2.16|Z[^_dhjkhd_[1///.+)+.//0|Barċellona;Barçellonn-a;Barcelone;Barcelono;Barcelůna;Barcełona;Barcillona;Barcino;Barkelone;Barseloana;Barselon;Barsélona;Barselonae;Barselono;Barseluna;Barseluona;Barslon-a;Bartzellona;Bartzelona;Barzelona;Baselona;Lungsod ng Barcelona;Parselona
Madrid|es|40.42|-3.70|WY^aflpojc[W0-//.*((+001|La Villa y Corte de Madrid;Los Madriles;Lungsod ng Madrid;Mā-dáik-lī;Mâ-tet-lî;Madrid osh;Madridas;Madride;Madridi;Madrido;Madrids;Madril;Madrit;Madrite;Madryd;Madryt;Magerit;Maidrid;Mairil;Makelika;Matrit;Matritum
Seville|es|37.38|-5.97|]_ceinrrmhb^10//+'%&*/01|Sevilla;Hispalis;Lungsod ng Sevilla;Sebilla;Sebille;Sevidzheh;Sevila;Sevilėjė;Sevilha;Sevilia;Sevilija;Sevilja;Sevilo;Sevilya;Seviya;Séwéliye;Sewilla;Sibilia;Siviglia;Sivilja
Granada|es|37.19|-3.61|XY]aekpojd]X1000-(&(,002|Girnata;Graná;Granado;Granata;Grenade;Grenado;Grenayd;Gırnata;Lungsod ng Granada;Qranada
Valencia|es|39.47|-0.38|]^bcfjmmkfb^1.0.,)'(+-.0|Balenzia;Pâ-lùn-sî-â;Valantsa;Valence;Valencia - Valencia;Valencie;Valencija;Valencio;Valensėjė;Valensi;Valensia;Valensii;Valensij;Valensija;Valensiya;Valensyaa;Valenthia;Valentia;Valentzia;Valenza;Vałénsia;Walencja;Walénsiye
Bilbao|es|43.26|-2.93|WX[]beggeb[X524530/01355|Bilbau;Bilbaum;Bilbaw;Bilbo;Bilmpao;El Bocho
San Sebastián|es|43.31|-1.97|VXZ]aeggeaZW524540001344|Donosti;Donostia;Donostia San Sebasián;Donostia-San Sebastián;Donostio;La Bella Easo;Saint-Sébastien;Sanse;Sant Sebastià;São Sebastião
Málaga|es|36.72|-4.42|Z[_bfjmmid^[100/,'&'+/01|Malaca;Malagae;Malago;Malaqa
Córdoba|es|37.89|-4.77|[]bdinrrmga[2000-'&'+002|Cardoue;Còrdoa;Córdoba i Spania;Cordoue;Córdova;Córduba;Kordava;Kordoba;Kordova;Kordovo;Kordowa
Palma|es|39.57|2.65|YY[_chklhd^Z310/-)()-/23|Ciutat de Mallorca;Madina Mayurqa;Palma Mallorcakoa;Palma de Maiorca;Palma de Malhòrca;Palma de Mallorca;Palma di Maiorca
Toledo|es|39.86|-4.02|WY]afkooicZW1/00/*'(,001|Taleda;Toledas;Tolède;Toledo i Spania;Toledu;Toletum;Toleu
Santiago de Compostela|es|42.88|-8.55|YZ]^aeggeb]Z83553.-.0888|Compostèla;Compostelako Donejakue;Compostella;Lungsod ng Santiago de Compostela;Saint-Jacques-de-Compostelle;Santiago de Compostella;Santiago de Kompostela;Santiago di Compostela;Santiago nte Kompostela;Santiagu de Compostela;Santiaqo de Kompostela;Santijago de Kompostela;Santjaga-deh-Kampastehla;Santjago de Kompostela;Sint-Djåke-el-Galice
Lisbon|pt|38.73|-9.15|[]abehjkhe_]1010-'&&+112|Felicitas Julia;Felicitas Julia Olissipo;Liospóin;Lisabon;Lisabona;Lisboa;Lisbona;Lisbonne;Lisbono;Lisbonum;Lisimbã;Lissabon;Lisszabon;Lizboa;Lizbon;Lizbona;Lizpon;Olisipo;Olissipo
Porto|pt|41.15|-8.61|Z[_acghhfc^[52321,**-444|Oporto;Portu;Portus Cale
Coimbra|pt|40.21|-8.42|Z[_adhkkhd^Z41221+)*.333|Koímbra;Koimbro;Koimpra
Athens|gr|37.98|23.73|YZ]bglookeaZ,-,+)&%&&)-.|Afina;Afini;Afiny;An Aithin;Ateena;Atehny;Aten;Atena;Atėnai;Atēnas;Atene;Atenes;Ateni;Ateno;Atenoj;Atény;Athén;Athena;Athenae;Athenai;Athene;Athénes;Athény;Athína;Athínai;Athinia;Atina;Aþena;Kota Athena;Lungsod ng Athína
Thessaloniki|gr|40.64|22.93|TW[bglnnjc[U-,-,-+())+--|Ftohomána;I Protévoussa ton Prosfígon;Salonic;Salónica;Salonicco;Salonik;Salonika;Salonikai;Salonike;Saloníki;Salonique;Saluniccu;Săruna;Selânik;Solún;THessalonika;Tesalónica;Tesalonîkî;Tessalònica;Thessalonica;Thessaloníkē;Thessalonique;Þessalóníka
Dubrovnik|hr|42.64|18.11|STX]cgjje_XS20120/,,./21|Communitas Ragusina;Dubrounik;Dubrovnikas;Dubrovniko;Dubrovnique;Dubrownik;Laus;Pearl of the Adriatic;Ragusa;Respublica Ragusina
Split|hr|43.51|16.44|TUY^dhkkfaZU100210.-/132|Spàlato;Spalatro;Spalatum;Splita;Splitas;Spljet
Zagreb|hr|45.81|15.98|PSX_dhjid]VQ/.0232212221|Agram;Andautonia;Lungsod ng Zagreb;Ságrab;Sagreb;Sagwzlwgbouh;Sakreb;Zabrag;Zabreg;Zagabbria;Zagàbria;Zagavria;Zágráb;Zagrabia;Zagreba;Zagrebas;Zagrebi;Zagrebo;Zagrėbs;Zagrep;Zagrev;Zagrzeb;Záhřeb;Zankremp;Zaqreb
Ljubljana|si|46.05|14.51|OPUZ_dffaZTN//0344432321|Aemona;Jubaljana;Laibach;Laiboch;Lioumpliana;Liubliana;Liublianne;Liublijana;Liúibleána;Ljubljan;Ljubljana osh;Ljubljanae;Ljubljano;Lubian-a;Lübiana;Lubiane;Lubiann-a;Lubjana;Lüblän;Lüblâna;Lubliano;Lubljana;Luebiana;Lueblaen;Lueblana;Lyoubyana;Lyublyana
Budapest|hu|47.50|19.04|ORXaeikke^VP0/..00/.../0|Boedapes;Boedapest;Boudapès;Boudapeste;Búdaipeist;Budapescht;Budapeshha;Budapésht;Budapesht osh;Budapešta;Budapeštas;Budapeşte;Budapesti;Budapestinum;Budapeŝto;Bùdapeszt;Budimpeshta;Budimpešta;Ofen-Pest;Pest
Prague|cz|50.09|14.42|OQU]behgbZSP101/11300202|Praag;Prâg;Prāga;Pragae;Prago;Praha
Brno|cz|49.20|16.61|MOU[beggaYSN0//.1130/001|Brno osh;Bruenn;Bruna;Brünn;Burno;Mprno
Bratislava|sk|48.15|17.11|NQV^cgiic[TO1///100//012|An Bhratasláiv;Baratislawa;Bracislava;Bratislav;Bratislava osh;Bratislavae;Bratislavo;Bratislawa;Bratisllava;Bratisława;Bratyslawa;Bratysława;Mpratislaba;Posonium;Pozsony;Presbourg;Presburg;Prešporok;Prešpurk;Pressburg;Preszburg;Preßburg
Kraków|pl|50.06|19.94|KMRY_cee_XRL542122301225|Carcovia;Cracaû;Cracóvia;Cracovie;Cracow;Kraká;Krakau;Krakiv;Krakkó;Krakobia;Krakoo;Krakov;Krakova;Krakovi;Krakóvia;Krakovija;Krakovja;Krakovo;Krakòwò;Krakůw;Krokuva
Warsaw|pl|52.23|21.01|KMS[bfhgaYSM421/002/0213|Barsobia;Paris of the North;Phoenix City;Vársá;Varšava;Varsavia;Varsavja;Varsawa;Varshava;Varshavae;Varsjá;Varsó;Varşova;Varșovia;Varsovie;Varsovio;Varssavi;Varšuva;W-wa;Waršawa;Warschau;Warskou;Warszaw;Warszawa;Wawa
Gdańsk|pl|54.35|18.65|LMRX^bed^WRN633//0212446|Danceke;Dancigo;Dantsic;Dànzica;Danzig;Gdanjsk;Gdaņska;Gdanskas;Gduńsk;Gedanum;Gothiscandza;Gydanysg;Nkntansk;Qdansk
Wrocław|pl|51.10|17.03|NPU]beggbZTO311/01310213|Boroszló;Brasloi;Brassel;Breslau;Breslava;Breslávia;Breslū;Bresslau;Breßlau;Prezlaw;Vratislav;Vratislavia;Vratislavie;Vroclau;Vroclav;Vroclava;Vroclavas;Vroclavo;Vrocuav;Vroklave;Vroslav;Vrotslav;Vruoclavs;Wroclaw;Wroclow;Wrocłow;Wroklaw;Wroslaw;Wrosław
Vilnius|lt|54.69|25.28|KLQYadfe^VPL641/01100235|IVilnyusi;Viļņa;Vilnia;Vilnias;Vilniaus miestas;Vilnious;Vilnis;Vilnjûs;Vilno;Vilnues;Vilnüs;Vilnyus;Wilna;Wilnius;Wilno;Wilñus
Kaunas|lt|54.90|23.91|KLQYadff_WQM530.00200134|Caunas;Couna;Kaounas;Kauen;Kauņa;Kaŭno;Kauns;Kawnas;Kovno;Kowno;Palemonas
Klaipėda|lt|55.71|21.14|MMQW]bdd_XRO642./0111457|Klaipada;Klaipenta;Klajpeda;Klaypeda;Kłajpeda;Lungsod ng Klaipėda;Memel;Memela
Riga|lv|56.95|24.11|KLPX_cee^WQM631//0121446|Reiga;Rigae;Ríge;Rigg-a;Rigo;Riia;Riigaa;Riika;Rija;Riqa;Ryga
Tallinn|ee|59.44|24.75|KJNU[adc]UPM9320/1122569|Castrum Danorum;Kallinn;Kolyvan;Lindanaes;Lindanäs;Raeaeveli;Reval;Revel;Rääveli;Taillinn;Talín;Talinas;Talini;Talino;Talins;Tallidn;Tàllin;Tallin osh;Tallina;Tallinna;Tallinna linn
Helsinki|fi|60.17|24.94|JJNU[bdc[UOL:631/113367:|Elsinki;Èlzinki;Heilsincí;Helsėnkis;Helsingfors;Helsingi;Helsingia;Helsinkis;Helsinkium;Helsinko;Helsinky;Helsinqui;Helsínquia;Helsset;Khelsinki;Khelzinki;Lungsod ng Helsinki;Stadi;Xélsinki
Rovaniemi|fi|66.50|25.69|EEJPW_b_XPJG:9512333368;|Roavvenjárga;Robaniemi;Ronianemi;Rovanem;Rovaniehmi;Rovaniemi linn;Rovaniemis;Rovanieni;Rovanijemi
Stockholm|se|59.33|18.07|MMPV]bec]VRO630/.0011367|Estocolm;Estocòlme;Estocolmo;Estocolmu;Estokolma;Estokolmo;Holmia;Stjokolna;Stoccholm;Stoccolma;Stockholbma;Stockolm;Stócólm;Stocólma;Stokcholme;Stokgolm;Stokholm;Stokholma;Stokholmas;Stokholmi;Stokholmo;Stokkholm;Stokkhólmur;Stokkolma;Stokolm;Stuculma;Stuokhuolms;Sztokhòlm;Tukholma
Gothenburg|se|57.71|11.97|NORW]adc^XSP520/01/10445|Gautaborg;Geteborg;Gēteborga;Geteborgas;Geŭteborgo;Gjoteborg;Gjotehbarg;Goeteborg;Goeteborq;Göteborg;Goteburg;Gotemburgo;Gotenburg;Gothembourg;Gothoburgum;Gotnburg;Gottenborg;Göteborq;Gøteborg;Nketempornk
Oslo|no|59.91|10.75|LLQV]bdc]UPM742234462666|Asloa;Christiania;Kristiania;Ohoro;Osla;Oslas;Oslo osh;Oslu
Bergen|no|60.39|5.32|PPRUZ]__[VRP@==:76:<<?>@|Bargen;Berga;Bergena;Bergenas;Bergeno;Bergn;Bernken;Birgon;Bjoergvin;Björgvin
Tromsø|no|69.65|18.96|MLNPTW[ZVQON<:9764369::<|Kommun Tromso;Kommun Tromsø;Romsa;Tromse;Tromsīeg;Tromsjo;Tromsö;Tromsoe;Tromsoe kommun;Tromsonda;Tromssa;Tromsö kommun;Trumsė
Copenhagen|dk|55.68|12.57|OPSX^bdd_YTQ632000122446|Cóbanhávan;Copenaga;Copenaghen;Copenaguen;Copenhaga;Copenhague;Copenhaguen;Hafnia;Kapehngagen;Kaupmannahoefn;Kaupmannahöfn;Keypmannahavn;Kjobenhavn;Kjopenhamn;Kjøpenhamn;Kobenhamman;Kobenhaven;Köbenhavn;Kodaň;Koebenhavn;Koeoepenhamina;Koepenhamn;Kopenage;Kopenchage;Kopengagen;Kopenhaagen;Kopenhag;Kòpenhaga;Kopenhage;Kopenhagen;Kopenhāgena;Kopenhago;Kopenkhagen;Koppenhága;Köpenhamn;Kööpenhamina;København;Københámman
Aarhus|dk|56.16|10.21|PPRX]adc^XTQ742010122556|Århus;Aahusium  Aarhusia  Aarhusiensis  Aarhusium  Aarhusum  Ahusa  Ahusia  Archusia  Archusziensis  Arhusa  Arhusia  Arhusiensis  Arhusium  Arhuszia  Arhusziensis  Arosa  Arosia  Arosiensis  Arusa  Arusensis  Arusia  Arusiensis  Arusium  Arusius  Arussiensis  Arusuensis  Arusziensis  Harusa;Archous;Arhuzo;Árósar;Orhūsa;Orkhus
Reykjavík|is|64.14|-21.90|MNNQUXZYVRON887553679668|Rēcwīc;Refkiavik;Rehjkjavik;Reiciavicia;Réicivíc;Reikiavik;Reikiavike;Rėikjavėks;Reikjavik;Reikjavīka;Reikjavikas;Reiquiavik;Reiquiavique;Rejkijavik;Rejkjavik;Rejkjaviko;Rèkyavik;Reykiavica;Reykjavíkur;Reykjawik;Reykyabik;Reykyavik
Bucharest|ro|44.43|26.11|ORXagkmmgaXQ.---//-+++,-|Boekarest;Boukouresti;Bucarèst;Bucaresta;Bucareste;București;Buekres;Bûkareşt;Bukarešta;Bukareštas;Bukareste;Bukareŝto;Bukareszt;Bukharehst;Bukharest;Bukureshh;Bukuresht;Bukureshta;Bukureshti;Bukurešť;Buxarest;Bükreş
Brașov|ro|45.65|25.61|MOT[aeggbZTN1010432....0|Brashov;Brassó;Braszów;Brazov;Kronstadt;Kronstant;Kruhnen;Oraşu Stalin;Oraşul Stalin
Sofia|bg|42.70|23.32|OQU[bfhid]VP++-.0/,++*+-|Safija;Serdica;Sofi;Sofiae;Sofie;Sofii;Sofij;Sofija;Sofija osh;Sofijo;Sofio;Sofiýa;Sofja;Sofya;Sóifia;Sophia;Sredets;Suofėjė;Szófia;Ulpia Serdica
Belgrade|rs|44.80|20.47|QTYaeiklgaXR////00.-../0|Bělehrad;Belgrád;Belgrada;Belgradas;Belgrado;Belgradu;Belgráu;Belgrað;Beligradi;Belogradum;Belohrod;Belqrad;Beograd;Beogradi;Beogrado;Bjalgrad;Běłohród;Nándorfehérvár;Singidunum
Sarajevo|ba|43.85|18.36|NPTY_dfgaZTN211221/./022|Bosna-Sarai;Saarayego;Sairéavó;Saraeva;Saraevo;Saraevo osh;Saragebo;Saragiebo;Saragievo;Sarajeva;Sarajevas;Sarajevs;Sarajevu;Sarajewo;Saraxevo;Saraybosna;Sarayevo;Sarayevu;Seraium;Serayevo;Szarajevó;Vrh Bosna
Mostar|ba|43.34|17.81|SUY^dhkkfaYT10020/-,./21|Mandetrium;Mostara;Mostaras;Mostari
Kotor|me|42.42|18.77|SUX]chkkfaYT20020.+*./21|Cattaro;Cattoro
Tirana|al|41.33|19.82|WX[_ejmmic]X1/12.,))--21|Tėrana;Theranda;Tiorána;Tiran;Tiran khot;Tiran-a;Tiranae;Tiranë;Tirano;Trnava;Tyrana;Tyranna
Valletta|mt|35.90|14.51|]]_bfjmnkgc^.,,*(##%(+,-|A Valeta;A Valletta;Baleta;Baletta;La Valèt;La Valeta;La-Valeto;La Valëtta;La Valette;La Valletta;Vaileite;Valeta;Valetta;Valleta;Vallett;Valletta osh;Vallettae;Waleta
Kyiv|ua|50.45|30.52|KMR[cgihbYRM/...011-/../|Caenugeard;Chijv;Chiovia;Cænugeard;Kaenugardur;Keju;Ki ép;Kiebo;Kiëf;Kieu;Kîev;Kiev osh;Kievi;Kievom;Kievu;Kiew;Kiiev;Kiiv;Kijev;Kijeva;Kijevas;Kijew;Kijiv;Kijivo;Kíjó;Kijów;Kijůw;Kijv;Kiova;Kiovia;Kiyev;Kiyiw;Kjiv;Kueyiv;Kyèv;Kyiiv;Kyiw;Kyjev;Kyjiv;Kyjiw;Kænugarður;Küyiv
Lviv|ua|49.84|24.02|LNS[beggaYSM00//124/10/1|Ilbav;Ilvov;Ilyvó;Lavov;Lembaersch;Lemberg;Lemburg;Lembärsch;Lemperk;Leopoli;Leópolis;Leopolo;Leopołi;Leopul;Liòpuli;Liov;Ljviv;Lvivo;Lvov;Lvova;Lvovas;Lwif;Lwiw;Lwów;Lwůw
Moscow|ru|55.75|37.62|HIOXadfe]UMI830012111326|Maeskuy;Maskav;Maskava;Maskva;Mát-xcơ-va;Matxcơva;Mosca;Moscfa;Moscha;Moscó;Moscòu;Moscova;Moscovo;Moscoƿ;Moscú;Moscua;Moskva;Moska;Moskau;Mosko;Moskokh;Moskou;Moskov;Moskova;Moskovu;Moskow;Moskowa;Mosku;Moskua;Moskuas;Moskvo;Mòskwa;Moszkva;Muskav;Musko
Saint Petersburg|ru|59.94|30.31|IINU]bec]TNK731//1121547|Agia Petroupole;Betuyrbukh;Cankt-Peterburg;Leningrad;Leningrado;Lenjingrad;Lungsod ng Sankt-Peterburg;Peterburg;Peterburgo;Peterburi;Petersburg;Petrapilis;Petrograd;Petrogrado;Petrohrad;Pétursborg;Pietari;Piiteri;Piter;Saint-Pétersbourg;San Petersburgo;San Pietroburgo;San Pietruburgu;Sankt Péitersbuerg;Sankt-Peterburg;Sankt Peterburgas;Sankt Petersborg;Sankt-Petersburg;Sankt Peterzburg;Sankt-Peterburgo;Sankt-Peterburq;Sankti Pétursborg;Sanktpēterburga;Sant Petersburg;Sant Petersburgo;Sant-Petersbourg;Santa Peterburg;São Petersburgo;Sint Petersbork;Sint-Petersburch;Sint-Petersburg;Szentpétervár
Istanbul|tr|41.01|28.95|UVX]chjkgb[W532.,+(*+003|Bizánc;Byuzandion;Byzance;Byzantion;Byzantium;Byzanz;Carigrad;Constantinoble;Constantinopla;Constantinople;Constantinopolen;Constantinopoli;Constantinopolis;Costantinopoli;Estambul;Istamboul;Istambul;Istambuł;Istampoul;Istanbu;Isztambul;Konstantinápoly;Konstantinopel;Konstantinopol;Konstantinopolo;Konstantinoupoli;Konstantinoupolis;Kostandnupolis;Kustantiniyah;Micklagård;Mikligardur;Mikligarður;Stambol;Stamboul;Stambul;Stambula;Stambuł;Tsarigrad;Vyzantio
Antalya|tr|36.91|30.70|Z[_chmppmhb[1/-,*(**(*,0|Adalia;Andalia;Antália;Antalija;Antaliya;Antaliyah;Antalja;Antaljo;Antayla;Atali;Atalia;Attalea;Attaleia;Attalia;Nor Adalia;Olbia;Satalia
Tbilisi|ge|41.69|44.83|QRX_ejllhaXR,,.020-,,-,,|Tbilis;Tbilisi osh;Tbilisis;Tbiliso;Tbilissi;Tbilisy;Tbiliszi;Tbilsi;Tblisi;Thbilisi;Tibîlîsî;Tíblisi;Tiblíssi;Tíflis;Tiphlida;Tpilisi;Triphelis;Ttuplis;Tıflis
Yerevan|am|40.18|44.51|IKRY_eije]SL,-.13/+)),+,|Ayrivan;Ayrivan  Erivan  Erevan  Ereun  Erivan  Iravan  Irvan  Revan  Rivan;Djerevan;Eireaván;Ereban;Erebuni;Erehvan;Ereun;Èrevan;Erevan osh;Erevāna;Erevano;Erevanum;Erewan;Êrîvan;Eriwan;Eruandawan;Ervandavan;Erywań;Gierevan;Iereván;Iravan;Jereván;Jerevanas;Jerevani;Jerewan;Jerjewan;Revan;Siro Mayraqaxaq Yerevan;Yervandavan;Yiriwan
Baku|az|40.38|49.89|TTW_ejmmib[U***('&%&()*)|Bacú;Bagu;Baki;Bakó;Bakoe;Bakou;Bakue;Bakuo;Bakuu;Baky;Bakı;Baqu;Boku;Mpakou
Limassol|cy|34.68|33.04|Z[_dhloolhc]1/,)'%##%(*0|Lemesós;Lemessus;Leymosun;Limasol;Limasol shaary;Limasolis;Limasolo;Limisso
Cairo|eg|30.06|31.25|bcfkorrrpmhc((&%#####%%&|Al Qāhirah;Caire;Cairu;Cairus;El Caire;Ël Càiro;El Kahira;El Kahirah;El-Qâhira;Gahire;Il Cairo;Kaherah;Káhira;Kahirae;Kahire;Kair;Kaira;Kairas;Kaïro;Kajro;Kayro;Le Caire;Lo Cayiro;Lungsod ng Cairo;Masr;Misr;O Cairo
Luxor|eg|25.70|32.64|fglptwwwurlg############|Al Uqsur;El Aqsur;El Kusur;El Qusur;El Uqsor;El-Aksur;El-Uksur;Louksor;Louxor;Loxòr;Lucsar;Luksor;Luksor shaary;Luksora;Luksoras;Luksoro;Luqsor;Luxor- alaqsr
Alexandria|eg|31.20|29.92|abcgjlmnmkgc--(%%####&(,|Al Iskandarīyah;Alegsàndiri;Alehandriya;Aleixandría;Alejandría;Aleksandria;Aleksandrii;Aleksandrij;Aleksandrija;Aleksandrio;Aleksandriya;Aleksandrje;Aleksandryja;Aleksandryjo;Alesandria dEgito;Alessandria;Alessandria dEggittu;Alessandria e Naggitto;Alexandreia;Alexandria Magna;Alexandrië;Ałesandria dEgito;Cathair Alastair;El Iskandarīya;Iskandariah;Iskandariya;Iskandariyah;Iskandri;Iskenderiye;Iskindirîya;Lisàndria dEgittu;Taskendrit
Marrakesh|ma|31.63|-8.00|_begjnssnjda))+)'%%&')))|Marakeš;Marakesh;Marakeŝo;Maraksh;Marrakech;Marrákeš;Marrakesch;Marrakesz;Marràqueix;Marraquexe;Marrokesh;Merrakex;Morocco City
Fez|ma|34.03|-5.00|^_bdgkookhc_----*&%%(,--
Casablanca|ma|33.59|-7.61|_abcegijigda-,-+(%##&+--|Ad Dar al Bayda;Anafi;Anfa;Casa Branca;Casabranca;Dar-el-Beida;Dar-uel-Beyda;Darul Baidha;Dâr-ül-Beydâ;Ed Dār el Baida;Kasablank;Kasablanka;Kasablankae;Kazablanka;Kazablanko;Tigemmi Tamellalt;White House
Tunis|tn|36.82|10.17|]^adhmpplhc^0...*'%&*,./|Tinis;Tiwnis;Tuenis;Túinis;Tunes;Túnez;Tunis khot;Tunis shaary;Tunis-Ville;Tunisa;Tunisas;Tùnisi;Tunisin Orn;Tunisz;Túnixi;Túniz;Tunizo;Tunus;Tynida
Cape Town|za|-33.93|18.42|hihec_^_adfg''(+/000-+*(|Altepetl In Cabo;Ar Chab;Cape Toun;Cidade do Cabo;Cità del Cap;Citati dû Capu;Città del Capo;Cittae do Cavo;Ciudá del Cabu;Ciudad del Cabo;Ciudat do Cabo;Ciutat del Cap;Civitas Capitis;El Cabo;Fokváros;Hoefdaborg;Hovdastadur;Höfðaborg;Høvdastaður;IKapa;Kaapstad;Kaapstêd;Kab town;Kabe Urbe;Kaburbo;Kaepstad;Kapétown;Kapkaupunki;Kaplinn;Kapské Město;Kapske Misto;Kapstad;Kapstaden;Kapstadt;Kapsztad;Keip Taoun;Keiptaun;Keiptauna;Keiptaunas;Keiptauns;Kejptaun;Kep Taun;Keýptaun;Keyptawn;Lé Cap;Li Kap;Lo Cap;Lurmutur Hiria;Sità del Cao;Sità dël Cap;Tref y Penrhyn;Yvy akua Táva;Çittæ do Cavo
Johannesburg|za|-26.20|28.04|iihfdaadghhi1..*&&%%&,02|EGoli;Giochanesmpournk;IGoli;IJohannesburg;Ioannesburgum;Joanesburgo;Joburg;Joganesburg;Jogannesburg;Johanesburgas;Johanesburgo;Jóhannesarborg;Johannesbourg;Johannesburga;Johannesburgo;Johannesburgu;Jokhanesburg;Jokhanezburg;Jokhannesburg;Xohanesburgo;Yohannésburg;Yohannesburq;Yok-hon-ni-su-pau;Yoxannesburg
Nairobi|ke|-1.28|36.82|hiigfedeghgg-+165+)+)-70|Nai-lok-pi;Nairoba;Nairobia;Nairobis;Nairoby;Nairompi;Nairóvi;Najrobi;Najrobi osh;Najrobio;Najrobo;Nayiiroobii;Naýrobi;Nayroobi;Nayropi;Nayrubi
Mombasa|ke|-4.05|39.66|ooonlkjjklmn)(,26000.01/|Mambasa;Mombaaso;Mombaça;Mombaso;Mombassa;Mompasa;Mvita
Zanzibar|tz~Island|-6.16|39.20|ooomlkkklmmn,)143**++,11
Addis Ababa|et|9.02|38.75|effgfecccddd((*-01/2/,)(|Addis Abaeba;Addis Abbaba;Addis-Abeba;Addis-Abebae;Addisaaba;Addisz-Abeba;Adis Ababa;Adís Abeba;Adis-Abebo;Adisabeba;Adys-Abeba;Antis Ampempa;Atis Apapa;Finfinne;Neanthopolis;Tungga
Dakar|sn|14.69|-17.44|kklllmmmnool#####&)/.'##|Dacár;Dakaa;Dakara;Dakaras;Dakaro;Ndakaaru;Ntakar
Accra|gh|5.56|-0.20|nooomljjkmnn+,01482146/,|Aakrá;Acra;Akara;Akkr;Akkra;Akkrae;Akrao;Nkran
Tokyo|jp|35.69|139.69|VWZafhlnjd^X-.434785850/|Tochiu;Tocio;Tokija;Tokijas;Tokió;Tóquio
Kyoto|jp|35.02|135.75|RSW^dgkmhc[U<;:43686756<|Kėjuots;Kijota;Kiotas;Kiotó;Kjóto;Kyōto-shi;Kyotu;Kyotum;Lungsod ng Kyoto;Quioto
Osaka|jp|34.69|135.50|UVYafimoke^W788326756326|Osaacke;Osaca;Osaca - da ban shi;Osaka-shi;Osako;Ószaka
Hiroshima|jp|34.40|132.45|TUY_dgklid]W876116635137|Chirosima;Hiroshima-shi;Hiroshimashi;Hiroșima;Hiroŝimo;Hiroszima;Hiroxima;Hiroxima - guang dao shi;Khiroshima;Khirosima
Sapporo|jp|43.07|141.35|JKOV]bfgd[SL?=<6645769=@|Sapara;Saporas;Saporo;Sapporo-chhī;Sapporo-shi;Sapporoshi;Sapporum;Szapporo
Seoul|kr|37.57|126.98|NPW_eiklhbXP*)*,-.41,*-+|Hanyang;Seoel;Seol;Seoul-si;Seuel;Sêûl;Seula;Seulas;Seulo;Seulum;Siul;Soeul;Sŏul;Sye-ul;Syou-ouen;Szoeul;Szöul;Wang-ching;Wō-jō
Busan|kr|35.10|129.03|SVZaehjlhd]V*+,--/21/*+)|Bousan;Busan-si;Fousan;Fusan;Fuzan;Phu San;Pusan;Pusana;Pusano;Tsau-liang-hai
Beijing|cn|39.91|116.40|NRYcimnlhaVO%%&((-.,*(&%|Bac Kinh;Baek-ging;Baekging;Bak Ging;Bak Ping;Behehzhin;Beijing City;Beijing Shi;Béising;Beixín;Bejdżing;Bejing;Beyjing;Beȝcinȝ;Dai Dou;Pechin;Pechino;Pechinu;Pechinum;Pecinum;Pei-ching;Pei-ching-shih;Peken;Pékin;Pekina;Pekinas;Peking;Pekini;Pekino;Peping;Pequim;Péqùin;Pet-kîn;Péycing;Pikkin;Yin Ging
Shanghai|cn|31.22|121.46|TVZbfinmjd^V102224010000|Gaa Ding;Ka Ting;Sanchajus;Sangaj;Sangay;Sanghaj;Sanghay;Sanhaja;Sanhajo;Sanxay;Schanghai;Seung hoi;Shang-hai;Shang-hai-shih;Shangai;Shangaj;Shanghai City;Shankhaj;Shanxay;Sheung Hoi;Sjanghae;Sjanghai;Sjanghæ;Szanghaj;Thuong Hai;Xangai
Xi'an|cn|34.26|108.93|RV]dinomgaYS'(*+-,.-0-+'|Hsi Gnan Fu;Hsi-an;Hsi-an-shih;Hsi-ching;Hsi-ching-shih;Hsingan;Si-Gan-Fu;Sian;Siaņa;Sianas;Sianfu;Siano;Siking;Singan;Singano;Sjan;Tây An;Xian
Chengdu|cn|30.67|104.07|VX^dhjllgc]W--/2354345.,|Ccheng-tu;Cendu;Çengdu;Cengduo;Chehndu;Chendu;Chengdu Shi;Chundu;Csengtu;Cwngzduh;Hua-yang;Sang-tu-su;Seng-to-chhi;Sìng-dŭ;Thanh Do;Thành Đô;Tin fu;Txengdu
Guilin|cn|25.28|110.30|WZ^eilnnlhcZ21666532,--.|Guejlin;Guilin Shi;Gujlin;Gveilinz;Kuei-lin;Kuei-lin-shih;Kuej-lin;Kui-lim-su;Kweilin;Kweilin-hsien;Lin-kuei;Lin-kuei-hsien;Lin-kwei;Que Lam
Taipei|tw|25.05|121.53|__bfilnnlieb888787454467|GJai Bac;Kota Taipei;Pan Kiao;Taibei Shi;Taibei Shih;Taibėjus;Taipé;Taipeh;Taipeia;Taipeium;Taipėjus;Tajbehj;Tajbej;Tajpej;Tajpeo;Tayipèh;Taypey;Tchaj-pej
Bangkok|th|13.75|100.50|nopqppoonnon&&'+234783)%|Amphoe Phra Nakhon;Bancác;Bancocum;Bancoque;Banghok;Bangkok Metropolis;Bangkoka;Banguecoque;Bankok;Bankokas;Bankoko;Banqkok;Changwat Phra Nakhon;Krung Thep;Krung Thep Maha Nakhon;Krung Thep Maha Nakhon Amon Rattanakosin Mahintarayutthaya Maha Dilok Phop Noppharat Ratchathani Buri Rom Udom Ratchaniwet Maha Sathan Amon Phiman Awatan Sathit Sakka Thattiya Witsanukam Prasit;Krungdeb;Màn-kuk;Phra Nakhon;Siayuthia;The City of Angels
Chiang Mai|th|18.79|98.98|jmoqollkllki&%'+479;70)&|Amphoe Muang Chiang Mai;Changwat Chiang Mai;Chiang-Maj;Chiangmai;Chiengmai;Çian May;Cziang Maj;Kiangmai;Muang Chieng Mai;Muang Jieng Hmai;Mueang Chiang Mai;Xieng Mai;Zimmé
Phuket|th~Island|7.89|98.40|noponnmmmmmn*(*08788::4-
Hanoi|vn|21.02|105.84|bcfjnoponkhd..2013440-*)|Anoi;Anòy;Ganoj;Ha Noi;Ha Nui;Hanoj;Hanoja;Hanojo;Hanojus;Hanoy;Ho-nui-su;Ke Cho;Kecho;Keicho;Kesciò;Khanoj;Thăng Long
Ho Chi Minh City|vn|10.82|106.63|mnoppnnmnmmm*(),3456871-|Cathair Ho Chi Minh;Cidade de Ho Chi Minh;Ciudad Ho Chi Minh;Gia GJinh;HCM City;HCMC;HCMV;Ho Chi Minh;Hô-Chi-Minh-Ville;Ho Chi Minh-borg;Ho Chi Minh-byen;Ho Chi Minh-staden;Ho Chi Minhin kaupunki;Ho Chi Minhstad;Ho Či Minovo Město;Ho Ši Min;Ho Ši Min Grad;Ho Si Minh-város;Ho-Chi-Minh-Stadt;Ho-Ĉi-Min-urbo;Hočiminovo Mesto;Hoşimin;Hošimina;Hošiminh;Khashymin;Kho Shi Min;Khoshimin;Kota Ho Chi Minh;Sài Gòn;Saïgon;Sajgon;Sayqon;T.P. Ho Chi Minh;TP Ho Chi Minh;TPHCM;Thanh pho Ho Chi Minh
Hội An|vn|15.88|108.33|fhjlnonomljg)(),278;73,)|Cidade Antiga de Hoi An;Faifo;Faifoh;Faifoo;Feifu;Hojanas;Khoj An;Khojan
Siem Reap|kh|13.36|103.86|nprrqpnnnmmm%&),236663*'|Ciudad de Siem Riep;Khett Siem Reab;Siĕm Réab;Siemrãp;Siĕmréab;Siemreabas;Siemreap;Sijem Reap;Sziemreap;Xiem Riep
Luang Prabang|la|19.89|102.15|hkmnmmlklkjg*(+057;>6/)(|Louang Prabang;Louangphabang;Louangphrabang;Luan Praban;Luang Phrabang;Luangpkhabang;Luangprabang;Luangprabangas;Luangprabango;Luanpabana;Luanpraban;Muang Louangphabang
Kuala Lumpur|my|3.14|101.69|mnnnnnnnnnmm846:51346:?<|Federal Territory of Kuala Lumpur;Gizlungzpoh;Kouala Loumpou;Kouala Loumpour;Kuala Lumpor;Kuala-Lumpuro;Kualae-Lumpur;Kualalumpūra;Kvala Lumpūras;Wilayah Persekutuan Kuala Lumpur
George Town|my|5.41|100.34|nooonnnnmmmn/.255236:<:4|Dzhordzhtaun;Dzordz Taun;Džordžtauna;Džordžtaunas;Gorgtauno;Khiau-chhu-su;Penang;Pinang;Pinang George Town
Yogyakarta|id|-7.80|110.36|mmmnmmmmmmmm7752-,('(,36|DI Yogyakarta;Daerah Istimewa Yogyakarta;Djogjakarta;Djokja;Djokjakarta;Dzhodzhakarta;Dzhokjakarta;Dzogdzakarta;Džogjakarta;Gionkiakarta;Jogjakarta;Jogjakarto;Jogyakarta;Jokjakarta;Jokyakarta;Kota Yogyakarta;Kuta Yogyakarta;Kutha Ngayogyakarta;Special Region of Yogyakarta
Jakarta|id|-6.21|106.85|mmnooooooonn434520-+,166|Batavia;Big Durian;Cakarta;Daerah Khusus Ibukota Jakarta;Djakarta;Djogkarta;Dki Jakarta;Džakarta;Dzhakarta;Dzhakartae;Gakarto;Giacarta;Iacárta;Jacarta;Jakartè;Jayakarta;Jogkarta;Koningin van het Oosten;New York Van Java;Nga-ka-that Su-tu Thit-khi;Sunda Kelapa;Sundapura;Tzakarta;Xacarta;Xhakarta;Yajgyadaz;Yakarta;Zhakarta
Ubud|id|-8.51|115.27|mmmmlllllmmm8740+)&%%&-4|Oeboed
Manila|ph|14.60|120.98|mmoppnmlmmmm'&&'/69;84.)|City of Manila;Dakbayan sa Manila;Lungsod ng Maynila;Mainile;Manila City;Manilae;Manilla;Manillah;Manille;Manilo;Manyl;Maynila;Menila
Delhi|in|28.65|77.23|cgmsuuqppoke%%&%&(--(%%%|Daehli;Déhli;Delchi;Delhio;Delí;Delis;Delkhi;Dellium;Dilhi;Dillī;Dähli;Faritani Delhi;Old Delhi;Sahdzahanabad;Stare Deli
Mumbai|in|19.07|72.88|mnpppollmppn#####3<;2(%#|Asumumbay;Bombai;Bombaim;Bombaj;Bombay;Bombaya;Bombej;Bombėjus;Bůmbaj;Dakbayan sa Bombay;Lungsod ng Mumbai;Moembaai;Mumbaj;Mumbaja;Mumbajo;Mumbajus;Mumbay;Numbai;Vomvai
Jaipur|in|26.92|75.79|ehntwvqoppkg%%%%&'--(%##|Caypur;Džaipur;Džaipuras;Džajpur;Džajpura;Dzhajpur;Dzsaipur;Gajpuro;Iaipura;Jainagar;Jaipur City;Jayapur;Jaypur;Jeypore;Tzaipour;Zhajpur
Agra|in|27.18|78.02|dhnuxvqopplf%%%%&(..)%%#|Agra - agara;Agro;Aqra;Lungsod ng Agra
Varanasi|in|25.32|83.01|fjpuwvqopolh%%%#%(//+&##|Banāras;Banares;Benarés;Kashi;Kāsi;Varanasio;Varanasis;Varanassi;Waranasi
Kochi|in|9.94|76.26|nooonlkklmmn%&&+.::731,'|British Cochin;Cochim;Cochín;Ernakulam;Fort Cochin;Kochin;Koczin;Kuchi Bandar
Kathmandu|np|27.70|85.32|_agjkkjjjhea&&&&+.32.&%%|Catmandu;Catmandum;Kantipur;Kantipura;Katemandu;Kathmandau;Kathmandou;Katmandó;Katmandoe;Katmandou;Katmandū;Katmanduo;Katmantou;Khatmandu
Kandy|lk|7.29|80.63|ijllkjiijjih+**0.0001451|Kandi;Kandis;Mahanurora;Mahanuvara;Mahanuwara
Samarkand|uz|39.65|66.96|SV[djoqpkdZU-//-+&%#%(,,|Samarcanda;Samarcande;Samarkan;Samarkanda;Samarkandas;Samarkando;Samarqand;Semerkant;Semerqend
Bukhara|uz|39.77|64.43|SV^gmrtrmeZT***)'%###&(*|Alt-Buchara;Bochara;Bokhara;Bouchara;Boukhara;Bucara;Buchara;Buhar;Buhāra;Buĥaro;Buhhaara;Bujará;Bukar;Bukhaara;Bukhar;Bukhoro;Buxara;Buxoro;Staraya Bukhara
Almaty|kz|43.25|76.91|JLT]chkje[RL+-/00.,*)+--|Alma-Ata;Almaato;Almata;Almatî;Almatõ;Almatı;Ałmaty;Vernyj;Vernyy;Virnij;Werny
Isfahan|ir|32.65|51.67|VY_flrtsoh^X*),+)%%##&))|Aspadana;Dakbayan sa Esfahān;Eşfahān;Esfahano;Eşfehān;Espahān;Gabai;Isbahan;Isfachan;Isfahāna;Isfahanas;Isfahanum;Isfahon;Isfakhan;Îsfehan;Ispahan;Iszfahán;Kota Isfahan;Spahan;Yahūdīya;Yspyhan
Jerusalem|il|31.77|35.22|[^bgkmoonke_..*&%####&(,|Aelia Capitolina;Al-Quds;Al-Kuds;Al-Qudis;Al-Qudıs;Ariel;Baitul Maqdis;Baitulmuqaddis;Bajtul Makudis;Bayt al-Maqdis;Bayt al-Muqaddas;Cherusalem;City of David;Colonia Aelia Capitolina;Djeruzalem;El Kuds;El Quds esh Sherif;Erusagem;Erusalim;Geruesalem;Gerüsalem;Gerusalemme;Gierusalemme;Girusalemmi;Herusale;Herusalem;Hierosolyma;Hierousalēm;Hierusalem;Hiruharama;IJerusalem;Ià-lô-sák-lēng;Ia-lo-sat-leng;Iarúsailéim;Iebous;Iebus;Ierosolyma;Ierousalem;Ierousalimu;Ierusalem;Ierusalema;Ierusalim;Ir David;Ir Ha-Qdoosha;Ir Ha-Qodesh;Iýerusalim;Jarusalen;Jeriwsalem;Jerozalė;Jerozolëma;Jerozolima;Jerusalemi;Jerusalemo;Jerusalemu;Jerusalén;Jerusalim;Jeruusalemm;Jeruzalė;Jeruzalém;Jeruzaleme;Jeruzalim;Jeruzsálem;Jorsala;Jórsalaborg;Jórsalir;Kouds;Kudues;Kudüs;Moria;Morias;Orcalim;Orşelîm;Quddus;Qudus;Queds;Qüds;Sion;Solyma;Urşelim;Urshalim;Urušalim;Xerusalén;Yâ-lu-sat-lâng;Yérusalem;Yerusalémi;Yerusalemu;Yerushalayim;Yirushalāyim;Zion
Tel Aviv|il|32.08|34.78|^_cgjlnnmkfb0/*&%####').|Lungsod ng Tel Aviv-Yafo;Tel Avėvs;Tel Aviv Yaffo;Tel Aviv-Yafo;Tel Aviv-Jaffa;Tel Aviv-Jafo;Tel Avivas;Tel Awiw;Tel Eviv;Tel-Avivo;Tel-Əviv;Telaviva;Telavivum;Tell Abīb;Tell Afif
Amman|jo|31.96|35.95|gfgfgijjihgg22.(%####',0|Amán;Amanas;Amani;Amano;Amans;Ammāna;Ammon;Rabbah;Rabbath Ammon
Beirut|lb|33.89|35.50|VW[afjlljf^X31-*(%###)+1|Baeyrut;Bairut;Bäyrut;Béiriút;Beiroet;Beirot;Beirots;Beiroūt;Beirūta;Beirutas;Beirute;Bejrút;Bejruti;Bejruto;Bêrût;Berytos;Berytus;Bewout;Beyrouth;Beyrut;Birut
Dubai|ae|25.08|55.31|ghkpuwxxvrmi&'(%#######&|Dabei;Dibai;Dibay;Doubayi;Dubae;Dubai City;Dubai emiraat;Dubaija;Dubaj;Dubajo;Dubajus;Dubay;Dubayy;Dúbæ;Fort Dabei;Ntoumpai
Abu Dhabi|ae|24.45|54.40|fhkpuwxxvrmh%''%#######&|A-pu-that-pi;AEbu Saby;Aboe Dhabi;Abou Dabi;Abū Dabī;Abu Dabis;Abû Daby;Abú Daibí;Abu Dhabi Island and Internal Islands City;Abu Dhabi emiraat;Abú Zabí;Abu Zaby;Abu Zabye;Abu Zabyo;Abu-Dabi khot;Abu-Dabio;Abu-Dzabi;Ampou Ntampi;Ebu Dabi;Ebu Dhabi;Äbu Saby
Sydney|au|-33.87|151.21|jihec__adfgi/11.-0--..10|Sanctus Dionysius;Sėdniejos;Sek-na;Sidnef;Sidnei;Sidnej;Sidneja;Sidnejo;Sidnėjus;Sîdney;Sidni;Sit-nì;Sydneium;Sydney City
Melbourne|au|-37.81|144.96|hhfb^ZY[^adg..,,,..,-/.,|Greater Melbourne;Melben;Melborns;Melbourne City;Melbournum;Melburn;Melburna;Melburnas;Melburno;Melpurn;Melvourni
Brisbane|au|-27.47|153.03|kkjheccdfhij033/..+)+-/0|Brėsbens;Brisbane City;Brisbano;Brisbehn;Brisben;Brisbena;Brisbenas;Brisbin;Brismpein;Brizbejn;Brysben;Pu-li-su-pan
Perth|au|-31.95|115.86|mnkhdb_abehk')*+/021/,((|Peairt;Pert;Pērta;Pertas;Perth City;Perthia;Perto;Perþ;Pirth;Purt
Cairns|au|-16.92|145.77|mlljigghjklm44/-++*(()*/|Cùirn;Kehrns;Kens;Kenz;Kerns;Kērnsa;Kernsas
Auckland|nz|-36.85|174.76|efdb_][[]_ad.-0366776310|Aucland;Aucopolis;Aŭklando;Awklanda;Oklan;Okland;Oklandas;Oklant;Oklend;Oklenda;Tāmaki-makau-rau
Wellington|nz|-41.29|174.78|cca^ZXWXY[]a-.0037564411|Hiê-lìng-dóng;Ouellinkton;Te Whanga-nui-a-Tara;Ueligitone;Uelingtun;Velingtan;Velington;Velingtona;Velingtonas;Velingtono;Vellington;Vellingtonia;Vellinqton;Welintòn;Wellinton;Weolingtūn;Whanga-nui-a-Tara
Queenstown|nz|-45.03|168.66|aa]XTQQSVXZ^0.0021101311|Distretto di Queenstown;Kvinstaun;Queenstown på New Zealand
New York City|us|40.71|-74.01|PQV^dilkgaXS/.0///..--.0|Bandar Raya New York;The Big Apple;Cathair Nua-Eabhrac;City of New York;Eabhraig Nuadh;Efrog Newydd;Evrek Nowydh;Ga-no-no;Kanono;Kota New York;Lungsod ng New York;Nea Yorke;Nei Yarrick Schtadt;Neu Amsterdam;Neu Jorck;New Amsterdam;New Orange;New Yorc;New York;New York Stad;New York-borg;New York kenti;New Yorke;New Yorku;Niujorkas;Nju Jork;Njujork;Nouvelle Yorck;Nouvieau York;Nov-Jorko;Nova Amsterda;Nova Iorque;Nòva York;Novjorko;Novum Eboracum;Nowy Jork;Nua-Eabhrac;Nueva York;Nujorka;Nuova York;Nýja Jórvík;Nyu York Shehiri;Thanh pho New York;York Berri
San Francisco|us|37.77|-122.42|Z]^_bdeffd_Z-..*(%##%'+.|Franciscopolis;Kapalakiko;Khiu-kîm-sân;Lungsod ng San Francisco;New Albion;San Franciscu;San-Francisko;San Fransisco;San Fransiskas;San-Fransisko;San Frantzisko;San Phransisko;San-Francyska;Sanfrancisko;São Francisco;Yerba Buena
Los Angeles|us|34.05|-118.24|^^aceimmkgb]***'%###%&')|Angelopolis;Ciudad De los Angelos;Cuidad De Los Angelos;El Pueblo de Nuestra Senora La Reina de Los Angeles de Porcivncula;El Pueblo de Nuestra Señora de los Ángeles de Porciúncula;El Pueblo del Rio de Nuestra Senora;L.A.;La Reina de Los Angeles de Porciuncula;Lok-chham-ki;Los Andželas;Los-Andzeles;Los-Andzheles;Los Andzhelis;Los-Anjeles;Los Antzeles;Los Anxheles;Los Anxhelos;Los Anzeles;Los-Anzheles;Los-Anceles;Los-Andzhehles;Los-Anĝeleso;Los-Anzheles shaary;Losandželosa;Lungsod ng Los Angeles;Luos Andžels;Os Ánxeles;Pueblo De Los Angeles;Pueblo Los Angelos
Las Vegas|us|36.17|-115.14|Y]afkrutoh_Y(('&%%''&&&'|Campi;Las Vegas Mission;Las Vegas Ranch;Las Vegasas;Las Venkas;Las-Veqas;Lasvegasa;Lasvegaso;Los Vegas;Lungsod ng Las Vegas;McWilliamstown;Old Town;Piigisi;Ragtown;Vegas;Westside
Chicago|us|41.85|-87.65|LNU[cikjf^UO0-011.-.-.//|Cekaga;Chi-kâ-kô;Chicagu;Chikago;Chykaga;Cikaga;Çikago;Çikaqo;E-Chicago;Kikako;Shikago;Sicagum;Sikago;Windy City;Tsikago
Boston|us|42.36|-71.06|NPT[chkjf_WQ/.0000..-..1|Baston;Bostan;Bostona;Bostonas;Bostone;Bostonia;Bostono;Bostons;Bostún;Mushauwomuk;Old Boston;Po-su-tun;Pokekona;Shawmut;Shawmutt;Shawnnut;Totant;Tramount;Tremont;Trimountain;Trimountaine;Vostoni;Wastok
New Orleans|us|29.95|-90.08|^adhknoomida/,,++021-++-|Bagong Orleans;The Big Easy;Cene Orlean;Crescent City;La Nouvelle-Orléans;NOLA;Naujasis Orleanas;Nawlins;Nea Orleani;Neu Orleans;Neuva Orleans;Nieuw Orleans;Nju Orleans;Nju Orliuns;Nog Orlean;Nor Orlean;Nouvelle Orleans;Nov-Orleano;Nov-Orleans;Nova Aurelia;Nova Orleães;Nòva Orleans;Novij Orlean;Novy Arlean;Novyj Orlean;Nowy Orlean;Nowy Uorlean;Nueva Orleans;Nuoba Orleanes;Nuorleana;Nyu-Orlean;Orleans Parish;U Orlean;Uz Orlean;Yancuic Orleans;Yéngi Orléan
Miami|us|25.77|-80.19|ghijlmnnnlig++*+/54863,,|Maiami;Majami;Majamis;Mayami;Miamia;Miamo
Seattle|us|47.61|-122.33|TVXZ_cffc[WT6352.,(),266|Séatl;Seatlo;Seattlum;Siatl;Siatul;Siehtl;Sietl;Sietla;Sietlas;Sijetl;Siyaatil
Honolulu|us|21.31|-157.86|hhhikklmllji,-.-++,*,-..|Anorourou;The Big Pineapple;Chonoloulou;Gana-Rura;Gana-ruru;Ganalulu;Ganaruro;Ganaruru;Gonolulu;Hana-Rura;Hana-ruru;Honoloulou;Honolulo;Honoruru;Khonolulu;Thàn-hiông-sân
Toronto|ca|43.65|-79.38|KLPW_ehgcZSN0..//.--.0/0|Taronta;Torontas;Torontu;Torontum
Vancouver|ca|49.25|-123.12|QSUX]_dd_XTQ8463/.*+-588|Fankûver;Vancôver;Vancuverium;Vangúve;Vankuver;Vankūvera;Vankuveris;Vankuvero;Vankuvur;Venkûver;Wankuwér
Montreal|ca|45.51|-73.59|FINWafihcYQJ1///000//101|Lungsod ng Montréal;Monreal;Monreāla;Monrealis;Monreyal;Mons Regius;Mont-real;Montreal - Montreal;Montreal City;Montreali;Montrealo
Quebec City|ca|46.81|-71.21|EGMT^egfaWPI300022211214|Québec;Altepetl Quebec;Bandaraya Quebec;Cathair Québec;Ciutat de Quebec;Jiji la Quebec;Kébéc Vile;Kebek;Kebeko;Kebeku;Kebekurbo;Kempek;Kévek táva;Kota Quebec;Kuehbehk;Kvebek;Kvebeka;Kvebekas;Kwébék;Kwébék Shehiri;Lungsod ng Québec;Quebec Ceety;Quebec Hiria;Quebec llaqta;Québec-chhī;Quebec-su;Québecborg;Quebecceaster;Quebecstad;Quebecum urbs;Siudad ti Quebec;Tchubec;Thanh pho Quebec;Vila de Quebèc;Ville de Québec
Mexico City|mx|19.43|-99.13|bdfggeddcccb&%&*/5::7/(&|Cdmx;Cidade de México;Cidade do México;Cità dû Mèssicu;Città del Messico;Ciudad Mexico;Ciudad de Méjico;Ciudad de México;Ciutat de Mèxic;Grad Mexico;Lungsod ng México;Mehiko;Mekhiko;Meksikas;Meksiko;Meksiko Siti;Meksikurbo;Meksyk;Mexico D.F.;Mexico DF;México Distrito Federal;Mexico by;Mexico-stad;Mexicopolis;Mexiko;Mexiko Hiria;Mexiko-Stadt;Mexíkóborg;Nkoyo;Pole tou Mexikou;Valle de México
Cancún|mx|21.17|-86.85|jkmnnnoonmkj*(''+0/122+*|Ciudad Cancún;Kankun;Kankuna;Kankunas
Oaxaca|mx|17.06|-96.73|ehijigfgefee%%&(-1001+'&|Byen Oaxaca;Guaxaca;Huaxyacac Juárez;Lungsod ng Oaxaca;Ndua;Oachaka;Oachaka nte Chouares;Oahaka;Oakhaka;Oakhaka-de-Khuares;Oakhakae-de-Khuares;Oaksaka de Khuarez;Oaxaca City;Oaxaca by;Oaxaca de Juárez;Oaxaka de Juárez;Oaxaka de Xuares
Havana|cu|23.13|-82.38|hijlmnnnnlji*+))-1.012-+|A Habana;Abana;Gavana;Gavanae;Gavane;Habana;Hafana;Hahvaxnaz;Havan;Havanna;Havano;Hawana;Khavana;LAvan-a;LAvana;LAvann-a;LHabana;LHavana;La Ahuana;La Avàn;La Habana;La Havana;La Havane
Cartagena|co|10.40|-75.49|ooppoooonnnn###'..-013/'|Caratagena de Indias;Cartagena das Índias;Cartagena de Indias;Cartaxena de Indias;Carthagène;Carthagène des Indes;Kartachena;Kartageno;Kartakhena;Kartakhena de Indijas
Bogotá|co|4.61|-74.08|bbbbbaaabaaa-/4575334761|Bagata;Bogot;Bogoto;Boqota;Buoguota;Mponkota;Santa-Fe-de-Bogota;Santafé de Bogotá;Wukuta
Medellín|co|6.25|-75.57|ghhhgghggggg0157<6469;:4|Medegin;Medelim;Medelin;Medeljina;Medeljinas;Medeljino
Cusco|pe|-13.53|-71.97|]]^_^^^^____6=3-(&&'*-,2|Ciudad del Cuzco;Cosco;Cuschum;Cuscu;Cuzco;Kousko;Kuska;Kuskas;Kusko;Qusqu
Lima|pe|-12.04|-77.03|ijigdbaaacdg%%%%%%%%%#%%|Limae;Limaq;Lime;Lìmma;Limo;Líoma;Lungsod ng Lima
Quito|ec|-0.23|-78.52|eddeedeeeddd89;;;2.,.245|Kitas;Kito;Kitu;Kuito;Quitu;Quitum;San Francisco de Quito
La Paz|bo|-16.50|-68.15|[[[][ZZZ[]^]741*&%&'*,,2|A Paz;Chukiyawu;Chuqi Yapu;Chuqiyapu;Ciudad La Paz;La-Pas;La Pasas;La-Pas shaary;La-Pazo;Lapasa;Nuestra Señora de La Paz
Santiago|cl|-33.46|-70.65|hgea[YYZ]adg'))(((''('&&|Ciles Santjagas;CiudadSantiago;Sanctiacobi;Santiago de Chile;Santiago de Xile;Santiago del Cile;Santiago do Chile;Santiago du Chili;Santianko;Santjago;Santjago de Chile;Santjago de Chili;Stgo.
Buenos Aires|ar|-34.61|-58.38|kjhda][^adgj,,,,+*+++.--|Baires;Bonaero;Bonaëropolis;Bos Aires;Bouenos Aires;Bouonézâr;Buehnas-Ajrehs;Buehnos-Ajres;Buehnos-Ajres osh;Buenos-Ajres;Buenos Ares;Buénos Ayrés;Buenosairesa;Bwènozè;Ciudad Autónoma de Buenos Aires;Ciudad de La Santísima Trinidad y Puerto de Santa María del Buen Ayre;Lungsod ng Buenos Aires;Santa María del Buen Ayre
Ushuaia|ar|-54.81|-68.32|YXWURPOQSUWX0/-//,,*++./|Ousouaia;Owsuaya;Ushuaja;Ušuaja;Uşuaya;Ušvaja
Rio de Janeiro|br|-22.91|-43.18|mmlkhhghijjl83520,,,/489|Ciutat de Rio de Janeiro;Rio d Janeiro;Rio de Janeiru;Rio de Janêro;Rio-de-Janeyro;Rio de Žaneiras;Rio dė Žaneiros;Rio-de-Žaneýro;Rio de Zhaneiro;Rio-de-Zhanejro;Rio nte Tzaneiro;Rio-de-Ĵanejro;Rio-de-Žaneiro;Rio-de-Zanejro;Riodežaneiro;Riu de Janeiro;Riu de Janeiru;Riviéthe dé Janvyi;Rya-deh-Zhanehjra;São Sebastião do Rio de Janeiro;Urbs Fluminensis
São Paulo|br|-23.55|-46.64|jjiheddefghi>:811//.267:|Sampa;San Paolo;San Pàul ëd Brasil;San Paulas;San-Paŭlo;San-Paulu;San Paulu dû Brasili;San Pauluw;San Pawlo;San Polo del Braxil;San Poulo;San Poło del Braxil;Sanpaulu;São Paolo;São Paulo capital;Saun Paulu;Sawo Pålo;Urbs Paulistana
Salvador|br|-12.98|-38.49|nnnlkjiijllm2348:<=96020|Bahia;Baía;Cidade do São Salvador da Bahia de Todos os Santos;Salvador da Bahia;Salvador de Bahía;Salvador de Bahio;Salvadora;Salvadoras;Salvadoro;Sao Salvador;Soteropolis
Texel|nl~Island|53.05|4.80|RRUY]acc_ZVS833/10234788
Vlieland|nl~Island|53.30|5.07|RRUY^add_ZVS823/11334778
Terschelling|nl~Island|53.36|5.21|RRUY^add_ZVS823/11334778
Ameland|nl~Island|53.44|5.64|RRUY^add_ZVS923/11444779
Sylt|de~Island|54.91|8.30|PQTY^bdd_YTQ822/11333757
Rügen|de~Island|54.42|13.43|OPSX^bdd_YTP422/00211324
Borkum|de~Island|53.58|6.69|QRUZ_cdeaZUR844132544779
Norderney|de~Island|53.71|7.16|QRUZ_ceeaZUR844122544769
Heligoland|de~Island|54.18|7.89|QRUZ_ceeaZUR733022544768|Helgoland
Usedom|de~Island|53.95|14.17|NPT[adggaZTP523.00201324
Black Forest|de~Region|48.00|7.85|OQV[_dffaZTP323253331335|Schwarzwald
Bavarian Alps|de~Mountains|47.49|11.10|LLPTX]__YUOL424467874335
Bornholm|dk~Island|55.10|14.71|OOQV[_cc^XTP633/01212446
Gotland|se~Island|57.64|18.30|ONQUZ_cc^WSP641..//00478
Öland|se~Island|56.88|16.66|OORW[add^XSP531.-//00356
Saaremaa|ee~Island|58.25|22.49|MLOTY^cc]WRO620..0/12568
Hiiumaa|ee~Island|59.00|22.75|MLNTY^cb]VRO620..//11557
Curonian Spit|lt~Peninsula|55.31|21.00|LMQX^bee_WRN631./0101345|Kuršių nerija;Neringa
Masurian Lakes|pl~Region|54.04|21.76|KKRZadff_XQL532/01201234|Masuria
Tatra Mountains|pl~Mountains|49.30|19.95|JLPW[_cc]VPK433143511225|Tatry
Lofoten|no~Islands|68.23|14.57|MLMPTW[[WRON>;<:8546:=<>
Lapland|fi~Region|66.50|25.69|EEJPW_b_XPJG:9512333368;|Lappi;Lapin
Isle of Wight|gb-eng~Island|50.70|-1.29|TUWZ^bdda[XU41/..-,..233
Isles of Scilly|gb-eng~Islands|49.91|-6.31|VUVX[^aa^ZXV;654212247;:|Scilly
Cornwall|gb-eng~Region|50.27|-5.05|UUWY[_ab_[XV:54210123799
Lake District|gb-eng~Region|54.60|-3.13|RSUX[^aa]YUS854222344788
Skye|gb-sct~Island|57.41|-6.19|RSTWZ[^]ZXUS=::756989==>|Isle of Skye
Orkney|gb-sct~Islands|58.98|-2.96|SSTVXZ]]ZXUS=99534556;<<
Shetland|gb-sct~Islands|60.15|-1.14|RRSUWY[[YVTR?<;743557==>
Outer Hebrides|gb-sct~Islands|58.21|-6.39|SSTVYZ]]ZXUS=::755768===
Scottish Highlands|gb-sct~Region|57.48|-4.22|PQSVY[^^ZVSQ977544555:::|Highlands
Anglesey|gb-wls~Island|53.31|-4.63|TUVX[^aa^ZWU854211122799
Ring of Kerry|ie~Coast|52.06|-9.51|UUWX[^__^ZWU=98675898;=<|Kerry
Ardennes|be~Region|50.18|5.58|PRVZ_ceeaZTS964343554879|Ardennen
Corsica|fr~Island|41.92|8.74|YXZ^bfijfb]Y//.0-)'(,032|Corse
Île de Ré|fr~Island|46.20|-1.37|VWZ^begge_YV52222///0366
Provence|fr~Region|43.53|5.45|UVZ^dhkjfaYV.,-..*))-//-
Brittany|fr~Region|48.00|-4.10|VWY[^bddb^YW:745322328;:|Bretagne
Normandy|fr~Region|49.19|-0.36|UUX[_ceec]XU53211///0365|Normandie
Loire Valley|fr~Region|47.39|0.70|TUY]bfhhd^WT522230///255|Loire
Sicily|it~Island|38.12|13.36|YY[_dhklhd_Z0..-+'&&+-00|Sicilia
Sardinia|it~Island|39.23|9.12|YY]_dilmie_Z10/0,)&'-/33|Sardegna
Capri|it~Island|40.55|14.24|YY]aeilmhd^Z3023.,))./32
Ischia|it~Island|40.74|13.95|YY]aeilmhd^Z3023.,))./32
Elba|it~Island|42.81|10.31|YY[_chkkgc^Y0..1.+()-032
Aeolian Islands|it~Islands|38.47|14.95|YY[_dillhd_Z0---+(&&+-0/|Lipari
Tuscany|it~Region|43.78|11.25|UWZ_eillgbZV/-.10-*+.131|Toscana
Cinque Terre|it~Coast|44.15|9.65|STX[aehhd^XT/..10-+,/130
Amalfi Coast|it~Coast|40.63|14.60|WWZ^dhkkgb[X3012.,))-.22|Amalfi;Positano
Lake Garda|it~Lake|45.47|10.54|RU[afjllgaXS-,,-/.+---0.|Garda;Lago di Garda
Lake Como|it~Lake|45.81|9.08|RSX]cgiid]VR/./141010220|Como;Lago di Como
Dolomites|it~Mountains|46.54|12.14|JKNRVZ]]XTNK213566763233|Dolomiti
Puglia|it~Region|41.12|16.87|XY[aejllhc^Y/...,*((,-./|Apulia
Mallorca|es~Island|39.57|2.65|YY[_chklhd^Z310/-)()-/23|Majorca
Menorca|es~Island|39.89|4.27|ZZ]_diklie_[42/0-)'(.033|Minorca
Ibiza|es~Island|38.91|1.43|]]_beilmjfb^2/0.,('(+-/1|Eivissa
Formentera|es~Island|38.71|1.43|]]_beilmjfb^2/0.,('(+-/1
Andalusia|es~Region|37.38|-5.97|]_ceinrrmhb^10//+'%&*/01|Andalucia;Andalucía
Tenerife|ic~Island|28.47|-16.25|^^aaceghgeb_***)'%%&'+++
Gran Canaria|ic~Island|28.10|-15.42|bbcdegiiigec(''&%###%'((
Lanzarote|ic~Island|28.96|-13.55|bbdefhijihec(''&%###%&''
Fuerteventura|ic~Island|28.50|-13.86|bbdefhijihec(''&%###%&''
La Palma|ic~Island|28.68|-17.76|]]^_adffeda^+**)'%%&'+++
Algarve|pt~Coast|37.02|-7.93|[]abfilmiea]-.,.*&%%(..0
São Miguel|pt-20~Island|37.74|-25.67|^]^_adfgfda^745433//3659
Crete|gr~Island|35.33|25.14|YZ[_dhjjgd_[0/,*(&%%&),1|Kreta;Kriti
Santorini|gr~Island|36.42|25.43|Z[]aejkkhea]0.,)'%#%%(-0|Thira;Thera
Mykonos|gr~Island|37.45|25.33|ZZ]aeijjgd_[/-,*(%%%&(,/
Rhodes|gr~Island|36.44|28.22|[[^bgknnkgb]2/-+(&'''*,1|Rodos
Corfu|gr~Island|39.62|19.92|XY[afjmnid^Y2011.*((-.32|Korfu;Kerkyra
Zakynthos|gr~Island|37.78|20.90|ZZ]afkmnie_[10/-,&%&),12|Zante
Kos|gr~Island|36.89|27.29|Z[^bglookgb]2/-+)')*)),2
Naxos|gr~Island|37.11|25.38|ZZ]aeijjgd_[/-,*(%%%&(,/
Kefalonia|gr~Island|38.18|20.49|YZ]afjmnie_Z10/.,'&&*-12|Cephalonia
Lesbos|gr~Island|39.11|26.56|WX[bglnnjd^Y0..-*))+)*-0|Lesvos
Hvar|hr~Island|43.17|16.44|XY[aejmmhc^Y1/01//,,.011
Korčula|hr~Island|42.96|17.14|VWZ_eillgb[W1/01/.,+./10
Brač|hr~Island|43.38|16.55|VWZ_dillgb]W1//1//-,./21
Krk|hr~Island|45.03|14.58|QRVZaehgb[VR101443112343
Istria|hr~Peninsula|44.87|13.85|WW[_eillgb[W/..110..0121|Istra
Gozo|mt~Island|36.04|14.24|]]^bfjmmjgc^0.,*'%#%(-/1
Cappadocia|tr~Region|38.62|34.71|PRW]cgkkgaXR1/010,')(+,0|Kapadokya
Transylvania|ro~Region|46.77|23.60|NQW^dghid]TO1010321-../1|Transilvania
Danube Delta|ro~Wetlands|45.18|28.81|OQV]eikkf^WQ-,-+--+)*++-
Djerba|tn~Island|33.88|10.86|^_cfjmpqnje_((''&%##&'((
Lamu|ke~Island|-2.27|40.90|nnonlkjkklnn((+/310-++.,
Nosy Be|mg~Island|-13.40|48.27|mmnnmlklmmnm9761*+*)+-06
Socotra|ye~Island|12.65|54.02|jklnonkklmmk&&&&')11(&&&|Soqotra
Bali|id~Island|-8.65|115.22|mmmmlllllmmm8740+)&%%&-4
Lombok|id~Island|-8.58|116.12|lmmmmmmmmnmm9852+)'%%'/6
Komodo|id~Island|-8.50|119.89|mmmnmmmmnoom:740+(&%%'07|Flores
Langkawi|my~Island|6.33|99.84|opqponnnmmnn)).363479:7/
Sabah|my~Region|5.97|116.07|ijkkkkjkjjjj83247789:==<|Borneo
Koh Samui|th~Island|9.54|99.94|lmoppooonmll/(),43556885|Ko Samui
Koh Phangan|th~Island|9.76|100.03||Ko Pha Ngan
Phú Quốc|vn~Island|10.22|103.97|mmoponnnmmmm+)*-2667870-
Palawan|ph~Island|9.74|118.74|mmnonmmmmmml)&')0466562.
Bohol|ph~Island|9.66|123.85|lmnoonnnnnnm1.-+-3323554
Siargao|ph~Island|9.76|126.05|klmnoonnnnml=9:5334138:=
Okinawa|jp~Island|26.21|127.68|bbdfilnnmjgd:886887:::8:
Hokkaido|jp~Island|43.07|141.35|JKOV]bfgd[SL?=<6645769=@
Jeju|kr~Island|33.51|126.52|UVY_dgklhd^W0....011/+-/|Jeju Island
Hainan|cn~Island|18.25|109.51|ghjlmnmmmljg+***/12440,,
Goa|in~Region|15.50|73.83|nnooomkklnoo###%(:>=2+&#
Andaman Islands|in~Islands|11.67|92.75|lmnonlllllml&%%(266663.*|Andaman
Kerala|in~Region|8.49|76.95|ooppomllmmmn%&&*,42/-/.(
Tasmania|au~Island|-42.88|147.33|dca^YWWXZ]_b131014433520
Kangaroo Island|au~Island|-35.66|137.64|gfeb_[[[^ace+++),---,-+*
Maui|us~Island|20.89|-156.47|ffffghiiiigg/021../..021
Hawaii Big Island|us~Island|19.73|-155.09|dccdefffgfed249:9:;:9:87|Big Island
Kauai|us~Island|21.98|-159.37|ggghijkkkjih/03223623552
Florida Keys|us~Islands|24.56|-81.78|fgijlmnnnlig+*)),0144/++
Martha's Vineyard|us~Island|41.39|-70.51|PPTY_eihe^XS0.0/00..-..1
Vancouver Island|ca~Island|48.44|-123.35|TTVY^addbZVS7352.,(),377
Prince Edward Island|ca~Island|46.23|-63.13|JJMSZbffaYSM310110../336
Newfoundland|ca~Island|47.56|-52.71|LKMRW]cc^WSO644220012657
Cozumel|mx~Island|20.50|-86.94|jlmnonoonmkk+)'(+0/122,+
Roatán|hn~Island|16.32|-86.54
Galápagos Islands|ec~Islands|-0.74|-90.31|kmnmkjhhghhj42-.,2545220|Galapagos
Easter Island|cl~Island|-27.15|-109.42|ghgfdbaaabdf(&##%&))'#&&|Rapa Nui
Patagonia|ar~Region|-50.34|-72.28|__[XTQPRVY[^((*,+*+**)()
High Tatras|sk~Mountains|49.14|20.24|KMRX]bdd^XQL322143401123|Vysoké Tatry;Tatry Wysokie;Hohe Tatra;Slovak Tatras
Chongqing|cn|29.56|106.56|VY_ehkooic]W0/13550/2541
Guangzhou|cn|23.12|113.25|_adhlmnnmkgb-.3258440**+
Shenzhen|cn|22.55|114.07|abdhkmnnmjgc*,//37551*))
Kinshasa|cd|-4.33|15.31|llmmljjjllkk..13/%#%(/43
Lagos|ng|6.45|3.39|nooomlkjklnn&'+-142021+%
Tianjin|cn|39.14|117.18|NRYcilmmibWP&&&))-0.+*)&
Wuhan|cn|30.58|114.27|TW]dilooke^W0/2210/--./.
Lahore|pk|31.56|74.35|bejqvvrqqojd)**+*,00,'&'
Hangzhou|cn|30.29|120.16|TW[dhkonje^W325434120012
Karachi|pk|24.86|67.01|iknqrrpnoqnj#%###%'&%##%
Dhaka|bd|23.71|90.41|hkoponnnnnli%%'+/2330*%#
Harbin|cn|45.75|126.65|@EOZchjhcXLB*)**/121.+*+
Dongguan|cn|23.02|113.75|_adhkmnnmkgb,.2248450***
Hefei|cn|31.86|117.28|SV[dhknnje]V-.00//1/-,--
Weifang|cn|36.71|119.10|ORYbhlmlhcYQ()(++.32-,,)
Nanjing|cn|32.06|118.78|SV[chknnjd]U-.////11.---
Shenyang|cn|41.79|123.43|HLT^fjlkg^SJ&&(),/0.*+)'
Foshan|cn|23.03|113.13|_adhlmnnmkgb-.3258440**+
Bengaluru|in|12.97|77.59|jmpqpmkkkkji#%%(+)++--)&
Jinan|cn|36.67|117.00|PT[djnnmicYR&('**,10+*)'
Dalian|cn|38.91|121.60|LNT[cgijg_VO''(*+.2/+**(
Hong Kong, Hong Kong|hk|22.28|114.17|abdgklmmljfb)+-.17551)((
Baghdad|iq|33.34|44.40|^bgmty{{wpf_*)((%####%')
Wuzhong|cn|37.99|106.20|LQXbfjlje^TM&&'()*-,,)'%
Qingdao|cn|36.06|120.38|OQW]dgjkhbYQ)))+,-21,++*
Tehran|ir|35.69|51.42|RTZbhnqpldYS--00-''&&*+,
Yantai|cn|37.48|121.44|NPV]dhjjgaXP))(+,.21+++*
Hyderabad|in|17.38|78.46|knrtupmlmmkj##%&',/0-*%#
Suzhou|cn|31.30|120.60|TVZbgjnmie^V103223110000
Zhengzhou|cn|34.76|113.65|RV]djnnmidZT&'()**..,*(&
Ahmedabad|in|23.03|72.59|jmrvxupnprol#####(/.)###
Abidjan|ci|5.35|-4.00|mnnnmkjijlmm&(,/480//31*
Nanning|cn|22.82|108.32|^adilnnnmjfa0.203554/--/
Kunming|cn|25.04|102.72|Z^bdffeedb^Z+()+/4762/**
Shijiazhuang|cn|38.04|114.48|OSZdjnnlhbXQ&'')),10,*(&
Changchun|cn|43.88|125.32|CHQ[dijidZNE(')+.121,,*)
Pudong|cn|31.24|121.50|TVZafimmjd^V102224010/00
Singapore, Singapore|sg|1.29|103.85|lmnnnnnmnnml2.2321322499
Dar es Salaam|tz|-6.82|39.27|nonmllklmmnn,)142)))(*-0
Taiyuan|cn|37.87|112.56|MQXagjkie^UN&'(*+.21.+(&
Kano|ng|12.00|8.52|losvuromorpm###%(,12-&##
Peshawar|pk|34.01|71.58|abgmsvtrqnhb)+./,*,.+(((
Zibo|cn|36.79|118.06|ORYbhlmlhbXQ')(++.22-++)
Jeddah|sa|21.49|39.19|kloqsuvvuspm&#%%######&%
Chennai|in|13.09|80.28|lnprutrqqoll%%#%&(+,*..)
Kolkata|in|22.56|88.36|hlprrqononli%&&'*0430*%#
Xiamen|cn|24.48|118.08|^_bfilnnmjfa,/0135/1+)*+
Surat|in|21.20|72.83|mortsqnmorqo#####*30,%%#
Yangzhou|cn|32.40|119.44|SV[chknmid]U..0//011....
Huai'an|cn|33.59|119.02|RTZbgkmmid[T+,,-..21-,,,
Guiyang|cn|26.58|106.72|TV[begiifa[V424477431422
Yangon|mm|16.81|96.16|oqrspmllmnon##%'5@BB=1'%
Bao'an|cn|22.55|113.88|abdhkmnnmkgb+-0038551*)*
Kabul|af|34.53|69.17|QSYafkmmjeZT&',.,&&&&'('
Wuxi|cn|31.57|120.29|SVZbgjnmid^V00111211///0
Giza|eg|30.01|31.21|bcfkorrrpmhc((&%#####%%&
Lanzhou|cn|36.06|103.84|LQV^dgihcZTM'')+-/101,'%
Bamako|ml|12.61|-7.98|osuvurnmnqpo###'*/452*##
Riyadh|sa|24.69|46.72|cejovyzzwqjd('*+'#####%'
Fuzhou|cn|26.06|119.31|YZ^dgjnmjgb[02557703/--/
Ürümqi|cn|43.80|87.60|DHQ^ejlkeZOG)((**)*)'()*
New Taipei City|tw|25.06|121.46|_acgimnnlifb667677352246
Chattogram|bd|22.34|91.83|hjmnommmnmli#%&)-4994-&#
Zaozhuang|cn|34.86|117.55|QTZcilmmicZS(**,,-21-++*
Zhongshan|cn|22.52|113.38|_adhlmnnmkgb,-1148551**+
Shantou|cn|23.35|116.68|_acgjlmmljfb*,-.1411-(()
Faisalabad|pk|31.42|73.09|bejqvwsrrpjd()*+*+..+'&'
Yokohama|jp|35.43|139.65|WWZaegkmjd_Y/06447747621
Ningbo|cn|29.88|121.55|UW[bfinmjf_X325446031001
Ibadan|ng|7.38|3.91|oqqonlkjkmoo%'*.033244(%
Puyang|cn|29.46|119.89|UX]dikpokf_X437555120/02
Ankara|tr|39.92|32.85|ORX^dhllhbXQ0.//0,(((+,/
Shiyan|cn|32.65|110.78|TW]dhlmlgc[U**-.0/1010.*
Hohhot|cn|40.81|111.65|GLT]eijhcZPH'&')+-10-)'&
Tangshan|cn|39.64|118.18|MQXahkllhaVO&&')*.1/++(&
Rawalpindi|pk|33.60|73.05|]^dinqnmmke_+,././45/)((
Lüliang|cn|37.52|111.14|JNU^ehigbZRK''(+,.210+(&
Durban|za|-29.86|31.03|jjjigfeffghi10/,)(().233
Anshan|cn|41.12|122.99|HLT]eikkf^SJ''(*-/10+,*(
Changzhou|cn|31.77|119.95|SVZchjnmid]V0/100112/.//
Pyongyang|kp|39.03|125.75|JNT^eiklgaUL))),.042,,,*
Pune|in|18.52|73.86|lnqsrnjiknmk###%%0771)%%
Datong|cn|40.09|113.29|HMS]dhihcZQI&&')+/30-)'&
Bursa|tr|40.20|29.06|SUX]chjjgbZU4221.+()*./2
Changsha|cn|28.20|112.97|TW[dilooke_X216541..,///
Quezon City|ph|14.65|121.05|jkmnnmllllkj0-,,26998744
Huainan|cn|32.63|117.00|SV[dilnnid]U+,..-.10-+,+
Surabaya|id|-7.25|112.75|nnnnnnnnopon653/**&%%')3
Incheon|kr|37.46|126.71|NQW_eiklhcXQ+**,,-31,+.,
Haikou|cn|20.03|110.35|cdhknoonmkhd+++,03320-++
Caracas|ve|10.49|-66.88|jklllkkkllkk+***/897322.
İzmir|tr|38.41|27.14|WY]bglooke^Y0/..*(+,)*-1
Huizhou|cn|23.11|114.42|_adhkmnnmjfb+-1148550*)*
Yinchuan|cn|38.47|106.27|LQXbgkmjf^UM%%%&((***'%#
Taichung|tw|24.15|120.68|_acfikllkifb555567462234
Kanpur|in|26.47|80.35|fiouxuqopplg%%%%%'..*%#%
Luanda|ao|-8.84|13.23|lmmmkigghikk&'+,&###%&('
Baotou|cn|40.65|109.84|GLT]eikidZQI&&'(*,0.,('&
Linyi|cn|35.06|118.34|PSYbhkllhcYR(*),,-21-++*
Baoding|cn|38.87|115.46|OSZdjnnlibWP%&&)),0/+*(&
Kaohsiung|tw|22.62|120.31|fgilmnnnnmkg221035352002
Brooklyn|us|40.65|-73.95|PRV]chkkgaYS/.0///..---0
Guayaquil|ec|-2.20|-79.89|ooooonmmnnno6983-)(&&'(+
Belo Horizonte|br|-19.92|-43.94|kkjiggghjjij=77/+(()+4;>
Minhang|cn|31.11|121.37|TVZbfinmjd^V102224010000
Bazhong|cn|31.87|106.74|UX]dhjlmgb[V-,/1221/341-
Abuja|ng|9.06|7.50|pqrqnlkjkmoo##%).1344,##
Gazipur|bd|24.00|90.42|hkoponnnnnli%%'+/2330*%#
Wenzhou|cn|28.00|120.67|XY[bfjnmkgb[448678350/13
Bekasi|id|-6.23|106.99|mmnooooooonn434520-+,166
Haiphong|vn|20.86|106.68|bcfjnooonkhe--1/12330-**
Yunfu|cn|22.93|112.04|_adgkmnnmjfb-.1248651**+
Mogadishu|so|2.04|45.34|noppnmllmmnn##%)+0/%)((&
Kumasi|gh|6.69|-1.62|opponlkjkmnn),136864:=1*
Bandung|id|-6.92|107.61|kklllllmmmll656520-+,078
Gujranwala|pk|32.16|74.19|adipuvrppoic)*++*-11,'&'
Medan|id|3.58|98.67|nnooonnnnnnn0+-/0-.22564
Lucknow|in|26.84|80.92|ehotwuqopolf%%%#%(..+%#%
Xining|cn|36.63|101.76|JNSY]acc]VPK'(*+02422,'&
Ouagadougou|bf|12.37|-1.53|oruvtqnmnrsp##%'*-04.)##
Nagpur|in|21.15|79.08|jnswytnmnomj%%&%%-31-'%#
Fortaleza|br|-3.72|-38.54|mmllllllmnmn<<??=83-*,-0
Cali|co|3.43|-76.52|iiiiiiijihhh114561./2775
Daegu|kr|35.87|128.60|QTYafiklhcZS)*+-,.20.)*)
Algiers|dz|36.73|3.09|]]acgknokgb^//.-,&%&*+/.
Nanchang|cn|28.68|115.85|UX]eilpolf_X0/5422.-**,-
Nagoya|jp|35.18|136.91|UVZbfimoke^W655226756326
Queens|us|40.68|-73.84|PRV]chkkgaYS/.0///..---0
Houston|us|29.76|-95.36|^adhknopmid_/,-*+,,--,,-
Mashhad|ir|36.30|59.61|TV[cioqoke[U,.1.,&%#%')*
Shaoxing|cn|30.00|120.58|UW[chkpoke_X325435020012
Nantong|cn|32.03|120.87|SUYafjmmid]U0/000122////
Baoshan|cn|31.41|121.49|TVZbfinmjd^V102224010000
Gaziantep|tr|37.06|37.38|SV[bhmqrmg]V100/,'(+(+-0
Lubumbashi|cd|-11.66|27.48|iiiiihhjmnki<98+&###%)5<
Manaus|br|-3.10|-60.02|mmmmnnnoppon@>A@=51./36=
Lusaka|zm|-15.41|28.29|jjkjhggimomk62.&#####&,4
Brasília|br|-15.78|-47.93|ijiihhhjlkii=;;0(&%(*2:=
Zhuhai|cn|22.28|113.57|_adgkmmmljfb)+-.28651)((
Santo Domingo|do|18.47|-69.89|llmmnnnonnml2/.-//323343
Lomé|tg|6.13|1.22|nooonlkjkmnn&'*-140-00*&
Multan|pk|30.20|71.48|cfkrwxvttqke&'()'()('%%%
Depok|id|-6.40|106.82|mmnooooooonn434520-+,166
Ordos|cn|39.61|109.78|HMT]dijgcZQJ&&'(*,0/.)'&
Coimbatore|in|11.01|76.97|ikmmlhghiihh%%%)*,/,,/*'
Qingyang|cn|35.71|107.64|NQX_eijhc[UO')*+--0/0-)&
Port Harcourt|ng|4.78|7.01|mnnmlkjjjklm').1468995,'
Pretoria|za|-25.74|28.19|kkjgebbeijjj0--)&&%%&,/2
Córdoba, Argentina|ar|-31.41|-64.19|lkifb_^cehjl/--,)&&&(,-/
Mbuji-Mayi|cd|-6.14|23.59|mmmnoonnnmml//20)%%(,/22
Aleppo|sy|36.20|37.16|WY_ekpsspjaY20/-)')*(*,0
Kunshan|cn|31.38|120.95|TVZbgjnmie^V103223110000
Zunyi|cn|27.69|106.91|RUZbegkjfaZT536577212533
Lianyungang|cn|34.60|119.22|PSX_fillhcYS*+*,--21-+,+
Puning|cn|23.31|116.17|_acgjlmmljfb*,-.1522-(()
Indore|in|22.72|75.83|ilquwrmkmolj####%+10,&%#
Brazzaville|cg|-4.27|15.28|llmmljjjllkk..13/%#%(/43
Tashkent|uz|41.26|69.22|SV]ejprqldZT/..-+(&%%),.
Ganzhou|cn|25.85|114.93|XZ_fjmpolhb[00545502-*,/
Khartoum|sd|15.55|32.53|mpswxxusuvrn####%%()'%##
Songjiang|cn|31.03|121.22|TVZbfinmjd^V102224010000
Curitiba|br|-25.43|-49.27|hhgecabcdfgh@<<57541599<
Sanaa|ye|15.35|44.21|defgikkjifdc&'())()*''&&
Conakry|gn|9.54|-13.68|nooonlkjklnn##%(/6<=:6*%
Tangerang|id|-6.18|106.63|mmnooooooonn434520-+,166
Tijuana|mx|32.50|-117.00|aabcdeghhfda**)'&###%&')
Hyderabad, Pakistan|pk|25.40|68.38|hkquwvsrrtoi%%###%&&%###
Jieyang|cn|23.54|116.37|^_cgjlnmlifa,-003623-))+
Jilin|cn|43.85|126.56|BGOZcgjhdYMD**+,0243.-,,
Jiading|cn|31.39|121.24|TVZbfinmjd^V102224010000
Camayenne|gn|9.54|-13.69|nooonlkjklnn##%(/6<=:6*%
Kakamega|ke|0.28|34.75|lmmkjiijkkkk0/3894466851
Shangqiu|cn|34.41|115.66|RU[djnnmid[T()*,,,0/,++)
Nanchong|cn|30.80|106.08|UX^ehknnhc]V/.01330/352/
Tainan|tw|22.99|120.21|fgilmnnnnmkg221035352002
Kaduna|ng|10.53|7.44|npsrpmkjlnon###(,0352*##
Omdurman|sd|15.64|32.48|mpswxxutuvqn####%%()'%##
Davao|ph|7.07|125.61|mmnoonmmnnnm3.1045534432
Thāne|in|19.20|72.96|mnpppollmppn#####3<;2(%#
Iztapalapa|mx|19.36|-99.06|bdfggeddcccb&%&*/5::7/(&
Diyarbakır|tr|37.91|40.22|TV[ciputph^V0/00-()*)*,/
Santa Cruz de la Sierra|bo|-17.79|-63.18|lllkhghjlmml0/.,,*)()+,.
Vadodara|in|22.30|73.21|knruvsomorol#####)1/+%%#
Adana|tr|36.99|35.33|[]aeiloonjd^/.-,)(()(*+/
Nanyang|cn|33.01|112.55|SV]dimnmid[U)*,-.-0//-,)
Palembang|id|-2.92|104.75|mmnooonononm4/34310./487
Sharjah|ae|25.33|55.41|ghkpuwxxvrmi&'(%#######&
Bhopal|in|23.25|77.40|gkpuwsmkmolh%%%#%+21+&%#
Jiangmen|cn|22.58|113.08|_adhlmnnmkgb,-1148551**+
Benin City|ng|6.34|5.63|oqponlkklmoo&'+.145462(%
Jiangyin|cn|31.91|120.26|SVZbgjnmid^V00111211///0
Fuyang|cn|32.90|115.82|SV[dimnnie]U*,-...0/-,,+
Bayan Nur|cn|40.74|107.39|INVagknkf]RK%%%&()-,*'&%
Chengtangcun|cn|35.08|117.19|PTZchlmlhcYR'))++-21,*+)
Maracaibo|ve|10.64|-71.61|nnooopqqpooo%#%'+*)*-.+&
Chaozhou|cn|23.65|116.62|^_bfilmmliea,.003513-)*+
Minsk|by|53.90|27.57|JKQYadff_WPK431/012/0224
Qingyuan|cn|23.70|113.03|^_cgkmnnmjea-.336844/**+
Tai’an|cn|36.19|117.12|ORYbhllkgbXQ'((++-21,**(
Rasapūdipalem|in|17.73|83.32|kmpqsqooonmk%%%&(+-.-,'#
Pimpri-Chinchwad|in|18.62|73.80|lnqsrnjiknmk###%%0771)%%
Caloocan|ph|14.65|120.97|mmoppnmlmmmm'&&'/69;84.)
Soweto|za|-26.27|27.86|jihfcaadgiii1..+'&%%&,03
Semarang|id|-6.99|110.42|llmnnnnooonm6642-,('(,36
Puebla|mx|19.05|-98.21|ceghhfefdedc%%&*/3464-'%
Patna|in|25.59|85.14|ehnstsooonkg%%%%')0/,&##
Mosul|iq|36.34|43.12|Y]bhovyyulcZ1..-(%%%%(*-
Kallakurichi|in|11.73|78.96|lnqrsqpoonlk%%%&(')*+,*'
Kampala|ug|0.32|32.58|klkjjjijjkkk106;91.14984
Changshu|cn|31.65|120.74|SUYbgjmmid]V00111211///0
Rabat|ma|34.01|-6.83|__bcfhjkigca.--,)&#%',..
Recife|br|-8.05|-34.88|mmmlkkiijklm87::=?@>8234
Phoenix|us|33.45|-112.07|cdhlqwxwtngb(('%%#()'&&'
Suzhou, China|cn|33.64|116.98|RU[dimnmid[T)++-,-10-++*
Ecatepec de Morelos|mx|19.60|-99.05|egijjhggefed&%'*-1553-(&
Lu’an|cn|31.74|116.52|SV[dilnnid]V-.00//1/-,--
Valencia, Venezuela|ve|10.16|-68.00|lmnmlkkllmll('(+0637441,
Ludhiana|in|30.91|75.85|bekrvvqppojd&&&%&'++(%%%
Yancheng|cn|33.36|120.16|RTYagjmmid[U....//22..-.
Novosibirsk|ru|55.02|82.93|@CKUafhe]THB400.01011366
Erbil|iq|36.19|44.01|VY_elrvvqjaX/...*%%%%)+-
Fukuoka|jp|33.60|130.42|VW[bfimnje_X876216655058
Taizhou|cn|32.49|119.91|SUZchknmid]U//000022/../
Daqing|cn|46.58|125.00|@FOZdikicXKB'''),010-)'(
Kisangani|cd|0.52|25.19|mnmmmlkkklll,-022,,.242/
Wuhu|cn|31.35|118.43|SV[chknnjd]V//210110.-..
Santiago de Querétaro|mx|20.59|-100.39|egjllkiiggfe&%%')-..-)&%
Dazhou|cn|31.21|107.46|UX^ehknnic]W.-01331/242/
León de los Aldama|mx|21.12|-101.68|egjlmkiihhfe&%%&).22/*&%
Makkah|sa|21.43|39.83|lmpruwwwvtpm&#%%%####%&%
Philadelphia|us|39.95|-75.16|QSX_ejmlhbYT/.////..---/
Phnom Penh|kh|11.56|104.92|nopqponnmmmm&&(+245575,(
Damascus|sy|33.51|36.29|TUY_eillie[U10-*(%##%)+0
Quetta|pk|30.18|67.00|UX^djnonkf_X()*+('''&%&&
Zhaoqing|cn|23.05|112.46|^_cgkmnnmjfa-.1358550*)+
Onitsha|ng|6.15|6.79|oqqonlkklmno%&*-135561'%
Mianyang|cn|31.47|104.68|VX^eiklmhc]W-,/1343145/,
Wanzhou|cn|30.76|108.40|TW]dgjmnic]V0/1343202541
Astana|kz|51.18|71.45|ABIWbhigaVJC-,+,--.+*,,.
Harare|zw|-17.83|31.05|iiihgedgjlkj40-(%%%%%(.4
Monrovia|lr|6.30|-10.80|mnonmljjklmm&'+.6:;<=:1)
Putian|cn|25.44|119.01|]^aeilonlie_.1335602-+,-
Kawasaki|jp|35.52|139.72|VWZafhlnjd^X-.434785850/
Goiânia|br|-16.68|-49.25|llllkklmooll@>>2)&%(+5=@
San Antonio|us|29.42|-98.49|_bfjmprrojea,*,*,*))++*+
Kobe|jp|34.69|135.18|UUYafimnje^W787326646336
Jinzhou|cn|41.11|121.14|JNU^fjkkg_TL&&&)+/0/**'&
Ciudad Juárez|mx|31.72|-106.46|[_dinsrqnib[''&%&',+)(''
Cần Thơ|vn|10.04|105.79|mnopponnmmmm*(),2455771.
Khulna|bd|22.81|89.56|hkoppnnnnnli#%&(-2540*&#
Belém|br|-1.46|-48.50|mmmmnonoooooA?BA?953488@
Yekaterinburg|ru|56.86|60.62|CENWaegd[SJD/.--/1221200
Porto Alegre|br|-30.03|-51.23|lkjgcaabdfik654233445634
Manhattan|us|40.78|-73.97|PRV]chkkgaYS/.0///..---0
Nashik|in|20.00|73.79|lnqrrnkjlnml####%,43.(%%
Taizhou, China|cn|28.66|121.43|UWZbfimlie^X538657241023
Asunción|py|-25.29|-57.65|ponkfeehjlmo,****)('*,,+
Yiwu|cn|29.32|120.08|UX]dhkonje_X437556130012
Zapopan|mx|20.72|-103.39|gilnomjjjjig%%%%'1652+%%
Makassar|id|-5.15|119.43|kllmmmmnnnml=96/,*(&&)/:
Adelaide|au|-34.93|138.60|lkhd_[[]_dgi++*)+-,,,,,+
Quanzhou|cn|24.91|118.59|^_bfjloomjfa-01245/1,*+,
Madurai|in|9.92|78.12|mnpqponnnnml%%%&'&'(),+(
Jinhua|cn|29.11|119.64|UX]dikpokf_X437555120/02
Cixi|cn|30.18|121.25|UW[cgjonje_X225335020011
Changde|cn|29.03|111.70|UW]dikonje^W103431...00.
Kayseri|tr|38.73|35.49|NQV]bgkkgaWQ1/111-'))+-0
Kaifeng|cn|34.80|114.31|RU[djnnmidZT'()++,0/-+*'
Karaj|ir|35.83|50.99|TV[ciorqmf[U..00-''&&+,-
Daejeon|kr|36.35|127.38|ORXafjlmhcYR,,,-,.33-*--
Baoji|cn|34.37|107.24|ORW_dhihb[UP)+,./01021,(
Suqian|cn|33.95|118.30|RUZchlnmid[T*+,---20-+,+
Liuzhou|cn|24.32|109.41|Z]agkmonmid^0/434643.-,.
Tirunelveli|in|8.73|77.68|mnppommmmmmm%&&(''('(,-)
Konya|tr|37.87|32.48|OQV[bgjjf_WQ0.../+(((+,/
Zhangjiagang|cn|31.86|120.54|SUYbgjmmid]V00111211///0
Hanjishart|in|34.39|74.34|QSX^cghgeaYS*+-.--/.+('(
Hanjishart, India|in|34.39|74.34|QSX^cghgeaYS*+-.--/.+('(
South Tangerang|id|-6.29|106.72|mmnooooooonn434520-+,166
Tabriz|ir|38.08|46.29|MOU[cimmiaVO--010*'&',,,
Kharkiv|ua|49.98|36.25|JKQ[dgiibXQL0..,/./+---/
Xinyang|cn|32.12|114.07|SV]dimnmid]V+,.//.00.--+
Jinjiang|cn|24.82|118.57|^_bfjloomjfa-01245/1,*+,
Faridabad|in|28.41|77.31|cgmsvuqopoke%%%%&(--(%%%
Bozhou|cn|33.88|115.77|RV]djnnmid[T(*+,,-0/-++*
Qujing|cn|25.48|103.78|Y]beffffda]Z.+,-168721,.
San Diego|us|32.72|-117.16|aabcdeghhfda**)'&###%&')
Gwangju|kr|35.15|126.92|QSXafikmidZT/-,--/21-+./
Zhanjiang|cn|21.23|110.39|abeimnnnmkhc,,..14430,*+
Fushun|cn|41.89|123.94|GLT^fikkf]RJ'()*.021+,*)
Rājkot|in|22.29|70.79|jmqtvsonprol#####(-+)%##
Luoyang|cn|34.67|112.44|SV]ejnnmicZT'()+,,0/.,*'
Guadalajara|mx|20.68|-103.35|gilnomjjjjig%%%%'1652+%%
The Bronx|us|40.85|-73.87|PRV]chkkgaYS/.0///..---0
Guankou|cn|28.16|113.63|UW]dikonje^W216542..,-//
Huế|vn|16.46|107.60|ffilnonnmjhf))*,279;72+)
Najafgarh|in|28.61|76.98|cgmsvuqppoke%%%%&',+'%%%
Lianjiang|cn|21.65|110.28|_bdilmnnmkgc--0/36540,+-
N'Djamena|td|12.11|15.04|nrvxwtompsro###%(+02-'##
Handan|cn|36.61|114.49|OTZdinmlhbXQ&('**,00-+)&
Bannu|pk|32.99|70.60|adiouwusroic(),,*(++)&&&
Yichang|cn|30.71|111.28|TW]dhknmid]V,,/11/1/./-+
Antananarivo|mg|-18.91|47.54|hhhgecbceghh:85.*)+*).18
Heze|cn|35.24|115.47|QU[dinnmicZS&((+*,0/,**(
Guarulhos|br|-23.46|-46.53|iiiheddefhhi?:90/..-/57;
Abobo|ci|5.42|-4.02|mnnnmkjijlmm&(,/480//31*
Jamshedpur|in|22.80|86.19|hkqturnnnnkh%&&')/33.(%#
Douala|cm|4.05|9.70|noonnljjklmn(+368;;A=<1)
Basrah|iq|30.51|47.78|adinuy{{xrhc*))(%####&(*
Dallas|us|32.78|-96.81|Z]cgkoqrnhb[,+,,-+))++*+
Saitama|jp|35.91|139.66|VWZafhlnjd^X-.434785850/
Niamey|ne|13.51|2.11|nquxwtqprtso###%(,/2-&##
Liupanshui|cn|26.59|104.83|TW]acdeec]YU301258664402
Taguig|ph|14.52|121.08|jkmnnmllllkj0-,,26998744
Maoming|cn|21.67|110.91|bbeilnonmkhd--/026540,++
Calgary|ca|51.05|-114.09|JLPV]aed_WOK*)+,.1.,,)))
Tripoli|ly|32.89|13.19|_adhlpqrolfa,*(&&%##%'),
Madinah|sa|24.47|39.61|fhlptwuxvrkg%%%&&##%#%'%
Yaoundé|cm|3.87|11.52|lnmllkjijkkk&)0454/29;0'
Batam|id|1.15|104.02|mmnnnnnnnnnm3.23212224:9
Qinzhou|cn|21.98|108.65|_adilmnnmkgb.-0/1443/,,-
Luohe|cn|33.57|114.03|RV[dinnmid[T()*,,,0/-,+)
Xiangyang|cn|32.04|112.14|TW]dimnnid]V++-//.0///-+
Yangjiang|cn|21.86|111.96|abehkmnmmkgc,-0039762+*+
Yixing|cn|31.36|119.82|SVZchjnmid]V10321212///0
Pimpri|in|18.62|73.81|lnqsrnjiknmk###%%0771)%%
Da Nang|vn|16.07|108.22|egilnonnmkif))*,268;72+*
Budta|ph|7.20|124.44|mnooonmmnnnn0--,15543421
Biên Hòa|vn|10.94|106.82|mnoppnnmnmmm*(),3456871-
Kananga|cd|-5.90|22.42|llllmmmlllll//21+&&)-023
Qingpu|cn|31.15|121.11|TVZbfinmjd^V102224010000
Montevideo|uy|-34.90|-56.19|jihda][^acfi./-.--.--/..
Xuchang|cn|34.03|113.86|RV[dinnlidZT'(*+,,0/-,*(
Kalyān|in|19.24|73.14|noqrrpmlmppn#####2::1(%#
Zigong|cn|29.34|104.78|VY_eijmmhc]W//124631450/
Nizhniy Novgorod|ru|56.33|44.00|EGMWadfd]TKG94301211155:
Jepara|id|-6.59|110.67|llmnnnnnoonm6642-+('(,26
Maputo|mz|-25.97|32.58|nnmljihijklm///-)(('),./
Xuzhou|cn|34.20|117.28|QU[dimnmidZS(**-,-20-++*
Dammam|sa|26.43|50.10|ceinuxyyvqje)(*(%#####&)
Neijiang|cn|29.58|105.06|UX_ehjmmhc]W//024520451/
Shiraz|ir|29.61|52.53|X[agnsutpjbZ,+,*&####&)*
Heshan|cn|28.57|112.35|TW[dilonje^W214541..-00/
Dombivali|in|19.22|73.08|noqrrpmlmppn#####2::1(%#
Kazan|ru|55.79|49.12|DELVaege]TKF831//1000547
Jining|cn|35.41|116.58|QU[dinnmicZS')(++,10,*+)
Barquisimeto|ve|10.06|-69.36|klmllkkllllk(((,/541/10,
Shubrā al Khaymah|eg|30.13|31.25|bcfkorrrpmhc((&%#####%%&
Putuo|cn|31.25|121.39|TVZbfinmjd^V102224010000
Port-au-Prince|ht|18.54|-72.34|kllmmnoonnlk.--,/-21241/
Suwon|kr|37.28|127.03|NQXafjklhbXP+++,,.42,+-,
Liaocheng|cn|36.45|116.00|PT[djnnmicYR&('**,10+**(
Jinzhong|cn|37.68|112.75|MQXagjkie^UN&'(*+.21.+(&
Callao|pe|-12.05|-77.13|ijigdbaaacdg%%%%%%%%%#%%
Meerut|in|28.98|77.71|cgmsutpopoke&%%%&',-(%%#
Virār|in|19.46|72.81|mnpppollmppn#####3<;2(%#
Nowrangapur|in|19.23|82.55|iloqsokkllji%%%'(-34.)%#
Karbala|iq|32.62|44.02|^cgmty{{wpf_))('%####%'(
Changzhi|cn|36.18|113.11|NQWafijhd^VO'()+,-21/,)'
Tianshui|cn|34.58|105.74|NRX_dgihbZUO(*,-/01020+'
Sadr City|iq|33.39|44.46|^bgmty{{wpf_*)((%####%')
Yangpu|cn|31.26|121.52|TVZafimmjd^V102224010/00
Mandalay|mm|21.97|96.08|jmqsqoonnmki%%%'//021.(%
Srinagar|in|34.09|74.81|ORW^cgihfaYR)*+,,+,+)'&'
Barranquilla|co|10.97|-74.78|nnooooooonnn###'--+/13-&
Chelyabinsk|ru|55.16|61.43|BEMXbfhe^TJD0..-/011/101
Mérida|mx|20.97|-89.62|lmprrqpppnll''&'*/001.((
Santiago de los Caballeros|do|19.45|-70.69|hijkkllmmlji1//.00444542
Shymkent|kz|42.31|69.60|NQYbhnpoiaVP...-,('&&),.
Weinan|cn|34.50|109.51|RV]einomhbYS'(),,,/./.*'
Ghāziābād|in|28.67|77.44|cgmsuuqppoke%%&%&(--(%%%
Matola|mz|-25.96|32.46|nnmljihikklm/..,('''(,//
Dhanbad|in|23.80|86.43|gjpturnmnmkg%&&&(.32.(%#
Arequipa|pe|-16.40|-71.54|aacdbaaabbbb*6*&%##%%&&)
Gustavo Adolfo Madero|mx|19.49|-99.11|bdfggeddcccb&%&*/5::7/(&
Nouakchott|mr|18.09|-15.98|kmoqrrppsspm######%&&###
Jiaxing|cn|30.75|120.75|TV[cgjonje^W214324010001
Aurangabad|in|19.88|75.34|losvwqmlnpnl##%%%+.--'%%
Zhongwei|cn|37.51|105.19|LQXbgjlje^TN&&'()*-,-)&%
Omsk|ru|54.99|73.37|?BJVafge^TIB0.--.000./12
Pikine|sn|14.76|-17.39|kklllmmmnool#####&)/.'##
Pekanbaru|id|0.52|101.44|nooopoooooon4046312348;8
Panjin|cn|41.12|122.07|IMT]eilkg^SK&&'*,/0/*+)'
Jiujiang|cn|29.70|116.00|UW]dilookf_W004432/.+,..
Samara|ru|53.21|50.14|EFLXcgigaVLF732/.//-/337
Aba|ng|5.11|7.37|nponmlkjklmn&(,0357894*&
Amritsar|in|31.62|74.88|adjpuuqppnic(()))*/.*&%&
Birmingham|gb-eng|52.48|-1.90|STVZ^bdcaZVS52110//0/344
Anyang|cn|36.10|114.38|PT[djnnlhcYR&((**+0/,+)&
Vijayawada|in|16.51|80.65|knqsusooonml##%%'+//,+&#
Fengxiang|cn|30.86|121.47|TVZbgjnnje^W213224010001
Bijie|cn|27.30|105.29|RUZadehhd^YT644478445635
Monterrey|mx|25.68|-100.32|cfhloqqqmjec''('()(),)('
Kigali|rw|-1.95|30.06|hhhgghhihhgg73996+),18;9
Rostov-on-Don|ru|47.22|39.71|LMT^ejlle[SN411./.,++-04
Zhuzhou|cn|27.83|113.15|UX]dilpokf_X216542-.,-//
Rui’an|cn|27.78|120.66|XY[bfjnmkgb[448678350/13
Malingao|ph|7.16|124.47|mnooonmmnnnn0--,15543421
Touba|sn|14.86|-15.88|psuvvtqppstq#####'+1.'##
Ufa|ru|54.74|55.97|DFMXcghf_UKF410./2101334
Ranchi|in|23.34|85.31|ehmrsqlklkie&&&&(.54/(%%
Zoucheng|cn|35.40|116.97|QU[dinnmicZS')(++,10,*+)
Shangrao|cn|28.45|117.94|WY^eiloolgaY21765601,,.0
Lilongwe|mw|-13.97|33.79|iiihhffgjllj730*&%%%%&*4
Huaibei|cn|33.97|116.79|RU[dimnmid[T)++-,-10-++*
Maiduguri|ng|11.85|13.16|nqvxwspnpsqo###%(+/0,&##
Xuhui|cn|31.20|121.45|TVZbfinmjd^V102224010000
Meishan|cn|30.04|103.84|VY^ehjllhc]W,,/2354344-+
Mwanza|tz|-2.52|32.90|jjjjjjjkkkji4/362)((*/34
Ulsan|kr|35.54|129.31|RTY_ehklgc[T**,-,/10/**)
Sendai|jp|38.27|140.87|PQT[behjf_YR=9:56699878?
Krasnoyarsk|ru|56.04|92.93|BEMU^fgd[SIC1//022232454
Fuzhou, China|cn|27.96|116.33|VX^eilpolfaX117555/0,+./
Bandar Lampung|id|-5.43|105.26|mmnmmlmmmnnn424632/-.377
Guigang|cn|23.12|109.59|]^bgkmonmjea/.224653.+,-
Jabalpur|in|23.17|79.95|hkpuxtnlnoli%%%%%,33,&%%
Ilorin|ng|8.50|4.54|oqrpnlkjkmoo%&),/22162&%
Aden|ye|12.78|45.04|klmoqsssromk%#####%%####
Bogor|id|-6.59|106.79|llmmmmmnmnmm545631/,-177
Ciudad Nezahualcoyotl|mx|19.40|-99.01|bdfggeddcccb&%&*/5::7/(&
Hengyang|cn|26.89|112.62|UX]dilpokf_X328553./-./0
Prayagraj|in|25.44|81.84|fjpvxwqopplg&%%#%)/0+&##
Trujillo|pe|-8.12|-79.03|hiigfedccdef)**)'&'#&((+
Visakhapatnam|in|17.68|83.20|kmpqsqooonmk%%%&(+-.-,'#
Goyang-si|kr|37.66|126.83|NPW_eiklhbXP*)*,-.41,*-+
Yulin|cn|22.63|110.15|]_cgklmmlie_..114754/++-
Jodhpur|in|26.27|73.01|gkpuxvrpqsni####%&**'###
Gwalior|in|26.23|78.17|eiouxwqopplg%%%#%(//)%%#
Jingzhou|cn|30.35|112.19|TW]dilnnje^W..12210/.//.
Gqeberha|za|-33.96|25.61|jkjhfdddefgi,,-+*)*++--,
Voronezh|ru|51.67|39.19|HIOZcgihaWOJ311./11-/114
Xinxiang|cn|35.19|113.80|RV]ejnomidZT&((+*+/.-+)&
Yichun|cn|27.83|114.40|UW]dikonke^X217653//--//
Sokoto|ng|13.06|5.24|nruwvsonpsro###%'+/3-&##
Jos|ng|9.93|8.89|kmnnkjhgiklk##%*/3774)##
Tangier|ma|35.77|-5.80|]^abdhjkheb_/...*&%%)../
Xianyang|cn|34.34|108.70|RV]dinomgaYS'(*+-,.-0-+'
Mexicali|mx|32.63|-115.45|deimrvxwupic&&%%#####%%&
Pointe-Noire|cg|-4.78|11.86|llmmkihhijkk,-..)##')/1.
Maceió|br|-9.67|-35.74|mmmlkjiijkmm6699>?@>7333
Campinas|br|-22.91|-47.06|kjjifefghijk;86..,,+.347
Sanya|cn|18.25|109.51|ghjlmnmmmljg+***/12440,,
Rangpur|bd|25.75|89.25|fimonnnnnmkg%%&*03520)%#
Kirkuk|iq|35.47|44.39|]_djqwzzvoe^--,+'####&),
Ashgabat|tm|37.95|58.38|OQW_gmoniaVQ+-/-,'%%%(**
Shaoguan|cn|24.80|113.58|Z]afjmoolid^/0546724/*+-
Howrah|in|22.58|88.32|hlprrqononli%&&'*0430*%#
Raipur|in|21.23|81.63|jmrvxtnmnnlj%%%%&,32,'%#
Changwon|kr|35.23|128.68|SUZafhklhd[U)*+--/21.))(
Longyan|cn|25.07|117.02|Z]_ehjmljgb[.0346603-*+-
Tiruchirappalli|in|10.82|78.70|lnprrrqppnml%%%&''()+-,)
Yongzhou|cn|26.42|111.61|UW]dhkonje^X42766500..01
Zamboanga|ph|6.91|122.07|nnnnnmmmmmnn,*,+.120/20/
Ottawa|ca|45.41|-75.70|GINWafihcZRJ1///00/-/112
Huzhou|cn|30.87|120.09|TV[chjonje^W214323120001
Xinyi|cn|22.37|110.95|_beilmnnmjgc..1147650++,
Volgograd|ru|48.71|44.50|IJP[ejmldZPK2/.,-.,+,-03
Khartoum North|sd|15.65|32.53|mpswxxusuvrn####%%()'%##
Edmonton|ca|53.55|-113.47|FHMV^ced^VLG+***-10/-***
Wuwei|cn|37.93|102.63|KOU]cfhgbYRL&'(),-0//*'%
Jacksonville|us|30.33|-81.66|acfimnponjfb,,,*,2331.+,
Fort Worth|us|32.73|-97.32|Z]cgkorrnhb[+*,+-+()+**+
Yishui|cn|35.78|118.63|NRX_fikkgaWP(*),,.22-+,*
Hanzhong|cn|33.08|107.02|RUZbfikje^XS*+-.001021.*
Hezhou|cn|24.40|111.57|Z[afjlnnlhd]//356644/++-
Kota|in|25.18|75.84|fjpuxvpnpqmh####%(-.(%%#
Zhu Cheng City|cn|36.00|119.40|OQW^dhjjgaXQ)*),,.22-+,*
Dongying|cn|37.46|118.49|OSYcimnmicXQ'('**-21,+*(
Luzhou|cn|28.89|105.43|WYafiknnid^X112356214521
San Jose|us|37.34|-121.89|Z[^adgiiie^Z---*(%#%%'+.
Sholapur|in|17.67|75.91|mptvvqnmnonm##%%&+,,-)&#
Guatemala City|gt|14.64|-90.51|efghgfffeeee,*+-7=;<=:0-
Meizhou|cn|24.29|116.12|^_cgjlnnmjea,.124613-)*+
Yueyang|cn|29.37|113.09|UW]dilonje^W104431..,./.
Laiwu|cn|36.19|117.66|ORXbgklkgaWP'))++-32,*+)
Esenyurt|tr|41.03|28.68|UVX]chjkgb[W532.,+(*+003
Perm|ru|58.01|56.25|BELU_dfcZRID833023134678
Zaria|ng|11.11|7.72|mprsqnljloom###'+/351(##
Chiba|jp|35.60|140.12|VWZ_dgjlid^X./5347737510
Pingdingshan|cn|33.73|113.32|SV]dinnmid[T()*,-,0/.,+(
Ciudad Guayana|ve|8.35|-62.64|nnpppnnnooon0,++1876/.01
Sargodha|pk|32.09|72.67|bejpuwtrrpid)*,-+-01,(&'
Dnipro|ua|48.47|35.04|LMS]dhkjdZRM1/../0.,--.0
Austin|us|30.27|-97.74|]adiloqrojd^,+,+-+))+++,
Managua|ni|12.13|-86.25|mnpppnnnmmmm*((+4:67;9.,
Bengbu|cn|32.94|117.36|SV[dilnnjd]U+,..-.20-+,+
Salé|ma|34.05|-6.80|__bcfhjkigca.--,)&#%',..
Chandigarh|in|30.74|76.79|adjptspnnmhc'''%&*/.)%%%
Feicheng|cn|36.25|116.77|PTZcimnlhcYR'((**,10+**(
Cebu City|ph|10.32|123.89|llmoonmmmmml0-,*,3424543
Sanhe|cn|39.98|117.07|NRYcilnlibWO%&')).0.+*(&
Guli|cn|28.88|120.03|UW[cgjnmid^W548667240013
Tiruppur|in|11.12|77.35|mprsronnonml##%'((*(*-)&
Guwahati|in|26.18|91.75|fhlmmnnnnljg%%(-022/-(%%
Xiangtan|cn|27.85|112.90|UW]dilpoke_X217541-.,.//
Linfen|cn|36.09|111.52|OSZchlmkfaWQ&'(++,00.,)&
Victoria|hk|22.29|114.14|abdgklmmljfb)+-.17551)((
Zhenjiang|cn|32.21|119.46|SV[chknmid]U..0//011....
Enugu|ng|6.44|7.50|oqpomlkkllno&&)-135572'%
Rosario|ar|-32.95|-60.64|mkjfb^^adfil,,,,+(((*-,-
Sulţānah|sa|24.49|39.59|fhlptwuxvrkg%%%&&##%#%'%
Huludao|cn|40.75|120.84|JNU]eikjg^SL&&&)+/0/+*'&
Hubballi|in|15.35|75.13|lnqrqljjkllk###')/31.,&#
Padang|id|-0.95|100.35|mnnnnnnnnnnm5146311358:9
Kitakyushu|jp|33.85|130.85|UWZafhlmje^X977216755159
Taiz|ye|13.58|44.02|fghikmmlkhge&&''('()''&%
Kingston|jm|18.00|-76.79|lllmmnnonmmm+)++400153.-
Baoshan, China|cn|25.12|99.16|[]acffeffca]''*,08<;5/(&
Chihuahua|mx|28.64|-106.09|_bfimpmmkhd_&&%%%)20+'&&
Nay Pyi Taw|mm|19.75|96.13|lorsqnmlnnmk%#%(28;=80)%
Eskişehir|tr|39.78|30.52|PRW]chkkgaXR20000-()),.1
Mysuru|in|12.30|76.64|knqqplkkllkj##%()*-*,-'%
Chengde|cn|40.95|117.96|JOV_gjkjf^SK&&'*+121-+'&
Salem|in|11.65|78.16|lorrrponnmlk%%%'*(**,-)'
São Luís|br|-2.53|-44.30|nmmmmnnnoooo=?BAA85+(().
Seongnam-si|kr|37.44|127.14|NQXafjklhbXP+++,,.42,+-,
Antipolo|ph|14.63|121.12|jkmnnmllllkj0-,,26998744
Columbus|us|39.96|-83.00|OQV^eikjg_WQ312120/--./2
Sialkot|pk|32.49|74.53|adipuuqppnic(()))+/0+&%&
Charlotte|us|35.23|-80.84|WZ_eimnmje^Y.-/-./0.,*,.
Laibin|cn|23.75|109.22|[^bgkmonmje_0.324643.,,.
Warri|ng|5.52|5.75|opponlkkklno&',.145562)&
Xiaogan|cn|30.93|113.92|TW]dilonje]V//2210/.-./.
Wuchuan|cn|21.46|110.77|aceilnnnmkhc--./25541,+,
Odesa|ua|46.49|30.74|NPTZbgiid[UP/,-,./.+,-,-
Campo Grande|br|-20.44|-54.65|lmmljijllnnm531-*)((*/13
Ziyang|cn|30.12|104.65|UX^dhjllgb]V..023531450.
Bobo-Dioulasso|bf|11.18|-4.29|orttromlmpqo##&(,.162+%#
Bahawalpur|pk|29.40|71.68|dgmsxxvttrlg&&'('')('%%%
Quzhou|cn|28.96|118.87|VX]dhkonkf_X43865611.-/2
Blantyre|mw|-15.78|35.01|jjjihfehkmmk622,('''&(,3
Donetsk|ua|48.02|37.80|KLR]dgjicYRL300.00.,-.02
Abū Ghurayb|iq|33.31|44.18|^bgmty{{wpf_*)((%####%')
Qom|ir|34.64|50.88|VY_flsutpi_X-,//,&&%&)+,
Bishkek|kg|42.87|74.59|IKSZafiicZQK,-/00.,*(+--
Krasnodar|ru|45.05|38.98|PQV^dikkf^WR311//.,+,.03
Natal|br|-5.79|-35.21|nnnmlkkklmmn01355750+))+
Pingxiang|cn|27.62|113.85|UW]dilonke_X217642..,-//
Malang|id|-7.98|112.63|mmmmmllmmnnm7640+,('&(*4
Indianapolis|us|39.77|-86.16|NQW_ejlkhaWQ1/101..-,-.1
Gurugram|in|28.46|77.03|cgmsvuqopoke%%%%&(--(%%%
Bhubaneswar|in|20.27|85.83|jmqssrnnnnmj%&&&'-220+&#
El Alto|bo|-16.50|-68.16|[[[][ZZZ[]^]741*&%&'*,,2
Zhoushan|cn|29.99|122.20|VWZaehmmjf_X215435031001
Qiqihar|cn|47.34|123.96|AGPZdikidXKB%%&(*.0.+(&&
Mulenvos|ao|-8.87|13.33|lmmmkigghikk&'+,&###%&('
Sulaymaniyah|iq|35.56|45.43|UX]djqutpi^W-...*&%#%)+,
Bhiwandi|in|19.30|73.06|noqrrpmlmppn#####2::1(%#
Soshanguve|za|-25.47|28.10|mmljgeehkllm.,,)&%%%&*-0
Laiyang|cn|36.98|120.71|NPV]dhjkgaWP))(+,-21,++*
Daye|cn|30.08|114.95|UX]eilpokf^W0/3211/-,-/.
Teresina|br|-5.09|-42.80|ommnnopprsrq<>A?@74,++,1
Ankang|cn|32.68|109.02|SV[cgkmlgaYT)*-/1/1011/*
Jalandhar|in|31.33|75.58|adjquuqppnic&&&&&(,+(%%%
Langfang|cn|39.52|116.71|NRYcilnlhaVO%&')).0.+*(&
Lhasa|cn|29.65|91.10|NPSVZ__^[XSO%%'(+2871'%#
Duque de Caxias|br|-22.79|-43.31|mmlkhhghijjl83520,,,/489
Viana|ao|-8.91|13.37|lmmmkigghikk&'+,&###%&('
Jiaozuo|cn|35.24|113.24|QU[dimmkhbYS'((++,0/.+)&
Samarinda|id|-0.49|117.15|lmnooonoonnm333221/...34
Benxi|cn|41.29|123.77|FJR[dgiid[QH((*+.132,-+)
Wanxian|cn|30.82|108.37|TW]dgjmnic]V0/1343202541
Guang’an|cn|30.47|106.64|UX^dhjnnhb]V0/13550/3541
Johor Bahru|my|1.47|103.76|lmnnnnnmnnml2.2321322499
Arifwala|pk|30.29|73.07|cflrwxtssqke&'(('(+*(&%&
Pasig City|ph|14.59|121.06|jkmnnmllllkj0-,,26998744
Cheongju-si|kr|36.64|127.49|ORXafjllhbXQ,,+,-.32,+.-
Kanayannur|in|9.97|76.27|nooonlkklmmn%&&+.::731,'
Tegucigalpa|hn|14.08|-87.21|giklljjjjihg.**+3978:91/
Bucheon-si|kr|37.50|126.78|NQW_eiklhcXQ+**,,-31,+.,
Thanh Hóa|vn|19.80|105.77|efiloooonljg+-0/34673.*(
Al Ain City|ae|24.19|55.76|fgkrvyyxvrmh#&'%#######%
Libreville|ga|0.39|9.45|llmlkjiijjkk52653(&*3;95
Saratov|ru|51.54|45.99|FGMYchjibWMH310-..-+-./4
Ulan Bator|mn|47.91|106.88|<BLV^dfd^SG>'&'),033,)((
Weihai|cn|37.51|122.11|NPTZaehigaXQ))(+,.20+*,+
Takeo|kh|10.99|104.78|nnppponnmmmm('),155686/+
Nova Iguaçu|br|-22.76|-43.45|mmlkhhghijjl83520,,,/489
Cochabamba|bo|-17.38|-66.16|aaaba__abccb731*&%%&)+-2
Ahvaz|ir|31.32|48.68|adhnuz}{xrhb,*+)&####&*+
Vientiane|la|17.97|102.60|lnqrpoonnnmk&'*-479;6-&%
São Bernardo do Campo|br|-23.69|-46.56|jjiheddefghi>:811//.267:
Shangyu|cn|30.02|120.87|UW[chkpoke_X325435020012
Xinyu|cn|27.80|114.93|VX^ejlpolf_X217654//-,/0
Pietermaritzburg|za|-29.62|30.39|hhhfeccdfffh744.)'')/578
Yibin|cn|28.76|104.64|VY_fikmmhc^X00124631451/
Naucalpan de Juárez|mx|19.48|-99.24|bdfggeddcccb&%&*/5::7/(&
Kampung Baru Subang|my|3.15|101.53|mnnnnnnnnnmm846:51346:?<
Bouaké|ci|7.69|-5.03|pqqpnmkklmno%'*-100100(%
Taicang|cn|31.45|121.09|TVZbfinmjd^V102224010000
Sakai|jp|34.58|135.47|UUYafimnje^W787326646336
Jinshan|cn|30.84|121.29|TVZbgjnnje^W213224010001
Chenzhou|cn|25.80|113.03|VX]dhknmje_X427665120-/1
João Pessoa|br|-7.12|-34.86|nmmmlkjjklmm6698;><94//1
Bukavu|cd|-2.49|28.84|eeeddddfeeed74775+(+28:8
Dandong|cn|40.13|124.39|INT]cgijf^SK'(),.142,-+)
Barcelona, Venezuela|ve|10.14|-64.69|mmnoonmnnnnn&&&'*034.--)
Bangui|cf|4.36|18.55|nponmlkkklmm&)-.2/2435.'
Hermosillo|mx|29.09|-110.97|gilorvtttqkg&&&##%--(&%&
Bhayandar|in|19.30|72.85|mnpppollmppn#####3<;2(%#
Culiacán|mx|24.80|-107.39|kmoqstsrqrol&%%##(24/(&&
Petaling Jaya|my|3.11|101.61|mnnnnnnnnnmm846:51346:?<
Anqing|cn|30.51|117.05|TV[dhkonje^V//32110/,,--
Oran|dz|35.70|-0.64|]^acfjmnkgc^,,+**&%&(+,+
Freetown|sl|8.49|-13.24|lmmmmljjkllm##&)39>?<9.&
San Pedro Sula|hn|15.51|-88.03|jkmooonnnlji2-+*.6786742
Narela|in|28.85|77.09|cgmsuuqppoke%%&%&(--(%%%
Xingtai|cn|37.06|114.49|OSZcimmkgaWQ&''**,10-*)&
Niigata|jp|37.92|139.04|QQU]cgkmhbZT?;<6558678;A
Muscat|om|23.58|58.41|hilqvwussqmi%&&%#######&
Zarqa|jo|32.07|36.09|Y[afkoppojc]--*'%####&(+
Çankaya|tr|39.92|32.86|ORX^dhllhbXQ0.//0,(((+,/
Küçükçekmece|tr|40.99|28.77|TUX]chjjfaZV5330-+(*+/03
Hamamatsu|jp|34.70|137.73|VWZaehkmje_X003326746300
Kolwezi|cd|-10.71|25.47|iijjjiilmmki867-%###&,6:
Vinh|vn|18.67|105.69|giknoooonmkh)*--36894-('
Thiruvananthapuram|in|8.49|76.95|ooppomllmmmn%&&*,42/-/.(
Zhaotong|cn|27.32|103.72|VY_ceeggd_[W.-./386543-.
Panzhihua|cn|26.59|101.71|_cfhjjiihec_)'(*/6874/))
Chuzhou|cn|32.32|118.30|SV[chknnid]U--//./20-,--
Port Said|eg|31.27|32.30|_acfilnnmjfb*)'%%####%')
Cúcuta|co|7.91|-72.50|fgggggggggff,-034332344/
Homs|sy|34.72|36.73|WZ_djnqqoiaY10.+(%&&&)+0
Xuancheng|cn|30.95|118.76|SVZcgjnmid]U10432211.-/0
Ibb|ye|13.97|44.18|fghikmmlkhge&&''('()''&%
Tasikmalaya|id|-7.33|108.22|lllmlkkkllml76551/,++/67
Nampula|mz|-15.12|39.27|mmmlkihjmoon644.***'&'*1
Bujumbura|bi|-3.38|29.36|jjjjjjkllljj:4971('(.5=:
Tyumen|ru|57.15|65.53|@CKV_egd[SHB1..-/1121121
Erzurum|tr|39.91|41.28|IJOV]chid[RK./135.)))--/
Anshun|cn|26.25|105.93|TX^dfgiifa[W302267543412
Dodoma|tz|-6.17|35.74|kkkjihhijlml5252*%%%%'-5
Rajshahi|bd|24.37|88.60|gkprrpooonli%%&',/20/)%#
Dera Ismail Khan|pk|31.83|70.90|bejpvxutspjd'(**((*)'&%&
Sorocaba|br|-23.50|-47.46|iihgdccdeggi?;921//.267:
Wuzhou|cn|23.48|111.29|^_dhlnoonkfa..135754/**,
Ipoh|my|4.58|101.08|lllmmlllllkk302552368;=9
Qinhuangdao|cn|39.94|119.59|LPV_fjlkg_VN&&&)+.10+*(&
Benghazi|ly|32.11|20.07|]^bfjmnnlid_0-*'&###%')0
Uberlândia|br|-18.92|-48.28|lllkjiilmnll<87-(&%&)169
Alīgarh|in|27.88|78.07|dgntwvqopokf%%%%&(-.)%##
Shaoyang|cn|27.24|111.46|TW[chknnjd^W42756300.001
Malatya|tr|38.35|38.32|OQW^ekookcXQ00000)')(,-/
Winnipeg|ca|49.88|-97.15|ACKVaehgbWLD,***.0/-.-+,
Ōta|jp|35.56|139.72|VWZafhlnjd^X-.434785850/
Andijon|uz|40.78|72.35|PT]fkpqpkdYR*++++)'&&()*
Bareilly|in|28.37|79.43|dhntvupoookf%%%%&(-.)%#%
Buraydah|sa|26.33|43.97|adhotxyyvqhc&%&&%#####%%
Hegang|cn|47.35|130.29|>EMXbgihbWJ@*)*+0222/,*+
Morelia|mx|19.70|-101.18|egilliggffed&%%&+3864,'%
Zhuanghe|cn|39.70|122.99|ILS[cgiie]TL''(+-/20+,*(
Cagayan de Oro|ph|8.48|124.65|jjlmmkjkkkkk40/.39:88864
Ma’anshan|cn|31.69|118.51|SV[chknnjd]V./10/011.-..
Shah Alam|my|3.09|101.53|mnnnnnnnnnmm846:51346:?<
Bağcılar|tr|41.04|28.86|UVX]chjkgb[W532.,+(*+003
Shizuishan|cn|38.98|106.39|KPWagjlje]SL%%&')*,,,(&%
Kumamoto|jp|32.81|130.69|VW[bgilnje_X657228976035
Oyo|ng|7.85|3.93|pqqpnlkjkloo%&*.022254'%
Serang|id|-6.12|106.15|mmnonnoooonn434521-+,166
Torreón|mx|25.54|-103.42|eilpssrromhe&%%%&(((('&%
Deyang|cn|31.13|104.38|VX^dhjllgc]W,,/2344245.+
Abeokuta|ng|7.16|3.35|pqqpnmkklmoo%&*.032142)%
Al Ḩudaydah|ye|14.80|42.95|mnprtuvutrpn%#%###%%%%##
Yangquan|cn|37.86|113.56|LPW_fjjhd]TN&((*+-21.+(&
Akure|ng|7.25|5.19|oppnmkjiklnn%'+.146573(%
Denver|us|39.74|-104.98|STY]djmlh_XS)*,-.-..+*)*
Osasco|br|-23.53|-46.79|jjiheddefghi>:811//.267:
Kikolo|ao|-8.78|13.33|lmmmkigghikk&'+,&###%&('
Maianga|ao|-8.85|13.24|lmmmkigghikk&'+,&###%&('
São José dos Campos|br|-23.18|-45.89|iiiheddefghi;760/..,0469
Aihara|jp|35.60|139.32|TUY_dgklhc]W,.33479683/-
Evaton|za|-26.53|27.85|kkjgdabdhjjj2.-+'&%%',02
Valenzuela|ph|14.70|120.97|mmoppnmlmmmm'&&'/69;84.)
Muzaffarābād|pk|34.37|73.47|XZ_eknljjgb[*,.0./34.(((
Okayama|jp|34.65|133.93|TUYaehlnid]V877115625238
San Luis Potosí|mx|22.15|-100.97|fhkmnmkkihge&%%&(+))+(&%
Aguascalientes|mx|21.88|-102.28|fhjlnmjkiihf&%%%'.10.)&%
General Santos|ph|6.11|125.17|mmnnnllllmmm/.--24421320
Zhumadian|cn|32.98|114.03|SV]dimnmid]U*+-..-10.-,*
Morādābād|in|28.84|78.78|cgmsvtpoooke%%%%%(,-)%##
Sagamihara|jp|35.57|139.24|TUY_dgklhc]W,.33479683/-
Mississauga|ca|43.58|-79.66|JKPXafihdZSM1..0/.--.0/1
Namangan|uz|41.00|71.67|QT]fkprpldYR*+,++('&&()*
Zaporizhzhya|ua|47.85|35.12|MNT]eikke[SN1/..//.,--.0
Saltillo|mx|25.43|-100.98|bdfilmlkigdb&&&')*+++)'&
Latakia|sy|35.53|35.79|Z[_dgjlmlic]31/,)&&'(+,1
Warangal|in|18.00|79.58|losuwsnnnnmk%%%%',00,*%#
Paranaque City|ph|14.48|121.02|klnoonmmmmlk0.++04777746
Tolyatti|ru|53.53|49.35|EFLXcgig_VLG832..0/./337
Santo Domingo Oeste|do|18.50|-70.00|llmmmnnonnml2/.-//223442
Santo Domingo Este|do|18.49|-69.85|llmmnnnonnml2/.-//323343
Battagram|pk|34.68|73.02|PQV[bffed_XS)+-/..11,)((
Suez|eg|29.97|32.53|abeimpqqokgb''&%#####%%&
Changzhi, China|cn|35.21|111.74|OSYbgkljf_WQ'(),,-00/-*&
Ribeirão Preto|br|-21.18|-47.81|llkkhhhjlllk842+)(''(.14
Agadir|ma|30.42|-9.60|bceefgiiihfc())'%%#%&(()
Balikpapan|id|-1.27|116.83|mmmnnnnnnnnn223110.--,24
Changning|cn|31.22|121.42|TVZbfinmjd^V102224010000
Bauchi|ng|10.31|9.84|mprrpnlklnom###(,/340(##
Shizuoka|jp|34.98|138.38|WX[aehkmje_Y/04336746400
Zhangjiakou|cn|40.78|114.87|HMT^fijid[QJ&&')+/2/,)'&
Washington|us|38.90|-77.04|STYafkmlhbZU.-..//.--,-.
Nashville|us|36.17|-86.78|UW]dhlnnke]V0./0/..-,,-0
Fuxin|cn|42.02|121.66|GLS^fjkjf[QI&&'),010+*(&
Ta’if|sa|21.27|40.42|fgjmprrrqnif&%&')%%&%&'&
Changsha, China|cn|22.38|112.68|_acgkmmmljfb+,/138751*)*
Huangshi|cn|30.25|115.05|UX]dilookf^W0/3221/.,-..
Liaoyang|cn|41.27|123.17|GKS]eikjf]RJ'()+.020+,*(
Hlaingthaya|mm|16.85|96.07|oqrspmllmnon##%'5@BB=1'%
Beira|mz|-19.84|34.84|nnmlkihjklnn332.+-.*)*,0
Hongkou|cn|31.25|121.49|TVZbfinmjd^V102224010000
Zaragoza|es|41.66|-0.88|WY^afknnic[W/-///,**,.//
Baise|cn|23.89|106.63|^bfjmnoomjfa,,./1454.-,,
Pontianak|id|-0.03|109.33|nnooooooonnn513542.00788
Situbondo|id|-7.71|114.01|lllllllllmml7640+*'&%'+4
Agege|ng|6.62|3.33|opponlkkkmno&'+-142031*%
Binzhou|cn|37.37|118.02|OSYcimnmicXQ'('**-21,+*(
Oklahoma City|us|35.47|-97.52|WY_eimqplf^W)*++.-*+++**
Yuncheng|cn|35.02|110.99|QU]dinnmhbYR'')+,,/./-)&
Dezhou|cn|37.45|116.37|PTZdjnnlicYQ&('**,10+*)'
Dushanbe|tj|38.54|68.78|NPU[bhkjf^UP-/0/.)&%&)+-
Cotonou|bj|6.37|2.42|noonnlkjklnn&'*.250.11*%
El Paso|us|31.76|-106.49|[_dinsrqnib[''&%&',+)(''
Gorakhpur|in|26.77|83.37|eiotutpopolg%%%%&).0+&##
Guadalupe|mx|25.68|-100.26|cfhloqqqmjec''('()(),)('
Denpasar|id|-8.65|115.22|mmmmlllllmmm8740+)&%%&-4
Guntur|in|16.30|80.46|loqsvtpppoml%##%&),-,+'%
Katsina|ng|12.99|7.60|losvurnmorpm###&(-13-&##
Sanmenxia|cn|34.78|111.19|QT[chlmkgaXR'(*,--0//-*'
E’zhou|cn|30.40|114.89|UX]eilpokf^W0/3211/-,-/.
Camama|ao|-8.94|13.27|lmmmkigghikk&'+,&###%&('
Tabuk|sa|28.40|36.57|_bglpsuusngb%%%#%####%#%
Kitwe|zm|-12.80|28.21|jjjjjihknomj;65)%####(2:
Bulawayo|zw|-20.15|28.58|kkjigedgkllk/--(%%%#%).0
Mudanjiang|cn|44.55|129.63|AFNYbgihcXLC))*+1333/-+*
Aracaju|br|-10.91|-37.07|nmnmkjiijlmm3458<=>;5210
Joinville|br|-26.30|-48.85|kkjiedcdefhj?<:563426:9;
Leshan|cn|29.56|103.76|VX^dhjllgb]W,,/1354343-,
Santo André|br|-23.66|-46.54|jjiheddefghi>:811//.267:
Rizhao|cn|35.41|119.53|PRW]cgjkhbYR)*),,-21-+,+
Cheonan|kr|36.81|127.15|ORXafjllhbXQ,,+,-.32,+.-
Acapulco de Juárez|mx|16.85|-99.91|mnooonnnmnnm%###'1225-&#
Dongcun|cn|36.78|121.16|OQV]dgjjgbXQ)))+,-21,++*
Banjarmasin|id|-3.32|114.59|llmmnmmnnonl6452/.+++-17
Puducherry|in|11.93|79.83|kmopssrqpnlk%%%%&')**-.+
Suining|cn|30.51|105.57|UX^dhjmmhb]V/-01341/452/
Brampton|ca|43.68|-79.77|JKPXafihdZSM1..0/.--.0/1
Huangpu|cn|31.24|121.48|TVZbfinmjd^V102224010000
Golfe|ao|-8.87|13.26|lmmmkigghikk&'+,&###%&('
Puyang, China|cn|35.76|115.04|PT[djnnmicYR&((+*,0/,**(
Soacha|co|4.58|-74.22|bbbbbaaabaaa-/4575334761
Tlalnepantla|mx|19.54|-99.20|egijjhggefed&%'*-1553-(&
Portland|us|45.52|-122.68|TVX[adhhe^WT73640-()+268
Calumbo|ao|-9.15|13.42|lmmlkhgghikk''+,%###%&((
Tlaquepaque|mx|20.64|-103.29|gilnomjjjjig%%%%'1652+%%
Macau, Macau|mo|22.20|113.55|_adgkmmmljfb)+-.28651)((
Izhevsk|ru|56.85|53.20|CELUaegd]SJE731/02111568
Colombo|lk|6.94|79.85|nnnnmmllmmmm)*+1130/244.
Maturín|ve|9.75|-63.18|mnooonnnoonm0-,+08972253
Amravati|in|20.93|77.75|lotwytnmnpnl%%%%%,1/,'%#
Lingyuan|cn|41.24|119.40|INU^fikje]RK&&'*,120,*'%
Detroit|us|42.33|-83.05|LNS[chjif^UO20010/.--./1
Mingguang|cn|32.78|117.96|SV[dilnnid]U,,..-.20-,,+
Osogbo|ng|7.77|4.56|nppnmkjijlnn&'*.034384(%
Bikaner|in|28.02|73.31|eiouxxtsssmh%%%%&'))'%##
Jaboatão dos Guararapes|br|-8.11|-35.01|lllkjihhikll87;:>??<7224
Hoji ya Henda|ao|-8.81|13.29|lmmmkigghikk&'+,&###%&('
Hwaseong-si|kr|37.21|126.82|NQW_eiklhcXQ+**,,-31,+.,
Gold Coast|au|-28.00|153.43|jjigdbbceghj022//.,+,.00
Łódź|pl|51.77|19.47|KMT]behhbZSM533001201325
Jeonju|kr|35.82|127.15|ORXaeiklhbYR-----/32-*-.
Chongming|cn|31.62|121.70|SUY_ehmlid^V00111311///0
Al Aḩmadī|kw|29.08|48.08|achnuz{{xric)()'%####%()
Cuenca|ec|-2.90|-79.00|ccbbbbaabccc04567340/121
Chisinau|md|47.01|28.86|MOU^eijje]TO-,--/0/+,,,-
Likasi|cd|-10.98|26.74|iiijjiiknnkj977,%###%*5:
Jambi City|id|-1.60|103.62|nnooooooooon3/4531100598
Hebi|cn|35.73|114.29|QU[dinnlicYS&((+*+0/-+)'
Comilla|bd|23.46|91.19|gjnnonmmnmkh%&'+/3551+&#
Tshikapa|cd|-6.42|20.80|llmmmnnnmmll/.21+%%'+/22
Chunian|pk|30.97|73.98|bfkqvwsrrpje'(()(),,)&%&
Memphis|us|35.15|-90.05|VX^einooke]W.-...-,,++,.
Jingmen|cn|31.03|112.20|TW]dhlnmid]V--011/10//.-
Barnaul|ru|53.36|83.73|AELWbghf_VJC20/.0/00.254
Piura|pe|-5.18|-80.66|oopnljiijjkm(*)(&%%##%%&
Siping|cn|43.16|124.38|EJR]eikje[PG(')*-010++))
Bhilai|in|21.21|81.43|jmrvxtmmnnmj%%%%%+22,'%#
Ndola|zm|-12.96|28.64|ijjjihhjmnmj;75)%####'2:
Contagem|br|-19.93|-44.05|klkjhhhikljk<76-*(((+3:=
Ulyanovsk|ru|54.33|48.39|EFLWbfhf_ULF732/.0/./337
Djibouti, Djibouti|dj|11.59|43.15|klmoquwvsoml%%%%%%%%%&%%
Panshan|cn|41.19|122.05|IMT]eilkg^SK&&'*,/0/*+)'
Louisville|us|38.25|-85.76|RTYbgkllicYT0/101//--,.0
Irkutsk|ru|52.30|104.29|?DMV_egd[SH@+()*-/01/+,,
Ansan-si|kr|37.32|126.82|NQW_eiklhcXQ+**,,-31,+.,
Al Mansurah|eg|31.04|31.38|abdgkmnnmkgc,+(&%####&(*
Kermanshah|ir|34.31|47.06|SV[bhpttog]U..0/+%%##),-
Jiaozhou|cn|36.28|120.00|OQW]dgjkhbYQ)))+,-21,++*
Düsseldorf|de|51.22|6.78|RSW[adffb[VR733122433458
Suizhou|cn|31.71|113.36|TW]dilnmid]V,,.00/0/..-,
Villa Nueva|gt|14.53|-90.59|efghgfffeeee,*+-7=;<=:0-
Khabarovsk|ru|48.46|135.10|=BKV_ehfaVI?,),.10220-,,
Cuiabá|br|-15.60|-56.10|oooonnnqqpnp955.*)&'(.35
Arusha|tz|-3.37|36.68|jkjgfddegiii/.261('(')22
Feira de Santana|br|-12.27|-38.97|onnmkihijlmn2357:;<85/20
Las Piñas|ph|14.45|120.98|lmnponmllmml(''(/47:75/,
Chizhou|cn|30.66|117.48|TV[dhkonje^V//32110/,,--
Coyoacán|mx|19.35|-99.16|bdfggeddcccb&%&*/5::7/(&
Stuttgart|de|48.78|9.18|PRW]beggc[UQ423142220325
Ya'an|cn|29.99|103.00|SVZaceggc^XT)*-1497563+(
Cuttack|in|20.46|85.88|jmqssrnnnnmj%&&&'-220+&#
Borivli|in|19.23|72.86|mnpppollmppn#####3<;2(%#
Chiclayo|pe|-6.77|-79.85|lmmlihffgghk'(((&%&#%'&'
Yaroslavl|ru|57.63|39.87|FGNV_dfd]TLH831012112446
Kawaguchi|jp|35.81|139.71|VWZafhlnjd^X-.434785850/
Bukit Rahman Putra|my|3.22|101.56|mnnnnnnnnnmm846:51346:?<
Jhang Sadr|pk|31.27|72.32|bekqvwtsspje()*+)+-,*'&&
Ha'il|sa|27.52|41.69|^bflqtvvtnfa%%%%#####%%%
Bhavnagar|in|21.76|72.15|jmqtvsonprol#####).,*%##
Benoni|za|-26.19|28.32|iihfdaadghhi1..*&&%%&,02
Vladivostok|ru|43.11|131.87|EHPW^begcZPG&'*,1342-+*(
Tuxtla|mx|16.75|-93.12|jlnoonmmmkkj&%%&+3112,(&
Kryvyy Rih|ua|47.91|33.39|LNT]eikkeZSN/---./.+,--/
Sanming|cn|26.25|117.62|Y]aehknmkgb[01556713-+,/
Islamabad|pk|33.72|73.04|]^dinqnmmke_+,././45/)((
Sāngli|in|16.85|74.56|morssmkklmml##%&',0.,*%#
Jamnagar|in|22.47|70.07|jlpstromoqol#####(-+(%##
Lubango|ao|-14.92|13.49|hhihheefhhhh,./*%%%%%*,-
Pokhara|np|28.27|83.97|[^dgiihhgeb]''''*/44/&%%
Shuangyashan|cn|46.68|131.13|@EMYbgihcXKA)(*+1222/,**
Borama|so|9.94|43.18|ijkjkkkkkjih%%'(+,)-,(&%
Luancheng|cn|37.88|114.65|PT[djnnlicXQ&'')),10,*(&
Makhachkala|ru|42.98|47.50|PQU[cilkf_WS-.-*+**)*,,-
Anyang-si|kr|37.39|126.93|NQW_eiklhcXQ+**,,-31,+.,
Huambo|ao|-12.78|15.74|ggfghggijigf424.&###'065
Mengzi|cn|23.37|103.38|^aehiihhgeb^)()-03670.)'
Kagoshima|jp|31.57|130.55|WX]bfhlmjf_Y448339997124
Mukalla|ye|14.54|49.12|jlnpstsrrpmj%%%%%%*+%##%
Rasht|ir|37.28|49.59|WXZafkmmie^Z0020.)++/210
Mar del Plata|ar|-38.00|-57.56|hgfb]ZXZ]_df,,-.+-,,+-.-
Essen|de|51.46|7.01|QRV[_ceeaZUQ733133533458
Al Maḩallah al Kubrá|eg|30.97|31.17|abeimpppolgc*)&%#####%&(
Shekhupura|pk|31.71|73.99|bejpuvrqqojd)*+,+-00,'&'
Yingkou|cn|40.66|122.23|IMT]eikkg^SK''(*-/0/+,)'
Zhangzhou|cn|24.51|117.66|]^aeiknmlhd_-/2256/2,)*,
Reynosa|mx|26.08|-98.28|dfjmoqrspmhd('''((''*(((
Thuận An|vn|10.92|106.71|mnoppnnmnmmm*(),3456871-
Dortmund|de|51.51|7.47|QRV[acfeb[UR733123423448
Baltimore|us|39.29|-76.61|RTXafkmlhbZT/-///...,,-.
Pelentong|my|1.52|103.82|lmnnnnnmnnml4.24323335:<
Cimahi|id|-6.87|107.54|kklllllmmmll656520-+,078
Londrina|br|-23.31|-51.16|klkjfefhjkkl530+++))+//1
Bucaramanga|co|7.12|-73.12|kkkkkkllkkjk,.246455564.
Hachiōji|jp|35.66|139.32|TUY_dgklhc]W,.33479683/-
Malacca|my|2.20|102.24|noooonnnnnnm3047414458=8
Nha Trang|vn|12.25|109.19|hijlmnmnmlkj*)),377:860-
Kerman|ir|30.28|57.08|WZ_flqrpmg_Y**+*'##%#%&(
Orūmīyeh|ir|37.55|45.08|ORX_ekookcYR-,/0.(&&&++,
Bahçelievler|tr|41.00|28.86|UVX]chjkgb[W532.,+(*+003
Tanta|eg|30.79|31.00|abeimpppolgc*)&%#####%&(
Jammu|in|32.74|74.86|^bgnstqoomga'()))+/0+&&&
Iskandar Puteri|my|1.39|103.62|lmnnnnnmnnml2.2321322499
Calamba|ph|14.21|121.17|klnoonmmmmlk0.++04777746
Tlalpan|mx|19.30|-99.16|bdfggeddcccb&%&*/5::7/(&
Herāt|af|34.35|62.20|VX_flqsrmg^X*,,*'####%')
Dongsheng|cn|39.82|109.98|HMT]dijgcZQJ&&'(*,0/.)'&
Gujrat|pk|32.57|74.08|adiotuqppnic)*+++-11,'&'
Tomsk|ru|56.50|84.98|?CLU^egd[RGA611/12123599
Ümraniye|tr|41.02|29.12|UVX]chjjfb[W643/-+(++114
Shihezi|cn|44.30|86.04|EJUbimonh^QH*)())*+*('(+
Nakuru|ke|-0.31|36.07|fggeddccdede/.2862571671
Hamilton|ca|43.25|-79.85|KLPXafihd[TN1//0/.--.001
Irbid|jo|32.56|35.85|]^bglopqolf_00,'&####'*.
Kota Bharu|my|6.12|102.24|lmnoooonnmlk7-..211459?>
Surrey|ca|49.11|-122.83|QSUX]addaYTQ74730/++.588
Meknes|ma|33.89|-5.55|]^acgkookgb]---,*&%&(,--
Puente Alto|cl|-33.61|-70.58|hgea[YYZ]adg&))'((''('''
Nyala|sd|12.05|24.88|mpsturonoqpm####').1(&##
Xinmin|cn|41.99|122.83|HMT^fjlkg^SJ&'(*-/10*+)'
Orenburg|ru|51.77|55.10|DFMZejlkcXLF1//,.-,,-./1
Albuquerque|us|35.08|-106.65|UY^chnonjd[U((('((--*)((
Bokāro|in|23.67|86.15|gjpturnmnmkg%&&&(.32.(%#
Asmara|er|15.34|38.93|gijjjkhghggf&&&(**+-*'&&
Sukkur|pk|27.70|68.86|ehnuzzwutrmg%%%%#%&%%###
Milwaukee|us|43.04|-87.91|JLRXagihd[TM1//100...//0
Wenchang|cn|19.55|110.80|cehknoonmkhd0///345651/1
Ile-Ife|ng|7.48|4.56|oqpomljjklno&(+/146574)%
Gombe|ng|10.29|11.17|oquuspnmnpqo###'+.02/'##
Hamhŭng|kp|39.92|127.54|LOU]cfijf_VN**+,/142-,,+
Kemerovo|ru|55.35|86.10|@DLV_fhe]SIB4/0012111466
Nasiriyah|iq|31.06|46.26|_chnuy{{yrga)(('%####%')
Bloemfontein|za|-29.12|26.21|mljfc__cgikm/.-+(&&&'++-
Sheffield|gb-eng|53.38|-1.47|SSVY]acc_ZVS541100010356
Santiago de Cuba|cu|20.02|-75.82|jjjkklnnmmkj))+,1.1143-*
Cuautitlán Izcalli|mx|19.64|-99.22|egijjhggefed&%'*-1553-(&
Benguela|ao|-12.58|13.40|jklkjfeeghij*+-*####%)++
Chuxiong|cn|25.04|101.55|]_dfhhggfca]*()+/6:840*)
Balbala|dj|11.56|43.11|klmoquwvsoml%%%%%%%%%&%%
Huaihua|cn|27.56|110.00|TW[dhknnjd^W31655300.111
Sishui|cn|35.65|117.28|PTZchmmlhcYR')(++-21,*+)
Muntinlupa|ph|14.39|121.05|klnoonmmmmlk0.++04777746
Zahedan|ir|29.50|60.86|Y]cinqrqnic](()('%%%%#&'
Banqiao|tw|25.01|121.47|_acgimnnlifb667677352246
Nanded|in|19.16|77.31|lptwxsnmnonl%#%%&,0/-'%#
Kozhikode|in|11.25|75.78|noppolkklmnn##%(,;;8//*&
Ulanqab|cn|40.99|113.13|FKRZcfhfaYOH&&()+/20-)'&
Cabinda|ao|-5.56|12.19|mmnmlihhjkll)*+,'##'&+,+
Ajegunle|ng|6.45|3.33|nooomlkjklnn&'+-142021+%
Pristina|xk|42.67|21.17|ORV[bfhid]UP//0120-,../0
Ogbia|ng|4.69|6.32|nonmlkjjjkmm')-0356673+'
Jiamusi|cn|46.80|130.31|?ENYbgjhcXKA*)*+1232/,*+
Korla|cn|41.76|86.15|KRZdimnmhaVM'&&&')*)&%&'
Kolhāpur|in|16.70|74.23|lnpqqljjkmmm##%&'065.*%#
Porto Velho|br|-8.76|-63.90|mmkmmmnpoonm<9;61,,)-148
San Miguel de Tucumán|ar|-26.82|-65.21|lkjfcaaehjlm...*('&&&+,/
Kuantan|my|3.81|103.33|lmnopoooonml3./51.002599
Sevastopol|ua|44.61|33.52|PQU[cgjjd]VQ1//-..,++-/1
Nellore|in|14.45|79.99|mortvtrqqoml%%#%&(++*-,(
Bremen|de|53.08|8.81|QQUZ_ceeaZUQ633023543647
Wanning|cn|18.80|110.38|egilnnnmlkif.---023562//
Owerri|ng|5.48|7.03|nponmlkjklmn&(,0357894*&
Kota Kuala Muda|my|5.59|100.37|oppoonnnmmnn-,0452369;:4
Sungai Petani|my|5.65|100.49|oppoonnnmmnn-,0452369;:4
Xinzhou|cn|38.41|112.73|KPV_fijhd]TM&'(*+.31/+(&
Kotō|jp|32.78|130.75|VW[bgilnje_X657228976035
Kalaburagi|in|17.34|76.84|mptvvqnmnoml##%&'+--.*%#
Tucson|us|32.22|-110.93|^_cglqqpnic])))'&&..)'')
Selayang Baru Utara|my|3.25|101.67|mnnnnnnnnnmm846:51346:?<
Ajmer|in|26.45|74.64|fiotwupnoplh#%#%%',,(%%#
Pingdu|cn|36.78|119.95|ORW_fjllhbXQ()(+,.21-++)
Fresno|us|36.75|-119.77|Z^bfkpsroiaY+++(&%##%&)+
Mbeya|tz|-8.90|33.45|hiihhgghjlli<991'####'-:
Juiz de Fora|br|-21.76|-43.35|kljigffghiij;551/+,+.5:;
Jebel Ali|ae|25.00|55.11|ghkpuwxxvrmi&'(%#######&
Calabar|ng|4.96|8.33|nonnmljjklmm')03689=;8-(
Oujda|ma|34.68|-1.91|Z]_bfkookfa]+,+++&%'(*++
Novokuznetsk|ru|53.76|87.14|BEMWaghf^TJC1../00100243
Ryazan’|ru|54.63|39.70|GHMXbegf^UMI731001101338
Ji’an|cn|27.12|114.98|VY^ejmpplgaY218654//-,/0
Sahiwal|pk|30.67|73.10|bekqvwtsrpje'())(*,,)&%&
Mersin|tr|36.81|34.64|Z[adhlnomic]/-,,*((((*+.
Nilüfer|tr|40.21|28.92|UVY_ejllhc]W4220-*()*./2
Leeds|gb-eng|53.80|-1.55|RSUX[_bb^YUR743101112577
Poznań|pl|52.41|16.93|NPU]cehhbZSO412//020/224
Aqsu|cn|41.18|80.28|LRZdilmmhbVM()'(*+++(')(
Ebute Ikorodu|ng|6.60|3.49|opponlkkkmno&'+-142031*%
Ananindeua|br|-1.37|-48.37|nmlmnnnoooooA?BA?843499@
Tanggu|cn|39.02|117.65|NRYbilmlibWP&&')*.1/+*)&
Pasir Gudang|my|1.46|103.91|lmnnnnnmnnml2.2321322499
Astrakhan|ru|46.35|48.04|LMT_glnmg^SM*))***('()**
Okara|pk|30.81|73.45|bekqvwtsrpje'())(*,,)&%&
Nansana|ug|0.36|32.53|klkjjjijjkkk106;91.14984
Kimhae|kr|35.23|128.88|SUZafhklhd[U)*+--/21.))(
Ar Raqqah|sy|35.95|39.01|X[agmsvuqkbZ.-,+)'(*((*-
Cuauhtémoc|mx|19.45|-99.15|bdfggeddcccb&%&*/5::7/(&
Shangluo|cn|33.87|109.93|ORX_dhjhc]VQ)*,.0/2120-)
Himeji|jp|34.82|134.70|UVYafimnje^W666225535225
Ibagué|co|4.44|-75.20|iihhhhiiihhh/04672//3773
Assiut|eg|27.18|31.18|bdhnrsssqnhc############
Hamadān|ir|34.80|48.51|ORYafnqqldYR..00,&%%#)+-
Qionghai|cn|19.24|110.46|dfilnonnmkhe0...13355200
Aparecida de Goiânia|br|-16.82|-49.24|llllkklmooll@>>2)&%(+5=@
Cangzhou|cn|38.31|116.85|OSZcjnnmicXP&''))-1/+*)&
Mohammadpur|bd|24.90|88.53|gjorqpnnonlh%%&',/20/)%#
Surakarta|id|-7.56|110.83|mmmnmmmnnnnm7742-+''(+26
Yuanping|cn|38.72|112.76|KPWagjkid]TL&''*+.21.+(%
San Salvador|sv|13.69|-89.19|nnponlmmkllm('),6?=>@;+(
Beihai|cn|21.48|109.12|abeimnnnmkgc--/.23430-,-
Van|tr|38.49|43.38|LMQW^eije]TN..110*()(--.
Sacramento|us|38.58|-121.49|Y[_chmqpng_X-,,)'&##%'*-
Thủ Đức|vn|10.85|106.77|mnoppnnmnmmm*(),3456871-
Üsküdar|tr|41.02|29.01|UVX]chjjfb[W643/-+(++114
Penza|ru|53.20|45.01|EFLWbfhg_VLG521./0/-.126
Mazār-e Sharīf|af|36.71|67.11|UX^fmsusng]W)+,+(####&))
Kandahār|af|31.61|65.71|X[cjquvupjc[***)%####%''
Hengshui|cn|37.74|115.68|OSZdjnnlibXQ&'')),10+*('
Dehradun|in|30.32|78.03|]afknmjjihd_'''&(,34-&%%
Erode|in|11.34|77.73|npstsqoooonm##%')(*)+-)'
Salta|ar|-24.81|-65.42|kihfcbbehjkk110*(&%%&),0
Serra|br|-20.13|-40.31|nomljiiijkkm8474201016;:
Esenler|tr|41.04|28.88|UVX]chjkgb[W532.,+(*+003
Daxing’anling|cn|52.33|124.71|8@IT^egd]QB8+*)+/2540+,-
Qui Nhon|vn|13.78|109.22|ghjlnpopnnki)((,277:85.+
Al Fayyum|eg|29.31|30.84|bdhmpstsqnhd&&%#######%%
Durgapur|in|23.52|87.31|hkqttrooonlh%%&&).32/(%#
Utsunomiya|jp|36.57|139.88|QRU]ceijf_YS537558;:9536
Victoria de Durango|mx|24.02|-104.66|bdfilliiggeb&%%%&-430)&&
Belford Roxo|br|-22.76|-43.40|mmlkhhghijjl83520,,,/489
Rahim Yar Khan|pk|28.42|70.30|ehntyyvttrlg%%&&%%'&&###
Ulhasnagar|in|19.22|73.15|noqrrpmlmppn#####2::1(%#
Guangyuan|cn|32.44|105.82|TW]dgjllfaZU++.0221034.+
Loni|in|28.75|77.29|cgmsuuqppoke%%&%&(--(%%%
Siliguri|in|26.71|88.43|cejlklklkkif%%&(.2530'##
Niterói|br|-22.88|-43.10|mmlkhhghijjl83520,,,/489
Ujjain|in|23.18|75.78|hkquwsmkmoli%###%+00+&%#
Hannover|de|52.37|9.73|PRU[adffaZTQ422022431325
Macapá|br|0.04|-51.07|mllmmmnoopon>>A@@=:2,+-7
Xianning|cn|29.84|114.32|UX]dilooke^W104432/---//
Thembisa|za|-26.00|28.23|kkjgebbeijjj0--)&&%%&,/2
Carrefour|ht|18.53|-72.40|kllmmnoonnlk.--,/-21241/
Matsuyama|jp|33.84|132.77|TUX_dgklhc]V665117755115
Bilimora|in|20.77|72.96|morsspnmnrqo#####,54,&%#
Kasur|pk|31.12|74.45|bekqvvrqqpjd())))*..*&%&
Atlanta|us|33.75|-84.39|XZaeilnmje^Y0./--/0.,*-/
Heroica Matamoros|mx|25.88|-97.50|dfiloqrrpmhe)(('()()-*))
Makati City|ph|14.55|121.03|jkmnnmllllkj0-,,26998744
Tonghua|cn|41.72|125.93|DIQ[cgihcYOF**,-0353---,
Mianzhu, Deyang, Sichuan|cn|31.34|104.22|VX^dhjllgc]W,,/2344245.+
Naberezhnyye Chelny|ru|55.74|52.42|DELVbehe^TKE732./2001558
Lipetsk|ru|52.59|39.55|GHNYcghgaVNI521//11./225
Kikwit|cd|-5.04|18.82|llmmmnmmmlll.-12-&%'+/21
Florianópolis|br|-27.60|-48.55|jjigdbbccegi=;:33231699:
Banan|cn|29.38|106.54|UX^dhjnnic]V1023650/2532
Newcastle|au|-32.93|151.78|kkigc__beghj/11///.--.20
Tuen Mun|hk|22.39|113.97|_adgkmmmljfb)+-.28651)((
Zhangye|cn|38.93|100.45|GKQX^ced^VNH&&''*,.-+'&%
Kirov|ru|58.60|49.66|BDLT^cfcZQID;4511323488:
Kashgar|cn|39.47|75.99|MRZdhlnmibVM&&&&((('&%%%
Mukim Pulai|my|1.53|103.67|lmnnnnnmnnml4.24323335:<
Najrān|sa|17.49|44.13|egjloqrqokhf&&'''%&'%%%%
Zhoukou|cn|33.61|114.65|RV[dinnmid[T()+,,,0/-++)
Pingliang|cn|35.54|106.69|MQW^dgigbZTO()*,-.0/0.)&
Duisburg|de|51.43|6.77|RSW[adffb[VR733122433458
Āsansol|in|23.68|86.98|gkpturnnnnkh%%&&(.32/(%#
Arāk|ir|34.09|49.70|QT[bhpsrmfZS.-0/+%%##)+,
Maipú|cl|-33.51|-70.77|hgea[YYZ]adg&))'((''('''
Homyel'|by|52.43|30.98|JKQZbfhgaWPL20/.100./002
Aktobe|kz|50.28|57.21|EFM[fknleYMH.-.,.,**+--/
Kota Kinabalu|my|5.97|116.07|ijkkkkjkjjjj83247789:==<
Talatona|ao|-8.92|13.19|lmmmkigghikk&'+,&###%&('
Kampung Larkin Lama|my|1.50|103.74|lmnnnnnmnnml4.24323335:<
Kota Damansara|my|3.15|101.58|mnnnnnnnnnmm846:51346:?<
Jalalpur Pirwala|pk|29.51|71.22|dglsxxvutqkf&'(('()''%%%
Mangaluru|in|12.92|74.86|nnooolkklmnn###&*=A<3.(%
Zhucheng|cn|35.99|119.40|OQW^dhjjgaXQ)*),,.22-+,*
Santa Marta|co|11.24|-74.19|kllmlmlllkkk#%&',++-01-'
Matsudo|jp|35.78|139.90|VWZafhlnjd^X-.434785850/
Hāthazāri|bd|22.51|91.81|hjnnommmnmkh#%'*/4872,&#
Lapu-Lapu City|ph|10.31|123.95|llmoonmmmmml0-,*,3424543
Karagandy|kz|49.80|73.10|BDKYchihaVKE.,-,-,-*),..
Loudi|cn|27.73|111.99|TV[chknmjd^W216552..-///
Sha Tin|hk|22.38|114.18|abdgklmmljfb)+-.17551)((
Dera Ghazi Khan|pk|30.05|70.64|cflrxyvutqkf&'(('()''%%%
Hecun|cn|36.53|114.11|OTZdinmlhbXQ&('**,00-+)&
Higashiosaka|jp|34.67|135.58|UVYafimoke^W788326756326
Pindi Bhattian|pk|31.90|73.27|bejpuwsrrpjd)*+,+-00,'&'
Cheboksary|ru|56.13|47.25|DFLVaege]TKF:43001111659
Pohang|kr|36.03|129.36|QSX_egjkgbZS**,-,.10.*+)
Shanwei|cn|22.78|115.35|abdgjlmmljgb)+,.1654.('(
Montería|co|8.75|-75.88|nooonnnnmmmn(')-3012232-
Ruiru|ke|-1.15|36.96|hiigfedeghgg-+165+)+)-70
Valledupar|co|10.47|-73.25|mnnnmmnmlllm%%&)-+*,.0.(
Belagavi|in|15.85|74.50|lnqrqkhhjllk##%')164.,&#
Ajman|ae|25.40|55.48|ghkpuwxxvrmi&'(%#######&
Jianshui|cn|24.28|101.22|_beghhhhgeb_)')-17;:51+)
Sancaktepe|tr|41.00|29.23|UVX]chjjfb[W643/-+(++114
Port Sudan|sd|19.62|37.22|jkmpswxxvrnk%#####%##%&%
Toluca|mx|19.29|-99.65|bceffdccbcba&%&)/5996/)&
Ciudad López Mateos|mx|19.54|-99.23|egijjhggefed&%'*-1553-(&
Al Khuşūş|eg|30.15|31.32|bcfkorrrpmhc((&%#####%%&
Jeju City|kr|33.51|126.52|UVY_dgklhd^W0....011/+-/
Omaha|us|41.26|-95.94|LOV^ejlkg_VO++-01/-.-,+,
Nishinomiya|jp|34.72|135.33|UUYafimnje^W787326646336
Masina|cd|-4.38|15.39|llmmljjjllkk..13/%#%(/43
Sahāranpur|in|29.97|77.55|cflruspponje&%&%&)-.)%%%
Vellore|in|12.92|79.13|lnqsusqqpnlk%%%&()+++-+(
Kurashiki|jp|34.58|133.77|TUYaehlnid]V877115625238
Campos dos Goytacazes|br|-21.75|-41.33|mnmljihiijjl83422/1.17;9
Angeles City|ph|15.15|120.58|mmoqponmmnnm'&')06:=93-)
Bhātpāra|in|22.87|88.40|hlprrqononli%&&'*0430*%#
Jijiga|et|9.35|42.80|ijkkkjiijjji&%'),,*-,)'&
Tula|ru|54.20|37.62|GHNXbege^UMI732102201339
Najaf|iq|32.03|44.35|^chnty}{wpf_)(''%####%&(
Raleigh|us|35.77|-78.64|WY^eilnmje^Y.-.-../.,+,.
Imus|ph|14.43|120.94|lmnponmllmml(''(/47:75/,
Xichang|cn|27.90|102.26|Z]bdffffda]Z''(,07754/('
Malegaon|in|20.55|74.53|mosvwsnmoqom####%*-,*&%#
Zaoyang|cn|32.13|112.75|TW]dimnmid]V+,-//.0//.-+
São José do Rio Preto|br|-20.82|-49.38|nnnmkjkmnonm642*('&&'-03
Caxias do Sul|br|-29.17|-51.18|jjifb__bcehi:76245536756
Karabağlar|tr|38.38|27.13|WY]bglooke^Y0/..*(+,)*-1
Okene|ng|7.55|6.24|pqqomljjkloo%&',024460&%
Uijeongbu-si|kr|37.74|127.05|MPW_fiklhbWO***,-/42,+-+
Bristol|gb-eng|51.46|-2.60|TTWZ^bdca[WT6210///00456
East London|za|-33.02|27.91|iiigfedddefh///,*()+,/01
Chéngguān Qū|cn|29.64|91.04|NPSVZ__^[XSO%%'(+2871'%#
Yazd|ir|31.90|54.37|WZagnsuspi_Y)(*)'%###%'(
Hargeysa|so|9.56|44.06|jkklmnnnmlki##&')*(+*'%#
Ōita|jp|33.23|131.60|VW[afhlmje_Y446227766113
Jincheng|cn|35.50|112.83|ORXagjkie_WP'(),,-10/,)&
Hongjiang|cn|27.11|110.00|UW[dhknnjd^W//3342.-+/,,
Modīnagar|in|28.83|77.57|cgmsutpopoke&%%%&',-(%%#
Taoyuan|tw|24.99|121.30|]^adfikjifc_778788574346
Eldoret|ke|0.52|35.27|hiihfeeeffgg-,05749:472-
Kansas City|us|39.10|-94.58|PSZagknmibYR,,./0.,-,,,,
Yan’an|cn|36.60|109.49|MQXafikid]UN&()+,-110,(&
Kaliningrad|ru|54.71|20.51|LMRY_cfe_XRN742/00212456
Skopje|mk|42.00|21.43|NPUZaehhc[UP//112/,+.-00
Kupang|id|-10.17|123.61|llmnmlmmnonm641*'&%%%%+4
Vereeniging|za|-26.67|27.93|kkjgdabdhjjj2.-+'&%%',02
Long Beach|us|33.77|-118.19|bbbddfhiigeb)**'%###%&')
Gaya|in|24.80|85.00|eiotvtononkg%%%%&*00,&##
Iloilo|ph|10.70|122.56|llnoonmmmmml.+)).7876641
Shouguang|cn|36.88|118.74|OSYbhlmlhcXQ')(++.32-,+)
Jingdezhen|cn|29.29|117.21|VY^eilpplgaY116434//,,./
Murcia|es|37.99|-1.13|]^acfknnkfa]1//-,'&'*-/0
Mesa|us|33.42|-111.82|bdglqvwvtnga(('%%%))'&&(
Halifax|ca|44.64|-63.58|LLOU[bffbZTO1/000/.--013
Morogoro|tz|-6.82|37.66|nnnlkjjjlmnn0.34.''(')-2
Marikina City|ph|14.65|121.11|jkmnnmllllkj0-,,26998744
Kenitra|ma|34.26|-6.58|__bcfhjkigca.--,)&#%',..
Seeb|om|23.67|58.19|hilqvwussqmi%&&%#######&
Cilegon|id|-6.01|106.05|mmnonnoooonn434521-+,166
Mykolayiv|ua|46.98|31.99|MOT[dhjjdZTO/--,./-+-,-.
Fukuyama|jp|34.48|133.37|UVYaehmnje^X454005414004
Staten Island|us|40.56|-74.14|PQV^dilkgaXS/.0///..--.0
Nanping|cn|26.64|118.17|Y[afikonkgb[12667713.,.1
Pereira|co|4.81|-75.69|iihhhhhihhgh015795225985
Ciudad Apodaca|mx|25.78|-100.19|cfhloqqqmjec''('()(),)('
São João de Meriti|br|-22.80|-43.37|mmlkhhghijjl83520,,,/489
Ambattur|in|13.10|80.16|lnprutrqqoll%%#%&(+,*..)
Kanazawa|jp|36.60|136.62|RSW^dgkmic[V?<;5457677;A
Gonder|et|12.60|37.47|lnopnlihjlll&&'(,.03.)&&
Mandaluyong City|ph|14.58|121.04|jkmnnmllllkj0-,,26998744
Mixco|gt|14.63|-90.61|efghgfffeeee,*+-7=;<=:0-
Paju|kr|37.76|126.77|NPW_eiklhbXP*)*,-.41,*-+
Jardim Presidente Dutra|br|-23.43|-46.43|ijiheddefhhi=970/..-0569
Longshan|cn|42.89|125.14|DIQ[dhjidZOF))*,/132-,++
Ikare|ng|7.53|5.75|oqpomkjiklnn%&)-034471&%
Nova Vida|ao|-8.91|13.22|lmmmkigghikk&'+,&###%&('
Vũng Tàu|vn|10.35|107.08|kklnonmmmllk+)),3466872/
Maracay|ve|10.25|-67.59|lmnmlkkkllll'&'*/557431*
Tamale|gh|9.40|-0.84|rttrpnmlmorr'(*.2469<3'&
Heyuan|cn|23.73|114.68|^adhkmnnmjfa+-2258450))*
Dĩ An|vn|10.91|106.77|mnoppnnmnmmm*(),3456871-
Kira|ug|0.40|32.63|klkjjjijjkkk106;91.14984
Esna|eg|25.29|32.55|fhlquxxxvrlg############
Huangshan|cn|29.71|118.31|SV[cgimmid]V31643411--/0
Ḩamāh|sy|35.13|36.76|XZ_ekorrojbZ20.,(&&''*,0
Jalgaon|in|21.00|75.57|losvwsnlnpnl##%#%+0/+&%#
Kurnool|in|15.83|78.04|mqtvvrpoooml###&'),,,+&#
Yola|ng|9.21|12.48|psvurpnmmprp##%)-./21)##
Tieling|cn|42.29|123.84|GKT^fjkkf]RI'')*-010++*)
Rạch Giá|vn|10.01|105.08|mnopponnmmml*(),2446771.
Amagasaki|jp|34.72|135.42|UUYafimnje^W787326646336
Manado|id|1.48|124.85|kkkkkkjkjjjj:642351.-148
Santo Domingo de los Colorados|ec|-0.25|-79.18|ijjjjiiiiihi>=??>8612369
Ţarţūs|sy|34.89|35.89|]^adhjmmljd_21-*'%&%&*,1
Mek'ele|et|13.50|39.48|hjjklligihhg&'')+,-/+)&&
Nazrēt|et|8.55|39.27|hjjjkjgghhhg''),./.0.+)'
Colorado Springs|us|38.83|-104.82|STX[cikjf_WS)),,,,//+)))
Huancayo|pe|-12.07|-75.21|ZZZ[]]]][[][0200*%%&+*//
Al Hillah|iq|32.46|44.42|^chnty}{wpf_)(''%####%&(
Mbandaka|cd|0.05|18.26|lmmllkkkkkkk+,021+*,042.
Malanje|ao|-9.54|16.34|jkjjllllkjii/.1/'###',10
Namp’o|kp|38.74|125.41|KNU]dhjkgaVN()),-/41,+,*
Ciudad General Escobedo|mx|25.80|-100.32|cfhloqqqmjec''('()(),)('
Bacolod City|ph|10.67|122.95|llnoonmmmmml.+)).7876641
Virginia Beach|us|36.85|-75.98|WX]cgkmlid^Y../.-.0/-,,.
Wafangdian|cn|39.62|122.01|ILS[cfiie]SL''(*-/10+,*(
Mansilingan|ph|10.63|122.98|llnoonmmmmml.+)).7876641
Kahama|tz|-3.83|32.60|kkkjkkklmmkj6154.&&&(-47
Hsinchu|tw|24.80|120.97|aacgilnmljfb556567352135
Katsushika|jp|35.73|139.85|VWZafhlnjd^X-.434785850/
Bornova|tr|38.48|27.24|WY]bglooke^Y0/..*(+,)*-1
Rāmgundam|in|18.80|79.45|lptwxtnmnoml%%%&&,21-)%#
Batman|tr|37.89|41.13|SUZbhottoh]U0/00-)**)+,/
Yongji|cn|34.87|110.44|RV]einomhbYS'(),-,///.*'
Lishui|cn|28.46|119.91|VX]dhjnnje_Y438667340/02
Udaipur|in|24.59|73.71|ehnrtqljlnkg###%%(..*%%#
Warder|et|6.97|45.34|noppoonnoonn##%()*)(('&%
Wenshan City|cn|23.36|104.25|[^dgiiiihdb],+,/25982/+*
Eslamshahr|ir|35.55|51.24|RTZbhnqpldYS--00-''&&*+,
Juba|ss|4.85|31.58|stsqpnmmoopq&'+01/10.0,&
Muratpaşa|tr|36.89|30.76|Z[_chmppmhb[1/-,*(**(*,0
Bắc Giang|vn|21.27|106.19|acejmoonmkhc..2023441-**
Şanlıurfa|tr|37.17|38.79|VX^djqutpi_X1/0.+'),)*,/
Kursk|ru|51.73|36.18|HIOYbegg_VOJ523/111-/126
Maheshtala|in|22.51|88.25|hlprrqononli%&&'*0430*%#
Nam Định|vn|20.43|106.18|cdgknooonlie,.1/23452-*)
Constantine|dz|36.37|6.61|WX[afkooje^X/./.,(&',,..
Patiāla|in|30.34|76.39|bfkrvuqopoje&&&%&',+(%%%
Boksburg|za|-26.21|28.26|iihfdaadghhi1..*&&%%&,02
Basuo|cn|19.10|108.67|efilnonnmlif**++-./12/+)
Campina Grande|br|-7.23|-35.88|nnmlkiiiklmm6598<=;72/.2
Ensenada|mx|31.87|-116.60|a_bcdehiifda))('%####%&)
Elazığ|tr|38.67|39.22|PRX_flqqleYR00010)(*(+-/
Jundiaí|br|-23.19|-46.88|iiiheddefhhi?:90/..-/57;
Xochimilco|mx|19.25|-99.10|bdfggeddcccb&%&*/5::7/(&
Shyamnagar|in|22.83|88.37|hlprrqononli%&&'*0430*%#
Dasmariñas|ph|14.33|120.94|lmnponmllmml(''(/47:75/,
Zhangjiajie|cn|29.13|110.48|TV[cgjmmic]V31455320/331
Mataram|id|-8.58|116.12|lmmmmmmmmnmm9852+)'%%'/6
Korhogo|ci|9.46|-5.63|prrqomlklnoo%%)-/0254/'#
Piracicaba|br|-22.73|-47.65|kkkjgffgijjk;75..,,+.247
Fujisawa|jp|35.35|139.48|UVY_dgjlhc^X./433785740.
Bissau|gw|11.86|-15.60|pqqqqomlmopo####)-6;8/%#
Zhongxiang|cn|31.17|112.58|TW[chknmid]U--010/0///.,
Sandakan|my|5.84|118.12|llmnnnnnnnml=530245659<>
Mawlamyine|mm|16.49|97.63|moppnkkjkmnn%%&)6?AA<2(%
Laval|ca|45.57|-73.69|FINWafihcYQJ1///000//101
Montes Claros|br|-16.73|-43.86|lmlkjiijlmkk:890-++)+1:;
Sunch’ŏn|kp|39.43|125.93|JNT^eiklgaUL))),.042,,,*
Sultangazi|tr|41.11|28.87|UVX]chjkgb[W532.,+(*+003
Uyo|ng|5.05|7.93|nponmlkjklmn&(-1468::5+&
Bei’an|cn|48.27|126.60|<BLWaghgaUH=)))+.232/+*+
Davangere|in|14.47|75.93|lnqrpljjkllk##%()-1/,+&%
Macheng|cn|31.18|115.02|SV[chknmid]V/.11000/--.-
Ado-Ekiti|ng|7.62|5.22|oppnmkjijlnn%').035473'%
Manizales|co|5.07|-75.51|hhhhgghhhggg1157:5336895
Masan|kr|35.13|126.83|QSXafikmidZT/-,--/21-+./
Buôn Ma Thuột|vn|12.67|108.04|ghjlllkkkjih*(),478;96/,
Stavropol|ru|45.03|41.96|NPU^eillf^UP101/10.,-./1
Shuozhou|cn|39.32|112.42|HLS[cghfaYPI''(*,/31/+(&
Kashiwa|jp|35.86|139.98|VWZafhlnjd^X-.434785850/
Ogbomoso|ng|8.13|4.24|prrpnmkjkmoo%&)-/22162&#
Buenaventura|co|3.58|-77.00|kllllllllkkk8598=;;;<<<<
Welkom|za|-27.98|26.74|mlkhebbeijll/--*'&%%&+-/
Sham Shui Po|hk|22.33|114.16|abdgklmmljfb)+-.17551)((
Machida|jp|35.54|139.45|TUY_dgklhc]W,.33479683/-
Zagazig|eg|30.59|31.50|abeimpppolhc*)&%#####%&(
Vinnytsya|ua|49.23|28.47|KMR[cfhhbYRM.,--000-.---
Ismailia|eg|30.60|32.27|abeiloqpolgc)(&%#####%&(
Ningde|cn|26.66|119.52|YZ^dgjnmkgb[23767724/-/1
Akola|in|20.71|77.00|lptwxtnmoqol%#%#%+0.+&%#
Kima Kieza|ao|-8.83|13.30|lmmmkigghikk&'+,&###%&('
Jiuquan|cn|39.74|98.52|JOWafjlke[SL%%&%&()(&%%%
Veracruz|mx|19.18|-96.14|jkmoppoonnkj'&&&)/322,)'
Bryansk|ru|53.27|34.32|HINXadfe^VOJ5220121/0125
Maltepe|tr|40.94|29.16|UVX^dhkkgb]W5320-+(*+/03
Sumgayit|az|40.59|49.67|TSW^ejmmibZU***('&%&')**
Tando Bago|pk|24.79|68.97|ilquwurqrsoj#####%&&&###
Kuala Terengganu|my|5.33|103.14|kkmnnnmmmlkj5..1101248<<
Toyota|jp|35.08|137.15|TUYaehlmjd]V535336856316
Matadi|cd|-5.84|13.46|lmmmkiggikll*+-.)##&&+.-
Al Kharj|sa|24.16|47.33|cfkpwz{zxrke(')*&#####%'
Wong Tai Sin|hk|22.35|114.18|abdgklmmljfb)+-.17551)((
Minna|ng|9.62|6.55|qrtromkklnqp##%(-0244,##
Mandaluyong|ph|14.58|121.04|jkmnnmllllkj0-,,26998744
Xalapa de Enríquez|mx|19.53|-96.92|dfhklkjkjhfd-+-,,13241.+
Rajpur Sonarpur|in|22.44|88.43|hkopqpnnnnlh%&&'*/230*%#
Taman Petaling|my|3.20|101.65|mnnnnnnnnnmm846:51346:?<
Shinagawa|jp|33.64|133.01|STX^cfijgb[U555227756114
Al Ḩasakah|sy|36.50|40.75|XZafmswwrkbY/...*)),*)+.
London, Canada|ca|42.98|-81.23|KLQXafhhd[TN30010..-/012
Awasa|et|7.06|38.48|jkkjhgffghii((*///.0.,*(
Chimoio|mz|-19.12|33.48|lkkjhgfhklml11/*'(('()-0
Tando Allahyar|pk|25.46|68.72|hlqvxvsrstoi#%###%''&###
Daloa|ci|6.88|-6.45|oqponmkklmmm%)-.231554,&
Bogura|bd|24.85|89.37|gjoqponnnnlh%%&)-021/)%#
Barra da Tijuca|br|-23.00|-43.37|mmlkhhghijjl83520,,,/489
Dingxi|cn|35.57|104.62|KNT[adfe_XRL')+,.0202.)&
Bamenda|cm|5.96|10.15|hihifedddefg%'069;<?>;+&
Tver|ru|56.86|35.90|GINWadfd]UMI942022222548
Thái Nguyên|vn|21.59|105.85|bcfjnooonkhd..1013540-**
Boa Vista|br|2.82|-60.67|ooonmllmoppo-,.3=@>:3/.0
Rio Branco|br|-9.97|-67.81|mmmnmmnnoonm@=?71,*+/69<
Oakland|us|37.80|-122.27|Z]^_bdeffd_Z-..*(%##%'+.
Christchurch|nz|-43.53|172.63|cca^ZWWWZ]^a,-./0222//./
Korba|in|22.35|82.70|hkpuwtnmnnli%%&%&,43-'##
Takamatsu|jp|34.33|134.05|UVYaehlmid^W556115535215
Kowloon City|hk|22.33|114.19|abdgklmmljfb)+-.17551)((
Santos|br|-23.96|-46.33|jjjhfedefhhi<8711./-2569
Petrolina|br|-9.40|-40.50|mnnnmlmmoqpp6897:671.+/1
Mauá|br|-23.67|-46.46|jjjhfedefhhi<8711./-2569
San Juan|pr|18.47|-66.11|hhijklkllkji:4233598768:
Alor Setar|my|6.12|100.36|opqpoonnnnnn+*.252358:92
Tongchuan|cn|34.90|108.95|PTZbglmke_WQ(**,--/.0/+'
Pasay|ph|14.54|121.00|jkmnnmllllkj0-,,26998744
Nuevo Laredo|mx|27.48|-99.52|beinqsttqlfc'&&&('&')'''
Toyama|jp|36.70|137.22|QRV^dgkmhc[U?;;5458777:@
Tétouan|ma|35.58|-5.37|]^_bdhjkhea^..--*&%%)-..
Beylikdüzü|tr|40.98|28.64|TUX]chjjfaZV5330-+(*+/03
Việt Trì|vn|21.32|105.40|cehloppoolie-.1023651-*)
Azcapotzalco|mx|19.49|-99.19|bdfggeddcccb&%&*/5::7/(&
Tampa|us|27.95|-82.46|dfhknooonlhe+**)*1361,**
Bunamwaya|ug|0.25|32.56|klkjjjijjkkk106;91.14984
Magnitogorsk|ru|53.40|59.01|BDKXcgigaVJD0/.-.//..1/1
Tulsa|us|36.15|-95.99|VX_eimppke^W*+,-/-++,+++
Jhānsi|in|25.46|78.58|ejpuxvpnoplg%%%%%)0/*%%#
Tseung Kwan O|hk|22.33|114.25|abdgklmmljfb)+-.17551)((
Ciudad Bolívar|ve|8.12|-63.55|ooqqponoppoo+)()0754/..-
Kampung Kangkar Teberau|my|1.53|103.75|lmnnnnnmnnml4.24323335:<
Koumassi|ci|5.30|-3.97|mnnnmkjijlmm'(-0591/052+
San Nicolás de los Garza|mx|25.74|-100.30|cfhloqqqmjec''('()(),)('
Guyuan|cn|36.01|106.28|LOU]cfhfaYSM'(*+,-0/0-(&
Minneapolis|us|44.98|-93.26|GJQZchjie[RJ-,-/00-..--.
Jayapura|id|-2.53|140.72|mmmmmmlmmmnn668632212345
Thoothukudi|in|8.77|78.13|mnpponmmnmmm%&&'&%%%&,-)
Ardabīl|ir|38.25|48.29|OPU[bgkkfaVQ--///)(()-.,
Ballari|in|15.14|76.92|mptvupnmnnml###&(())+*&%
Chaoyang|cn|41.57|120.46|HMT^fjkjf]RJ&&'),110+*'%
Gaza|ps|31.50|34.47|_bdiloqqolgb,,(&#####&'*
Maringá|br|-23.43|-51.94|kkjiedegijjk420+++))+//1
Yokosuka|jp|35.28|139.67|WWZaegkmjd_Y/06447747621
Kom Ombo|eg|24.48|32.95|gimrvyyywsmh############
Nagasaki|jp|32.75|129.88|VX[bfhlmjf_X977328765158
Gujangbagh|cn|37.11|79.93|NT^fjnonjcXO%%%#%&&%%#%%
Tonalá|mx|20.62|-103.24|gilnomjjjjig%%%%'1652+%%
Zhijiang|cn|30.42|111.75|UX]dilonje^W..12210/.0/-
Panama City|pa|8.99|-79.52|llmnmlllkkjk-*),77::6:<4
Uvira|cd|-3.40|29.14|jjjjjjkllljj:4971('(.5=:
Hirakata|jp|34.81|135.65|UVYafimoke^W788326756326
Ivanovo|ru|57.00|40.97|FGMWadfe]TLH832102112448
Cumaná|ve|10.46|-64.18|kjkllkklllkk)()(+122/-.,
Newcastle, South Africa|za|-27.76|29.93|ihhec_acfghi2/-*'&%'(.01
Gumi|kr|36.11|128.34|PRXafjklhcYR**+,,.21-*,*
Jixi|cn|45.29|130.96|AENXafigcXLC))*,1333/-**
Diadema|br|-23.69|-46.62|jjiheddefghi>:811//.267:
Kuching|my|1.55|110.33|lmnooooonnnmA=;:87588>@B
Gifu|jp|35.42|136.76|UVZbfimoke^W655226756326
Caruaru|br|-8.28|-35.98|lllkjhghikll77;:>?>;7113
Tongling|cn|30.95|117.78|SV[chknnje]V/0321100-,..
Tarlac City|ph|15.48|120.60|mmoqponmmnnm'&')06:=93-)
Toyonaka|jp|34.78|135.47|UUYafimnje^W787326646336
Kassala|sd|15.45|36.40|pruxxvrqsusq###%'(,-)&##
Miyazaki|jp|31.92|131.42|XZ^cgimmkfaZ02633:9:7211
Lekki|ng|6.45|3.48|nooomlkjklnn&'+-142021+%
Antofagasta|cl|-23.65|-70.40|eedb_^]^_abc%*%%#######&
Bhāgalpur|in|25.24|86.97|fiorrqnnnnkg%%%%(+0/,'##
Agartala|in|23.84|91.28|hjnoonnnnnli%&'-03440+&%
Bida|ng|9.08|6.01|rttspnlkmorr##%).0134-##
Bunia|cd|1.56|30.25|jjihhgggghhh..3770/13740
Antakya|tr|36.21|36.16|XZ_chkmnliaZ210-*''(),,1
Quận Mười|vn|10.77|106.67|mnoppnnmnmmm*(),3456871-
Sunshine Coast|au|-26.66|153.08|kkjheccdghjk/32-.,*)*-.0
Kisumu|ke|-0.10|34.76|mmmkkjjkllll205983034773
Luhansk|ua|48.57|39.31|JKQ[dhjicXQL532.//.,,/15
Bengkulu|id|-3.80|102.27|nnnnooooooon414531101587
Barinas|ve|8.62|-70.23|nnonmlllmmmm''*0356532-)
Hancheng|cn|35.46|110.43|PU[dhmnlgaXR'(),,,///-*&
Vitória da Conquista|br|-14.87|-40.84|jjjihffghiij88;677841298
Wichita|us|37.69|-97.34|SV]chmpojdZT)*,-0.,,++**
Al Hoceïma|ma|35.25|-3.94|]^abeilliea^-,+,*&%&(+,,
Szczecin|pl|53.43|14.55|NOU[beggaYSO624/00202224
Delmas|ht|18.54|-72.30|kllmmnoonnlk.--,/-21241/
Liaozhong|cn|41.51|122.72|HMT^fjlkg^SJ&'(*-/10*+)'
Vila Velha|br|-20.33|-40.29|nomljiiijkkm8474201016;:
Sejong|kr|36.59|127.29|ORXafjllhbXQ,,+,-.32,+.-
Cazenga|ao|-8.84|13.28|lmmmkigghikk&'+,&###%&('
Samsun|tr|41.28|36.34|SUX]bfijfbZU21222/)*,/01
Tanga|tz|-5.07|39.10|oponllkklmno+*156--//030
El Obeid|sd|13.18|30.22|mpsvvtpoprqm####')./+'##
Lobito|ao|-12.36|13.54|jkkkjgefghij++.+%###%),,
Saurimo|ao|-9.66|20.39|jkkkmlmnnmkk1230'##%(,23
Bauru|br|-22.31|-49.06|mmlkighjklll752,+*))+014
Bello|co|6.34|-75.56|ghhhgghggggg0157<6469;:4
Pasto|co|1.21|-77.28|aaaabaaabaa_1146510./565
Gaomi|cn|36.38|119.75|ORW^eikkhbYQ())+,-21-++*
Santa Fe|ar|-31.65|-60.71|nljgc__bdgjm,+,,*(((*-,-
San-Pédro|ci|4.75|-6.64|lmmmljiijkll'()-7815442*
Gauriganj|in|26.21|81.69|eiouwupopplg%%%#%(-/+&##
Makurdi|ng|7.73|8.52|qssqomllmnpp##&*./122-%#
Palu|id|-0.91|119.87|lllmlllmmmll754111/.-.26
Takoradi|gh|4.90|-1.76|mmnmmkjijkmm*+/29<43493-
Samut Prakan|th|13.60|100.60|nopqppoonnon&&'+234783)%
Arlington|us|32.74|-97.11|Z]cgkorrnhb[+*,+-+()+**+
Khamis Mushait|sa|18.30|42.73|cdfilnnnligd&&'''%&(%%%%
Ambato|ec|-1.25|-78.62|aaaaa___aaba2578932..132
Carapicuíba|br|-23.52|-46.84|jjiheddefghi>:811//.267:
Ojo de Agua|mx|19.68|-99.01|egijjhggefed&%'*-1553-(&
Windhoek|na|-22.56|17.08|mljheccfillm10/)&%#%&(*,
Abomey-Calavi|bj|6.45|2.36|noonnlkjklnn&'*.250.11*%
Bochum|de|51.48|7.22|QRV[_ceeaZUQ733133533458
Suita|jp|34.76|135.52|UVYafimoke^W788326756326
Chak Jhumra|pk|31.57|73.18|bejpuwsrrpjd)*+,+-00,'&'
Kahramanmaraş|tr|37.58|36.93|QSX_ejnokdYS1000/)'*(+-0
Chongzuo|cn|22.38|107.37|_aeimnoonkgc.-1/15440-+-
Okazaki|jp|34.95|137.17|VWZafhlnje_X0132266363/0
Xico|mx|19.28|-98.94|bdeffdccbcba&%&*05997/(%
Iztacalco|mx|19.40|-99.10|bdfggeddcccb&%&*/5::7/(&
Kākināda|in|16.96|82.24|kmprtrooonmk%%#%'+./--(%
Betim|br|-19.97|-44.20|klkjhhhikljk<76-*(((+3:=
Las Palmas de Gran Canaria|ic|28.10|-15.42|bbcdegiiigec(''&%###%'((
Cotabato|ph|7.22|124.25|mnooonmmnnnn0--,15543421
Bawshar|om|23.58|58.40|hilqvwussqmi%&&%#######&
Latur|in|18.40|76.57|losuvqmlmnmk##%&&,...)%#
Tanzhou|cn|22.26|113.47|_adhkmnnmjfb+,/039751*))
Mazatlán|mx|23.22|-106.42|ghhilnnnnmkh%%###(121)%&
Nizhny Tagil|ru|57.92|59.97|BDLU^debZQHC522014343555
Irapuato|mx|20.67|-101.36|gikmnljjiihf&%%&*.22/*&%
Ichinomiya|jp|35.30|136.80|UVZbfimoke^W655226756326
Aswān|eg|24.09|32.90|gimrvyyywsmh############
Savar|bd|23.85|90.25|hkoponnnnnli%%'+/2330*%#
Iaşi|ro|47.17|27.60|MPU^eikke]UO/-..00/+-,-.
Krugersdorp|za|-26.09|27.78|jihfcaadgiii1..+'&%%&,03
Pānihāti|in|22.69|88.37|hlprrqononli%&&'*0430*%#
Shibganj|bd|25.00|89.32|gjnponnnnmkh%%&).131/)%#
Caucaia|br|-3.74|-38.65|mmllllllmnmn<<??=83-*,-0
Iquitos|pe|-3.75|-73.25|nnnnmmnnonnn88<997554578
Toyohashi|jp|34.77|137.38|VWZafhlnje_X0132266363/0
Hechuan|cn|29.99|106.26|VY_eikooic]W0/02540/2531
Pétionville|ht|18.51|-72.29|kllmmnoonnlk.--,/-21241/
Rajamahendravaram|in|17.01|81.78|knqsurononmk%%%&',01.,'%
Cariacica|br|-20.26|-40.42|nomljiiijkkm8474201016;:
Dhule|in|20.90|74.78|mosvwsnmoqom####%*-,*&%#
Yanzhou|cn|35.55|116.83|QT[cimnmicYR'((+*,10+*+(
Minato|jp|34.22|135.15|UVYaehlmjd^W556226646324
Puchong|my|3.00|101.62|nooooononnnn5257413459=;
Ondo|ng|7.09|4.84|oqpomljjklno&(+/146574)%
Pingyin|cn|36.28|116.45|PT[djnnmicYR&('**,10+**(
Rohtak|in|28.89|76.59|cgmsvuqppoke%%%%&',+'%%%
Bhawana|pk|31.57|72.65|bejpuwtrrpjd(*+,+,//+'&'
Rustenburg|za|-25.67|27.24|lljhfccfjkkl0.-*&%%%&+.1
Bakersfield|us|35.37|-119.02|[_cfjnqqnib[***(&%##%&')
Xuanhua|cn|40.61|115.06|GLS[dgigcZPH&'(*+03/-*('
Emalahleni|za|-25.87|29.23|jiigebbdgiii0--)&&%%&,01
Bafoussam|cm|5.48|10.42|jjjihgfefghi&(169;;?><-&
Thủ Dầu Một|vn|10.98|106.65|mnoppnnmnmmm*(),3456871-
Takasaki|jp|36.33|139.02|UVYafhlmic]W-.2348:784/-
Seremban|my|2.73|101.94|nooooononnnn5257413459=;
Miguel Hidalgo|mx|19.43|-99.20|bdfggeddcccb&%&*/5::7/(&
Nagano|jp|36.65|138.18|NOS[beije^WQ<99557:9856=
Tawau|my|4.24|117.89|kklmmmmmmmlk9643547658::
Dachang|cn|31.31|121.42|TVZbfinmjd^V102224010000
Đống Đa|vn|21.01|105.83|bcfjnoponkhd..2013440-*)
Chitungwiza|zw|-18.01|31.08|iiihfddgjkji2/,(%%%%%(.2
Fenghuang|cn|27.94|109.60|UW]dhknnjd^W31655400-111
Umuahia|ng|5.52|7.49|oppomlkkklnn&'+.246783(%
Puerto La Cruz|ve|10.21|-64.63|mmnoonmnnnnn&&&'*034.--)
Uşak|tr|38.67|29.41|SUY^eimmicZU0//0/+()),-1
Bharatpur|np|27.68|84.44|cfloponnmlie&%%&)-10,&#%
Itaquaquecetuba|br|-23.49|-46.35|ijiheddefhhi=970/..-0569
Natore|bd|24.41|88.99|gkprrpooonli%%&',/20/)%#
6th of October City|eg|29.82|31.05|acgkorrrpmhc''%%######%&
Leicester|gb-eng|52.64|-1.13|STVY^bdcaZVS43000/00/244
Cascavel|br|-24.96|-53.46|kkjhcbcefhjk21/---,+-0/0
Canberra|au|-35.28|149.13|jifb[XWY]beh121--1/-.031
Avellaneda|ar|-34.66|-58.37|kjhda][^adgj,,,,+*+++.--
Praia Grande|br|-24.01|-46.40|kkkjgfeffhij<8821/1.3689
Nara-shi|jp|34.69|135.80|UVYafimoke^W788326756326
Ahilyanagar|in|19.09|74.74|mpsuvqmlmonm##%%%+,+-(&%
Kollam|in|8.88|76.58|noponmllmmmn%&',-76201-'
Huanggang|cn|30.45|114.87|UX]eilpokf^W0/3211/-,-/.
Bradford|gb-eng|53.79|-1.75|RSUX[_bb^YUR743101112577
Sukabumi|id|-6.92|106.93|llmmmmmnmnmm545631/,-177
Bilāspur|in|22.08|82.16|hkquxsmmmnli%&&%&,43.'##
Malabon|ph|14.67|120.94|mmoppnmlmmmm'&&'/69;84.)
Franca|br|-20.54|-47.40|iihhfffhjkii954+)''')/36
Cleveland|us|41.50|-81.70|MOT[chjif^VP53322/.-.013
Iseyin|ng|7.97|3.60|pqqpnlkjkloo%&*.022254'%
Etobicoke|ca|43.64|-79.57|JKPXafihdZSM1..0/.--.0/1
Yenagoa|ng|4.93|6.27|nonmlkjjjkmm')-0356673+'
Gboko|ng|7.32|9.00|prrqnmlklmoo%%(-024551&#
Samba|ao|-8.88|13.20|lmmmkigghikk&'+,&###%&('
Olinda|br|-8.01|-34.86|mmmlkkiijklm87::=?@>8234
Pyeongtaek|kr|36.99|127.09|ORXafjllhbXQ,,+,-.32,+.-
Petare|ve|10.48|-66.81|jklllkkkllkk+***/897322.
Bến Cát|vn|11.15|106.60|mnoppnmmmmml)'(,3567860,
Anqiu|cn|36.43|119.19|ORX_fjllhbXQ())+,.22-,,*
Alanya|tr|36.54|32.00|VWZ_eimmje^X2/.,+)*))+-1
Larkana|pk|27.56|68.21|ehouz{xuusmg%%%%#%&%%###
Al Qadarif|sd|14.03|35.38|qtvxwuqoqttr###%)+.1+'##
Hrodna|by|53.68|23.83|JLQYadff_WPL531/002//124
Cibinong|id|-6.48|106.85|mmnooooooonn434520-+,166
Nawabshah|pk|26.24|68.40|gjpvzzwuutnh#####%&&%###
Keelung|tw|25.13|121.74|__bfilnnlieb888787454467
Malmö|se|55.61|13.00|OORX]bdd_XSP632011222546
Jizhou|cn|37.55|115.57|OSZdjnnlibXQ&'')),10+*('
Manukau City|nz|-36.99|174.88|efdb_][[]_ad.-0366776310
Maradi|ne|13.50|7.10|losvvsonprqm###%(,02-&##
Burewala|pk|30.17|72.65|cflrwxutsqke&'((()+*(&%&
Ataşehir|tr|40.98|29.12|UVX^dhkkgb]W5320-+(*+/03
Blumenau|br|-26.92|-49.07|kkjhdcbddfhj?<:453417:9:
Nanqiao|cn|30.92|121.45|TVZbgjnnje^W213224010001
Mingora|pk|34.78|72.36|YZ_glqommic[*,/0--/1-)((
Santarém|br|-2.44|-54.71|mllmmmnopoon;<@?>93.,+,2
Wuppertal|de|51.26|7.15|QRV[_ceeaZUQ733133533458
Ulan-Ude|ru|51.83|107.60|:AKU^ege[RE=*(')+.00-*,-
Huocheng|cn|44.05|80.87|HKU_eikkf]SK++*+,,,*()++
Ijebu Ode|ng|6.82|3.92|opponlkkkmno&'+.133243*%
Maseru|ls|-29.32|27.48|kjhea^^bfhij1/.+(&&&',-0
Bhilwara|in|25.35|74.64|fjotwtomoplh####%(-/)%%#
Aurora|us|39.73|-104.83|STY]djmlh_XS)*,-.-..+*)*
Viciebsk|by|55.19|30.20|JKPYbegf_VOK741012202446
Sultanbeyli|tr|40.96|29.27|UVX^dhkkgb]W5320-+(*+/03
Taraz|kz|42.90|71.37|LOWaglnmg_TN--.--*(''*,-
Yangsan|kr|35.34|129.03|SVZaehjlhd]V*+,--/21/*+)
San Jose del Monte|ph|14.81|121.05|jkmnnmllllkj0-,,26998744
Abū al-Kahṣīb|iq|30.44|47.88|adinvz{{yrhc*()(%####%()
Gwangmyeong|kr|37.48|126.87|NQW_eiklhcXQ+**,,-31,+.,
Zanjan|ir|36.68|48.50|NQV^dknnjbWQ..01/''&&+,-
Neiva|co|2.93|-75.28|iiiiiiiiiihh/04664312584
Iwaki|jp|37.05|140.88|QRU[adgif_YT857558:98549
Vladimir|ru|56.14|40.40|FGNWaege]TLH832102112447
Tete|mz|-16.16|33.59|ooonmkkmprsq2/-(&&&&%&*0
Bacoor|ph|14.46|120.94|lmnponmllmml(''(/47:75/,
Uberaba|br|-19.75|-47.93|klljiiikmmkl954+(&%&(/36
Wakayama|jp|34.23|135.17|UVYaehlmjd^W556226646324
Brahmapur|in|19.31|84.79|ikmnoomnnnlj%%%&'+./-,&#
Fengshan|tw|22.63|120.36|fgilmnnnnmkg221035352002
Fatih|tr|41.02|28.94|UVX]chjkgb[W532.,+(*+003
Misratah|ly|32.38|15.09|_acfilmnmjfa++)&&%##&')-
Cuíto|ao|-12.38|16.93|gggghggikigf424.&###'/54
Benito Juarez|mx|19.40|-99.16|bdfggeddcccb&%&*/5::7/(&
Qyzylorda|kz|44.85|65.51|JKUbjoqoh^RK/-,+*('&')+.
Sinjhoro|pk|26.03|68.81|gkqvzyvtttni##%#%%&&&###
Kawagoe|jp|35.91|139.49|TUY_dgklhc]W,.33479683/-
Takatsuki|jp|34.85|135.62|UVYafimoke^W788326756326
Muzaffarpur|in|26.12|85.39|ehnrsrooonlg%%%%')/.+&##
Tapachula de Córdova y Ordóñez|mx|14.91|-92.26|pqrrqppppopp%%&+496897*%
Lhoka|cn|29.24|91.77|NPSVY^]]ZWRO&&').4883)&%
Villahermosa|mx|17.99|-92.94|lnprrrqrqoml-+)(,32465..
Setapak|my|3.21|101.73|mnnnnnnnnnmm846:51346:?<
Mahilioŭ|by|53.91|30.34|IKPYbegf_VOK7420111/1346
Bandar Abbas|ir|27.19|56.28|efinsuutsqkg)((&%##%##%'
Ras Al Khaimah|ae|25.79|55.94|ghkqvxyxvsmi&&(%######%&
Cabimas|ve|10.40|-71.45|nnnooooppono%%&(-++,..,'
Kendari|id|-3.98|122.52|mmmmllllmnnn76410/-*)+/7
Anaheim|us|33.84|-117.91|aabdegjkjgda)*)'%###%&')
Tarsus|tr|36.92|34.89|Z[adhlnomic]/-,,*((((*+.
Pengze|cn|29.90|116.55|UW]dikookf^W005433//,,..
Bahir Dar|et|11.59|37.39|jlmmligghijj&'')-004/*&&
Punāsa|in|22.24|76.39|knswyuomoqnl####%*0/+&%#
Xilinhot|cn|43.94|116.07|@ENXbfhgaWKB''((,120+(((
São José dos Pinhais|br|-25.53|-49.21|hhgebaabcefhA=<675527;9=
Quelimane|mz|-17.88|36.89|oonmkjikmnoo5331,-.*((*/
Arkhangel’sk|ru|64.55|40.55|DEKQX_c_YQKG:651122469:<
Muzaffarnagar|in|29.47|77.70|cflrutpponje&%&%&',-(%%#
Hulunbuir|cn|49.21|119.76|9?IVagif_TF;'&'(+.10,)((
Dumai|id|1.67|101.44|oopooooooonn4146312448<9
Sikasso|ml|11.32|-5.67|prttromlmoqp##&)-1575-%#
Sanandaj|ir|35.31|47.00|PSY_fmrqmeYS..00,&%%%),-
Chita|ru|52.04|113.49|:AJT]egd[QD;(''),034.))*
San Pedro, Philippines|ph|14.36|121.05|klnoonmmmmlk0.++04777746
Alicante|es|38.35|-0.48|]^adgkmnkfb^2//.,('(+-.0
Bimbo|cf|4.26|18.42|nppnmlkkklmm&)-.201435.'
Kalemyo|mm|23.19|94.06|hjoqqnmlmljg#%(+/2451,'#
Long Bien|vn|21.03|105.90|bcfjnoponkhd..2013440-*)
Camagüey|cu|21.38|-77.92|jklmnnooomlk)())12/112-)
Ambon|id|-3.70|128.18|mmmnnmmmmmmm11379<:722/1
Brest|by|52.11|23.72|KMS[begfaXRM430/112//113
Ribeirão das Neves|br|-19.77|-44.09|klkjhhhikljk<76-*(((+3:=
Chifeng|cn|42.27|118.96|HLS]eikie[QI&&'),220,)&%
Central Coast|au|-33.43|151.37|kjhfc__adghj/10.-0--..10
Corrientes|ar|-27.47|-58.83|onmieccfhjln++++))('),,,
Hŭngnam|kp|39.84|127.63|LOU]cfijf_VN**+,/142-,,+
Gwagwalada|ng|8.94|7.08|prsqnmkklnpp##%).1234-##
Avadi|in|13.11|80.11|lnprutrqqoll%%#%&(+,*..)
Yunlong|cn|34.25|117.25|QU[dimnmidZS(**-,-20-++*
Koshigaya|jp|35.89|139.79|VWZafhlnjd^X-.434785850/
Coventry|gb-eng|52.41|-1.51|STVZ^bdcaZVS52110//0/344
Belgorod|ru|50.60|36.58|IJPZcgihaXPK311.0/0,./03
Toamasina|mg|-18.15|49.40|lmlkjhgghikl:8:674653238
Logan City|au|-27.64|153.11|kkjifdcdghjk021..-+*+./0
Ōtsu|jp|35.00|135.87|UVYafimoke^W788326756326
Kosti|sd|13.16|32.66|oruxwuqpqtsp####'(-.*'##
Qitaihe|cn|45.77|131.00|@ENYbgihcXKB*)*+1333/-**
Doha|qa|25.29|51.53|dfiouxxxvrlg''(&######%&
Kadapa|in|14.48|78.82|lpsuurpoonlk##%&()+++,)&
Nakano|jp|35.70|139.67|VWZafhlnjd^X-.434785850/
Cirebon|id|-6.71|108.56|llmmmmmmnnmm6544/.*)).56
Turmero|ve|10.23|-67.47|iijjjihiiiii*)),/576432-
Tokorozawa|jp|35.80|139.47|TUY_dgklhc]W,.33479683/-
Cabanatuan City|ph|15.49|120.97|mmoqponmmnnm'&')06:=93-)
Pizhou|cn|34.31|117.95|QU[cilnmidZS(+*-,-20-++*
Dire Dawa|et|9.59|41.87|lmooqrqppoml%%'(**)+*(&%
Annaba|dz|36.90|7.77|]]_cfknnkgc^1///,'%&+-/0
Iligan|ph|8.23|124.24|llmnnmmmmmml1.-,17765642
Soledad|co|10.92|-74.76|nnooooooonnn###'--+/13-&
Temara|ma|33.93|-6.91|^_bcfikljgc_-,,,)&%%'+--
Paulista|br|-7.94|-34.87|mmmllkjjklmm87;:>??<7214
Obalende|ng|6.45|3.42|nooomlkjklnn&'+-142021+%
Kukatpally|in|17.48|78.41|knrtupmlmmkj##%&',/0-*%#
Laixi|cn|36.86|120.53|NPV]dhjkgaWP))(+,-21,++*
Dihok|iq|36.87|42.99|XZafmtxxtkbZ1//.*&''&)+-
Kaluga|ru|54.53|36.27|GINXadfe^UNJ842022201449
Bắc Từ Liêm|vn|21.07|105.75|bcfjnoponkhd..2013440-*)
Celaya|mx|20.52|-100.81|egjlmkiihhfe&%%&).00.*&%
Serekunda|gm|13.44|-16.68|npqqponmmopo####%)064+##
Kafrul|bd|23.79|90.37|hkoponnnnnli%%'+/2330*%#
Karşıyaka|tr|38.46|27.11|WY]bglooke^Y0/..*(+,)*-1
Port-Vladimir|ru|69.42|33.11|GFJOTY^[WOKI645335345858
Makiyivka|ua|48.05|37.93|KLR]dgjicYRL300.00.,-.02
Cuernavaca|mx|18.93|-99.23|loqrqonmlmll%#%&+3454,&%
Markham|ca|43.87|-79.27|KLPW_ehgcZSN0..//.--.0/0
São Vicente|br|-23.96|-46.39|jjjhfedefhhi<8711./-2569
Kaesŏng|kp|37.97|126.55|NPW_eiklhbXP*)*,-.41,*-+
Tungi|bd|23.89|90.40|hkoponnnnnli%%'+/2330*%#
Randburg|za|-26.09|28.00|iihfdaadghhi1..*&&%%&,02
Safi|ma|32.30|-9.24|_acdfhkkigda,+,*'%##&*,,
Simferopol|ua|44.96|34.11|OPTZafihcZUP200.//,*+-02
Lublin|pl|51.25|22.57|KMS]beggaYRL3210112/1113
Pelotas|br|-31.77|-52.34|kjjfb_^abdgj332123223312
San José, Costa Rica|cr|9.93|-84.08|jjkkkjjjiiii0-,.7::9:;62
Orlando|us|28.54|-81.38|degjmnoonkge,++*,3441-**
Viña del Mar|cl|-33.02|-71.55|edc_][Z[]_bd&'&&'('''&&%
Qazvin|ir|36.27|50.00|QSX_flnnjcYS..11.(('(,--
Asahikawa|jp|43.77|142.36|HINV^cfgcZRK?==674676:=A
Kāmārhāti|in|22.67|88.37|hlprrqononli%&&'*0430*%#
Tepic|mx|21.51|-104.89|jlmoponnmnlj%%##%.775+%&
Wŏnju|kr|37.35|127.95|NRXafjllhbXP+++,-.32,*,,
Wad Medani|sd|14.40|33.52|psuxxvsqrtsp####'(-/*'##
Quận Mười Một|vn|10.76|106.64|mnoppnnmnmmm*(),3456871-
Nukus|uz|42.46|59.61|NQZelqrqjcVO)(()(&%%%'()
Konak|tr|38.40|27.10|WY]bglooke^Y0/..*(+,)*-1
Maebashi|jp|36.40|139.08|UVYafhlmic]W-.2348:784/-
Kita|jp|35.75|139.73|VWZafhlnjd^X-.434785850/
Ciudad Victoria|mx|23.74|-99.14|gilopqppnkhg&&'')+)+-)&&
Soledad de Graciano Sánchez|mx|22.19|-100.94|fhkmnmkkihge&%%&(+))+(&%
Kochi, Japan|jp|33.55|133.53|STX^cfijgb[V445227756213
Bielefeld|de|52.03|8.53|QRU[acffaZTQ522023432436
Blida|dz|36.47|2.83|XY]afkooke^Z//.-,'&'*,/.
Kwai Chung|hk|22.37|114.14|abdgklmmljfb)+-.17551)((
Mandaue City|ph|10.32|123.92|llmoonmmmmml0-,*,3424543
Ganja|az|40.68|46.36|RTYaejnmhbYT()*+-+(('*((
Khorramshahr|ir|30.44|48.18|adiovz}{yric*)*)%####%)*
Bonn|de|50.73|7.10|QRV[adffb[UQ633132432447
Mathura|in|27.50|77.67|dhntwvqopplf%%%%&(--)%##
Hechi|cn|24.69|108.08|Y]agjlnnlhc]1/434753.../
Bydgoszcz|pl|53.12|18.01|MNSZaeggaYRN634//0212435
Smolensk|ru|54.78|32.05|IJOXadfe^VOJ642012201347
Oral|kz|51.25|51.43|EFM[fjmkdXMG1/.+,-,+-./1
Khorramabad|ir|33.49|48.36|UX^djrutpi^W.-0/*%%##(,,
Soyapango|sv|13.71|-89.14|nnponlmmkllm('),6?=>@;+(
Tongshan|cn|34.18|117.16|QU[dimnmidZS(**-,-20-++*
Guédiawaye|sn|14.77|-17.40|kklllmmmnool#####&)/.'##
Plovdiv|bg|42.15|24.75|PSY_fjmmhaYR**++,,*))))+
Ciudad Obregón|mx|27.49|-109.94|fhjnqssssplg%%%##%*,(%%%
Wŏnsan|kp|39.15|127.44|MOT]cfhie_VO*++,.153-,-+
Pavlodar|kz|52.28|76.97|@BJXchigaVJC,+++,,.,+-..
Chānda|in|19.95|79.30|lotwysnmnomk%%%&&,32-'%#
Canoas|br|-29.92|-51.18|lljgdbacdfik965245536645
Kōriyama|jp|37.40|140.38|PQU[ceijf_YS;79558;:866<
Sochi|ru|43.60|39.72|RRUZ_dghd^WS434220-,./13
Aksaray|tr|38.37|34.03|OQV[bgkkgaWQ///0/+')(+,/
Vijayapura|in|16.82|75.72|mpsuupmmmnml##%&')+*-*%%
Chipata|zm|-13.63|32.65|ijjjihgilnmk841*&#%%%&,5
Chongjin|kp|41.80|129.78|GLRZadghd[RI()*+0232.-+)
Yanji|cn|42.89|129.50|EIPYbeggcZOF'()+1242.,*(
Roodepoort|za|-26.16|27.87|jihfcaadgiii1..+'&%%&,03
Pucallpa|pe|-8.38|-74.55|nnnnnnnoonnn:7853//-1358
Mogi das Cruzes|br|-23.52|-46.19|jjjhfedefhhi<8711./-2569
Birkenhead|gb-eng|53.39|-3.01|SSUX[_aa^YVS743211222688
Nantes|fr|47.22|-1.55|UVZ]aeggd^YV6322200/0475
Ilesa|ng|7.63|4.74|nppnmkjijlnn&'*.034384(%
Pekalongan|id|-6.89|109.68|llmnnmmnnnnm6642.-(((-46
Bhatara|bd|23.80|90.45|hkoponnnnnli%%'+/2330*%#
Espoo|fi|60.21|24.65|JJNU[bdc[UOL:631/113367:
Kikuyu|ke|-1.25|36.66|hiigfedeghgg-+165+)+)-70
Kluang|my|2.03|103.32|lmnnnnnnnnml5/25324447<<
Lincang|cn|23.88|100.09|bdghihghhfda(').29=<62+(
Nottingham|gb-eng|52.95|-1.15|STVY^bdcaZVS43000/00/244
Ramiros|ao|-9.06|13.05|lmmlkhgghikk''+,%###%&((
Al ‘Amārah|iq|31.84|47.14|_chnuz}{yrhb+**)&####&)*
Volzhsky|ru|48.79|44.78|IKQ]ekmleZQK2/.,--,*,-/3
Vaughan|ca|43.84|-79.50|KLPW_ehgcZSN0..//.--.0/0
Xingyi|cn|25.10|104.91|Y[bfgghhfc^Z0-./367622./
Shivamogga|in|13.93|75.57|lnpqokiijkkj##%)).41.,'%
Alwar|in|27.56|76.62|dgmsvvqoppkf%%%%&(..(%%#
Uíge|ao|-7.61|15.06|iijijjhhhiii-,00)%%%',0/
Taubaté|br|-23.03|-45.56|iiiheddefghi;760/..,0469
Ixtapaluca|mx|19.31|-98.88|bdeffdccbcba&%&*05997/(%
Osh|kg|40.53|72.80|OR[djnpojcXP*+,+,*(&&()*
Portoviejo|ec|-1.06|-80.45|nmnnnmmmmmnn68940,(&&&'*
Villavicencio|co|4.13|-73.63|fgffeedeefef-/59=<=:8872
Man’gyŏngdae-ri|kp|38.99|125.66|KOU^diklhaVM))),-/41,+,*
Camaçari|br|-12.70|-38.32|nnnlkjiijllm2348:<=96020
San Miguelito|pa|9.05|-79.47|klmmlkkkkkjk,*),67996:;3
Shāhjānpur|in|27.88|79.91|ehntwupopolf%%%%&(--*%#%
Lexington|us|37.99|-84.48|RUZbfjllibZT101110/---.0
Tantou|cn|22.75|113.83|abdhkmnnmkgb+-0038551*)*
Suzano|br|-23.54|-46.31|jjjhfedefhhi<8711./-2569
Anápolis|br|-16.33|-48.95|kkkkjjjlnmkk?==1)&%(+4<?
Kaech’ŏn|kp|39.70|125.89|JMT]dikkg_TL))*,.152,,,*
Jūnāgadh|in|21.52|70.46|jloqrqnmnqol#####).,)%##
Islington|gb-eng|51.54|-0.10|STWZ^beda[VT4100/../.243
Hoa Lư|vn|20.26|105.98|degknoonmlie,.1034663.*)
Holguín|cu|20.89|-76.26|kklmmnooonlk))+,1/1143-*
Öskemen|kz|49.97|82.61|ADKXbghf_VJC1/..//0.,022
Tsuen Wan|hk|22.37|114.11|abdgklmmljfb)+-.17551)((
Zinder|ne|13.81|8.99|knswwtqprspl###%'+/1,%##
Saransk|ru|54.18|45.17|EFLWbehf^ULF731//0//0237
Al Diwaniyah|iq|31.99|44.93|_chnty{{xqga((''%####%&(
Varna|bg|43.22|27.91|QSW]chjjf_YS***+++*())*+
Hafizabad|pk|32.07|73.69|bejpuvrqqojd)*,,+.12-'&(
Marne La Vallée|fr|48.84|2.64|SUX]beggc]WT522220000345
Palangkaraya|id|-2.21|113.92|lllllkkkklll756410---049
Damanhur|eg|31.03|30.47|abdgjmnnmkgc-,(%#####&(,
Chiniot|pk|31.72|72.98|bejpuwtrrpjd(*+,+,//+'&'
Popayán|co|2.44|-76.61|ddddddeeedcc11454/--07:7
Reading|gb-eng|51.46|-0.97|TTWZ_beda[WT5200/..//344
Geita|tz|-2.87|32.23|ijjiijjkkkji50573*((+156
Constanţa|ro|44.18|28.63|QRV[cgjje^XR-,-,-,+(*,+-
New Delhi|in|28.62|77.21|cgmsuuqppoke%%&%&(--(%%%
Thiès|sn|14.79|-16.93|mnpppponopqo#####&*0.'##
Naha|jp|26.21|127.68|bbdfilnnmjgd:886887:::8:
Riverside|us|33.95|-117.40|_abdfjnolhd_)*)'%###%&')
Baicheng|cn|45.62|122.83|CHQ[eikjdYME'&'(+/1/,)'(
Chimbote|pe|-9.08|-78.59|ijjhfeddddfg***))&'%')(*
Bari|it|41.12|16.87|XY[aejllhc^Y/...,*((,-./
Barueri|br|-23.51|-46.88|jjiheddefghi>:811//.267:
Corpus Christi|us|27.80|-97.40|bdgjmpqqolgc,**)*+**.+*+
Thrissur|in|10.52|76.22|nopqomllmnnn#%%)*8;600*&
Cherepovets|ru|59.13|37.90|FGMU^cec[SLH722011222546
Eloy Alfaro|ec|-2.17|-79.84|ooooonmmnnno6983-)(&&'(+
Al-Kut|iq|32.51|45.82|_cgmty}}xrga*)((%####%()
Muar|my|2.04|102.57|mnooonnnnnmm4/36424447<:
Şişli|tr|41.06|28.99|UVX]chjkgb[W532.,+(*+003
Lexington-Fayette|us|38.05|-84.46|RTYafjllibYT10111//---.0
Maroua|cm|10.59|14.32|nquwtqnlnqqo##%&*-351)##
Kingston upon Hull|gb-eng|53.74|-0.34|STVY]accaZVS642100010467
Preston|gb-eng|53.76|-2.70|SSUX]_ba^YVS732211233688
Lianshan|cn|40.76|120.85|JNU]eikjg^SL&&&)+/0/+*'&
Denizli|tr|37.77|29.09|TVZ_fjnnjd[U0.//.*))(+,0
Ikeja|ng|6.60|3.34|opponlkkkmno&'+-142031*%
New Cairo|eg|30.03|31.47|bcfkorrrpmhc((&%#####%%&
Vitória|br|-20.32|-40.34|nomljiiijkkm8474201016;:
Palmira|co|3.53|-76.30|fgfffffggfef/03561//2773
Vologda|ru|59.22|39.88|EGMU^cfc[SKG610/01111435
Iligan City|ph|8.25|124.40|llmnnmmmmmml1.-,17765642
Catania|it|37.49|15.07|]]_bfknnkgb^.,++)&%&)+..
Nizāmābād|in|18.67|78.10|lpsvxsnmnoml%#%&&,10,(%#
Cincinnati|us|39.13|-84.51|PRXafjllhaXR101110.---.0
Percut|id|3.63|98.86|nnooonnnnnnn0+-/0-.22564
Coatzacoalcos|mx|18.15|-94.44|ijmoppoonmji/+)()2446820
Santa Ana|us|33.75|-117.87|aabdegjkjgda)*)'%###%&')
Sariwŏn-si|kp|38.51|125.76|KOU^diklhaVM))),-/41,+,*
Botshabelo|za|-29.27|26.73|lkifc__bgijl/.-*(&&%'+,.
Butuan|ph|8.95|125.54|llmoonmnnnml:45236735777
Shahrīār|ir|35.66|51.06|RTZbhnqpldYS--00-''&&*+,
Qods|ir|35.72|51.11|RTZbhnqpldYS--00-''&&*+,
Gia Lâm|vn|21.02|105.94|bcfjnoponkhd..2013440-*)
Kurgan|ru|55.45|65.34|ACKWbfhf^UIC0--,//00.001
Tampico|mx|22.29|-97.88|fhjlooopnmig('''',-,1,)(
Akowonjo|ng|6.61|3.31|opponlkkkmno&'+-142031*%
Cabuyao|ph|14.27|121.13|klnoonmmmmlk0.++04777746
Tabora|tz|-5.02|32.83|kkkkkkkmnomk9572)#%%&*5;
Kasugai|jp|35.25|136.97|UVZbfimoke^W655226756326
An Nhơn|vn|13.89|109.11|ghjlnpopnnki)((,277:85.+
Alimosho|ng|6.61|3.30|opponlkkkmno&'+-142031*%
Ciudad Benito Juárez|mx|25.65|-100.09|cfhloqqqmjec''('()(),)('
Münster|de|51.96|7.63|QRV[adffa[UR623023432447
Mannheim|de|49.49|8.47|QSX^cfihd[UQ322032320325
Karawang|id|-6.31|107.32|mmnnnnnooonm534510,*+067
Akita|jp|39.72|140.12|NOSYaehjf_WQ@==7757879;A
Tumkūr|in|13.34|77.10|kmqqplkjkkji##%')),+-,(%
Chinju|kr|35.19|128.08|RUZbfiklhd[T)*+--/20.))(
Parbhani|in|19.27|76.77|mptwxrnmnpnl##%%&,/.-'%#
Hisar|in|29.15|75.72|cglswvrpqpkf%%&%&'+*'#%#
Iksan|kr|35.94|126.95|PSX_eilmicZS--+,,.21-*./
Fīrozābād|in|27.15|78.40|dhnuxvqopplf%%%%&(..)%%#
Palmas|br|-10.17|-48.33|nnmoopqqrqnn6572/)%&),14
Vladikavkaz|ru|43.04|44.67|NPU^dillf^UP///.00.,,..0
Port-de-Paix|ht|19.94|-72.83|ijjklmmmmlkj-,--0-22341/
Damietta|eg|31.42|31.81|aacfjmnnmjfc,*(&%####&'*
Posadas|ar|-27.39|-55.92|nmlieccfgikm.-,-,,,+./.-
Parauapebas|br|-6.07|-49.90|lllmnnopoomm?=?=?30-//27
Brakpan|za|-26.24|28.37|iihfdaadghhi1..*&&%%&,02
Stockton|us|37.96|-121.29|Y]adimoomh_Y,-,)'%##%'*-
Juazeiro do Norte|br|-7.21|-39.32|nlllkjkmnpoo8:=;=:92/-/3
Yokkaichi|jp|34.97|136.62|VWZaehlnje_X335226746302
Kulti|in|23.73|86.84|gkpturnnnnkh%%&&(.32/(%#
Tláhuac|mx|19.29|-99.01|bdfggeddcccb&%&*/5::7/(&
Sapele|ng|5.89|5.68|opponlkkklno&',.145562)&
Kashan|ir|33.98|51.43|QT[ciprrmeYS,+..,&%##'**
Kāshān, Iran|ir|34.00|51.44|VYahmtvuqi_X,+.-+&%%%(*+
Pittsburgh|us|40.44|-80.00|PQW^eikjg_XR633220/.//15
Armenia, Colombia|co|4.54|-75.67|iihhhhhihhgh015795225985
Santa Catarina|mx|25.67|-100.46|cfhloqqqmjec''('()(),)('
Sumbawanga|tz|-7.97|31.62|jjjjkjjkmnlj8571'####(08
Orël|ru|52.97|36.08|GHNXbegf^VNJ5220121.0236
Akashi|jp|34.66|135.01|UUYafimnje^W787326646336
Hai Bà Trưng|vn|21.01|105.85|bcfjnoponkhd..2013440-*)
Kurume|jp|33.32|130.52|TVZafhlmid^W767227865036
Saint Paul|us|44.94|-93.09|GJQZchjie[RJ-,-/00-..--.
Nghi Sơn|vn|19.33|105.82|fgjmooonnljg*,..35783-)(
Karnāl|in|29.69|76.98|cflruuqopoje%%&%%'++'%%%
Changyi|cn|36.85|119.39|ORYbhlmlhcYQ()(++.32-,,)
Ciudad del Este|py|-25.50|-54.65|nnmjfddgikmn..+,-,++-/.-
Rosetta|eg|31.40|30.42|abdgjmnnmkgc-,(%#####&(,
Barddhamān|in|23.26|87.86|hlqttrooonli%&&'*-22.)%#
Kediri|id|-7.82|112.02|nnnnnmmnnoon7640++'&&(,4
Solwezi|zm|-12.17|26.39|ijjjihhkmnki<87+%###%*5<
Augsburg|de|48.37|10.90|OPV[adffaZSO534254531336
Valladolid|es|41.66|-4.72|TWZ]bhlkgaXU0-.//,)),101
Miri|my|4.40|113.99|lmmnnnnnnmmm<55764569==?
Xinyi, China|cn|34.38|118.35|QTZchlmmicZS)++,--20-++*
Mardan|pk|34.20|72.05|_bflrvsqqmhb),./,+.0,(((
Surgut|ru|61.26|73.42|<>HOXbeaXOD?412/01033454
Swansea|gb-wls|51.62|-3.94|SSUX[_aa^YVT843112223788
San Pablo|ph|14.07|121.33|klnoonmmmmlk0.++04777746
Newcastle upon Tyne|gb-eng|54.97|-1.61|RSUX[^ba^YUR753322222587
Gundupālaiyam|in|11.94|79.80|kmopssrqpnlk%%%%&')**-.+
Várzea Grande|br|-15.65|-56.13|oooonnnqqpnp955.*)&'(.35
Gatineau|ca|45.48|-75.70|GINWafihcZRJ1///00/-/112
Yangshuo|cn|24.78|110.49|XZ^eikmnlgc[10566643---.
Biñan|ph|14.34|121.08|klnoonmmmmlk0.++04777746
Winejok|ss|9.01|27.57|rtvvtqonprsr##%'-/344,##
Mérida, Venezuela|ve|8.58|-71.17|eeeeeeeeeede**-34432341,
Linqu|cn|36.52|118.54|OSYbhlmlhcXQ')(++.32-,+)
Uruapan|mx|19.42|-102.06|jlnppmkkjkkj%%#%'2767-&%
Pātan|np|27.68|85.31|_agjkkjjjhea&&&&+.32.&%%
Fergana|uz|40.38|71.78|ORYchmonibWP*+,+,)'&&()*
Bahía Blanca|ar|-38.72|-62.27|lkhd^ZY]adhk+*++**+)*-++
Santol|ph|15.16|120.57|mmoqponmmnnm'&')06:=93-)
Kaolack|sn|14.15|-16.07|prtuusqoprrq#####',20(##
Jember|id|-8.17|113.70|lllmllllmnnm7640++'&&'*4
Aomori|jp|40.82|140.73|LMQX^cfhd]VO?==6657868<A
Bārāsat|in|22.72|88.48|hlprrqononli%&&'*0430*%#
Mulugu|in|18.19|79.94|losvwsnnnnml%%%&&,21-)%#
Foz do Iguaçu|br|-25.55|-54.59|nnmjfddgikmn..+,-,++-/.-
Bihār Sharīf|in|25.20|85.52|eiostrononkg%%%%&*0/,'##
Zaxo|iq|37.15|42.69|TVZahossog]U0/00-'(('+-.
Tegal|id|-6.87|109.14|lmmmnmmmnnnm6543/-)()-56
Grozny|ru|43.31|45.69|OQV_fkmmg_VP//.,..,,+-.0
Boma|cd|-5.85|13.05|lmmmkiggikll*+-.)##&&+.-
Bāli, India|in|22.65|88.34|hlprrqononli%&&'*0430*%#
Pu'er|cn|22.79|100.97|dfikkjijihec(').38<<51+(
Rāmpur|in|28.81|79.03|dgmsvtpoooke&%%%&)-.)%##
Darbhanga|in|26.15|85.90|ehnrrqooonkg%%%%(*0.,&##
Panipat|in|29.39|76.97|cflrvuqppoke%%%%&'++'%%%
Mwene|cd|-9.82|22.87|lllmmmmnonml233/%##%(,24
Białystok|pl|53.13|23.16|JLQYadff_WQL530/012//114
São José|br|-27.62|-48.63|jjigdbbccegi=;:33231699:
Rufisque|sn|14.72|-17.27|kklllmmmnool#####&)/.'##
Murmansk|ru|68.97|33.10|FEJNTZ_[VOJH644335445758
Tirupati|in|13.64|79.42|knqstqpoomkj%%%&()+++-,(
Southend-on-Sea|gb-eng|51.54|0.71|TTWZ^beeb[WT410/.....133
Petrópolis|br|-22.50|-43.18|mmlkhhghijjl83520,,,/489
Guarujá|br|-23.99|-46.26|jjjhfedefhhi<8711./-2569
Itajaí|br|-26.91|-48.66|kkjiedcdefhj>;:343316:99
Lincoln|us|40.80|-96.67|NQX_fknlhaWP++,/0--.,+**
Baiyin|cn|36.55|104.17|KOV^cgigbZSM'')*,-0/0+'%
Fukushima|jp|37.75|140.47|NOSZaehje^WQ>:<667:9879@
Greater Noida|in|28.50|77.54|cgmsvuqppoke%%%%&(--(%%#
Noida|in|28.58|77.33|cgmsuuqppoke%%&%&(--(%%%
Tambov|ru|52.74|41.44|GHNYcghgaVMH522//00./226
Vigo|es|42.23|-8.72|YZ^_bfhhfb]Z83542-+,0778
Aizawl|in|23.73|92.72|egkllkjjkjhe%&(.14651,&#
Banjarbaru|id|-3.44|114.84|llmmnmmnnonl6452/.+++-17
Thanh Xuân|vn|20.99|105.80|bdfjnoonnkhd./2023552.+)
Al Hufūf|sa|25.36|49.59|bejpwy{zwrke(()(%#####&'
Cholula|mx|19.06|-98.30|ceghhfefdedc%%&*/3464-'%
Gandhinagar|in|23.22|72.68|jmrvxupnprol#####(/.)###
Semey|kz|50.42|80.25|BDLZdijibXLD,+,+-,.+*,-.
Cầu Giấy|vn|21.03|105.80|bcfjnoponkhd..2013440-*)
Dindigul|in|10.37|77.98|kmopomllmlkj%%%(()+*+.+(
Ponta Grossa|br|-25.09|-50.16|jihfcbbdeghi=;83422/4769
Gaozhou|cn|21.92|110.86|bbeilnonmkhd--/026540,++
Kamoke|pk|31.98|74.22|bejqvvrqqojd)**+*,00,'&'
Limeira|br|-22.56|-47.40|kjjifefghijk;86..,,+.347
Thanjavur|in|10.79|79.14|lmoqsrqqpnmk&%%%&&()*-.*
Kariega|za|-33.76|25.40|ijhfecbcdefh,,-,***++---
Adıyaman|tr|37.76|38.28|SU[bhnssng]U100/-''+(+-/
Al Mubarraz|sa|25.41|49.59|bejpwy{zwrke(()(%#####&'
Resistencia|ar|-27.46|-58.99|onmieccfhjln++++))('),,,
Morioka|jp|39.70|141.15|LMQX_cfhd]UO>;<777::779?
Atyrau|kz|47.10|51.88|JKS_hnpog]RL*)))*(('(()+
Xiuying|cn|20.00|110.29|cdhknoonmkhd+++,03320-++
San Cristóbal|ve|7.77|-72.24|ghhhhhghhhhg+,.13441122.
Cileungsi|id|-6.39|106.96|mmnooooooonn434520-+,166
Karīmnagar|in|18.44|79.13|losvwsnmnnml%%%%&,10,)%#
Victoria, Canada|ca|48.44|-123.35|TTVY^addbZVS7352.,(),377
Anchorage|us|61.22|-149.90|GJLSY^_^XQJG--,*,.1330./
Dewas|in|22.97|76.06|ilquwsmkmomi####%+10+&%#
Batna|dz|35.56|6.17|VWZafmpojd[W,,--+(&'+*,,
Sonīpat|in|28.99|77.02|cgmsuuqppoke%%&%&(--(%%%
Machala|ec|-3.26|-79.96|jjjjjiiiiijj3663/-,**,-.
Wiesbaden|de|50.09|8.24|PQV[aeffbZTP422022420326
Meads|us|38.41|-82.71|RUZbgjllhbZT3121200---.1
Kabwe|zm|-14.45|28.45|jjjjihgjmomk830'#####&.5
Sinŭiju|kp|40.10|124.40|INT]cgijf^SK'(),.142,-+)
Ibaraki|jp|34.82|135.57|UVYafimoke^W788326756326
Bắc Ninh|vn|21.19|106.08|acejmoonmkhc..2023441-**
Ichalkaranji|in|16.69|74.46|lnpqqljjkmmm##%&'065.*%#
Phú Mỹ|vn|10.63|107.07|klmoonmmmlll*(),3567871.
Ceilândia|br|-15.81|-48.13|jjjjiiiklljj><<0(&%(*3;>
Katowice|pl|50.26|19.02|LOSZ_dff_YRM543122311235
Adapazarı|tr|40.78|30.40|TVY_dikkgb[V4320.-*++/03
Cluj-Napoca|ro|46.77|23.60|NQW^dghid]TO1010321-../1
Gunpo|kr|37.37|126.95|NQW_eiklhcXQ+**,,-31,+.,
Songea|tz|-10.68|35.65|jjiihffhjllk>:;4)&&#%',7
Butembo|cd|0.14|29.29|jjjjiihiiiii10576-,/3863
Tacna|pe|-18.01|-70.25|hhhfcbaabcdf(,'%###%%%%'
Tin Shui Wai|hk|22.46|114.00|abdgklmmljfb)+-.17551)((
Long Xuyên|vn|10.39|105.44|mnopponnmmml*(),2446771.
Bathinda|in|30.21|74.94|cfkrvwrqqpje%&&%&&*)'%%%
Henderson|us|36.04|-114.98|Z^cgmsvuqjbY(('&%%&'&&&'
Jālna|in|19.84|75.89|losvwrmlnpnl##%%%,/.-'%%
Sekondi|gh|4.93|-1.71|mmnmmkjijkmm*+/29<43493-
São Gonçalo|br|-22.83|-43.05|mmlkhhghijjl83520,,,/489
Kyengera|ug|0.30|32.50|klkjjjijjkkk106;91.14984
Greensboro|us|36.07|-79.79|VX]dhlmmid]W.-/.//0.,*,.
Haifa|il|32.81|35.00|]^bfikmnljfa00+'%####'*/
Dengzhou|cn|32.68|112.09|TW]dimnmid]V*+,..-0//.-*
Artux|cn|39.71|76.18|KPYcgkmlhaUL&''')))('&&&
Chuncheon|kr|37.88|127.73|MPW_fikkgaWO+++,-/42-*-+
Alto Barinas|ve|8.59|-70.23|nnonmlllmmmm''*0356532-)
Mbour|sn|14.42|-16.96|noqqqponopqo#####',20(##
Karlsruhe|de|49.01|8.40|QSX^cfihd[UQ322032320325
Port Moresby|pg|-9.48|147.15|mlllkkjklmmm86740,-+,--2
Minya|eg|28.09|30.76|bdhmqsssqnhd%%##########
Plano|us|33.02|-96.70|Y[bfjnqqmgaZ+*,,.+))++*+
Marabá|br|-5.38|-49.13|mmnnoopqpoon@>@?@54/1038
Ichihara|jp|35.52|140.08|VWZ_dgjlid^X./5347737510
Qibao|cn|31.15|121.36|TVZbfinmjd^V102224010000
Kirāri Sulemānnagar|in|28.70|77.06|cgmsuuqppoke%%&%&(--(%%%
Cainta|ph|14.58|121.12|jkmnnmllllkj0-,,26998744
Satna|in|24.58|80.83|fiouxuomnokh&%%%%+21,&%%
Geelong|au|-38.15|144.36|ggeb^ZZ[^ace..,,-..../.,
Chernihiv|ua|51.51|31.29|JKQZbfhgaWPL1//.101.///1
Xinyuan|cn|43.43|83.25|?EOY_cee_WLB*((*+-.,)((*
Chapecó|br|-27.10|-52.62|llkhdcbefhjl643111102423
Ba Vì|vn|21.08|105.38|cehloppoolie-.1023651-*)
Valparaíso|cl|-33.04|-71.63|edc_][Z[]_bd&'&&'('''&&%
Ica|pe|-14.08|-75.73|hhhgdcbabcdg&)'&%##%&%&&
Purnia|in|25.78|87.47|ehnqppnnnnkg%%%&)-2/-'##
Newark|us|40.74|-74.17|PQV^dilkgaXS/.0///..--.0
Itagüí|co|6.18|-75.60|ghhhgghggggg0157<6469;:4
Villa Nicolás Romero|mx|19.63|-99.32|egijjhggefed&%'*-1553-(&
Gebze|tr|40.80|29.43|UVX^dhkkgb]W5320-+(*+/03
Lichinga|mz|-13.31|35.24|hhhgfedfikki:66/(&&%%'-6
Narsingdi|bd|23.92|90.72|hkoponnnnnli%&',03430+%#
Zeytinburnu|tr|40.99|28.90|TUX]chjjfaZV5330-+(*+/03
Ostrava|cz|49.83|18.28|LOSY_dff_YRM101032411212
Sfax|tn|34.74|10.76|^_behmppmid_)((''%%%'(((
Zumpango|mx|19.80|-99.10|egijjhggefed&%'*-1553-(&
Merkezefendi|tr|37.81|29.04|TVZ_fjnnjd[U0.//.*))(+,0
Madison|us|43.07|-89.40|IKRZchjie]SL0-.11/..-...
Wollongong|au|-34.42|150.89|jigea^^_cefh011--0--./20
Volta Redonda|br|-22.52|-44.10|kkjiffefhiij:541/--+/479
St. Louis|us|38.63|-90.20|QTZbglnmicYS.,011.--,-.-
Poltava|ua|49.59|34.55|JKR[dhjibYQL1//.000,...0
Sumaré|br|-22.82|-47.27|kjjifefghijk;86..,,+.347
Brāhmanbāria|bd|23.97|91.11|hjnoonnnnnli%&'-03440+&%
Efon-Alaaye|ng|7.66|4.92|nppnmkjijlnn&'*.034384(%
Binjai|id|3.60|98.49|nnooonnonnnn/+-.0--12563
Pematangsiantar|id|2.96|99.07|mmmnnnnnnmmm3/122/034897
Petrozavodsk|ru|61.78|34.35|FGLSZadaZRLH832012232567
Enshi|cn|30.30|109.48|RUYaehkkfaYT213464321542
Taganrog|ru|47.24|38.91|LMT]eilke[SN311.//-+,-04
Santa Teresa del Tuy|ve|10.23|-66.66|jklllkkkllkk+***/897322.
Quảng Ngãi|vn|15.12|108.79|ghjlnonomljh)(),278;84,*
Qarshi|uz|38.86|65.79|UX_gmrsrmf]V+,-+(%###&)*
Tanghe|cn|32.69|112.83|SW]dimnmid[U*+-..-0//.,*
San Francisco Coacalco|mx|19.63|-99.10|egijjhggefed&%'*-1553-(&
Sincelejo|co|9.30|-75.39|opppnnonnmmn%%'*/--.//-)
Kasangati|ug|0.44|32.60|klkjjjijjkkk106;91.14984
Khomeynī Shahr|ir|32.69|51.54|VY_flrtsoh^X*),+)%%##&))
Kostroma|ru|57.77|40.93|FGMV_dfd]SLH832101122447
Imphal|in|24.81|93.94|cehjjiiijifc%'*./352.+&%
Gagnoa|ci|6.13|-5.95|opponlkklmmm&)-/340434.'
Ulu Bedok|sg|1.33|103.93|lmnnnnnmnnml2.2321322499
Bedok New Town|sg|1.33|103.94|lmnnnnnmnnml2.2321322499
Owo|ng|7.20|5.59|oqpomljjklno%'*-035462'%
Suncheon|kr|34.95|127.49|RUZafikmid[U,,---/20.*++
Fangchenggang|cn|21.77|108.36|_adilmnnmjgc.-0/13430-,-
Komsomolsk-on-Amur|ru|50.55|137.01|<AIS[cfe_TG=+)+-00020-,,
Abbottabad|pk|34.15|73.21|XZ_eknljjgb[*,.0./34.(((
Kaili|cn|26.59|107.98|SV[bfhjjgb[V31546632/310
Hakodate|jp|41.78|140.74|LLPW]aegd]UN?=<6646758<@
Yamoussoukro|ci|6.82|-5.28|pqqpomlkmmnn&(,.12/022+'
Bab Ezzouar|dz|36.73|3.18|]]acgknokgb^//.-,&%&*+/.
Klein|us|30.05|-95.53|^aehloqqnjd_.,.+,-,,-,,-
Saugor|in|23.84|78.74|gjotwtmkmnkh%%%#%+12+&%%
Neihu|tw|25.08|121.59|__bfilnnlieb888787454467
Tsu|jp|34.73|136.52|VWZaehlnje_X335226746302
Xingning|cn|24.15|115.72|^adhkmoomjfa,.224623.)*+
Linxia Chengguanzhen|cn|35.60|103.21|LPV^begfaYSN'(+,01323.(&
Khmelnytskyi|ua|49.42|26.98|LMR[cfhhbYSM.-,-00/,--,-
Kushinagar|in|26.74|83.89|eiotuspopolg%%%%&*./+&##
Saddiqabad|pk|28.31|70.13|ehntyyvttrlg%%&&%%'&&###
Loja|ec|-3.99|-79.20|dddcddcddeed5998420-./25
Tai Po|hk|22.45|114.17|abdgklmmljfb)+-.17551)((
Isfara|tj|40.13|70.63|PSZdioqojcXQ+,,,,(&%&(*+
Luena|ao|-11.78|19.92|hhiijiilmkih423-&##%&,23
Taboão da Serra|br|-23.63|-46.79|jjiheddefghi>:811//.267:
Istaravshan|tj|39.91|69.00|LNT[bhkje]SN-.//.)'&&)+.
Turpan|cn|42.95|89.18|KS_jpuwuneWL%##%%&'&%%#%
Rourkela|in|22.22|84.86|hkpuwsnmnnki%%%&(-44/'##
Yao|jp|34.62|135.60|UVYafimoke^W788326756326
Banī Suwayf|eg|29.07|31.10|bdglpsssqmhc&&%#######%%
Imperatriz|br|-5.53|-47.49|mmmnoopqqpon?>@=A34-/.16
Nagar Naluākot|bd|24.16|90.77|hknoonnnnnli%&'-13430*%#
Guantánamo|cu|20.14|-75.21|ijjkklmmmlkj*),,1.1143-+
Baguio|ph|16.42|120.59|iikllkjiijji(()-57;>;4,*
Ar Rayyān|qa|25.29|51.42|deiouxxxurkf''(&######%&
Polokwane|za|-23.90|29.47|kkjhfccfijjj-,+(&%%#%)-/
Jalālābād|af|34.43|70.45|VX^ekoonkh_Y')-/-**+*(('
Deir ez-Zor|sy|35.34|40.14|Y]chotwvrlcZ-,,*(''('(),
Gijón|es|43.54|-5.66|Z[]^adefdb]Z52442../1556
Santa Maria|br|-29.68|-53.81|llkgdaacdgjl534123433423
Parnamirim|br|-5.92|-35.26|nnnmlkkklmmn01355750+))+
Hafar Al-Batin|sa|28.43|45.97|adhpvz{{xrhc'&&%%####%&&
Kakogawachō-honmachi|jp|34.77|134.83|UVYafimnje^W666225535225
Quận Sáu|vn|10.75|106.65|mnoppnnmnmmm*(),3456871-
Mỹ Tho|vn|10.36|106.36|mnoppnnnnmnm*(),2456772.
Mito|jp|36.35|140.45|UVY_dgjlhc]W-.334785740/
Derby|gb-eng|52.92|-1.48|STVY^bdcaZVS43000/00/244
Petaẖ Tiqva|il|32.09|34.89|^_cgjlnnmkfb0/*&%####').
Dessie|et|11.13|39.63|fghijkihhgff''(*-.-/-*'&
Hạ Long|vn|20.95|107.07|acejmnnnmkgc,-0.02330,**
Gelsenkirchen|de|51.51|7.10|QRV[acfeb[UR733123423448
Longling County|cn|24.59|98.69|^adfggfggeb_&'),18<;5/(&
Cherkasy|ua|49.44|32.06|KLR]dgiicYRL.,--/00,---.
Malolos|ph|14.84|120.81|mmoppnmlmmmm'&&'/69;84.)
Southampton|gb-eng|50.90|-1.40|TUWZ^bdda[XU41/..-,..233
Kapar|my|3.13|101.38|nnoooonnnnnm626750246;>:
Çorum|tr|40.55|34.95|PRW]cgjkgaXR20112/()*-.1
Ghulja|cn|43.92|81.32|IMWbgjllg_TL*******)'(*+
Merlo|ar|-34.67|-58.73|ljiea][_bdgk,,,-+*+*+.,,
Yeosu|kr|34.76|127.66|SUZaehklid]U**,--/20.**)
Durg|in|21.19|81.28|jmrvxtmmnnmj%%%%%+22,'%#
Fuling|cn|29.71|107.39|UX^ehjnnic]W1/23550/2541
Mokpo|kr|34.81|126.39|RTX_ehkmid]U/--,-.10-*-.
Birgañj|np|27.02|84.88|egmqrqooonkf%%%&(+/.+&##
Yoshkar-Ola|ru|56.64|47.89|DFLVaegd]SKF:5400211266:
Russeifa|jo|32.02|36.05|Y[afkoppojc]--*'%####&(+
Banda Aceh|id|5.54|95.33|mmmnmmllmmmn-*,-//-/0440
Shibīn al Kawm|eg|30.55|31.01|abeimpppolgc*)&%#####%&(
Mirpur Khas|pk|25.53|69.01|hlqvywtrstoj####%%''&###
Sengkang New Town|sg|1.39|103.89|lmnnnnnmnnml2.2321322499
Floridablanca|co|7.06|-73.09|kkkkkkllkkjk,.246455564.
Tokushima|jp|34.07|134.57|UVYaehlnjd^X555215535225
Sterlitamak|ru|53.64|55.95|CELWcgig_UKE521./1000335
Anantapur|in|14.68|77.61|nquvvrpoooml###&'())++'%
Gyeongsan-si|kr|35.82|128.74|QTYafiklhcZS)*+-,.20.)*)
Sohag|eg|26.56|31.69|ceinrtttroid############
Nagaoka|jp|37.45|138.85|RRV^dgkmhc[U=9;55697879?
Saint-Marc|ht|19.11|-72.70|kllmmooonnml-,-,/,21240/
Governador Valadares|br|-18.85|-41.95|nommkjjjkmlm97821././4;;
São Carlos|br|-22.02|-47.89|jjjifffghiij:65-,+*),136
Bagerhat|bd|22.66|89.79|hkoppnnnnnli#%&(-2540*&#
Az-Zuhūr|eg|31.27|32.26|_acfilnnmjfb*)'%%####%')
Hà Tĩnh|vn|18.34|105.91|giknonnnmlkh(*,,469:5-('
Saskatoon|ca|52.13|-106.67|BELWaeggaVKD,)**,0/,+))*
Chengzhong|cn|30.94|113.55|TW]dilonje]V//2210/.-./.
Djelfa|dz|34.67|3.26|VX]bgmqpjd[X-,,++''(+*,,
Chula Vista|us|32.64|-117.08|aabcdeghhfda**)'&###%&')
Shimonoseki|jp|33.96|130.94|UWZafhlmje^X977216755159
Toledo, OH|us|41.66|-83.56|LNT[dikjf^UO30111/.--./1
Ulanhot|cn|46.08|122.08|AGOZdhjicXLC('(),010,)(*
Kibaha|tz|-6.77|38.92|ooomllklmnnn-*141(()(*-0
Hulan Ergi|cn|47.20|123.63|AGPZdikidXKB%%&(*.0.+(&&
Aachen|de|50.78|6.08|QRV[adffa[UQ854243544768
Gravataí|br|-29.94|-50.99|jjifca_bcegi976245536755
Cité Soleil|ht|18.58|-72.34|kllmmnoonnlk.--,/-21241/
Mantampay|ph|8.17|124.22|llmnnmmmmmml1.-,17765642
Ratlām|in|23.33|75.04|hkquvsmkmomj####%+11+%%#
Nogales|mx|31.31|-110.94|]^bfjoomlhb])**'&&//)'')
El Daein|sd|11.46|26.13|oruvvspopsrp###%'+/7-'##
Donghai|cn|22.95|115.64|abdgjlmmmkgc)+,.0543.('(
Dezful|ir|32.38|48.41|_cgmu{~}xrhb-+,*&####&*+
Gunsan|kr|35.98|126.71|PSX_eilmicZS--+,,.21-*./
Mossoró|br|-5.19|-37.34|poonnnnopppp68;;:850++-/
Macaé|br|-22.38|-41.78|lmlkihhhhjjk83421.0-16:8
Rānipet|in|12.92|79.33|lnqsusqqpnlk%%%&()+++-+(
Porto-Novo|bj|6.50|2.60|noonmlkjklnn&'*.250.11*%
Chernivtsi|ua|48.29|25.93|LOT[cfhhbZTN.../222./.-.
Jersey City|us|40.73|-74.08|PQV^dilkgaXS/.0///..--.0
Manta|ec|-0.95|-80.73|lmmmmlkkkkkl/22.*)'%%%%'
Reno|us|39.53|-119.81|SUX[bhmlhaWS+++**(&&&()+
Bégoua|cf|4.45|18.53|nponmlkkklmm&)-.2/2435.'
Riobamba|ec|-1.67|-78.66|baaaaa_aabbb0345621--010
Sivas|tr|39.75|37.02|MOTZaeijf_VO00123-'(),-0
Dourados|br|-22.22|-54.81|nnmmjhikllmm20/,+*)(*..0
Rondonópolis|br|-16.47|-54.64|mmmmlklnopmm:66/*(&')047
Wolverhampton|gb-eng|52.59|-2.12|SSVY]acc_ZVS531100000456
Huayin|cn|34.57|110.07|RV]einomhbYS'(),-,///.*'
Pasarkemis|id|-6.17|106.53|mmnooooooonn434520-+,166
Fanling|hk|22.49|114.14|abdgklmmljfb)+-.17551)((
Chiayi City|tw|23.48|120.45|efhkmnnnnljf222145351002
Dongtai|cn|32.85|120.31|RUZbgjmmid]U////0022//./
Fuchū|jp|35.67|139.48|TUY_dgklhc]W,.33479683/-
Jurong Town|sg|1.33|103.72|lmnnnnnmnnml2.2321322499
Marāgheh|ir|37.39|46.24|ORW^elookcXR..01/(&&&+,-
Marāgheh, Iran|ir|35.83|59.63|SUZbhnonjdZU,.1.,&%%%')*
Quilmes|ar|-34.72|-58.25|kjhda][^adgj,,,,+*+++.--
Fukui-shi|jp|36.06|136.22|RSW^dglmic[U?<;4457577:@
Lal Bahadur Nagar|in|17.35|78.56|kortvqnmnmlk##%&'+..,*%#
Mönchengladbach|de|51.19|6.44|RSW[adffb[VR833122333558
Bagong Silang|ph|14.78|121.04|jkmnnmllllkj0-,,26998744
Zhytomyr|ua|50.26|28.68|KLR[bfggaXQL-,--011./--.
Karamay|cn|45.58|84.89|AFQ^fkmleZNE*(()*+-+)((+
Arrah|in|25.56|84.66|eiosutpoonlg%%%%&)//,&##
Tongliao|cn|43.61|122.27|EKS]fjlkf[PG&&'(+/0.*)''
Bariadi|tz|-2.80|33.98|jkkjjjjkkkjj3/351)'()-34
Antsirabe|mg|-19.87|47.03|ffedb_^_ceff985.+)**(-18
Chandler|us|33.31|-111.84|bdglqvwvtnga(('%%%))'&&(
Yei|ss|4.09|30.68|pqqomlkkmmno'(-1301102-(
Tampere|fi|61.50|23.79|IINU]bdc[TNK:6310323368;
Mahajanga|mg|-15.72|46.32|nmnonmmmnoon772*%%%%%(,3
Minato City|jp|35.66|139.75|VWZafhlnjd^X-.434785850/
Fort Wayne|us|41.13|-85.13|LNT]dikjf^UO20120/..-./1
Plymouth|gb-eng|50.37|-4.14|UUWY]_bb_[XU843200012688
Nianbo|cn|36.48|102.42|JNRX[_bb[VQL(),-14645.('
Skardu|pk|35.30|75.63|GIOUY]cb^WPJ()))*+))(&&'
Marawi City|ph|8.00|124.28|llmnnmmmmmml1.-,17765642
Embu das Artes|br|-23.65|-46.85|jjiheddefghi>:811//.267:
Qo‘qon|uz|40.53|70.94|PSZdjoqojcXQ+,,,,)'%&)*,
Tacloban|ph|11.24|125.00|kklmmmmmmmlk:762245358;=
Rishon LeTsiyyon|il|31.97|34.79|^acgjmnnmkfb.-)&%####&(,
São José de Ribamar|br|-2.56|-44.06|nmmmmnnnoooo=?BAA85+(().
Changle|cn|36.71|118.83|OSYbhlmlhcXQ')(++.32-,+)
Gajuwaka|in|17.70|83.22|kmpqsqooonmk%%%&(+-.-,'#
Srīpur|bd|24.20|90.47|gjoponnnnmlh%%'+0232/*%#
Jining, China|cn|41.03|113.11|EJQYbfhfaXNG&&()+/2/,)'&
Hiratsuka|jp|35.33|139.34|UVY_dgjlhc^X./433785740.
Stoke-on-Trent|gb-eng|53.00|-2.19|SSVY]abb_ZVS732111222577
Buffalo|us|42.89|-78.88|LMRYafhhd[TO74221/.-/125
Ðà Lạt|vn|11.95|108.44|fghjjjiihhgg+)*.589;:71.
San Salvador de Jujuy|ar|-24.19|-65.29|jihecaaehjjk221*'&%%')-1
Durham|us|35.99|-78.90|WY^eilnmje^Y.-.-../.,+,.
Etāwah|in|26.78|79.02|eiouxvqopplg%%%%%(-.)%##
Gasteiz / Vitoria|es|42.85|-2.67|TVZ[afihf_YU41232/.-/233
Rugao|cn|32.37|120.58|SUYafjmmid]U0/000122////
Gómez Palacio|mx|25.57|-103.50|eilpssrromhe&%%%&(((('&%
St. Petersburg, FL|us|27.77|-82.68|cegjmnoonkgd+**(*0350+**
L'Hospitalet de Llobregat|es|41.36|2.10|Z[^_dhjkhd_[1///.+)+.//0
Gdynia|pl|54.52|18.53|MNSY_cffaYSO521/01211235
Cilacap|id|-7.73|109.01|nnnnnmlllmmm6642.-)((-46
Irvine|us|33.67|-117.82|aabdegjkjgda)*)'%###%&')
Kitchener|ca|43.43|-80.51|JKPXafhgcZSM62110/.-/224
Suicheng|cn|33.90|117.93|RU[cilnmid[T)++---20-+++
Nada|cn|19.52|109.58|dfimooonmkhe.---122441..
Los Mochis|mx|25.79|-109.00|ikmprssrrqnj&%###%-.,'%&
Bratsk|ru|56.13|101.61|?ENU^fhe[SIA0.-.11131013
Pachuca de Soto|mx|20.12|-98.73|cehiigefddcc''(*,/002-)'
Chingola|zm|-12.53|27.88|ijjjjhhknnlj;66*%####(2:
Sumy|ua|50.92|34.80|IJPZcghhaXPK1/0.111-///1
Milton Keynes|gb-eng|52.04|-0.76|STWZ^bdda[VS4200/.//.233
Indaiatuba|br|-23.09|-47.21|jjjhfeefgiij=9700-.,0469
Laredo|us|27.51|-99.51|beimpsttqlgc)((')''')(((
Juazeiro|br|-9.41|-40.50|mnonmlmmoqop5787;882.+/1
Vila Flor|ao|-8.98|13.31|lmmmkigghikk&'+,&###%&('
Germiston|za|-26.21|28.16|iihfdaadghhi1..*&&%%&,02
Parakou|bj|9.34|2.63|qstrpnlklnqq%&(+/1456/%#
Isiro|cd|2.77|27.62|nonmlkjjkklm++/24//1440,
Sari|ir|36.56|53.06|YY]cimoolgaZ,,,*(''')*,,
Tarakan|id|3.31|117.59|klmnoononmml85445355379:
Kenema|sl|7.88|-11.19|npqpnmkklmmm%&*.59<>=;0'
Mossamedes|ao|-15.20|12.15|ijjjhdccefgh(*+(#####'))
Al Madīnah|iq|30.96|47.27|adiovy{{xrhb*()(%####%()
Hobart|au|-42.88|147.33|dca^YWWXZ]_b131014433520
Ikot Ekpene|ng|5.18|7.71|nponmlkjklmn&(-1468::5+&
Woodlands|sg|1.44|103.79|lmnnnnnmnnml2.2321322499
Hanam|kr|37.54|127.21|MPW_fiklhbWO***,-/42,+-+
Mueang Nonthaburi|th|13.86|100.51|nopqppoonnon&&'+234783)%
Muridke|pk|31.80|74.26|bejqvvrqqojd)**+*,00,'&'
Saint-Louis, Senegal|sn|16.02|-16.49|moppoonopqqn#%###%'**%##
Batu Caves|my|3.24|101.68|mnnnnnnnnnmm846:51346:?<
Novo Hamburgo|br|-29.68|-51.13|lljgdbacdfik965245536645
Jurong West|sg|1.35|103.72|lmnnnnnmnnml2.2321322499
Singkawang|id|0.91|108.98|nnnnnnnnnnmm8456531329;;
Cox’s Bāzār|bd|21.44|92.01|hjmnnlllmmki#%%'-7><7.'%
Cotia|br|-23.60|-46.92|jjiheddefghi>:811//.267:
Marg‘ilon|uz|40.47|71.72|ORYchmonibWP*+,+,)'&&()*
Ambarnath|in|19.20|73.17|noqrrpmlmppn#####2::1(%#
Godomè|bj|6.39|2.35|noonnlkjklnn&'*.250.11*%
Naihāti|in|22.89|88.42|hlprrqononli%&&'*0430*%#
Xuân Lộc|vn|10.93|107.23|klmoonmmmlll*(),3567871.
Richards Bay|za|-28.78|32.04|llkjhffghhik10/,+***-110
Qina|eg|26.16|32.73|dfjnruutspjf############
Bharatpur, India|in|27.22|77.49|dhntwvropplf%%%%&(..(%%#
Vantaa|fi|60.29|25.04|JJNU]bec[UOL8520.1021568
Kiel|de|54.32|10.13|PPSX]add_YTQ522011432545
El Fasher|sd|13.63|25.35|lnrtutroqrol####&'-/)%##
Thiès Nones|sn|14.78|-16.97|mnpppponopqo#####&*0.'##
Suihua|cn|46.65|126.97|>DNYchjhcWJ@)()*.121.+**
Los Teques|ve|10.35|-67.04|iijjjihiiiii*)),/576432-
Santiago del Estero|ar|-27.80|-64.26|pnmieccgjlop-,,*)'&&'*+.
Sétif|dz|36.19|5.41|VW[_eloojd]W/.-.,(&',+./
Begusarai|in|25.42|86.13|einssqonnnkg%%%%'*0.,'##
Borūjerd|ir|33.90|48.75|RUZbhosrnfZT..0/+%%##)+,
Qarchak|ir|35.43|51.58|WY_flrutph_X-,..,'&&&*++
Afyonkarahisar|tr|38.76|30.54|PRW]cgkkgaXR1/010-()),-0
İskenderun|tr|36.59|36.17|VX]cgknolh_X200/,(')),,1
Maracanaú|br|-3.88|-38.63|mmllllllmnmn<<??=83-*,-0
Ota, Nigeria|ng|6.69|3.23|opponlkkkmno&'+-142031*%
Thika|ke|-1.03|37.07|ikkihgffijhh-+/41))+(,90
San Fernando|ph|15.03|120.68|mmoqponmmnnm'&')06:=93-)
Menongue|ao|-14.66|17.69|jjiiheehlmkj221*%###%*/2
Jacareí|br|-23.31|-45.97|iiiheddefghi;760/..,0469
Jimma|et|7.67|36.83|ijjjhfeefghh((+./0020+)(
Timişoara|ro|45.75|21.23|PSYafiklf_WQ0//.00.,--/0
Santa Clara|cu|22.41|-79.97|ijklmmnnmljj+)**/20342.,
Iwo|ng|7.64|4.18|oqqonlkjklno&'*.033275(%
A Coruña|es|43.37|-8.40|YY[]adffda[Y83642.,.1889
Libertad|ph|8.94|125.50|llmoonmnnnml:45236735777
La Paz, Mexico|mx|24.14|-110.31|fgikmnpppnkg%%####%((%%%
Kelar|iq|34.63|45.32|[_cipvzzund]+,+*'####&)+
Niš|rs|43.32|21.90|QSY_ehkkf_WR.-./0/,+,,-.
Singa|sd|13.15|33.93|qsvxwuqoqstq####(+/0+'##
San Bernardo|cl|-33.59|-70.70|hgea[YYZ]adg&))'((''('''
Sōka|jp|35.84|139.80|VWZafhlnjd^X-.434785850/
Mzuzu|mw|-11.47|34.02|jjjihgghklmk7462+'&&%&*4
Navotas|ph|14.67|120.95|mmoppnmlmmmm'&&'/69;84.)
Tiruvottiyūr|in|13.16|80.30|lnprutrqqoll%%#%&(+,*..)
Burnaby|ca|49.27|-122.95|QSUX]addaYTQ74730/++.588
Lubbock|us|33.58|-101.86|Y[bfkopokf_Y(())++*+*)()
Thị Trấn Đông Triều|vn|21.08|106.51|abeimnonmkgc-.1/13440,*+
Yamagata|jp|38.23|140.37|NOSZbfikf^WP?<<6669888:A
Tehuacán|mx|18.46|-97.40|gilmljijihgf'&')-1112.)'
Guarenas|ve|10.47|-66.62|jklllkkkllkk+***/897322.
Laferrere|ar|-34.75|-58.58|ljiea][_bdgk,,,-+*+*+.,,
Montpellier|fr|43.61|3.88|WX[_dhkkgbZW/-./0+*+./0.
Jimeta|ng|9.28|12.46|psvurpnmmprp##%)-./21)##
Częstochowa|pl|50.80|19.12|KLQX^bdd^WQL544112311335
Gāndhīdhām|in|23.08|70.13|jmrvwuqoqspk#####&*('###
Beibei|cn|29.83|106.44|VY_eikooic]W0/02540/2531
Insein|mm|16.89|96.10|oqrspmllmnon##%'5@BB=1'%
City of Westminster|gb-eng|51.50|-0.14|TTWZ^beda[WT41/0/..//233
Gilbert|us|33.35|-111.79|bdglqvwvtnga(('%%%))'&&(
Chemnitz|de|50.84|12.93|NOSZ_cee_XRO422/22421325
Paraná|ar|-31.73|-60.53|nljgc__bdgjm,+,,*(((*-,-
San Miguel|sv|13.48|-88.18|pqqqpooommno'&(*4=7:@;+(
Shijie|cn|23.10|113.79|_adhkmnnmkgb,.2248450***
Chitato|ao|-7.30|20.73|lllmnnnnmmll//20)%%'*.12
Orsk|ru|51.23|58.49|DELZfjlkdXLF/-.,--,++..0
Beykoz|tr|41.14|29.09|UVX]chjjfb[W643/-+(++114
Vanderbijlpark|za|-26.71|27.84|kkjgdabdhjjj2.-+'&%%',02
Coro|ve|11.41|-69.68|llmmnnnoonml,)(()++*+./-
Americana|br|-22.74|-47.33|kjjifefghijk;86..,,+.347
Hami|cn|42.83|93.51|HPYdinpoi_TK&%%%&'''%%%%
Gaborone|bw|-24.65|25.91|onmjheehlnnn.-+)&%##%),.
Al ‘Āshir min Ramaḑān|eg|30.30|31.75|acfjnqrrpmgc((&%#####%%'
Mau|in|25.94|83.56|fiouvupopolg%%%#%(..+&##
Puerto Montt|cl|-41.47|-72.94|ba^ZWUUVXZ]a''(*/00/+*('
Northampton|gb-eng|52.25|-0.88|STWZ^bdda[VS4200/.//.233
Juliaca|pe|-15.50|-70.13|[[[[[ZZZ[]][281*&%&&(*)0
Fuji|jp|35.17|138.68|STX^cfikgb[V/043379674//
Gyeongju|kr|35.84|129.21|RTY_ehklgc[T**,-,/10/**)
Águas Lindas de Goiás|br|-15.76|-48.28|jjjjiiiklljj><<0(&%(*3;>
Sinfra|ci|6.62|-5.91|oqqpnmkklmnn&)-.220233,'
Kaliakair|bd|24.07|90.22|gjoponnnnmlh%%'+0232/*%#
Syktyvkar|ru|61.66|50.82|ACKS[beaYPHD400/13234535
Gorgān|ir|36.84|54.44|UV[cinpplf]V++,+)'&%&(**
Nizhnevartovsk|ru|60.93|76.55|;>HPYbebXOD>301/11033555
Shahkot|pk|31.57|73.49|bejpuwsrrpjd)*+,+-00,'&'
Groningen|nl|53.22|6.57|QRUZ_cdeaZUR844132544779
Biratnagar|np|26.46|87.27|ehmpponnnnkg%%%'*-3/,&##
Braunschweig|de|52.27|10.53|PRU[_dffaZTP422022431225
Valera|ve|9.32|-70.60|ijiiiiiiiiii((+1222332/,
Sīkar|in|27.61|75.14|dgmsvuqoppkf%%%%&',*'#%#
Bago|mm|17.34|96.48|nqrspmllmnon##%'5?BA=1(%
Magdeburg|de|52.13|11.63|PRU[aegfbZTP411012421214
Baruta|ve|10.43|-66.88|jklllkkkllkk+***/897322.
Magé|br|-22.65|-43.04|mmlkhhghijjl83520,,,/489
Trabzon|tr|41.01|39.73|UW[chloolf^W0/001-))*-.0
Tri-Cities|us|46.25|-119.20|QUZ_finmi_VQ/--,+*&''*//
Jessore|bd|23.17|89.21|hkprqonnnnlh%%&(,032/*%#
Manisa|tr|38.61|27.43|VX[bglooje]W0//.+)*,)+-1
Arapiraca|br|-9.75|-36.66|nnnljihhjlno5689=>>;5222
Rivne|ua|50.62|26.24|KLR[cfggaYRL..--012//../
Padangsidempuan|id|1.38|99.27|ooooooonnnnn40332/034798
Probolinggo|id|-7.75|113.22|mmmmmmlmmnnm763/**'&%&)3
Sabzevar|ir|36.21|57.68|TU[djpqple[U+-0.,&%%%()*
Musaffah|ae|24.36|54.48|fhkpuwxxvrmh%''%#######&
Sasebo|jp|33.17|129.73|VWZaehkmje_X766217754047
Angarsk|ru|52.56|103.91|>DMV_egd[SG?-+*+.011/,./
Ramagundam|in|18.75|79.47|lptwxtnmnoml%%%&&,21-)%#
Hāpur|in|28.73|77.78|cgmsutpopoke&%%%&',-(%%#
Chigasaki|jp|35.34|139.40|UVY_dgjlhc^X./433785740.
Toli-Toli|id|1.04|120.82|lkkllkkkklkl854133110137
Chōfu|jp|35.66|139.55|VWZafhlnjd^X-.434785850/
Berbera|so|10.44|45.01|klmnpqrrqnmk##%&&&&&&%%#
Jiyuan|cn|35.09|112.59|QTZchmmkgbYR'()++,0/.,)&
Yamato|jp|35.47|139.45|UVY_dgjlhc^X./433785740.
Man|ci|7.41|-7.55|noonmljjklll&(-.247;:5+&
Bahawalnagar|pk|30.00|73.25|dglswxussqkf&&'''(*)'%%%
Bahawalnagar, Pakistan|pk|30.55|73.39|bekqvwtsrpje'())(*,,)&%&
Novorossiysk|ru|44.73|37.76|PQU[bgjje]WR321//-++,/03
Tsukuba|jp|36.08|140.12|UVY_dgjlhc]W-.334785740/
Arica|cl|-18.48|-70.30|hhhfcbaabcdf(,'%###%%%%'
Peñalolén|cl|-33.47|-70.53|hgea[YYZ]adg'))(((''('&&
Rio Verde|br|-17.80|-50.93|mmmmlklnoomm=:9/(&&'*37;
Laohekou|cn|32.39|111.67|TW]dimnmid]V++-//.0/0/.,
Hải Dương|vn|20.94|106.33|ccfjnooonkhe-.1/12341-*)
Winston-Salem|us|36.10|-80.24|VX]dhkmlid]W/././/0.,+,.
Farrukhābād|in|27.39|79.58|ehotwuqopplg%%%%%(--*%#%
Matsumoto|jp|36.23|137.97|KLPW^begbZTN;88457;9845<
Alappuzha|in|9.49|76.33|nooonllllmmn%&&,.::622-'
Itapevi|br|-23.55|-46.93|jjiheddefghi>:811//.267:
Katihar|in|25.54|87.57|ginqponnnnlh%%%'+.31.'##
Buenaventura, Colombia|co|3.88|-77.03|kllllllllkkk8598=;;;<<<<
Ciudad Ojeda|ve|10.20|-71.31|nnnooooppono%%&(-++,..,'
Gucun|cn|31.35|121.39|TVZbfinmjd^V102224010000
Glendale|us|33.54|-112.19|bcgkpuwvsmfa(((&%%()'&&(
Xiulin|cn|29.72|112.40|TW]dilonje^W0/33310/./0/
Navegantes|ao|-12.59|13.39|jklkjfeeghij*+-*####%)++
Itaboraí|br|-22.74|-42.86|mmlkhhhhijjl83530---058:
Klang|my|3.04|101.44|nnoooonnnnnm626750246;>:
Golestān|ir|35.52|51.18|RTZbhnqpldYS--00-''&&*+,
Khimki|ru|55.90|37.43|GIOXadfe]UMI831112212438
Horlivka|ua|48.30|38.02|JKQ[dgjicYQL422.0/-+,.15
Nacala|mz|-14.56|40.69|mnmlkjijkmnn523-(((&%&)/
Xiantao|cn|30.37|113.44|TW]dilonje^W0/23210.-//.
Nalchik|ru|43.50|43.62|MNSZbfiid[TO001021.--/.0
Hachinohe|jp|40.50|141.50|MNRY_cghd^VP><<7769977:?
Sete Lagoas|br|-19.47|-44.25|lmlkiiijllkk<77.+('(+2:=
Osan|kr|37.15|127.07|NQXafjklhbXP+++,,.42,+-,
Lille|fr|50.63|3.06|SSW[_cefb[VS742110222566
Neyagawa|jp|34.77|135.63|UVYafimoke^W788326756326
Ormoc|ph|11.01|124.61|kklnnnmmmmll75311563689;
Cabo Frio|br|-22.89|-42.03|lmlkihhghiik93421./-1699
Magdalena Contreras|mx|19.33|-99.21|bdfggeddcccb&%&*/5::7/(&
Nāgarpur|bd|24.06|89.88|gjoqpnnnnmkh%%&*.131/*%#
Kasulu|tz|-4.58|30.10|iiiiiijklkih9586.&&')/8:
Ngaoundéré|cm|7.33|13.58|lmnlkihhijkl#%(0679::4&#
Ivano-Frankivsk|ua|48.92|24.71|LNT[bfggbZSM////234/0/.0
Balıkesir|tr|39.65|27.89|UVYafkmmic]V311/-*')),.2
Temuco|cl|-38.74|-72.60|fec^ZXWY[^ad&&')-..-+)(&
Norfolk|us|36.85|-76.29|VX[cgkmlid^X../.../.-,,.
Krefeld|de|51.34|6.55|RSW[adffb[VR733122433458
Halle (Saale)|de|51.48|11.98|OQU[adgfbZTP411/21421225
Sri Ganganagar|in|29.92|73.87|cflswxtsrqke%%&&&'*)'%%%
Marília|br|-22.21|-49.95|mmlkhghjllll742,+*)(+/03
Amarapura|mm|21.91|96.05|jmqsqoonnmki%%%'//021.(%
Kilamba|ao|-8.85|13.28|lmmmkigghikk&'+,&###%&('
Āmol|ir|36.47|52.35|RTY_flnnjcYT--/.,('''+,,
Freiburg|de|48.00|7.85|OQV[_dffaZTP323253331335
Batangas|ph|13.76|121.06|kkmnnnmmmmlk3/,,13656758
Al Jubayl|sa|27.02|49.62|bdhntxyyvqjd*(*(%#####')
Tŏkch’ŏn|kp|39.75|126.26|HLS[cgiie^SK***-/153-,-+
Oldham|gb-eng|53.54|-2.12|RRUX[_aa]XUR854323344799
Pathein|mm|16.78|94.73|mopqpmllmnnm##%&3?A@<2)%
Hialeah|us|25.86|-80.28|ghijlmnnnlig++*+/54863,,
Kunri|pk|25.18|69.57|ilrvxvrprtpk#####&('&###
Sylhet|bd|24.90|91.87|hjmnmmmnnmli%&)/35650*%%
Paarl|za|-33.73|18.98|jkjgc___bfgi''(+/0/0-+)(
Garland|us|32.91|-96.64|Z]cgkoqrnhb[,+,,-+))++*+
Podgorica|me|42.44|19.26|UVZ_eimmhb[V1002/-**-/20
Scottsdale|us|33.51|-111.90|_beintutqkd^()(&%%**(&'(
Hortolândia|br|-22.86|-47.22|kjjifefghijk;86..,,+.347
Irving|us|32.81|-96.95|Z]cgkoqrnhb[,+,,-+))++*+
Centurion|za|-25.86|28.19|kkjgebbeijjj0--)&&%%&,/2
Qingzhou|cn|36.70|118.48|ORYbhlmlhbXQ')(++.22-++)
Pākdasht|ir|35.48|51.68|WY_flrutph_X-,..,'&&&*++
Kajang|my|2.99|101.79|nooooononnnn5257413459=;
Eindhoven|nl|51.44|5.48|RTW]bdffb[VS843121332568
Boise|us|43.61|-116.20|NQW[chnmg^TN1./..*'&(*.1
Batumi|ge|41.64|41.63|UVY^cghifcZV1122210/0101
Rewa|in|24.53|81.29|fipuxuonoolh&%%%%*11,&%#
Sahiwal, Pakistan|pk|31.97|72.33|bejpuwtsrpjd()+,*+..+'&'
Yakutsk|ru|62.03|129.72|)/@OZehdXI4(*)'(,,.,-,+(
Bole|cn|44.89|82.07|FJTbhlnmg^RI+*)**++)(()-
Muzaffargarh|pk|30.07|71.19|cfkrwxvttqke&'()'()('%%%
Chesapeake|us|36.82|-76.27|VX[cgkmlid^X../.../.-,,.
Uluberiya|in|22.48|88.10|hkopqpnnnnlh%&&'*/230*%#
Ipatinga|br|-19.47|-42.54|lmkjhhghjkjk;770.+*+-4;=
Dali|cn|25.58|100.21|Z]_cefeedb^[''*+08<:6/)'
Najafābād|ir|32.63|51.37|TW^dkqsrng[V+*-,*%%##')*
Thành Phố Bà Rịa|vn|10.50|107.17|kklnonmmmllk+)),3466872/
Georgetown|gy|6.80|-58.16|lllllllmnnml;535=:?7116<
Xiangxiang|cn|27.73|112.53|UW]dilpoke_X217541-.,.//
Kismayo|so|-0.36|42.55|ppqpnmllmnoo&&),-.-())+)
North Las Vegas|us|36.20|-115.12|Y]afkrutoh_Y(('&%%''&&&'
Elche|es|38.26|-0.70|[]acfkmnjfa]1//-,('(+-/0
Presidente Prudente|br|-22.13|-51.39|mmlkhghjklmm520+**((*//2
Sivakasi|in|9.45|77.80|mnpponmmmmml%&%(()*)*-,(
Kindu|cd|-2.94|25.92|llmmmlklmmml00340('*/353
Digri|pk|25.16|69.11|ilrvxvsrstoj#####%''&###
Nizhnekamsk|ru|55.64|51.82|DELVbfhe^TKE832//1001558
Karur|in|10.96|78.08|moqrrqpoonml%%%&('))+-*(
Lubuklinggau|id|-3.29|102.86|mmmnnnnooonm415632212698
Craiova|ro|44.32|23.80|ORXafjllg_WP....//,*++--
Rāichūr|in|16.21|77.36|mptvvrononml###&'*-,,*%#
Pallāvaram|in|12.97|80.15|kmprttrqpnlk%%#%&(+,*./*
Danlí|hn|14.03|-86.58|hjlmmkjkkjih.**+3877991/
Yongkang|tw|23.02|120.26|efhkmnnnnljf222145351002
Bo|sl|7.96|-11.74|npqpnmkklmnn%&)-49=>=;0'
Ooty|in|11.41|76.70|ikmmlhghiihh%%%)*,/,,/*'
Saga|jp|33.23|130.30|UWZafilnje_X766217765037
Magugpo Poblacion|ph|7.45|125.80|mmnoonmmnnnm3.1045534432
Dzerzhinsk|ru|56.24|43.46|FGMWadfd]TLG942002111559
Pemba|mz|-12.97|40.52|nnnmmkkklmnn3240(''&%').
Geoje|kr|34.81|128.71|SUY_egjlhd]V*+,--031/**)
Teluk Intan|my|4.02|101.02|lllmmllllllk403641357;=9
Singida|tz|-4.82|34.74|jjihggghikji6353,%&&&)16
Kigoma|tz|-4.88|29.63|jjjjkkklmlji8375-'&')089
Colombo, Brazil|br|-25.29|-49.22|hhgecabcdfgh@<<57541599<
Fremont|us|37.55|-121.99|Z]_bfjllkf_Y---*'%#%%'+.
Viamão|br|-30.08|-51.02|lkjgcaabdfik654233445634
Jiayuguan|cn|39.81|98.29|HMT]cgihbYQJ&&&&'*+*(%&&
Abadan|ir|30.34|48.30|adiovz}{yric*)*)%####%)*
Taytay|ph|14.56|121.13|jkmnnmllllkj0-,,26998744
Phổ Yên|vn|21.42|105.89|bcfjnoponkhd..2013440-*)
Neuquén|ar|-38.95|-68.06|nmjd^ZY]aeim'''))))'))''
Divinópolis|br|-20.14|-44.89|klkjhhhiklkk<76-*(((+39<
Türkmenabat|tm|39.07|63.58|TW_gmrtrmf[U)**('####%()
Sơn Tây|vn|21.14|105.51|bcfjnoponkhd..2013440-*)
Ninh Hòa|vn|12.49|109.12|hijlmnmnmlkj*)),377:860-
Pasir Mas|my|6.05|102.14|lmnoooonnmlk7-..211459?>
Purwokerto|id|-7.42|109.23|mmmmmmlllmmm76540.*)*.57
José C. Paz|ar|-34.52|-58.77|ljiea][_bdgk,,,-+*+*+.,,
Marka|so|1.72|44.77|noppnmllmmnn##&*+//&)()'
Pāli|in|25.77|73.32|gkpuwvqoqrni####%&*+'%##
Ḩalwān|eg|29.84|31.30|acgkorrrpmhc''%%######%&
Atani|ng|6.01|6.75|oqqonlkklmno%&*-135561'%
Mariupol|ua|47.10|37.54|LNT]eikke[SN200.//-+--/2
Bnei Brak|il|32.08|34.83|^_cgjlnnmkfb0/*&%####').
Huanren|cn|41.26|125.37|EIQ[cgihcZPG))+-0243---+
Changzheng|cn|31.24|121.37|TVZbfinmjd^V102224010000
Kasukabe|jp|35.98|139.75|VWZafhlnjd^X-.434785850/
Windsor|ca|42.30|-83.02|LNS[chjif^UO20010/.--./1
Hosūr|in|12.74|77.83|jmpqpmkkkkji#%%(+)++--)&
Spokane|us|47.66|-117.43|NQUZaekkeZRM2//..-(()-13
Tripoli, Lebanon|lb|34.43|35.84|WX[aeikkif^X31.+(%%#%),1
Longueuil|ca|45.52|-73.47|GINWafihcYRJ1/./000..001
Ordu|tr|40.98|37.89|QRUZaeghe_XS21334/*+,//1
San Fernando de Apure|ve|7.89|-67.47|pqrqonmmnooo%#%)17;94.*&
Croix-des-Bouquets|ht|18.58|-72.23|kllmmnoonnlk.--,/-21241/
Lucena|ph|13.93|121.62|kklnonnnmmlk83/-0353699>
Yishun New Town|sg|1.43|103.83|lmnnnnnmnnml2.2321322499
Vizianagaram|in|18.12|83.41|jmpqrpnmnmlj%%%&(+//-+'#
Ashdod|il|31.79|34.65|^acgjmnnmkfb.-)&%####&(,
Jinchang|cn|38.50|102.19|KPW_fjlke]SL&%&'(*,,+'%%
Phan Thiết|vn|10.93|108.10|jklmnnmmmllk+)),3568871.
Şabyā|sa|17.15|42.63|lmortvvutrpm%#%###%%####
Netanya|il|32.33|34.86|^_cgjlnnmkfb0/*&%####').
Ciudad Lineal|es|40.45|-3.65|WY^aflpojc[W0-//.*((+001
Meycauayan|ph|14.74|120.96|mmoppnmlmmmm'&&'/69;84.)
Bexley|gb-eng|51.44|0.15|STWZ^beda[WT41//...//233
Aliayabiagba|ng|6.45|3.33|nooomlkjklnn&'+-142021+%
Nassau|bs|25.06|-77.34|hhijlmnnnlji1/..27:<=:32
San Lorenzo|py|-25.34|-57.51|ponkfeehjlmo,****)('*,,+
Rennes|fr|48.11|-1.67|UVY[adffc^XU74221/00/476
Mohammedia|ma|33.69|-7.38|__bcehjkigda-,,+)&#%'+--
Guatire|ve|10.47|-66.54|jklllkkkllkk+***/897322.
Tanjung Pinang|id|0.92|104.46|mmnnnnnnnnnm2.3331222599
Baton Rouge|us|30.44|-91.19|^aehlnoonid_/,,++/00-+,-
Criciúma|br|-28.68|-49.37|kjjheccddfhj;98333427979
Sosnowiec|pl|50.29|19.10|LOSZ_dff_YRM543122311235
Turkistan|kz|43.29|68.26|NQZdjprqkbVP.--,*'&%&(+-
Klerksdorp|za|-26.85|26.67|lkjhebbeikkl0..*&&%%&,.1
Staryy Oskol|ru|51.30|37.85|HIOZcghhaWOJ421/001-/014
Ageo|jp|35.97|139.61|VWZafhlnjd^X-.434785850/
Gusau|ng|12.17|6.66|mqtuspmlnqqn###&*.140'##
Kamyanske|ua|48.52|34.61|KMS]dhjjdZRM0..-00/,--.0
Radom|pl|51.40|21.15|KMS[beggaYSL4210112/0213
Paya Terubong|my|5.37|100.28|nooonnnnmmmn/.255236:<:4
Richmond|us|37.55|-77.46|UV[chlnmic]W.-..///.-+,.
Chang-hua|tw|24.07|120.56|_acfikllkifb555567462234
Changhua|tw|24.07|120.55|_acfikllkifb555567462234
Điện Bàn|vn|15.89|108.25|fhjlnonomljg)(),278;73,)
Takarazuka|jp|34.80|135.36|UUYafimnje^W787326646336
Nzérékoré|gn|7.76|-8.82|lmnnmkjjkkkk&',.46:<;7,'
Regina|ca|50.45|-104.62|DFMWaehhbWMF+))*-/-+*))+
Cà Mau|vn|9.18|105.15|mnoponmmmmml,)*,24557841
Shrīrāmpur|in|22.75|88.34|hlprrqononli%&&'*0430*%#
Pangkalpinang|id|-2.13|106.11|lmmnnnnnnnml4/35310..598
Huanggang, China|cn|23.68|117.00|^_bfilmmliea,.003513-)*+
Quthbullapur|in|17.50|78.46|kortvqmlmmlk##%&',00-*%#
Mubi|ng|10.27|13.27|nqtusomkmppn##%',.243)##
Varāmīn|ir|35.32|51.65|WY_flrutph_X-,..,'&&&*++
Batu|id|-7.87|112.53|mmmmmllmmnnm7640+,('&(*4
Somerset West|za|-34.08|18.82|higeb_^^adeg((),/001.,+)
Luton|gb-eng|51.88|-0.42|STWZ^beda[VT4100/../.243
Ternopil|ua|49.55|25.59|KMRZbeggaYRL....112./.-.
Bitung|id|1.44|125.13|kkllllkkkkjj:642351.-038
Mymensingh|bd|24.76|90.41|gjnonnnnnmkh%%'+0332/*%#
Blagoveshchensk|ru|50.28|127.53|<BKWbhigaUG<*))+/2320++-
Nadiād|in|22.69|72.86|knsvxupnprpl#####(/.)###
Kumba|cm|4.64|9.45|lmllkjhhijkk'*269;<@></(
Košice|sk|48.71|21.26|MOU]bfhhb[TM210/212///12
Kremenchuk|ua|49.06|33.40|KLR]dhjicYRL/-.-000,---/
Jingling|cn|30.65|113.10|TW]dilnnje]V/.12100.../-
Nāgercoil|in|8.18|77.43|mnoonlkllllm%&&)*/-+*--(
Sucre|bo|-19.03|-65.26|dcddcbccdeed41/)%#%&(+,1
Mutare|zw|-18.97|32.67|iihgfdcfijki310*'(('').2
Ōta, Japan|jp|36.30|139.37|UVYafhlmic]W-.2348:784/-
Puerto Vallarta|mx|20.62|-105.23|lmmnppppoonl%%##%/766,%%
Minamirinkan|jp|35.50|139.44|UVY_dgjlhc^X./433785740.
Cork|ie|51.90|-8.47|UUWY[_aa^ZWU975452555799
Atsugi|jp|35.44|139.37|UVY_dgjlhc^X./433785740.
Heihe|cn|50.24|127.49|;AJVafhf_TF<*))+/2430++-
Mango|in|22.83|86.22|hkqturnnnnkh%&&')/33.(%#
Sinop|br|-11.86|-55.50|mmnnnooqprnm9883.*('*/37
Paramaribo|sr|5.87|-55.17|llmmmmmnoonm6225<:82-,06
Klungkung|id|-8.53|115.40|mmmmlllllmmm8740+)&%%&-4
Narayanganj|bd|23.61|90.50|hkoponnnnnli%&',03430+%#
NIA Valencia|ph|7.91|125.09|kklmmlkkkllk400/59:87764
Tongchuanshi|cn|35.07|109.08|NRXaejkid]VP')*,--000.*'
Concepción|cl|-36.83|-73.05|eec_[YYZ[^bd&&&(+,++)(&&
Ramadi|iq|33.42|43.31|]bgmsx{zwpe^*)((%####%')
Paradise|us|36.10|-115.15|Y]afkrutoh_Y(('&%%''&&&'
Tacoma|us|47.25|-122.44|TVX[adggd]VT6352.,(),156
Mainz|de|49.98|8.28|QRW^bfhgc[UQ311021310325
Velikiy Novgorod|ru|58.52|31.27|IINV_cec]TNJ621002222535
Sungai Buloh|my|3.21|101.56|mnnnnnnnnnmm846:51346:?<
Puerto Princesa|ph|9.74|118.74|mmnonmmmmmml)&')0466562.
Palhoça|br|-27.65|-48.67|jjigdbbccegi=;:33231699:
Xintai|cn|35.90|117.75|OSYbhlllhbXQ())++-21,++)
El Tigre|ve|8.89|-64.25|nopponmnnnnn*''(-5450..+
Haeju|kp|38.04|125.71|LOU]dhjkgaWO))),-/41,+,*
Formosa|ar|-26.18|-58.17|oomjfedgikmo-,-,+*))+..-
Ikire|ng|7.37|4.19|oqqonlkjkloo&'+/034365)%
Jiexiu|cn|37.02|111.91|MQXagjkid^UN&'(*+-21/+(&
La Ceiba|hn|15.76|-86.78|hikllllllkii4.-*/4686:74
Tilburg|nl|51.56|5.09|RSW[acffb[VS723011222558
Ba Dinh|vn|21.04|105.84|bcfjnoponkhd..2013440-*)
Murwāra|in|23.84|80.39|gjpuwtnlnnlh%&%%%,33,&%%
Moshi|tz|-3.35|37.33|hiifdccdfggg/.151)))(*32
Kanchipuram|in|12.84|79.70|lnqrusrqqolk%%%%'(+++--)
Sousse|tn|35.83|10.64|^_behmpqmid_+***)&%&(**+
Tuluá|co|4.08|-76.20|hihhhhhihggg014672/03884
Soyo|ao|-6.13|12.37|mnnnmjiijllm))+,'##'&*,*
Sóc Trăng|vn|9.60|105.97|mnopommmmmmm+)*,24557730
Kankan|gn|10.39|-9.31|oqsspnlkmnnn#%'+/49;94'%
Shakhty|ru|47.72|40.22|KLR]eilkeZRM421./.-+,.04
Mbarara|ug|-0.60|30.65|ijihhiijiiih539:8-+.39:8
Luziânia|br|-16.25|-47.95|jjiihhhjlkji=;<0)&%(*3:=
Olongapo|ph|14.83|120.28|llnoomlklmml%#%(/7:=93,(
Ibarra|ec|0.35|-78.12|bbbbcbbcccbb2458810,.253
Banja Luka|ba|44.78|17.21|QSX^cgjje^VQ0/02210/0122
Neyshābūr|ir|36.21|58.80|RTZbhnpojdYT,.1.-'%%%()*
Sāveh|ir|35.02|50.36|RU[ciorqmeZT..00-'&&&*,,
Wuxue|cn|29.85|115.55|UW]dilookf^W004322/.+,..
Chí Linh|vn|21.07|106.32|acejmoonmkhc..2023441-**
Campeche|mx|19.84|-90.52|klopppoonmkj&&%%(/122-('
Quận Ba|vn|10.77|106.69|mnoppnnmnmmm*(),3456871-
Singrauli|in|24.20|82.68|fiouwuonnnkg&&%%%+12,&##
Mirzāpur|in|25.14|82.57|fjpuxvqopplg&%%#%(/0,&##
Oviedo|es|43.36|-5.84|VWY[_dffd^YW41333/./0545
Bandar Seri Alam|my|1.50|103.88|lmnnnnnmnnml4.24323335:<
Sorong|id|-0.88|131.26|mmmmllkllmmm536798764346
Messina|it|38.19|15.55|XXZ^chkkgc^Y1--.+(&'+-00
Dehiwala-Mount Lavinia|lk|6.84|79.87|nnnnmmllmmmm)*+1130/244.
Kropyvnytskyi|ua|48.51|32.27|KLR]dgjicYRL.,,-/00,-,,.
Kharagpur|in|22.34|87.33|hkpssqonnnlh%&&(*0230)%#
Kabinda|cd|-6.14|24.48|llmmnnnnmmll0/20*%%',/23
Jacobabad|pk|28.28|68.44|ehnuz{wutrmg#%%%%%&%%###
Tunduma|tz|-9.30|32.77|iiiiihgikmlj:77/'####&-8
Binangonan|ph|14.46|121.19|klnoonmmmmlk0.++04777746
Oberhausen|de|51.48|6.86|RSW[adffb[VR733122433458
Chon Buri|th|13.36|100.98|nnopoonnnnnm&&(+123474*%
Santa Luzia|br|-19.77|-43.85|kkjiggghjjij=77/+(()+4;>
Prokop’yevsk|ru|53.92|86.72|BEMVafhe^TIC2/./10111354
Samambaia|br|-15.88|-48.10|jjjjiiiklljj><<0(&%(*3;>
Erfurt|de|50.98|11.04|NPTZ_cee_YRO522022421225
Esmeraldas|ec|0.96|-79.65|jkklkjjjjjjj6655642----.
Terrassa|es|41.57|2.02|WXZ]bfiifa[X0./00-+,.0//
Barking|gb-eng|51.53|0.08|TTWZ_ceea[WT410/.../.133
Wuhai|cn|39.68|106.82|INV_gkmke]RK%%&&(*-++'&%
Valparaíso de Goiás|br|-16.07|-47.98|jjiihhhjlkji=;<0)&%(*3:=
Khuzdar|pk|27.81|66.61|^aflqtrqplga&&'&'&((&%%%
Koutiala|ml|12.39|-5.47|oruutqnlnpro##%%+/362+##
Eluru|in|16.71|81.10|lnpruspoonmk#%%%'+00-,'%
San Pedro de Macorís|do|18.45|-69.31|llmmnnooonml40/./0333444
Galaţi|ro|45.44|28.05|NQW^eillf^VP---,..,)+++-
Badalona|es|41.45|2.25|Z[^_dhjkhd_[1///.+)+.//0
Mokotów|pl|52.19|21.03|KMS[bfhgaYSM421/002/0213
Taiping|my|4.85|100.73|mmnnnmmmmmml202541358;;7
Yintai|cn|35.12|109.10|NRXaejkid]VP')*,--000.*'
Yamuna Nagar|in|30.13|77.28|bekquspoonid&&&%&)..)%%%
Cabo de Santo Agostinho|br|-8.29|-35.03|lllkjihhikll87;:>??<7224
Buenavista|mx|19.61|-99.17|egijjhggefed&%'*-1553-(&
Gilgit|pk|35.92|74.31|HJOVZ_cb^XQK)++,,,,,)('(
Rybinsk|ru|58.05|38.84|FGMV_dfd]TLI721012122546
Santa Rosa|ph|14.31|121.11|klnoonmmmmlk0.++04777746
Sobral|br|-3.69|-40.35|onlmmmopqqqp;=@@>83-*+-0
Trondheim|no|63.43|10.40|MLOSX[^^YSOM97743768888:
Raurkela Industrial Township|in|22.20|84.86|hkpuwsnmnnki%%%&(-44/'##
Porlamar|ve|10.96|-63.87|mmnnonnooonn-))'(,.-**--
San Bernardino|us|34.11|-117.29|]^_cglqqmhb[)))'%#%%%&&(
Ciudad Acuña|mx|29.32|-100.95|_cglorssokea)()(*)((*)()
Oulu|fi|65.01|25.47|GFLRY_caYRLI863002223578
Bidar|in|17.91|77.52|knrtupmlmmkj##%&',00.*%#
Lutsk|ua|50.76|25.35|KMR[bfggaYRM//..113//.//
La Ceiba, Honduras|hn|15.77|-86.83|hikllllllkii4.-*/4686:74
San Cristóbal de las Casas|mx|16.73|-92.64|gijkjiiihhgg&&&)/74581*(
Zelenograd|ru|55.98|37.18|GIOXadfe]UMI831112212438
Archway|gb-eng|51.57|-0.13|STWZ^beda[VT4100/../.243
Wangsa Maju|my|3.20|101.74|mnnnnnnnnnmm846:51346:?<
Salt Lake City|us|40.76|-111.89|NPUYaglkf]TN/-//-***,+,.
Biysk|ru|52.53|85.20|BFMWbghf_VKD1///0000/243
Novi Sad|rs|45.25|19.84|QSY_eiklf_WQ////00/-./00
Jinzhou, China|cn|39.10|121.72|KNT[cgijg_UN'''*,.1/++*(
Jiutepec|mx|18.88|-99.18|loqrqonmlmll%#%&+3454,&%
Longgang|cn|22.72|114.26|abdhkmnnmjgc*,//37551*))
Monclova|mx|26.91|-101.42|ceimprqqnjfc&&&&(())*('&
Tân An|vn|10.54|106.41|nopqponnnnnm)(),2456760-
Ma On Shan|hk|22.41|114.24|abdgklmmljfb)+-.17551)((
Commonwealth|ph|14.70|121.08|jkmnnmllllkj0-,,26998744
Huntsville|us|34.73|-86.59|VY^eilnnke^X0./..//.,+-/
Ziguinchor|sn|12.57|-16.27|prrsrpnmnppp####%*396,##
Passo Fundo|br|-28.26|-52.41|kjifba_cdfhj865233324535
Kŭlob|tj|37.91|69.78|SV]ejpsrmg]U+-..-'%#%(*+
Citeureup|id|-6.49|106.88|mmnooooooonn434520-+,166
Sa Dec|vn|10.29|105.76|mnopponnmmmm*(),2455771.
Kure|jp|34.23|132.57|UVY_ehlmid^W555115524014
Shagamu|ng|6.85|3.65|opponlkkkmno&'+.133243*%
Linz|at|48.31|14.29|OQV[beggaZTO101134431112
Khouribga|ma|32.88|-6.91|^_cdhlqpmhc_*+,+)&%&'*++
Yingtan|cn|28.23|117.00|VY^eilpolgaY116544//++./
Des Moines|us|41.60|-93.61|KNU]ejljg_UM--/110..-,,,
Çiğli|tr|38.50|27.07|WY]bglooke^Y0/..*(+,)*-1
Marcory|ci|5.31|-3.99|mnnnmkjijlmm'(-0591/052+
Gojra|pk|31.15|72.68|bejqvwtsrpjd()*+*+.-*'&&
Cartagena, Spain|es|37.60|-0.98|]^acfjlmjfb^1..-+'&'*-/0
Quevedo|ec|-1.03|-79.46|hhhiihhhihhi==?=;3-*-.06
Oakville|ca|43.45|-79.68|KLPXafihd[TN1//0/.--.001
Pasuruan|id|-7.65|112.91|mmmmmllmmnnm7640+,('&(*4
Naz̧arābād|ir|35.95|50.61|TV[ciorqmf[U..00-''&&+,-
Munger|in|25.37|86.47|einssqonnnkg%%%%'*0.,'##
Xilin Hot|cn|43.97|116.03|@ENXbfhgaWKB''((,120+(((
Jerez de la Frontera|es|36.69|-6.14|^_bdgknnkgb^1///+&%&*/02
El Jadida|ma|33.26|-8.51|aacdfhkkjhdb,,,*(%##&*,-
Zitong|cn|30.18|105.83|UX^ehjmnhb]V/.02441/4520
Loa Janan|id|-0.58|117.10|lmmnoonooonm323111.---24
Târgu Mureş|ro|46.54|24.56|MPV]cfhhc]UN1/0/332././0
Fontana|us|34.09|-117.44|]^_cglqqmhb[)))'%#%%%&&(
Rancagua|cl|-34.17|-70.74|hgea[YXZ]adg')(((('(('''
Zhubei|tw|24.84|121.01|]^adfikjifc_778788574346
Mallawī|eg|27.73|30.84|bdhmqstsqnhd############
Cape Coast|gh|5.11|-1.25|mnnnmkjijlmm++.27:32481,
Bukit Mertajam|my|5.36|100.47|nooonnnnmmmn/.255236:<:4
Lipa City|ph|13.94|121.16|kkmnnnmmmmlk3/,,13656758
Lanús|ar|-34.71|-58.39|kjhda][^adgj,,,,+*+++.--
Lübeck|de|53.87|10.69|PQTY^bdd_YTQ522012432435
Chāndpur|bd|23.23|90.65|hknoonmmnnli#%'+/3540+&#
Luojiang|cn|31.30|104.50|VX^eiklmhc]W-,/1343145/,
Sepang|my|2.69|101.75|nooooononnnn5257413459=;
Cobán|gt|15.47|-90.37|eghjihghgfee1../7<;;;;52
Maricá|br|-22.92|-42.82|mmlkhhhhijjl83530---058:
Cao Lãnh|vn|10.46|105.63|mnopponnmmmm*(),2455771.
Isesaki|jp|36.32|139.20|UVYafhlmic]W-.2348:784/-
Sabadell|es|41.54|2.11|WXZ]bfiifa[X0./00-+,.0//
Nandyāl|in|15.48|78.48|nqtvvrpoooml###%')++++'#
Santa Cruz de Tenerife|ic|28.47|-16.25|^^aaceghgeb_***)'%%&'+++
Panchkula|in|30.69|76.85|adjptspnnmhc'''%&*/.)%%%
Modesto|us|37.64|-121.00|Y]adinqqnh_Y,,+)'%##%'*,
Panabo|ph|7.31|125.68|mmnoonmmnnnm3.1045534432
Lijiang|cn|26.87|100.22|YZ]adeddca]Z&(+,08<;7/)&
Konibodom|tj|40.29|70.43|PSZdioqojcWQ,,--,(&%&)*,
Hailar|cn|49.20|119.70|9?IVagif_TF;'&'(+.10,)((
Kabankalan|ph|9.98|122.81|kklnnmllmmll.+*).5654531
Burhānpur|in|21.31|76.23|loswxtnlnpol##%#%+0/+&%#
Abha|sa|18.22|42.51|cdfilnnnligd&&'''%&(%%%%
Ternate|id|0.79|127.38|llmmmmmmmmml744467520136
Burgas|bg|42.51|27.47|QSW]dhkkfaYS,++,,-*()*+,
Pskov|ru|57.82|28.33|JJOWadfe^VOL731002232547
Morvi|in|22.82|70.84|jmrvwtpoqspl#####'+*(%##
Daliang|cn|22.84|113.25|_adhlmnnmkgb,-1148551**+
Quilicura|cl|-33.37|-70.71|hgea[YYZ]adg'))(((''('&&
Beni Mellal|ma|32.34|-6.35|Z]achmqqlga[)*+*)&&()***
Ashuganj City|bd|24.04|91.01|hjnonnnnnnli%&(.14440+%#
Sidi Bel Abbes|dz|35.19|-0.63|[]acfknokgb]+,***&%&(*,*
Arroyo Naranjo|cu|23.04|-82.38|hijlmnnnnlji*+))-1.012-+
Kostanay|kz|53.21|63.62|BCKYdhihaVKD,,+,-,.-+-,-
Richmond, Canada|ca|49.17|-123.14|QSUX]_dd_XTQ8463/.*+-588
Rochester|us|43.15|-77.62|MMRZbgihe]UO52110/../124
Banjar|id|-7.20|107.43|lllmlllllmmm656631.,-178
Novi Beograd|rs|44.81|20.42|QTYaeiklgaXR////00.-../0
Kanggye|kp|40.97|126.59|BGNX_dffaXND,+,.1374.-.-
Chungju|kr|36.98|127.93|NQXafiklhbXP,,,,-/32,*--
Anand|in|22.55|72.96|knsvxupnprpl#####(/.)###
São Leopoldo|br|-29.76|-51.15|lljgdbacdfik965245536645
Bade|tw|24.93|121.28|]^adfikjifc_778788574346
Oruro|bo|-17.97|-67.09|^^^_][Z]^_a_41.(%%%&()*/
Bachuan|cn|29.85|106.05|VY_eikooic]W0/02540/2531
La Romana|do|18.42|-68.97|llmnnoopooml51//01444455
Araçatuba|br|-21.21|-50.43|nnmljijlmnnm641+)('').03
Shashamane|et|7.20|38.60|ghhgfeddeeff((+010.0.-+(
Hangu|cn|39.25|117.79|NRYbilmlibWP&&')*.1/+*)&
Ongole|in|15.50|80.04|loqsvtqppoml%%#%&)+,,-)%
Pamplona|es|42.82|-1.64|UVZ[bfiifaYU30232/../122
Gangneung|kr|37.75|128.87|MOT[cehhd^VO,-.-.143/,-,
Portsmouth|gb-eng|50.80|-1.09|TUWZ^bdda[XU41/..-,..233
Gandajika|cd|-6.75|23.95|llmmnnnnmmll//20)%%'+.23
Gunan|cn|29.02|106.65|UX^dhjnnic]V1023650/2532
Phan Rang-Tháp Chàm|vn|11.56|108.99|ghikllkkkjih+)*-478:971.
Ciputat|id|-6.24|106.70|mmnooooooonn434520-+,166
Arlington, VA|us|38.88|-77.10|STYafkmlhbZU.-..//.--,-.
Bishoftu|et|8.75|38.98|giiiigeefggg('*-/0/1/,)'
Nishi-Tokyo-shi|jp|35.73|139.54|VWZafhlnjd^X-.434785850/
Changam-ch’on|kp|40.61|128.78|FIOW]beeaYPH++,-1353.--+
Bila Tserkva|ua|49.80|30.12|KLR[cfhhbYQM.-..011-.--.
Oxnard|us|34.20|-119.18|__abdfijifc_*+*'&%##%&')
Ciampea|id|-6.55|106.70|llmmmmmnmnmm545631/,-177
Hurghada|eg|27.26|33.81|cdgjnppqolie############
Móstoles|es|40.32|-3.86|WY^aflpojc[W0-//.*((+001
Columbus, GA|us|32.46|-84.99|[_cgknoomhb]/-.,,/10,*,.
Dosquebradas|co|4.84|-75.67|iihhhhhihhgh015795225985
Toledo, Philippines|ph|10.38|123.64|llmoonmmmmml0-,*,3424543
Turku|fi|60.45|22.27|KKNT[adc[UPM:620.002377:
Worcester|us|42.26|-71.80|MOSZbgjie^VP/.0000..../1
Pagadian|ph|7.83|123.44|mmnoonmmnnnm0--+05433432
San Felipe|ve|10.34|-68.74|lmmmlkkllmll(((,0645221,
Dinajpur|bd|25.63|88.64|fimonnnnnmkg%%&(.1420(%#
Hosapete|in|15.27|76.39|mpsttollmmll###'()+*+*&%
Việt Yên|vn|21.27|106.13|acejmoonmkhc..2023441-**
Ifakara|tz|-8.13|36.68|nonmmllmnppo4152)%%%%&)3
Sumbe|ao|-11.21|13.84|klllkhgghijk**-+%###%(++
Ségou|ml|13.44|-6.26|oruvusomnqro####)-350(##
Kon Tum|vn|14.35|108.01|efhjkkjkjihf)))-48:<95.+
Latacunga|ec|-0.93|-78.62|bbabbaabbbbb579::1/+.244
Nāngloi Jāt|in|28.68|77.07|cgmsuuqppoke%%&%&(--(%%%
Kishiwada|jp|34.47|135.37|UVYaehlmjd^W556226646324
Yunjinghong|cn|22.01|100.80|ehkllkjjjigd(').38<<50+(
Mdantsane|za|-32.93|27.78|iihgedcddefh321-*()*,023
Bobruysk|by|53.15|29.21|JKQZbegf_WPK310.001//113
Gorontalo|id|0.54|123.06|ijjhjjjjjjjj9542341.-037
Qā’em Shahr|ir|36.47|52.87|VW[bhmpolf]W-,.-*'('(*,,
Shikarpur|pk|27.96|68.64|ehnuzzwutrmg%%%%#%&%%###
Gongheyong|cn|22.76|113.79|abdhkmnnmkgb+-0038551*)*
Dhangaḍhi̇̄|np|28.70|80.59|bfkqsqnnnmid&&&&(,11-&#%
Nanchuan|cn|29.15|107.10|RUZbegkkf_ZT203466102542
Córdoba, Mexico|mx|18.88|-96.93|ijlooommllji*)**-36662,)
Bishan|cn|29.59|106.22|VY_eikooic]W0/02540/2531
Biskra|dz|34.85|5.73|]_dhmswvpjd^('(('&%%''('
Xizhi|tw|25.07|121.66|__bfilnnlieb888787454467
Yanghang|cn|31.37|121.44|TVZbfinmjd^V102224010000
Gaoping|cn|30.78|106.10|UX^ehknnhc]V/.01330/352/
Trieste|it|45.65|13.78|SUY^cgjje_XT/./233111221
Mpanda|tz|-6.34|31.07|iijjjjiklmki8573)#%%&*49
Moreno Valley|us|33.94|-117.23|_abdfjnolhd_)*)'%###%&')
Secunderabad|in|17.50|78.54|knrtvqmlmmlj%%%&',/0-*%#
Punggol|sg|1.41|103.91|lmnnnnnmnnml2.2321322499
Sodo|et|6.86|37.76|kllkihgghiij'(*//.-/-,*(
Nossa Senhora do Socorro|br|-10.86|-37.13|nmnmkjiijlmm3458<=>;5210
Zliten|ly|32.47|14.57|^acgimnonjfa+*(&&%##%'),
Padua|it|45.41|11.89|SVZaejllgaXS-+-.0.---0..
Karnaphuli|bd|22.69|92.23|hknoonmmnmkh#%'+.4883,&#
Las Tunas|cu|20.96|-76.95|lmmnooppooml)(*+1/0132,*
Matsue|jp|35.48|133.05|RSW^cfjlgb[U<:922564647=
Bayamón|pr|18.40|-66.16|hhijklkllkji:4233598768:
Gimpo-si|kr|37.62|126.71|NPW_eiklhbXP*)*,-.41,*-+
Lauro de Freitas|br|-12.89|-38.33|nnnlkjiijllm2348:<=96020
Deoghar|in|24.49|86.70|fjpstqnnnmkg%%%&(-22.(%#
Fianarantsoa|mg|-21.45|47.09|hhgfdbabeghh6651/+-,*-06
Atsiaman|gh|5.70|-0.33|nooomljjkmnn+,01482146/,
Bandundu Province|cd|-3.32|17.38|lmnmmmmmmlll-.130'%'+142
Osmaniye|tr|37.07|36.25|XZ_dinpqnjbZ0000-)'*)+,0
Bābol|ir|36.55|52.68|YY[bglnnkf_[--.,)(()+,--
Cabo San Lucas|mx|22.89|-109.91|hhikmnoponli%#####%(*&%%
Little Rock|us|34.75|-92.29|WY_einoolf^X,,.-.,+,*,,-
Çorlu|tr|41.16|27.80|TUX^eillhb[V300.-,)*+./2
Madiun|id|-7.63|111.52|mmmnmmmnnnnn7740,+''').4
Iringa|tz|-7.77|35.70|gghggfefhjjh9671(%%%%&+7
Debrecen|hu|47.53|21.62|NQW_ehjje^VO10..0//,--01
Chāpra|in|25.78|84.75|eiosutpoonlg%%%%&)//,&##
Motijheel|bd|23.73|90.42|hkoponnnnnli%%'+/2330*%#
Barishal|bd|22.70|90.37|hkooonmmnnlh#%').2551+&#
Richmond Hill|ca|43.87|-79.44|KLPW_ehgcZSN0..//.--.0/0
Fayetteville|us|35.05|-78.88|XZ_eilnmjf_Y.-.--./.,+,.
Al Khums|ly|32.65|14.26|^_cgjnopnkfa,+(&&%##&'*-
Huntington Beach|us|33.66|-118.00|aabdegjkjgda)*)'%###%&')
Koronadal|ph|6.50|124.85|nnoponmnnnon/--,14422310
Tallahassee|us|30.44|-84.28|_bfimooonjea-,,++144.*+,
Swindon|gb-eng|51.56|-1.78|STVZ^bddaZVS42110/011456
Njeru|ug|0.44|33.18|lllkjjjjjkkk106;91/25:73
Rengasdengklok|id|-6.16|107.30|mmnnnnnooonm534510,*+067
Rio Claro|br|-22.41|-47.56|jjjifffghiij:65-,+*),136
Cajamarca|pe|-7.16|-78.50|dcccccbccccd0562+('%+,,3
Townsville|au|-19.27|146.81|mmmkigghjlmn12.+**)('()-
Thanh Khê|vn|16.07|108.19|egilnonnmkif))*,268;72+*
La Pintana|cl|-33.58|-70.63|hgea[YYZ]adg&))'((''('''
Daşoguz|tm|41.84|59.97|ORZelqsqkcWP('(((%%%%'')
Yonkers|us|40.93|-73.90|PRV]chkkgaYS/.0///..---0
Nawābganj|bd|24.59|88.27|gjpsrqooonlh%%%'*.20/)%%
Glendale, CA|us|34.14|-118.26|^^aceimmkgb]***'%###%&')
Dadu|pk|26.73|67.78|fiouzzwuusnh%%%###&&%###
Arba Minch|et|6.03|37.55|lmlkihgghiij''*0/.-.-,*(
Petropavl|kz|54.87|69.15|@BJVbgge^UIB/--,./00./11
Lhokseumawe|id|5.18|97.15|nnopppppqqpo-*-.1/.13640
Cypress|us|29.97|-95.70|^adhloppnjd_.,.+,,,,-,,-
Khandwa|in|21.82|76.35|knsvxtnlnpol##%#%+0/+&%#
Aurora, IL|us|41.76|-88.32|KNT[dikjg_UN0./11/..-../
Puri|in|19.80|85.82|iknnponnnnmj%%%%',01/+&#
Morena|in|26.50|78.00|eiouxwqopplg%%%%%(//)%%#
Nicosia|cy|35.17|33.35|[]aejnqqnid^0.,)'%%%&(*/
Brescia|it|45.54|10.21|PQVZ_eggb[TP/./031010010
Nasimshahr|ir|35.57|51.16|RTZbhnqpldYS--00-''&&*+,
Ugep|ng|5.81|8.08|npponlkkllnn&',0478::6*&
Kamina|cd|-8.74|25.00|jjkklllmmlkj001-%##%',13
Yanbu|sa|24.09|38.06|ijlpsuuvurnj%#########%#
Nagareyama|jp|35.86|139.90|VWZafhlnjd^X-.434785850/
Charleroi|be|50.41|4.44|RSW[adffb[VR843221222567
Lạng Sơn|vn|21.85|106.76|^adhlmmmlifb..2/14540-+,
Talhar|pk|24.88|68.81|ilquwurqrsoj#####%&&&###
São José, Brazil|br|-28.21|-49.16|jjigdbbcdegi=:9433417:8:
Nyingchi|cn|29.65|94.36|MORUX[]]ZVRO'(*,15773+'%
Yuen Long San Hui|hk|22.43|114.03|abdgklmmljfb)+-.17551)((
Yuen Long|hk|22.45|114.03|abdgklmmljfb)+-.17551)((
Sumedang|id|-6.86|107.92|kklllllmmmll656520-+,078
Gyānpur|in|25.33|82.47|fjpvxvqopplh&%%#%)/0,&##
Az Zāwīyah|ly|32.76|12.73|_adhkoqqolfa+)'&&###%')+
Salé Al Jadida|ma|34.00|-6.74|^_bcfikljgc_-,,,)&%%'+--
Bandar Utama|my|3.15|101.61|mnnnnnnnnnmm846:51346:?<
Bukit Jalil|my|3.05|101.68|mnnnnnnnnnmm846:51346:?<
Chakwama|ng|11.56|9.66|mptvtrnmorpn###%)-12-&##
Qadirpur Ran|pk|30.29|71.67|cflrwxutsqke&'()((*('%%%
Dajal|pk|29.56|70.38|cekrwxutspke%&'('()''#%%
El Dibir|so|11.77|51.22|klnpqqoopomk%%%&'(.-'&&&
Beiliu|cn|22.71|110.35|]_cgklmmlie_..114754/++-
Sirjan|ir|29.45|55.68|Z]bhnrsrojc]*)*)&##%#%'(
Iquique|cl|-20.21|-70.15|eedca_^^_ace'''######%%'
Thuận Thanh|vn|21.05|106.08|acejmoonmkhc..2023441-**
Balakovo|ru|52.03|47.80|FGMYdhjibWMG410--.-,-/04
Armavir|ru|45.00|41.11|OQV^dilkf^VQ001010.--/01
Jaraguá do Sul|br|-26.49|-49.07|iihfbaabdefi@=;664527:9<
Yachiyo|jp|35.74|140.12|VWZ_dgjlid^X./5347737510
Saidpur|bd|25.78|88.89|fimonnnnnmkg%%&(.1420(%#
Quận Bốn|vn|10.77|106.71|mnoppnnmnmmm*(),3456871-
Arīsh|eg|31.13|33.80|abdhknoonlhc*+(%#####&')
Rawang|my|3.32|101.58|mnnnnnnnnnmm846:51346:?<
Dudley|gb-eng|52.50|-2.08|STVZ^bddaZVS52110//0/355
Mushin|ng|6.53|3.35|opponlkkkmno&'+-142031*%
Yuzhno-Sakhalinsk|ru|46.95|142.74|CDJQVZ_b^VNG522222333457
Hagen|de|51.36|7.47|QRV[_ceeaZUQ733133533458
Salatiga|id|-7.33|110.49|lllllllllmml7753/-)))-47
Rio Grande|br|-32.03|-52.10|jjifb_]_acfi331012223311
Guacara|ve|10.23|-67.88|lmnmlkkkllll'&'*/557431*
Khūy|ir|38.55|44.95|KMSZbhllh_UM,,./0*(''++,
Gliwice|pl|50.30|18.68|MOT[adffaYSN433122311225
Changji|cn|44.01|87.30|EJTcinpoh^QG+*)))*+)((*,
Kodaira|jp|35.73|139.49|TUY_dgklhc]W,.33479683/-
Plano Piloto|br|-15.79|-47.88|ijiihhhjlkii=;;0(&%(*2:=
Amarillo|us|35.22|-101.83|WY_dinpnke]W((*)+,,-*)'(
Bulandshahr|in|28.40|77.86|cgmsvuqppoke%%%%&(--(%%#
Lusail|qa|25.42|51.51|dfiouxxxvrlg''(&######%&
Aberdeen|gb-sct|57.14|-2.10|RSUWY]__]XUR864322333677
Taranto|it|40.46|17.25|YZ]bgknnje_[0..-+)&',-./
Capiatá|py|-25.36|-57.45|onmjfedgikmn+****)((),,+
Zango|ao|-9.01|13.38|lmmlkhgghikk''+,%###%&((
Duyun|cn|26.27|107.52|TW[cfhjjhc]W21546642/200
Naivasha|ke|-0.71|36.43|fgfecbbbdede1/497012/482
Kaiyuan|cn|23.70|103.30|^behiihhgeb^*)*-159820+*
Cachoeiro de Itapemirim|br|-20.85|-41.11|mnmkiihijkkl94621./.06;;
Rzeszów|pl|50.04|22.00|KMT]bfhgbZSM3210112/1113
Lengshuijiang|cn|27.69|111.43|TV[cgjnmid]V316553//-000
Rostock|de|54.09|12.14|PPSX]add_YTQ411/01321224
Parma|it|44.80|10.33|RTY^dhkke_WR.-./0-+-.02/
Sibu|my|2.30|111.82|llmnnnnnmmmm@<;:74689=?A
Arnavutköy|tr|41.18|28.74|UVX]chjkgb[W532.,+(*+003
Itami|jp|34.78|135.40|UUYafimnje^W787326646336
Mentougou|cn|39.94|116.09|NRYcimnlhaVO%%&((-.,*(&%
Bhind|in|26.57|78.79|eiouxwqopplg%%%#%(--)%##
Akron|us|41.08|-81.52|MOT[chjif^VP53322/.-.013
Talca|cl|-35.42|-71.65|ihfa[YYZ^adg&(&'))))('&&
Kassel|de|51.32|9.50|OQU[_ceeaYSP523022431337
Ciudad Madero|mx|22.25|-97.84|fhjlooopnmig('''',-,1,)(
Sawangan|id|-6.40|106.77|mmnooooooonn434520-+,166
Gemena|cd|3.26|19.77|noonmlkkllmm'*./2.0234/)
Bhālswa Jahangirpur|in|28.74|77.17|cgmsuuqppoke%%&%&(--(%%%
Lushui|cn|25.82|98.86|Z[_bdededb^[((*,28<<7/)&
Bīrjand|ir|32.87|59.22|WY_flqrpmh_Y,,-+(%%##%(*
Toruń|pl|53.01|18.60|LNSZaegfaYRM643//0212435
Almería|es|36.84|-2.46|[]_beilmifa^0.-,+&%'),..
Jijiang|cn|29.29|106.25|VY_eikooid^W1013650/2531
Ahmadpur East|pk|29.14|71.26|dgmsxxvutrlf%&''''(''%%%
Huánuco|pe|-9.93|-76.24|dcddeededddd4452.)*(-/03
Higashihiroshima|jp|34.41|132.74|UVY_ehlmid^W555115524014
İzmit|tr|40.76|29.93|TVX^dhjjfb[V5320.,)*+003
Reims|fr|49.27|4.03|RTX]beggc]VS633121000446
Hanfeng|cn|31.17|108.40|UX^dhknnic[V..124220243/
Vancouver, WA|us|45.64|-122.66|TVX[adhhe^WT73640-()+268
Birmingham, AL|us|33.52|-86.80|WZaeimnnkf_Y/..-..0.,+-/
Itabuna|br|-14.79|-39.28|lllkjihhikkl86<99:=;75:5
Laayoune|eh|27.14|-13.19|deghikmnlkhe&&%######%&&
Khammam|in|17.25|80.14|lortvsonooml%#%%',00-+&#
Middelburg|za|-25.78|29.46|jiigebbdgiii0--)&&%%&,01
Icheon-si|kr|37.28|127.44|NQXafjklhbXP+++,,.42,+-,
Khirdalan|az|40.45|49.76|TTW_ejmmib[U***('&%&()*)
Phra Pradaeng|th|13.66|100.53|nopqppoonnon&&'+234783)%
Moundou|td|8.57|16.08|ortsqnlklnpo#'%(-/353-%#
Sambhal|in|28.58|78.57|cgmsvtpoooke%%%%%(,-)%##
Bhiwāni|in|28.79|76.14|dgmsvvrpqpkf%%%%&',+'%%#
Engels|ru|51.48|46.11|GHNZeikjcXOI30/---,*--.3
Ciudad Lázaro Cárdenas|mx|17.96|-102.20|qrrsssrrqrqq%###%,/.0+%%
Mocuba|mz|-16.84|36.99|nnmlkiikmopo5230,+,)'(*0
Hetauda|np|27.43|85.03|eglpqpnnnmjf%%%&),0.+&##
Durrës|al|41.32|19.45|XY]bfknnje_Y1/01-+((,-21
Fengcheng|cn|40.45|124.07|INT]cgijf^SK'(),.142,-+)
Suzuka|jp|34.88|136.58|VWZaehlnje_X335226746302
Hub|pk|25.03|66.89|hjmprsqoppni%%%###'&%##%
La Plata|ar|-34.92|-57.95|kjhd_[Z^acfi,+,,+***+.,,
Janakpur|np|26.73|85.93|ehmqrqooonkg%%%&(+0.+&##
Panvel|in|18.99|73.11|lmpqqnkkloom####%5==3)%#
Peicheng|cn|34.74|116.92|QU[dimnmicZS'*),,-10,*+)
Maharagama|lk|6.85|79.93|nnnnmmllmmmm)*+1130/244.
Montgomery|us|32.37|-86.30|Z^cgknoomhb]/--,,.0/,*,.
Liège|be|50.63|5.57|RSW[adffb[VR854232433668
Kumagaya|jp|36.13|139.39|UVYafhlmic]W-.2348:784/-
Guri-si|kr|37.60|127.14|MPW_fiklhbWO***,-/42,+-+
Ambāla|in|30.36|76.80|bfkqutqopnje&&&%&(--(%%%
Grand Rapids|us|42.96|-85.67|LMSZchjie]TN61020.--.003
Prato|it|43.88|11.10|UWZ_eillgbZV/-.10-*+.131
Kumarapalayam|in|11.44|77.71|npstsqoooonm##%')(*)+-)'
Butwāl|np|27.69|83.45|cflpqpmmmlid&&&&(.22-&#%
Dhirkot|pk|34.04|73.58|SUYaeihgfc[V*+././22-(''
Kayes|ml|14.45|-11.44|psvxxtpnorsq####'-241)##
Bontang|id|0.13|117.49|mnoooooopoon5342210///55
Kafr ash Shaykh|eg|31.11|30.94|abdgkmnnmkgc-+(&%####&(+
Tébessa|dz|35.40|8.12|VX[agmqpjd]X-*--+('),*++
Kuala Kubu Baharu|my|3.56|101.66|lmmmnmmmmmll514741256:=;
Karuri|ke|-1.18|36.76|hiigfedeghgg-+165+)+)-70
Karuri, Kenya|ke|-0.70|37.18|jlljigfgijii,*/52++-)/80
Manéah|gn|9.73|-13.42|noppnljjklmn##%)/5;>:6+%
Severodvinsk|ru|64.56|39.83|EEKQY_daYQKG:6511224599<
Matuga|ke|-4.17|39.57|ooonlkjjklmn)(,26000.01/
Düzce|tr|40.84|31.16|QSW]bfiifaYS422100*++./3
Nnewi|ng|6.02|6.92|oqqonlkklmno%&*-135561'%
Yamaguchi|jp|34.18|131.47|UVY_dgkmid^W:8821664516;
Alcalá de Henares|es|40.48|-3.36|WX]afkooicZW1////+(),0/1
Başakşehir|tr|41.11|28.79|UVX]chjkgb[W532.,+(*+003
Ezhou|cn|30.40|114.83|UX]eilpokf^W0/3211/-,-/.
Zhengding|cn|38.15|114.57|OS[djnomibXQ&'')),1/,*(&
Būkān|ir|36.52|46.21|PSX_fmppldYS..00.(&%&+,-
Braga|pt|41.55|-8.42|WX[]aehheaZW62332-++/555
Garhi Khairo|pk|28.06|67.98|ehnuz{xvusmg%%%%##&%%###
Luanshya|zm|-13.14|28.42|jjkjjhhknomj:54(%####'19
Padalarang|id|-6.84|107.47|lllmmmmmmmml645521-+,177
Bang Khae|th|13.69|100.41|noprqpooonnm%&'*124573)%
Bago City|ph|10.53|122.83|llnoonmmmmml.+)).7876641
Yongchuan|cn|29.35|105.89|VY_fiknoid^X102356103531
Uji|jp|34.89|135.80|UVYafimoke^W788326756326
Machilīpatnam|in|16.19|81.14|kmoqtspoonmk###%&*//--(%
Hepu|cn|21.66|109.20|_adilmnnmkgc.-0/24430,,-
Aihui|cn|49.98|127.48|<AJVafhf_TF<+*)+/2420++-
Hyesan|kp|41.40|128.18|AEMW^cee_WMC++-.2364.-.,
Bayamo|cu|20.37|-76.64|jkllmnnonmlk)(++2/0143-*
Kielce|pl|50.87|20.63|HJQY^ced^WPJ4310112/0214
Pār Naogaon|bd|24.80|88.95|gjorqpnnonlh%%&',/20/)%#
Fuding|cn|27.33|120.21|WY[bfimljfaZ448678350.13
Castanhal|br|-1.29|-47.93|mmlmnnnoooooA?BA?731378?
Zabrze|pl|50.32|18.79|MOT[adffaYSN433122311225
Hamilton, New Zealand|nz|-37.78|175.28|ffeb^[Z[]_bd.-/044565311
Bojnūrd|ir|37.47|57.33|PRXagmonjbWR+-/-,'&%%()*
Surulere|ng|6.50|3.36|opponlkkkmno&'+-142031*%
Humen|cn|22.82|113.67|abdhkmnnmkgb+-0038551*)*
H̱olon|il|32.01|34.78|^_cgjlnnmkfb0/*&%####').
Benfica|ao|-8.94|13.16|lmmmkigghikk&'+,&###%&('
Hat Yai|th|7.01|100.48|mnopoononmml,(*.42245996
Haicheng|cn|40.85|122.75|HMT]dhjjf]SK''(+-010+,*(
Curug|id|-6.27|106.56|mmnooooooonn434520-+,166
Barrancabermeja|co|7.07|-73.85|oooooopponno*,146344675-
Zlatoust|ru|55.17|59.65|BCKU_efd[SHC200.02221312
Mukono|ug|0.35|32.76|klkjjjijjkkk106;91.14984
Angren|uz|41.02|70.14|HJQY_ehhbYPJ-.///+)('*+-
Ciudad del Carmen|mx|18.65|-91.83|kmoqqppponlk*('')12342,+
Khairpur Mir’s|pk|27.53|68.76|ehnuzzwutrmg%%%%#%&%%###
Khujand|tj|40.28|69.62|PS[djpqpkcXR,---,(&%&)+,
Peoria|us|33.58|-112.24|bcgkpuwvsmfa(((&%%()'&&(
Ashaiman|gh|5.70|-0.03|nooomljjkmnn+,01482146/,
Tanjungbalai|id|2.97|99.80|mmnnoooooomm3/132//348:6
Providence|us|41.82|-71.41|OPT[bgjjf_XR/.0/0/---..1
Mahesāna|in|23.60|72.38|jmrvxupopspl#####',+(###
Knoxville|us|35.96|-83.92|UW]cgkllic[V1/10000.-,.0
Rangel|ao|-8.83|13.26|lmmmkigghikk&'+,&###%&('
Fuenlabrada|es|40.28|-3.79|WY^aflpojc[W0-//.*((+001
Hino|jp|35.67|139.40|TUY_dgklhc]W,.33479683/-
Jhelum|pk|32.93|73.73|bdiouvrpqojd*+,-,.23-('(
Mahbūbnagar|in|16.74|77.99|losuvqnmnnlk##%&'+//-*%#
Beipiao|cn|41.79|120.78|INU_gjlkg^SK%%&)+01/**'%
Pak Kret|th|13.91|100.50|noprqpooonnm%&'*124573)%
Cẩm Phả|vn|21.01|107.27|_bdilnnmljgc--1/13330-++
Al Fallūjah|iq|33.35|43.79|]afmsx{zwpf_*)((%####%')
Jinshanlu|cn|47.85|88.13|AEMZbgigaWLD*(()**++))+,
Ise-Ekiti|ng|7.46|5.42|oppnmkjiklnn%'+.146573(%
Nova Friburgo|br|-22.28|-42.53|ijigeddefggh:5630,,,05:;
Guarapuava|br|-25.39|-51.47|iihfcbbdeghi9751100.1436
Kofu|jp|35.67|138.57|PQTZadghd^XR114447;88301
Numazu|jp|35.10|138.87|STX^cfikgb[V/043379674//
Santa Bárbara d'Oeste|br|-22.75|-47.41|kjjifefghijk;86..,,+.347
Jōetsu|jp|37.15|138.24|QRV^dgkmhc[U?;<5569787:@
Planaltina|br|-15.62|-47.65|ijiihhhjlkii=;;0(&%(*2:=
Sunrise Manor|us|36.21|-115.07|Y]afkrutoh_Y(('&%%''&&&'
Sambalpur|in|21.47|83.98|imquwsnmnnlj%%%%&-34.'##
Syzran|ru|53.16|48.47|EFLXcgihaVLG621../.-.126
Danshui|tw|25.17|121.44|_acgimnnlifb667677352246
Bytom|pl|50.35|18.93|MOT[adffaYSN433122311225
Mwene-Ditu|cd|-7.01|23.45|kkklmmmmllkk0020(%%'+.13
Ilhéus|br|-14.80|-39.03|lllkjihhikkl86<99:=;75:5
Panalanoy|ph|11.25|125.01|kklmmmmmmmlk:762245358;=
Guixi|cn|30.33|107.35|UX^dhjnnic]V0/13541/2541
Odawara|jp|35.26|139.16|UVY_dgjlhc^X./433785740.
Labuan Bajo|id|-8.50|119.89|mmmnmmmmnoom:740+(&%%'07
Anjō|jp|34.96|137.08|VWZafhlnje_X0132266363/0
George|za|-33.96|22.46|jjifcaaacegi++++*++++.,+
Tottori-shi|jp|35.50|134.23|QSW^dfjlgbZT<:933675646=
Leganés|es|40.33|-3.76|WY^aflpojc[W0-//.*((+001
Acarigua|ve|9.55|-69.20|mnnmlkklllll''(-3785330+
Hosa’ina|et|7.55|37.85|hjiigeddefgg((+.00/1/,)(
Sai Mai|th|13.92|100.65|nopqppoonnon&&'+234783)%
Yawnghwe|mm|20.66|96.93|fhkmkihhhhge&%'*459<71*%
Mabalacat City|ph|15.22|120.57|mmoqponmmnnm'&')06:=93-)
Riohacha|co|11.54|-72.91|nnnooqqqponn%%%&*))+-/,'
Laizhou|cn|37.18|119.94|NQW_fjlkhbXQ(((++.21,++)
Pilsen|cz|49.75|13.38|NPT[adgfaYSO312032421324
Grand Prairie|us|32.75|-97.00|Z]cgkoqrnhb[,+,,-+))++*+
Sorsogon|ph|12.97|123.99|klmnoonnnmml833/0365679<
Ait Melloul|ma|30.34|-9.50|bceefgiiihfc())'%%#%&(()
Sutton|gb-eng|51.35|-0.20|TTWZ^beda[WT41/0/..//233
Shreveport|us|32.53|-93.75|Z^bfjnppmha[.,.--,++++,.
Choa Chu Kang New Town|sg|1.38|103.75|lmnnnnnmnnml2.2321322499
Getafe|es|40.31|-3.73|WY^aflpojc[W0-//.*((+001
Quận Năm|vn|10.76|106.67|mnoppnnmnmmm*(),3456871-
Bhusawal|in|21.04|75.79|losvwsnlnpnl##%#%+0/+&%#
Alvorada|br|-30.00|-51.08|lkjgcaabdfik654233445634
Chilpancingo|mx|17.55|-99.50|jlnonljjijjj%##%+3666-&%
Pinar del Río|cu|22.42|-83.70|ijkmmnoonmkj*))*/41351,*
Huixing|cn|29.68|106.61|VY_ehkooic]W0/13550/2541
Kırıkkale|tr|39.85|33.51|PSX^dhllhbXR0//00-())+,/
Burlington|ca|43.39|-79.84|KLPXafihd[TN1//0/.--.001
Pābna|bd|24.01|89.24|gjorponnnnlh%%&)-021/)%#
Brownsville|us|25.90|-97.50|dfiknpqqolhe*))'(*)*/+*+
Changyuan|cn|29.40|105.59|VY_fiknoid^X102356103531
Cienfuegos|cu|22.15|-80.45|ijkmmnonnmkj+)**/20242.,
Beersheba|il|31.25|34.79|^_chlnppnkfa,,(%%####&'*
Dixinn|gn|9.55|-13.67|nooonlkjklnn##%(/6<=:6*%
El Oued|dz|33.36|6.86|^bfjouxwrle_&%&&%%##%&%&
Overland Park|us|38.98|-94.67|QTZbgknmjcYS+,./0.,-,,,,
Raebareli|in|26.23|81.23|eiouwuqopolg%%%#%(./+&#%
Shangri-La|cn|27.83|99.71|RSUX]^^^]YVT)+//28<;6/*'
Newport News|us|36.98|-76.43|VX[cgkmlid^X../.../.-,,.
Yangcheng|cn|30.00|106.26|VY_eikooic]W0/02540/2531
Mopti|ml|14.48|-4.18|nruwwtqnorro###%(,13.'##
Khuraybat as Sūq|jo|31.88|35.92|gfgfgijjihgg22.(%####',0
Zawiya|ly|32.75|12.73|_adhkoqqolfa+)'&&###%')+
Zamora de Hidalgo|mx|19.98|-102.29|egikkiggfffe&%%%)2774,&%
Haridwar|in|29.95|78.16|bekqtrnonmid&&&%&)/0*%%%
Ad-Damazin|sd|11.79|34.36|rtvwurnmorsr###%+/360(##
Dunhuang|cn|40.17|94.68|KQZdinpni_UL%%%%%'('%#%%
Jing’an|cn|22.21|113.29|_adhkmnnmjfb+,/039751*))
Le Havre|fr|49.49|0.11|TUXZ^ceeb]WU53111///0355
Phusro|in|23.76|86.01|gjpturnmnmkg%&&&(.32.(%#
Poza Rica de Hidalgo|mx|20.53|-97.46|fhjnopopnlif+**))-..2.,*
Bilbeis|eg|30.42|31.56|acfjnqrrpmgc((&%#####%%'
Roxas City|ph|11.59|122.75|kkmnoonnnnml1.+).4665755
Kütahya|tr|39.42|29.98|QSW]bgjjfaXR20111-())-.1
Palopo|id|-2.99|120.20|lllllllllmml96510/-+*,18
Potsdam|de|52.40|13.07|PQV]behgbZTP311/11320214
Modena|it|44.65|10.93|RUZafjmlgaXS.--/0-+,-/1/
Bolu|tr|40.74|31.61|OQUZadghd^WQ311110***-.2
Sopāra|in|19.42|72.80|mnpppollmppn#####3<;2(%#
Toyokawa|jp|34.82|137.40|VWZafhlnje_X0132266363/0
Adoni|in|15.63|77.27|mqtvvqononml###&')+++*&#
Izumi|jp|34.48|135.43|UVYaehlmjd^W556226646324
Santa Anita - Los Ficus|pe|-12.05|-76.97|fggecbaaabce'()'&%%%&%''
Paltan|bd|23.74|90.41|hkoponnnnnli%%'+/2330*%#
Al Qāmishlī|sy|37.05|41.23|VX]cjquupi_W//00,)*+**,.
Abakan|ru|53.72|91.43|@ENXagif^TIB,**-/1111/.-
Pemalang|id|-6.89|109.38|lmmmnmmmnnnm6543/-)()-56
Breda|nl|51.59|4.78|RSW[_ceea[VS712/11222557
Langsa|id|4.47|97.97|nnnoonooooon/,.01..13662
Vĩnh Châu|vn|9.32|105.98|mnoponmmmmml,)*,34557741
Baishan|cn|41.94|126.42|BHPZcfhgbYNE+*,-1354.-.-
Sūjāngarh|in|27.70|74.47|ehntwwrqqqlg#%%%&'**'###
Linhares|br|-19.39|-40.07|mnmlkjiijkkm9595313116<:
Castelló de la Plana|es|39.99|-0.05|[[_bfjmmje_[0./--*'),-./
Tachikawa|jp|35.71|139.42|TUY_dgklhc]W,.33479683/-
Cergy-Pontoise|fr|49.04|2.08|STX[adffb[VS522210000344
Unaizah|sa|26.10|44.00|adhotxyyvqhc&%&&%#####%%
Mobile|us|30.69|-88.04|]_dgknoomhc^/--+,032.*,.
St Helens|gb-eng|53.45|-2.73|STVY^acc_ZVT632111122577
Fort Lauderdale|us|26.12|-80.14|ghijlnoonlig,+*+.44651-+
Lembang|id|-6.81|107.62|kklllllmmmll656520-+,078
Oradea|ro|47.05|21.92|NQW_eijke^WO0/..0//,,-/0
Araguaína|br|-7.19|-48.21|mmmnoppqqonm=<>;>0.+-.16
Saarbrücken|de|49.23|7.01|PRV]aegfbZTP522132321335
Bunda|tz|-2.02|33.87|kkkjjjjkkkkj3/473+()*/43
Skikda|dz|36.88|6.91|[[^bejmnjgb]0/0/,'&&+-00
Tirmiz|uz|37.22|67.28|WZahntutoh_X+,,+'####&(*
Singosari|id|-7.89|112.67|mmmmmllmmnnm7640+,('&(*4
Porto Seguro|br|-16.45|-39.06|lllkjiihjjjl88=987;846;9
Cúa|ve|10.16|-66.88|jklllkkkllkk+***/897322.
Sirsa|in|29.53|75.03|cflrwvrpqpke%%&%%'*)'#%#
Kamensk-Ural’skiy|ru|56.41|61.93|CEMWbfgd]TJD0..-/1120201
Reggio Calabria|it|38.11|15.66|XXZ^chkkgc^Y1--.+(&'+-00
Dinapur Nizamat|in|25.64|85.05|ehnstsooonkg%%%%')0/,&##
Santa Clarita|us|34.39|-118.54|__acehkkjgc^***'%###%&')
Carletonville|za|-26.36|27.40|jjifdaadhijj1.-*'&%%&,/2
Dubréka|gn|9.79|-13.52|nooonlkjklnn##%(/6<=:6*%
Metro|id|-5.11|105.31|mmnmmlmmmnnn424632/-.377
Banhā|eg|30.46|31.18|bcfkorrrpmhc((&%#####%%&
Bahraigh|in|27.57|81.59|einsutpoookg%%%%&+0/,&#%
Ash Shaţrah|iq|31.41|46.17|_chnuy{{yrga)(('%####%')
Tsing Yi Town|hk|22.35|114.10|abdgklmmljfb)+-.17551)((
Monywa|mm|22.11|95.14|jmqtsnpoonli#%&(//142.(#
Dessalines|ht|19.26|-72.52|kllmmooonnml-,-,/,21240/
Mwala|ke|-1.35|37.45|ikkihgffijhh-+/41))+(,90
Kāraikkudi|in|10.07|78.77|lnpqqppoonlk%%%&''()*-,)
Araure|ve|9.58|-69.24|mnnmlkklllll''(-3785330+
Barra Mansa|br|-22.54|-44.17|kkjiffefhiij:541/--+/479
Sultan Pur Majra|in|28.69|77.08|cgmsuuqppoke%%&%&(--(%%%
Zhenping|cn|33.03|112.23|SV[chlmlhc[U)*,-.-00/.,)
Anda|cn|46.45|125.30|@FOZdikicXKB''()-010-*()
Petropavlovsk-Kamchatsky|ru|53.06|158.63|DEHLQVYZWQKF323202333321
Wādī as Sīr|jo|31.95|35.82|gfgfgijjihgg22.(%####',0
Fardīs|ir|35.76|51.00|TV[ciorqmf[U..00-''&&+,-
Chattanooga|us|35.05|-85.31|UX]cgkmlid]V0/0///0.-+.0
Guna|in|24.65|77.31|fiotwuomnolg%%##%)21+%%#
Odense|dk|55.40|10.39|PPRX]acc_XTQ521/0/111445
Sacaba|bo|-17.40|-66.04|aaaba__abccb731*&%%&)+-2
Quetzaltenango|gt|14.84|-91.52|ijkkkjjjiiii'&'+5;89;7+(
Gongzhuling|cn|43.50|124.82|CIQ[dikieZOF''(*-020,+))
Chandannagar|in|22.86|88.37|hlprrqononli%&&'*0430*%#
Baharampur|in|24.10|88.25|gkpssqoooolh%%&'*.21/)%#
Ploieşti|ro|44.95|26.02|ORXafjlmg_WP....00.,,,-.
Berazategui|ar|-34.77|-58.21|kjhda][^adgj,,,,+*+++.--
Shahuwadi|in|16.91|73.95|mnoppljjkmnn###%&5;:1*&#
Madanapalle|in|13.55|78.50|knrttponnmkj%%%&((++,,*'
Tangail|bd|24.25|89.92|gjoqpnnnnmkh%%&*.131/*%#
Shulin|tw|24.99|121.42|]^adfikjifc_778788574346
Edirne|tr|41.68|26.56|SUZagknnibZT0.....)*),.0
Nepean|ca|45.34|-75.72|GINWafihcZRJ1///00/-/112
Pingwu County|cn|32.41|104.53|TV[bfhjid_ZU*+/2453245-)
Kyaukpyu|mm|19.43|93.55|ikmoolkklmlj###&-;BB<1)%
Phúc Yên|vn|21.24|105.70|bcfjnoponkhd..2013440-*)
Shivpuri|in|25.42|77.66|eiotwuomnokg%%%#%)10+%%#
Yangju|kr|37.83|127.06|MPW_fiklhbWO***,-/42,+-+
Praga Południe|pl|52.24|21.09|KMS[bfhgaYSM421/002/0213
Kasama|zm|-10.21|31.18|ijjiihhjmnmj;77,%####'09
Surendranagar|in|22.73|71.65|knsvxupopspl#####'+)(%##
Obuase|gh|6.20|-1.67|opponmkkkmnn*,137:65:=2+
Ibirité|br|-20.02|-44.06|kkjjhggijkjj=76.+(((+4:=
Legaspi|ph|13.14|123.74|kklmnnmmmmlk:431247679;=
Phú Quốc, Vietnam|vn|10.29|104.01|mmoppnnnmmml*(*-2657870-
Podolsk|ru|55.42|37.55|HINXadge^UMJ731002201438
Purwakarta|id|-6.56|107.44|lllmmmmmmmml645521-+,177
Jizzax|uz|40.13|67.83|TV^fkqsqme[V.//-+&%#%(,.
Ferraz de Vasconcelos|br|-23.54|-46.37|jjjhfedefhhi<8711./-2569
Ila Orangun|ng|8.02|4.90|oqrpnlkjkmoo%&),/22162&%
Thị Trấn Đại Từ|vn|21.63|105.64|bcfjnooonkhd..1013540-**
Neyveli|in|11.61|79.50|lnprtsrqpnlk%%%%'')**,,)
Angra dos Reis|br|-23.01|-44.32|mmlkhgghhijl8340/.-,/478
Qianjiang|cn|30.42|112.89|TW]dilnnje^V//23210/.///
Hamm|de|51.68|7.82|QRV[adffa[UR623023432447
Si Racha|th|13.17|100.93|nnopoonnnnnm&&(+123474*%
Tiaret|dz|35.37|1.32|WY^bgmqqle^Y-,+,+&&')*-+
La Rioja|ar|-29.41|-66.86|omkhc__dgkno-,*(&%%%&')+
Silchar|in|24.83|92.80|filmmlmmmljg%'+128972+&%
Amadora|pt|38.75|-9.23|[]abehjkhe_]1010-'&&+112
Cuautitlán|mx|19.67|-99.18|egijjhggefed&%'*-1553-(&
Ipswich|gb-eng|52.06|1.16|STVZ^bdda[VT5210/.///254
Toliara|mg|-23.35|43.67|nnnljihijklm,,*'&&&%&&)*
Saki|ng|8.67|3.39|prsqomkjlmpp%&(,/13361&#
Chlef|dz|36.17|1.33|[]adiossnhb],-,+*&%&(+-,
Fontanar|cu|23.02|-82.41|hijlmnnnnlji*+))-1.012-+
Seogwipo|kr|33.25|126.56|UVY^cfikhd]W0./..122/+-/
Concepcion, Philippines|ph|15.33|120.66|mmoqponmmnnm'&')06:=93-)
Spring Valley|us|36.11|-115.25|Y]afkrutoh_Y(('&%%''&&&'
Livingstone|zm|-17.84|25.85|mmmmkihloqpn40-&#####'.2
Potchefstroom|za|-26.72|27.10|kkjgebbeijkk1--*'&%%',/2
Santa Rosa, CA|us|38.44|-122.71|[]_adfhhhe_Z.//+)&#%%(,/
Sambizanga|ao|-8.79|13.28|lmmmkigghikk&'+,&###%&('
Proddatūr|in|14.75|78.55|mptvvspppnml###%')+++,(%
Sittwe|mm|20.15|92.90|jknpnlkkmmlj##%&-;BB<0(%
Dundo|ao|-7.37|20.82|lllmnnnnmmll//20)%%'*.12
Meiktila|mm|20.88|95.86|knrtronnnnlj##%'036960)%
Gulu|ug|2.77|32.30|nonllkjkkllm**/44011141,
Nijmegen|nl|51.84|5.85|RSW[adffb[VS723011222458
Idkū|eg|31.31|30.30|abdgjmnnmkgc-,(%#####&(,
Uppsala|se|59.86|17.64|LLPW]bec]VQM530/.0221356
Hugli|in|22.91|88.40|hlprrqononli%&&'*0430*%#
Hashtsāl|in|28.63|77.06|cgmsuuqppoke%%&%&(--(%%%
Bragança Paulista|br|-22.95|-46.54|jjiheeefhiij<86/.,,+.459
Bet Shemesh|il|31.73|34.99|^acgjmnnmkfb.-)&%####&(,
Teresópolis|br|-22.42|-42.98|ijigeddefggh:5630,,,05:;
San Luis Río Colorado|mx|32.46|-114.77|dfjmqvwwupid%%%###%%##%%
Santa Ana, El Salvador|sv|13.99|-89.56|lmnnmkllkkkl('),8?=?@:+(
Eugene|us|44.05|-123.09|UWY[adiif_XT6453/+'')057
Nador|ma|35.17|-2.93|]^aceilmjgb_**))(%#%')**
Al Muharraq|bh|26.26|50.61|cdhmruvvtpje)()'%#####&(
Bielsko-Biala|pl|49.82|19.05|LNSY^cee^XRL433132411235
Marsá Maţrūḩ|eg|31.35|27.24|_acehklmlieb,+(&%####'(*
Almere Stad|nl|52.37|5.21|RSVZ_ceea[VS823/01223668
Burgos|es|42.34|-3.70|SUX[_fiie^WT2/121-++.223
Gijang|kr|35.24|129.21|SVZaehjlhd]V*+,--/21/*+)
Lander|ve|10.18|-66.70|jklllkkkllkk+***/897322.
Saint-Étienne|fr|45.43|4.39|QRVY^cffbZUR201340//0232
Amroha|in|28.90|78.47|cgmsvtpoooke%%%%%',-(%##
Narashino|jp|35.68|140.04|VWZ_dgjlid^X./5347737510
Béjaïa|dz|36.76|5.08|YZ]aejnnjf_Z0/./-(&'+,0/
Zhenzhou|cn|32.28|119.17|SV[chknmid]U..0//011....
Tempe|us|33.41|-111.91|bdglqvwvtnga(('%%%))'&&(
Xindi|cn|29.82|113.47|UW]dilonje^W103421/.-.//
Oceanside|us|33.20|-117.38|aabcegjkjgd_**)'&###%&')
Fengcheng, China|cn|29.83|107.06|UX^ehjnnic]W1/23550/2541
Salem, OR|us|44.94|-123.04|UVY[adhif^WT64630,'(*067
Wigan|gb-eng|53.54|-2.64|SSUX]_ba^YVS732211233688
Garden Grove|us|33.77|-117.94|aabdegjkjgda)*)'%###%&')
Karaman|tr|37.18|33.22|QSX_dimmibYS/----*()(*+.
Oshawa|ca|43.90|-78.85|KLQW_ehgdZTN1./00/../101
Siverek|tr|37.76|39.32|TW[cipttoh^W0/0/-((+(+,/
Rancho Cucamonga|us|34.11|-117.59|[[]aeinnkf_Z)*)'%###%&')
Cape Coral|us|26.56|-81.95|fgilnooonlig++*),1353-++
Tân Châu|vn|10.80|105.24|nnpqponnmmmm('),144576/,
Teluknaga|id|-6.10|106.64|mmnooooooonn434520-+,166
Jiutai|cn|44.15|125.83|BHP[dikidYNE)()+.131-,**
Chhindwāra|in|22.06|78.94|fjnsupjikljg%%&%%,32-&%%
Itu|br|-23.26|-47.30|jjjhfeefgiij=9700-.,0469
Senador Canedo|br|-16.71|-49.09|llllkklmooll@>>2)&%(+5=@
Khānaqīn|iq|34.35|45.39|^beksy{{vpf_***)&####&)*
Naga|ph|13.62|123.18|kklmnnmmmmlk:62013547::>
Tomakomai|jp|42.64|141.60|KLPV[aefd]UN:::5656757:;
Tambaram|in|12.92|80.13|kmprttrqpnlk%%#%&(+,*./*
San Miguel de Allende|mx|20.92|-100.74|egjlmkiihhfe&%%&).00.*&%
Cianjur|id|-6.82|107.14|lllmmmmmmmml645521-+,177
Pamulang|id|-6.34|106.74|mmnooooooonn434520-+,166
Hitachi|jp|36.60|140.65|STW]bdhjgb[V225458:78523
Timon|br|-5.09|-42.84|ommnnopprsrq<>A?@74,++,1
Bhetia|in|22.79|86.14|hkqturnnnnkh%&&')/33.(%#
Pathānkot|in|32.27|75.65|^bgnssponlga''('(*//+%%&
Tando Adam|pk|25.77|68.66|hkqvyxusttoi#%##%%'&&###
Badlapur|in|19.16|73.27|noqrrpmlmppn#####2::1(%#
Cikupa|id|-6.24|106.51|mmnooooooonn434520-+,166
Puerto Cabello|ve|10.47|-68.01|lmnmlkkllmll('(+0637441,
Sakura|jp|35.72|140.23|VWZ_dgjlid^X./5347737510
Ube|jp|33.94|131.25|VWZbfimnje_X877227755148
Daule|ec|-1.86|-79.98|oopponnnooop9;;60+(%&'',
Bayjī|iq|34.93|43.49|[_ekrw{zvoe^-,+*&####&)+
Cuddalore|in|11.76|79.77|kmopssrqpnlk%%%%&')**-.+
Santander|es|43.47|-3.80|VWY]_cffd_YW51332/..1455
Tlemcen|dz|34.88|-1.31|XZ^aejooje^Z+,+++&&')*,+
Shimla|in|31.10|77.17|WY_eiigfed_Z())()-21,&%&
Shāhīn Shahr|ir|32.86|51.55|VY_flrtsoh^X*),+)%%##&))
Croydon|gb-eng|51.38|-0.10|TTWZ^beda[WT41/0/..//233
Myeik|mm|12.44|98.60|mnopnllllmnm&'*,6@@@>7+'
Khān Yūnis|ps|31.34|34.31|abdilnopnlgc+,(%#####&')
Dharān|np|26.81|87.28|dfknnmlmmljf%%%'+.40-&##
Mülheim|de|51.43|6.88|RSW[adffb[VR733122433458
Albacete|es|38.99|-1.86|WY]_ekonic[X2/0/.*'(,./1
Bata|gq|1.86|9.77|kkkkjihhiijj//5560.29;71
Kamakura|jp|35.31|139.55|WWZaegkmjd_Y/06447747621
Chicoloapan de Juárez|mx|19.42|-98.90|bdeffdccbcba&%&*05997/(%
Gadag-Betageri|in|15.42|75.62|lorsrmkkllll###')+-,,+&#
Licheng|cn|23.30|113.82|_adhkmnnmkgb,.2248450***
Izumo|jp|35.37|132.77|STX^dgjlhc[V<:921563637=
São Caetano do Sul|br|-23.62|-46.55|jjiheddefghi>:811//.267:
Pindamonhangaba|br|-22.92|-45.46|iihgeddeghgh;650/,-+/469
Gadag|in|15.43|75.63|lorsrmkkllll###')+-,,+&#
Ongata Rongai|ke|-1.40|36.76|hiigfedeghgg-+165+)+)-70
Tunja|co|5.54|-73.36|aaa__^^_^___+-268786566/
Lages|br|-27.82|-50.33|hhgd_^^abcfh>;945441697:
Quillacollo|bo|-17.39|-66.28|aaaba__abccb731*&%%&)+-2
Alcorcón|es|40.35|-3.82|WY^aflpojc[W0-//.*((+001
Gisenyi|rw|-1.70|29.26|effeeeeffeee63785+),28:8
Poços de Caldas|br|-21.79|-46.56|ijihfefhijij;74-,)*)+148
Isparta|tr|37.76|30.55|RSX]chllhbYS1////+(((+,0
Warrington|gb-eng|53.39|-2.58|STVY^acc_ZVT632111122577
Ramat Gan|il|32.08|34.81|^_cgjlnnmkfb0/*&%####').
Walsall|gb-eng|52.59|-1.98|SSVY^adc_ZVS531100000355
Herne|de|51.54|7.23|QRV[acfeb[UR733123423448
Mansfield|gb-eng|53.13|-1.20|SSVY]acc_ZVS541100010356
Reggio nell'Emilia|it|44.70|10.63|RUZafjmlgaXS.--/0-+,-/1/
Barreiras|br|-12.15|-44.99|mmmmmmnoppml5571/*'(*-44
Kēng Tung|mm|21.63|99.93|gilmlkjjjihf'&(.58<=61+'
Sioux Falls|us|43.54|-96.73|HKRZcikjf[RK,,,/0/.--+++
Prizren|xk|42.21|20.74|OQUZaehhc[UP0/122/,,..01
Dongling|cn|41.81|123.58|GLT^fikkf]RJ'()*.021+,*)
Ungaran|id|-7.14|110.41|lllllllllmml7753/-)))-47
Urayasu|jp|35.66|139.90|VWZafhlnjd^X-.434785850/
Long Khánh|vn|10.93|107.25|klmoonmmmlll*(),3567871.
Dagupan|ph|16.04|120.33|mmopponmmnnm%%&*35:<91)&
Ontario|us|34.06|-117.65|[[]aeinnkf_Z)*)'%###%&')
Watthana|th|13.73|100.59|nopqppoonnon&&'+234783)%
Verāval|in|20.91|70.37|klnnonllmppm#####)/-)%%#
Navsari|in|20.94|72.92|morsspnmnrqo#####,54,&%#
Imabari|jp|34.07|133.00|UVYaehmnje^X454005414004
Mansa|zm|-11.20|28.89|jjjjihhjmnlj:65+%####(3:
Fort Collins|us|40.59|-105.08|PQUY_fjhd[UP**-./...,***
Bảo Lộc|vn|11.55|107.81|hijllkjjjjih*))-478:970-
Kulim|my|5.36|100.56|mnnnnmmmmlll1/1552369;;7
Oshodi|ng|6.56|3.34|opponlkkkmno&'+-142031*%
Bahadurgarh|in|28.69|76.94|cgmsvuqppoke%%%%&',+'%%%
Haldia|in|22.06|88.11|hkopqpnnnnlh%&&'*/230*%#
Temirtau|kz|50.05|72.95|ACJXbhigaVJD.--,--.+*-./
Parnaíba|br|-2.90|-41.78|ommmnnnnoonn<>BA@94,)*+/
Carolina|pr|18.38|-65.96|ijjklllmmlkj:4233598668;
Rāiganj|in|25.61|88.12|finpoonnnmkh%%%(,041/(##
Malāyer|ir|34.30|48.82|QSZagorrmeZS..00,%%##)+-
Springfield|us|37.22|-93.30|SV[bgknnicZU,-.//.+,,---
Sunderland|gb-eng|54.90|-1.38|SSUXZ^aa^YVS642211110476
Takaoka|jp|36.75|137.02|QRV^dgkmhc[U?;;5458777:@
Baranovichi|by|53.13|26.01|JLQYadff_WPL430.001//113
Malda|in|25.00|88.15|fjoqqponnnkh%%%'+.30/(%#
Guadalupe, Mexico|mx|22.75|-102.52|cegikjhhggec&%%%',//.)&&
Nishio|jp|34.87|137.05|VWZafhlnje_X0132266363/0
San Luis|ar|-33.29|-66.32|lkiea^]adgjl/,,*(&'&(*-.
Ouargla|dz|31.95|5.33|_bglqwyysmfa%%%%####%%%%
Olsztyn|pl|53.78|20.49|JKRZadff_XQL642/00312335
Kipushi|cd|-11.76|27.25|iiiiihhjmnki<98+&###%)5<
Yuen Long Kau Hui|hk|22.45|114.03|abdgklmmljfb)+-.17551)((
Jaunpur|in|25.75|82.69|fjpuwupoppmh%%%#%(//,&##
Khlong Sam Wa|th|13.87|100.74|nopqppoonnon&&'+234783)%
Chūō|jp|35.67|139.78|VWZafhlnjd^X-.434785850/
Mufulira|zm|-12.55|28.24|jjjjjihknomj;65)%####(2:
Deoli|in|28.50|77.23|cgmsuuqppoke%%&%&(--(%%%
Jaffna|lk|9.67|80.01|jlnopppoonlj('&''%'((/2/
Arad|ro|46.18|21.32|ORXaeikkf_WP0//.00/,--/0
Chetumal|mx|18.52|-88.30|klmnnnnnnmkk,('(+0/113-,
Bharūch|in|21.69|72.98|lnruvsonorpm#####)1/+%%#
Gurúè|mz|-15.47|36.98|lkkjihgilnnl632-('''%'+3
San Miguel, Argentina|ar|-34.54|-58.71|ljiea][_bdgk,,,-+*+*+.,,
Hirosaki|jp|40.59|140.47|MNRX_cgie^VP@==5646768<A
Chalco de Díaz Covarrubias|mx|19.26|-98.90|bdeffdccbcba&%&*05997/(%
Toulon|fr|43.12|5.93|WWZ^cgjjfaZW-,,.-*(),./-
Hoshiārpur|in|31.54|75.91|_cipttqoomhb'''&')--)%%%
Calabozo|ve|8.92|-67.43|qqrqonmnnnop##%(/3761.+&
Jabālyā|ps|31.53|34.48|_bdiloqqolgb,,(&#####&'*
Cuauhtémoc, Mexico|mx|28.41|-106.87|^adhlokkigc^&&%%%)31,'&&
Araraquara|br|-21.79|-48.18|lllkhghjkkkk843+*)((*/14
Yopal|co|5.34|-72.39|oponmlllmmmn&(+1778421.(
Ituzaingó|ar|-27.59|-56.69|onmjfddfhjlo----,+++-/.-
Piranshahr|ir|36.70|45.14|NQV]dkoojbWP..00.('&&+,-
Mahābād|ir|36.76|45.72|ORW^elookcXR..00.(&%&+,-
Florencia|co|1.62|-75.60|hhggggfgghgg.16678844452
Tây Hồ|vn|21.07|105.81|bcfjnoponkhd..2013440-*)
Moratuwa|lk|6.77|79.88|nnnnmmllmmmm)*+1130/244.
Angers|fr|47.47|-0.55|UVY]beggd^XU522220///355
Ilford|gb-eng|51.56|0.07|TTWZ_ceea[WT410/.../.133
Hasilpur|pk|29.69|72.55|dglswxutsqkf&''('(*)'%%%
Rio das Ostras|br|-22.53|-41.95|lmlkihhhhjjk83421.0-16:8
Pátra|gr|38.25|21.74|WX[_fjmmid]X///.-(''),01
Đồng Xoài|vn|11.53|106.88|lmoponmmmmll('(,356786/+
Jamālpur|bd|24.92|89.95|gjoponnnnmkh%%&*/231/)%#
Kushiro|jp|42.98|144.37|KKOTY]bdb[UN345477:94322
Berezniki|ru|59.41|56.82|BDLT^dfbYQID954223245789
Awka|ng|6.21|7.07|oqpomlkkllno&&)-135572'%
Volgodonsk|ru|47.51|42.15|JKQ[eilke[RM300...,+,./4
Oyama|jp|36.30|139.80|UVZaehlmid^W,.33479684/-
Ijero-Ekiti|ng|7.82|5.07|oppnmkjijlnn%').035473'%
Jīnd|in|29.32|76.32|cflrvuqppoje%%%%&'+*'%%#
Miass|ru|55.05|60.11|BDLVaegd]SIC1//.01110211
Tuguegarao|ph|17.62|121.72|klnpqqpoomlj-++*00253433
Carúpano|ve|10.67|-63.25|llmnnmmmnnml/,,*,442./21
Kumbakonam|in|10.96|79.39|lmoqsrqqpnmk&%%%&&()*-.*
Plumbon|id|-6.71|108.47|llmnmmmnnnnm65540/+**/67
Darmstadt|de|49.87|8.65|PRW]beggc[TP422031310325
Mary|tm|37.59|61.83|VX_hnsusng^W*++)'####&()
Novocherkassk|ru|47.42|40.09|LMS^fjmlf[SN411./.,++-04
Elk Grove|us|38.41|-121.37|Y]adimpomh_Y,-,)'%##%'*-
Reẖovot|il|31.89|34.81|^acgjmnnmkfb.-)&%####&(,
Ashkelon|il|31.67|34.57|^acgjmnnmkfb.-)&%####&(,
Mohali|in|30.68|76.72|adjptspnnmhc'''%&*/.)%%%
Sampit|id|-2.53|112.95|mmmmmmlmmmnm75640/,--149
Clarksville|us|36.53|-87.36|SV[chlnmjd[U/.000..,+,-/
Wan Chai|hk|22.28|114.17|abdgklmmljfb)+-.17551)((
Linköping|se|58.41|15.62|MMQW^bed^VQN430002121346
Iwata|jp|34.70|137.85|VWZaehkmje_X003326746300
Kamalia|pk|30.73|72.65|bekqvwtsrpje'()*)*,+)&%&
Pembroke Pines|us|26.00|-80.22|ghijlnoonlig,+*+.44651-+
Maicao|co|11.38|-72.24|mnnnopppoonn%%%'*))*-.+'
Obihiro|jp|42.92|143.20|JKOV]adfc[TM445466995454
Fatehpur|in|25.93|80.81|fipuxvqopplg%%%%%)//+&#%
Osnabrück|de|52.27|8.05|QRU[_ceeaZUQ633023432447
Calama|cl|-22.46|-68.92|__^^[ZZZ]^__+0)&####%%&,
Nepalgunj|np|28.05|81.62|bflqrqnmmlid&&&&'-11-&#%
Comitán|mx|16.24|-92.14|hjllljjjiihh&%&)/63361)'
Ocumare del Tuy|ve|10.12|-66.78|jklllkkkllkk+***/897322.
Niiza|jp|35.82|139.56|VWZafhlnjd^X-.434785850/
Greater Sudbury|ca|46.49|-80.99|FHMU^egfaXPI40/0/0..0213
Khobar|sa|26.28|50.21|ceinuxyyvqje)(*(%#####&)
Songcheng|cn|26.88|120.00|YZ]cfjmmkgc]347678240.02
Bang Khun Thian|th|13.66|100.43|noprqpooonnm%&'*124573)%
Murfreesboro|us|35.85|-86.39|UX]dhlnmjd]W0/0////-,,.0
Bushehr|ir|28.97|50.84|bcgmrtuutpid-*+(%####%)*
Dar Bouazza|ma|33.52|-7.82|_abcegijigda-,-+(%##&+--
Tonk|in|26.17|75.79|fiouxvqopqlh#%#%%'--(%##
Saqqez|ir|36.25|46.27|PRX^flppldYR..00-'&%%*,-
Béchar|dz|31.62|-2.22|]_dhmsvupic^'''''&&'((''
Tam Kỳ|vn|15.57|108.47|fhjlnonomljg)(),278;73,)
Gölbaşı|tr|39.79|32.81|ORX^dhllhbXQ0.//0,(((+,/
Francisco Morato|br|-23.28|-46.75|iiiheddefhhi?:90/..-/57;
Bima|id|-8.46|118.73|llmmmllmnonm;963,)'&&(38
Mu-se|mm|24.00|97.90|dfikjjiijhfd%&'+17:;4/)%
Udupi|in|13.33|74.75|noopomkklmoo###&)=A=3.'%
Shahrud|ir|36.42|54.98|SU[cinppleZT++,,,'%%&()*
Banjaran|id|-7.05|107.59|kkllkkkkkllk767631.,-188
Thenali|in|16.24|80.64|lnpruspoonml%##%&*-.,,'%
Mthatha|za|-31.59|28.78|hihgeccdeefh331-)'()+124
Hengshan|cn|45.21|130.90|AENXafigcXLC))*,1333/-**
Slough|gb-eng|51.51|-0.60|STWZ^bdda[VT4100/../.233
Bocoio|ao|-12.47|14.14|hhhhheeegggg..1-&###&-00
Port Saint Lucie|us|27.29|-80.35|fgijlnoonlig,+++.34540,,
Sītāpur|in|27.56|80.68|dhntvtpoookg%%%%&)/.+&#%
Zenica|ba|44.20|17.90|NPUZadggbZTO1012220/0122
Solingen|de|51.17|7.08|QRV[_ceeaZUQ733133533458
Itapetininga|br|-23.59|-48.05|kkjhfdefghij=:821//.2669
Ðông Hà|vn|16.82|107.10|egimopopnkie((*,268:61)(
Corona|us|33.88|-117.57|aabdegjkjgda)*)'%###%&')
Ḩawallī|kw|29.33|48.03|achnuz{{xric)()'%####%()
Musoma|tz|-1.50|33.80|kkkjjjjjkkjj3/595-)+,164
Inisa|ng|7.85|4.33|oqqonlkjklno&'*.033275(%
Nazran|ru|43.23|44.77|NPU^dillf^UP///.00.,,..0
Ilagan|ph|17.15|121.89|kloqqqpoonlk-,,-21364431
Port-Gentil|ga|-0.72|8.78|lmmmliijjkkk3142/%%(.672
Bhadrāvati|in|13.85|75.71|lnpqokiijkkj##%)).41.,'%
Santana de Parnaíba|br|-23.44|-46.92|iiiheddefhhi?:90/..-/57;
Hadano|jp|35.37|139.22|UVY_dgjlhc^X./433785740.
Piraeus|gr|37.94|23.65|YZ]bglookeaZ,-,+)&%&&)-.
Vapi|in|20.37|72.90|moqrrpmmnqpo#####/87.&%#
Bournemouth|gb-eng|50.72|-1.88|TUWZ^bdda[WU41//.--./334
Sidon|lb|33.56|35.37|]]aehkmnlid^32-)'###%(,1
Caxias|br|-4.86|-43.36|nnnnnnopqrqp=>A@@75,*+,1
‘Ibrī|om|23.23|56.52|egjpuvvuspkg#&&%#######%
Jomvu|ke|-3.99|39.61|nnnmkjijkkmm('+17100-.0.
Garissa|ke|-0.45|39.65|qrrqponnoppp'&*,)((''(.,
Moga|in|30.81|75.17|bekqvvrppojd&&&%&'+*'%%%
Peterborough|gb-eng|52.57|-0.25|STWZ^bdda[VS4200////.233
Piedecuesta|co|6.99|-73.05|ijjiiiiiihhi-/368666775/
Tongzhou|cn|39.90|116.66|NRYcilnlhaVO%&')).0.+*(&
Ludwigshafen am Rhein|de|49.48|8.45|QSX^cfihd[UQ322032320325
Lat Krabang|th|13.72|100.78|nopqppoonnon&&'+234783)%
Şalālah|om|17.02|54.09|giloppmmnmli#%%%%&..&###
Büyükçekmece|tr|41.02|28.59|UVX]chjkgb[W532.,+(*+003
Rāj-Nāndgaon|in|21.10|81.03|jmrvxtmmnnmj%%%%%+22,'%#
Aydın|tr|37.85|27.84|XY]bhmpplf_Y1//.+(*,**-2
Envigado|co|6.18|-75.59|ghhhgghggggg0157<6469;:4
Itapecerica da Serra|br|-23.72|-46.85|jjiheddefghi>:811//.267:
Al-Junaynah|sd|13.45|22.45|npsturompqpn###%'*35,&##
Anbu|cn|23.45|116.68|_acgjlmmljfb*,-.1411-(()
McKinney|us|33.20|-96.62|Y[bfjnqqmgaZ+*,,.+))++*+
Mostaganem|dz|35.93|0.09|]^bdinqrmhc^,,++*&%&(*,+
Chirchiq|uz|41.47|69.58|NQXaflnmh_VP../.-)'&&),.
Bandar-e Māhshahr|ir|30.56|49.19|achnuy{zwqhc,*+)&####&)+
Leverkusen|de|51.03|6.98|RSW[adffb[VR733122433458
Pandi|ph|14.87|120.96|mmoppnmlmmmm'&&'/69;84.)
Capas|ph|15.33|120.59|mmoqponmmnnm'&')06:=93-)
Ning’er|cn|23.04|101.04|bdgijihihfda)'*.27;;51+)
Haarlem|nl|52.38|4.64|RSVZ_bdeaZVS713/00222667
Arnhem|nl|51.98|5.91|RSW[adffb[VS723011222458
Nkongsamba|cm|4.95|9.94|lmmlljihjjkl'*269;;@></(
El Vigía|ve|8.61|-71.66|nnnnnnooonnm)().0////10,
Araucária|br|-25.59|-49.41|hhgebaabcefhA=<675527;9=
Robertsonpet|in|12.96|78.28|knqrrommmlkj#%%'*(**,,)&
Kitale|ke|1.02|35.01|iiihgfeffggg,,056489383.
Suleja|ng|9.18|7.18|pqrqnlkjkmoo##%).1344,##
Pouso Alegre|br|-22.23|-45.94|jjihfeeghiii;75..++*.359
Taza|ma|34.21|-4.01|Z[_bfkppkf_[----+&%&),.-
Al Maţarīyah|eg|31.18|32.03|_acfilnnmjfb*)'%%####%')
Kunduz|af|36.73|68.86|TW_fmsutoh]V*+-,+%###&**
Trảng Bàng|vn|11.03|106.36|nopqponnnmmm('(+245676/+
Unnāo|in|26.55|80.49|ehouwuqopplg%%%%%(..*%#%
N'dalatando|ao|-9.30|14.91|kkkkkjhghjjj**..&###%),,
Budaun|in|28.04|79.13|dhntvupoookf%%%%&(-.)%#%
Ōgaki|jp|35.35|136.62|UVZbfimoke^W655226756326
Newport|gb-wls|51.59|-3.00|STVZ^bdc_ZVT52110//00456
Coquimbo|cl|-29.95|-71.34|ddb_]][]^_ac&'%%&%&%%#%%
Baubau|id|-5.46|122.60|lllmllklmmmm7640/.,)(*/7
Đưc Trọng|vn|11.74|108.37|fghjjjiihhgg+)*.589;:71.
Blitar|id|-8.10|112.17|oooonmmnoppo663/+*'&&'+3
Alagoinhas|br|-12.14|-38.42|nnnmkiiijlmn2347:;<95020
KwaDukuza|za|-29.33|31.29|jkjigfefgghj21/+)(().233
Miyakonojō|jp|31.73|131.07|XZ^cgimmkfaZ02633:9:7211
Madhyamgram|in|22.69|88.45|hlprrqononli%&&'*0430*%#
Lancaster|us|34.70|-118.14|Z[_cglqpmg_Y)*)'%###%&')
Rubtsovsk|ru|51.51|81.21|ADKXchihaVKC0..-..0.-/11
Tacheng|cn|46.75|82.96|FIQ^ejlke[PH/,,,,--+*+.0
Kindia|gn|10.06|-12.87|opqqoljiklnn##&*.5:>:5)%
Tauranga|nz|-37.69|176.17|eeda^ZYZ]^ac--0/01233100
Kalemie|cd|-5.95|29.19|ijjjjiikklji3043,&%&(+66
Chatuchak|th|13.83|100.56|nopqppoonnon&&'+234783)%
San Juan de los Morros|ve|9.91|-67.35|noponlllmmmn&&&)/67730.)
Sayama|jp|35.85|139.41|TUY_dgklhc]W,.33479683/-
Sullana|pe|-4.90|-80.69|nnomljiiijjl*,+*&%%#%&&'
's-Hertogenbosch|nl|51.70|5.30|RSW[acffb[VS723011222558
Szeged|hu|46.25|20.15|ORYafillf_WP0//.00/--./0
Malakal|ss|9.53|31.66|ruvvspnnoqsr###&+.23/+%#
Chittoor|in|13.21|79.10|lnqsurqppnlk%%%&()+++-,(
Toledo, Brazil|br|-24.71|-53.74|kkjhdccfgijk10.,,,++-/./
Salamanca|mx|20.57|-101.20|gikmnljjiihf&%%&*.22/*&%
Ban Khlong Prawet|th|13.72|100.68|nopqppoonnon&&'+234783)%
La Gi|vn|10.66|107.77|jklnnmmmlllk+)),3567871.
Anderlecht|be|50.84|4.31|RTW[adffb[VS743121332667
Mytishchi|ru|55.91|37.73|HIOXadfe]UMI830012111326
Delegación Cuajimalpa de Morelos|mx|19.37|-99.29|bdfggeddcccb&%&*/5::7/(&
Hebron|ps|31.53|35.09|[^bgkmoonke_..*&%####&(,
Camaragibe|br|-8.02|-34.98|mmmlkkiijklm87::=?@>8234
Mogi Guaçu|br|-22.37|-46.95|jjjigffhijjj;75.-++*-248
Mejicanos|sv|13.72|-89.19|nnponlmmkllm('),6?=>@;+(
Trà Vinh|vn|9.95|106.34|mnopommmmmmm+)*,34568730
Parepare|id|-4.01|119.63|lllmmlllmmmm;850.-*('*0:
Jāmuria|in|23.70|87.08|hkqttrooonlh%%&&).32/(%#
Koudougou|bf|12.25|-2.37|oruvtqnmnrsp##%'+-04/)##
Taunggyi|mm|20.79|97.04|egjljhgghgfd&%'*46:<71*&
Dhamār|ye|14.54|44.41|deghikkjifed&'(()(()''&&
Ash Sharqāt|iq|35.52|43.23|Z^cipvzzund[0.-,'#%##'),
Uzhhorod|ua|48.62|22.29|MPU]cfhhc[TN320/212.0113
Dijon|fr|47.31|5.01|RTY^bfihd]VR522131/00235
Salavat|ru|53.38|55.91|DELXdhjhaVLF511-/1///224
Ede|ng|7.74|4.44|oqqonlkjklno&'*.033275(%
Sukrah|tn|36.88|10.25|]^adhmpplhc^0...*'%&*,./
Manzanillo|mx|19.12|-104.34|mnnpponnmnnl%###%.224+%%
Jalapa|gt|14.64|-89.99|ijmmmlklkjii.+,-6=<=<91.
Paech’ŏn-ŭp|kp|37.99|126.30|MPV^diklhbXP)))+,.31+*,+
Cary|us|35.79|-78.78|WY^eilnmje^Y.-.-../.,+,.
Tahoua|ne|14.89|5.27|lptwwuqprtrn###%',/1,&##
Alexandria, VA|us|38.80|-77.05|STYafkmlhbZU.-..//.--,-.
Tuxtepec|mx|18.09|-96.13|jlnqrqoonmkj*()(+37652,*
Puthia|bd|24.37|88.83|gkprrpooonli%%&',/20/)%#
Zhicheng|cn|30.30|111.50|UX]dilonje^W..12210/.0/-
Ang Mo Kio New Town|sg|1.38|103.84|lmnnnnnmnnml2.2321322499
Limuru|ke|-1.11|36.64|hiigfedeghgg-+165+)+)-70
San Miguel del Padrón|cu|23.10|-82.33|hijlmnnnnlji*+))-1.012-+
Tarija|bo|-21.54|-64.73|gggfecdefhhh31/(%#%%&)-1
Patos de Minas|br|-18.58|-46.52|kllkiiijlljj<88-)&&')18:
Oldenburg|de|53.14|8.21|QRUZ_ceeaZUR633022543657
Matsusaka|jp|34.58|136.54|VWZaehlnje_X335226746302
Catamarca|ar|-28.47|-65.79|mkieb^^cfikm..-)'&&%')*.
Tochigi|jp|36.38|139.73|UVZaehlmid^W,.33479684/-
Bordj Bou Arreridj|dz|36.07|4.76|WX[aelooje]X/.-.,'&'++..
Dīla|et|6.42|38.32|ijihfeddfffh((+10/./--+)
Jaigaon|in|26.85|89.38|cejkkkklkkhe%%&*14631(##
Atibaia|br|-23.12|-46.55|iiiheddefhhi?:90/..-/57;
Batāla|in|31.81|75.20|adipuuqppnic&'''')--)%%%
Grenoble|fr|45.18|5.71|PQUY^cffaZTQ1/0230//1221
Sāmarrā’|iq|34.20|43.89|^bflsx{{wpf^,+*)&####&(*
Tempe Junction|us|33.41|-111.94|bdglqvwvtnga(('%%%))'&&(
Palmdale|us|34.58|-118.12|Z[_cglqpmg_Y)*)'%###%&')
El Achir|dz|36.06|4.63|WX[aelooje]X/.-.,'&'++..
Hayward|us|37.67|-122.08|Z]^_bdeffd_Z-..*(%##%'+.
Orai|in|25.99|79.45|fjpvywqopplg%%%%%(/.*%%#
Thốt Nốt|vn|10.27|105.53|mnopponnmmmm*(),2455771.
Gweru|zw|-19.45|29.82|jjjigedgklkj1.,'%%%#%(/2
Abaetetuba|br|-1.72|-48.88|nmmnnoooppooA@BA@;75577?
Panguíla|ao|-8.69|13.45|lmmmkigghikk&'+,&###%&('
Chom Thong|th|13.68|100.48|noprqpooonnm%&'*124573)%
Sunggal|id|3.58|98.62|nnooonnnnnnn0+-/0-.22564
Diourbel|sn|14.65|-16.24|ortutsqoprsq#####&+0/'##
Ueda|jp|36.40|138.28|NOSZadhid]WQ856447;97327
Aberdeen, Hong Kong|hk|22.25|114.15|abdgklmmljfb)+-.17551)((
Salinas|us|36.68|-121.66|]^_bdfghhea[---*'%##%'*-
Cuautla|mx|18.81|-98.96|kmnpomllkkkj%#%&+2254+&%
Perbaungan|id|3.57|98.96|nnooonnnnnnn0+-/0-.22564
Nong Chok|th|13.86|100.86|nopqppoonnon&&'+234783)%
Ussuriysk|ru|43.80|131.96|EHPX_cghdZOG'(*,2353.,*(
Arif Wala|pk|26.32|66.30|ehlqtusrqplg%%%###&&%##%
Nanpiao|cn|41.10|120.75|INU_fjkkg^SK%%&)+/1/+*'%
Livorno|it|43.54|10.33|WX[adillgb]X0..0/,)*.131
Río Cuarto|ar|-33.13|-64.35|lkiea^]adfik.,-+)'''(,./
Harar|et|9.31|42.12|ijkkkkjijjih&&(*,-*-,)'&
Tiraspol|md|46.84|29.63|MOT[dhjjd[TO.,,,./.+,,,-
Enfield Town|gb-eng|51.65|-0.08|STWZ^beda[VT4100/../.243
Westonaria|za|-26.32|27.65|jihfcaadgiii1..+'&%%&,03
Lizhi|cn|29.70|107.40|UX^ehjnnic]W1/23550/2541
Hitachi-Naka|jp|36.40|140.53|UVY^cfjlhc^X./4447847510
Saharsa|in|25.87|86.60|fiorrqnnonlh%%%&(+0.,'##
Qalyub|eg|30.18|31.21|bcfkorrrpmhc((&%#####%%&
Escuintla|gt|14.30|-90.79|mnnnmmmlllll('),6<:;<9,)
Marbella|es|36.52|-4.89|Z[_bejmmid_[1///,'&&+//1
Ereğli|tr|37.51|34.05|QTX_dimmicYS.-.//+()(*+.
Batu Pahat|my|1.85|102.93|mnooonnnnnmm3/35324447<:
Sitiawan|my|4.22|100.70|lmmmmmmmmmml302540247:<7
Mariveles|ph|14.43|120.49|llnoomlllmml&%&'/59<84-)
San Pablo de las Salinas|mx|19.67|-99.09|egijjhggefed&%'*-1553-(&
Lampang|th|18.29|99.49|loqrpnnmmmmk&%'+346860)&
Bạc Liêu|vn|9.29|105.73|mnoponmmmmml,)*,34557741
Juja|ke|-1.10|37.01|ikkihgffijhh-+/41))+(,90
Nek’emtē|et|9.08|36.55|jlllifeefhhi'')+.0030+'&
Örebro|se|59.27|15.21|LMQW^cec]VQM420002121345
Al Miqdādīyah|iq|33.98|44.94|^cflsy}{wqf_**)(%####%()
Katsuta|jp|36.38|140.53|UVY^cfjlhc^X./4447847510
Malabo|gq|3.76|8.78|klkkjihhiijk*,46889=<;2+
Vidisha|in|23.53|77.81|gkpuwtnlmolh%%##%)0.*%%#
Tuy Hòa|vn|13.10|109.32|gijlnoopmmki)(),377:85.,
Yizhou|cn|24.50|108.67|Y]afjlnmlhc]1/435764/--/
Xinqiao|cn|31.07|121.31|TVZbfinmjd^V102224010000
Sunnyvale|us|37.37|-122.04|[]^_bdffgd_Z-..+(%#%%'+.
Tema|gh|5.67|-0.02|nooomljjkmnn+,01482146/,
Yichun, China|cn|47.72|128.88|=CLWafifaVI>*)*,03330,+,
Đức Phổ|vn|14.81|108.96|fgikmnmnlljh))),388;84-*
San Martin Texmelucan de Labastida|mx|19.28|-98.44|ceghhfefdedc%%&*/3464-'%
Ar Ramthā|jo|32.56|36.01|Y[afkoqqojc[/.+'&####')-
Hanumāngarh|in|29.58|74.33|cflswwsrrqke%%%%&'*)'#%#
Zemun|rs|44.85|20.40|QTYaeiklgaXR////00.-../0
Telford|gb-eng|52.68|-2.45|SSVY]acc_ZVS531100000456
Kisi|ng|9.08|3.85|qssronlklnpq%%'+.0235/%#
Nilópolis|br|-22.81|-43.41|mmlkhhghijjl83520,,,/489
Villa Canales|gt|14.48|-90.53|mnnnmmmlllll('),6<:;<9,)
Guyong|ph|14.84|120.98|mmoppnmlmmmm'&&'/69;84.)
Settat|ma|33.00|-7.62|_acdfikljhda,+,*(%#%&*+,
Brusque|br|-27.10|-48.91|kkjhecbcdfgj?<:342317:::
Paço do Lumiar|br|-2.53|-44.11|nmmmmnnnoooo=?BAA85+(().
Jampur|pk|29.64|70.60|dflsxyvutqkf&'((''(''%%%
Port Louis|mu|-20.16|57.50|kkkjhgffghjk5674212201/3
Kawanishi|jp|34.82|135.42|UUYafimnje^W787326646336
Thānesar|in|29.97|76.83|cflruuqopoje%%&%%'++'%%%
Kajansi|ug|0.22|32.53|klkjjjijjkkk106;91.14984
Al Ḩawāmidīyah|eg|29.90|31.25|acgkorrrpmhc''%%######%&
Hassan|in|13.01|76.10|kmpqojiijkjj##%)),0-,,'%
Lianghu|cn|29.99|120.90|UW[chjonje^W426546130012
Kishangarh|in|26.59|74.85|ehntwuqopplg#%#%&',,(%##
Birendranagar|np|28.60|81.62|[_eilkiihgc^'((()/44/'%%
Dalūpura|in|28.61|77.32|cgmsuuqppoke%%&%&(--(%%%
Guangshui|cn|31.62|114.00|SV[dhknmid[U,-/00/0/..-,
Saint-Denis|re|-20.88|55.45|jiihfeddefhi778641231404
Brăila|ro|45.27|27.97|NQW_fjllg_VP.--,/.,*++,-
Lyubertsy|ru|55.68|37.89|HIOXadfe]UMI830012111326
Bumba|cd|2.19|22.47|nonmmlkkllmm)+.02-.134/+
Rudrapur|in|28.98|79.40|dgmsvtpoooke&%%%&)-.)%##
La Serena|cl|-29.91|-71.25|ddb_]][]^_ac&'%%&%&%%#%%
Miskolc|hu|48.10|20.78|NQW_dhjjd]UN10//111...01
Abū Kabīr|eg|30.73|31.67|abeimpppolhc*)&%#####%&(
Fu’an|cn|27.09|119.64|WY]cfillie_Y338678350.02
Kitengela|ke|-1.48|36.96|hiigfedeghgg-+165+)+)-70
Frisco|us|33.15|-96.82|Y[bfjnqqmgaZ+*,,.+))++*+
Zhaodong|cn|46.05|125.96|?FOZdijicXKB((()-020-*))
Wujiaqu|cn|44.16|87.52|EISbinpoh]QG+))*))+)((++
Shomolu|ng|6.54|3.37|opponlkkkmno&'+-142031*%
Janzūr|ly|32.82|13.02|_adhlpqrolfa,*(&&%##%'),
Xai-Xai|mz|-25.05|33.64|nnmljhgikklm110.,-,*),-.
Springfield, MA|us|42.10|-72.59|MNS[chkjf^VO0/0001/.../2
Nalgonda|in|17.05|79.27|losuvsonnnml##%%&*,,+)%#
Katabi|ug|0.08|32.47|kkkjiiijjjjj217;:0.14984
Gwangyang|kr|34.94|127.70|SUZaehklid]U**,--/20.**)
Kovrov|ru|56.36|41.32|FGMWaege]TLH832002112447
Viranşehir|tr|37.22|39.76|VY^dkquuqjaX/./.,(*,**+/
Noda|jp|35.95|139.87|VWZafhlnjd^X-.434785850/
San Cristóbal, Dominican Republic|do|18.42|-70.11|llmmmnnonnml2/.-//223442
East Chattanooga|us|35.07|-85.25|UX]cgkmlid]V0/0///0.-+.0
Kariya|jp|34.98|136.98|VWZaehlnje_X335226746302
Pasadena|us|29.69|-95.21|^adhknopmid_/,-*+,,--,,-
Mīt Ghamr|eg|30.72|31.26|abeimpppolgc*)&%#####%&(
Sanshui|cn|23.15|112.89|_achkmonmjfa-.2358450**+
Jackson|us|32.30|-90.18|Z^cgknoomhb[/-----/.,+,.
Enschede|nl|52.22|6.90|RRVZ_ceeaZUR724013323448
Boshan|cn|36.48|117.83|ORXbgklkgaWP'))++-32,*+)
Hazāribāgh|in|23.99|85.36|ehnrtqmlllie%&&%'-32-'%%
Yangchun|cn|22.17|111.78|aadhkmmmmjgb-.1149762+*,
Souk Ahras|dz|36.29|7.95|XY]afkonje^Y/-/.,('',,..
Musanze|rw|-1.50|29.63|efeedeeeeeee63897,+-3::8
Medinīpur|in|22.42|87.32|hkpssqonnnlh%&&(*0230)%#
Andong|kr|36.57|128.73|ORW_eijkgbXQ)*+,,.21-*+*
Bālurghāt|in|25.22|88.78|gjnqponnnnkh%%%(,/20/(%#
Pomona|us|34.06|-117.75|[[]aeinnkf_Z)*)'%###%&')
Valle de La Pascua|ve|9.22|-66.01|opqpommmnnno&%&(.5760-,(
Chincha Alta|pe|-13.41|-76.13|hiigecbbbcef&''&&##%&%&'
Fyzābād|in|26.78|82.15|eiotvupopolg%%%%%)//+&#%
Thị Trấn Thuận Châu|vn|21.44|103.69|cehkmmmmljgd++.046:;4/+)
Dinapore|in|25.64|85.05|ehnstsooonkg%%%%')0/,&##
Dingzhou|cn|38.51|114.99|NRYcimnlhbWO&''))-1/,*(&
Kansas City, KS|us|39.11|-94.63|PSZagknmibYR,,./0.,-,,,,
As Samawah|iq|31.33|45.29|_ciouy}{xqga('''%####%'(
Porbandar|in|21.64|69.61|jkmopomlmool#####)-+(%##
Sinp’o|kp|40.04|128.19|JMRZadghd]TL*++-/253.,-+
Pengpu|cn|31.29|121.44|TVZbfinmjd^V102224010000
Wazirabad|pk|32.44|74.12|adipuvrppoic)*++*-11,'&'
Lakewood|us|39.70|-105.08|RRVYagjie]VR*+--.-..+***
Baqubah|iq|33.75|44.61|^cflsy}{wqf_**)(%####%()
Sumayl|iq|36.86|42.85|XZafmtxxtkbZ1//.*&''&)+-
Simele|iq|36.86|42.85|XZafmtxxtkbZ1//.*&''&)+-
Neuss|de|51.20|6.69|RSW[adffb[VR733122433458
Chenghua|cn|23.46|116.77|_acgjlmmljfb*,-.1411-(()
Songnim-ni|kp|38.76|125.64|KOU^diklhaVM))),-/41,+,*
Bānda|in|25.48|80.33|fjpvyvpooplh%%%%%)00+&%%
Cần Giuộc|vn|10.61|106.67|mnoppnnmnmmm*(),3456871-
Longfeng|cn|46.53|125.10|?EOZcijicWKA''(),010-*()
Beining|cn|41.60|121.79|HLT^fjkkf]RJ&&'*,01/**(&
Gonbad-e Kāvūs|ir|37.25|55.17|WY_flqsroh_Y*++*(&%%&()*
Etwatwa|za|-26.13|28.45|iihfdaadghhi1..*&&%%&,02
Higashimurayama|jp|35.75|139.47|TUY_dgklhc]W,.33479683/-
Garanhuns|br|-8.88|-36.50|lklihgfgikmm77:9===:5122
Hindupur|in|13.83|77.49|lorsrnllllkj##%'))+*,+'%
Stavanger|no|58.97|5.73|PORUY[__ZVRP=::7547;:<=>
Bintulu|my|3.17|113.03|llmmmmmnmmml>99865689=?A
Poole|gb-eng|50.71|-1.98|TUWZ^bdda[WU41//.--./334
Akhmīm|eg|26.56|31.75|ceinrtttroid############
Kohat|pk|33.58|71.45|]^djpsqonke_)+.0-,./,(('
Regensburg|de|49.02|12.10|NPU[aeggaYSO423042321235
Layyah|pk|30.96|70.94|cfkrwyvutqke&'))'()('%%%
Girga|eg|26.34|31.89|dfjptvvuspjf############
Koforidua|gh|6.09|-0.26|oppomlkjlmnn+/3368548:2-
Logroño|es|42.47|-2.45|TVY[bgkjf_XU2/011.,+.011
Beāwar|in|26.10|74.32|fiotwupnpqmh###%%',,(%##
Shujaabad|pk|29.88|71.29|dglsxxvutqkf&'(('()''%%%
Escondido|us|33.12|-117.09|aabcegjkjgd_**)'&###%&')
Ṣuwayliḥ|jo|32.02|35.84|[]bgkoppoke^/.+'%####')-
Erzincan|tr|39.74|39.49|KMRY_ejjf^TM00235-(()--0
Kırşehir|tr|39.15|34.16|PRW]cgkkgaXR1/000,(((+-0
La Laguna|ic|28.49|-16.32|^^aaceghgeb_***)'%%&'+++
Kokshetau|kz|53.28|69.39|ACJWbghf^UID--,,..0.,.-.
Eminabad|pk|32.04|74.26|adipuvrppoic)*++*-11,'&'
Anantnag|in|33.73|75.15|ORW^cfggeaXR*+,,,+,+)''(
Kukichūō|jp|36.07|139.67|UVZaehlmid^W,.33479684/-
Badajoz|es|38.88|-6.97|Z]achmqqlf_Z2010.(&'+112
Serilingampalle|in|17.49|78.30|knrtupmlmmkj##%&',/0-*%#
Talcahuano|cl|-36.72|-73.12|eec_[YYZ[^bd&&&(+,++)(&&
Chillán|cl|-36.61|-72.10|jifb]YYZ^beh&''(*+**)('&
Jaranwala|pk|31.33|73.42|bejqvwsrrpjd()*+*+..+'&'
Kỳ Anh|vn|18.06|106.30|ghjnoooonljh(*,,35895.('
Nong Khaem|th|13.71|100.35|noprqpooonnm%&'*124573)%
Piedras Negras|mx|28.70|-100.52|adhlorssplea((('*((')(((
Kızıltepe|tr|37.19|40.58|UW]cjqutph^W0/0/,)+,**+/
Musashino|jp|35.71|139.56|VWZafhlnjd^X-.434785850/
Paranaguá|br|-25.52|-48.53|jjigdcbddfgi@<;664426:9<
Balashikha|ru|55.79|37.95|HIOXadfe]UMI830012111326
Raigarh|in|21.90|83.40|ilquxtnmnnli%%&%&,43.'##
Gloucester|ca|45.35|-75.63|GINWafihcZRJ1///00/-/112
Vryheid|za|-27.77|30.79|iihfdbbdfghi2/.*'&&'*/22
Malkajgiri|in|17.45|78.53|kortvqnmnmlk##%&'+..,*%#
Gimcheon|kr|36.12|128.12|PRXafjklhcYR**+,,.21-*,*
Bercham|my|4.64|101.14|lllmmlllllkk302552368;=9
Setia Alam|my|3.10|101.46|nnoooonnnnnm626750246;>:
Bandar Tasik Puteri|my|3.29|101.47|nnoooonnnnnm626750246;>:
Tordher|pk|33.99|72.29|acgnsvsqqnic*,./-,01-('(
Dili|tl|-8.56|125.57|kkkkkjjjkkkk4340,+)(((-3
Shāntipur|in|23.25|88.43|ilqttqoooomj%%&'*.21.)%#
Chishtian|pk|29.80|72.86|dglswxutsqkf&''('(*)'%%%
Playa del Carmen|mx|20.63|-87.08|klmooooonmlk*('(+0/122,*
Santa Rita|br|-7.11|-34.98|nmmmlkjjklmm6698;><94//1
Ursynów|pl|52.15|21.05|KMS[bfhgaYSM421/002/0213
Hollywood|us|26.01|-80.15|ghijlnoonlig,+*+.44651-+
Harunabad|pk|29.61|73.14|dglswxussqkf&&'''(*)'%%%
Shūnan|jp|34.08|131.83|STX^dfjlhc[V:8821675515:
Agadez|ne|16.97|7.99|jmrwxwututpk####%',.(###
Burnley|gb-eng|53.80|-2.23|RRUX[_aa]XUR854323344799
Watampone|id|-4.54|120.33|mmmmmmmmmnnm;85/-,*'')/:
Sabha|ly|27.04|14.43|achoruuusnhb############
Disūq|eg|31.13|30.65|abdgkmnnmkgc-+(&%####&(+
Cagliari|it|39.23|9.12|YY]_dilmie_Z10/0,)&'-/33
Harrow|gb-eng|51.58|-0.33|STWZ^beda[VT4100/../.243
Berrechid|ma|33.27|-7.59|_acdfikljhda,+,*(%#%&*+,
Queimados|br|-22.72|-43.56|mnlkhhhhijjl9341/-,,/479
Tambacounda|sn|13.77|-13.67|qtvxwsonorsr####&*/41)##
Huddersfield|gb-eng|53.65|-1.78|RSUX[_bb^YUR743101112577
Ārabī|et|9.96|42.49|jkmmnnnmmmkj&%')++),+(&&
Kerch|ua|45.36|36.48|PQU[chkke^WR0//-,,**+-/1
Saguenay|ca|48.42|-71.07|BDKS]dfd^UNF200022432323
Fazenda Rio Grande|br|-25.66|-49.31|hhgebaabcefhA=<675527;9=
Komaki|jp|35.28|136.92|UVZbfimoke^W655226756326
Marvdasht|ir|29.87|52.80|X[agnsutpjbZ,+,*&####&)*
Melitopol|ua|46.85|35.38|MOT[dilke]TP20/../,*,.01
Dunhua|cn|43.37|128.23|BGNXaeggbXMD))+,1253/-,*
Bhuj|in|23.25|69.67|ilquvspopsok#####&*('###
Jyväskylä|fi|62.24|25.72|HHMS[bdbZSMJ;7421333278<
Yonago|jp|35.43|133.33|RSW^cfjlgb[U<:922564647=
Ruqi|so|9.97|43.43|ijkjkkkkkjih%%'(+,)-,(&%
Rimini|it|44.06|12.57|TVZaeilkgaZU/-.00.+,.110
Coquitlam|ca|49.28|-122.78|QSUX]addaYTQ74730/++.588
Aḍ-Ḍawāḥy|eg|31.24|32.28|_acfilnnmjfb*)'%%####%')
Arar|sa|30.98|41.04|]aelrvxxvne^&%%%#####%%&
Valencia, CA|us|34.44|-118.61|__acehkkjgc^***'%###%&')
Moreno|ar|-34.63|-58.79|ljiea][_bdgk,,,-+*+*+.,,
Tama|jp|35.64|139.47|TUY_dgklhc]W,.33479683/-
Rockford|us|42.27|-89.09|JMS[dikjf^TM/-.11/..-...
El Limón|ve|10.31|-67.63|lmnmlkkkllll'&'*/557431*
Nîmes|fr|43.84|4.36|WX]aejmlhc[X.,-..*))-//-
Dundee|gb-sct|56.47|-2.97|RSUXZ^aa^YUS632111222445
Bārākpur|in|22.77|88.36|hlprrqononli%&&'*0430*%#
Sujiatun|cn|41.66|123.34|HLT^fjlkg^SJ&&(),/0.*+)'
Astanajapura|id|-6.80|108.63|llmmmmmmnnmm6544/.*)).56
Ciudad Delicias|mx|28.19|-105.47|bfimqsqpnkfb&&%%&).-+'%&
Siguiri|gn|11.42|-9.17|prttqomlmooo##&)-28:70&#
Mbanza Kongo|ao|-6.27|14.24|klllkihhijkk+,.0*##%&,//
Kamsar|gn|10.65|-14.62|ppqrpnlklnoo##%&-18<82'#
East Hampton|us|37.04|-76.33|UW[bgkmlic]W../.../.-,,.
Honggang|cn|46.40|124.88|AGPZdikidXLB'''),010,*((
Kiambu|ke|-1.17|36.84|hiigfedeghgg-+165+)+)-70
Clermont-Ferrand|fr|45.78|3.09|SUX[aehhd^WT301340/00132
Joliet|us|41.53|-88.08|KNT[dikjg_UN0./11/..-../
Barrie|ca|44.40|-79.67|IKOWafihcZSM41010/..0313
Yima|cn|34.74|111.88|QU[chlmkgbYR'(),,,0//-*&
Bang Kapi|th|13.77|100.65|nopqppoonnon&&'+234783)%
Savannah|us|32.08|-81.10|]_dhknoolhc^-,-+,021.++-
Paterson|us|40.92|-74.17|PQV^dilkgaXS/.0///..--.0
Kolomna|ru|55.07|38.78|GHNXbege^UMI731001101338
Hājīpur|in|25.69|85.21|ehnstsooonkg%%%%')0/,&##
Rafsanjān|ir|30.41|55.99|X[agmrsroiaZ*)+)'##%#%'(
Hòa Thành|vn|11.29|106.13|nopqponnnmmm('(+245676/+
Mestre|it|45.49|12.25|SVZaeilkfaYT-,-/1/-..0/.
Bridgeport|us|41.18|-73.19|OPU[chkjf_XR/.0///-.--.1
Kragujevac|rs|44.02|20.92|QSY_ehjkf_WQ0//000-,../0
Aktau|kz|43.66|51.17|OPV_flonhaVQ*)))(('''))+
Nusantara|id|-0.97|116.71|lmmnnnnnnnnm333211/.--34
Sasarām|in|24.95|84.02|fjpuwupooolg%%%%&)11,&##
Iruma|jp|35.82|139.37|TUY_dgklhc]W,.33479683/-
Renca|cl|-33.40|-70.71|hgea[YYZ]adg'))(((''('&&
Naperville|us|41.79|-88.15|KNT[dikjg_UN0./11/..-../
Manama|bh|26.23|50.59|cdhmruvvtpje)()'%#####&(
Colima|mx|19.24|-103.71|lnopqommlmml%###&/434,&%
Bhimavaram|in|16.54|81.52|knprtsooonmk%%#%'+/0--(%
Lárisa|gr|39.63|22.42|UWZaglonjc[V..../+))+-//
Nakhodka|ru|42.84|132.92|FIOW]aefcZPH)*--3353.-,+
Debre Birhan|et|9.68|39.53|fhhijjgfggff''),./.0.+('
Cacuaco|ao|-8.78|13.37|lmmmkigghikk&'+,&###%&('
Aix-en-Provence|fr|43.53|5.45|UVZ^dhkjfaYV.,-..*))-//-
Cam Ranh|vn|11.92|109.16|iijlnnmmmlkj+)),3679870.
Jalalpur Jattan|pk|32.64|74.21|adiotuqppnic)*+++-11,'&'
Matanzas|cu|23.04|-81.58|ijklmnnnnlkj**)*-1/221-,
Beed|in|18.99|75.76|losuvqmlmoml##%&&+,,-(%%
Khasnahzān|iq|36.20|44.14|VY_elrvvqjaX/...*%%%%)+-
Taozhou|cn|30.91|119.41|SVZcgjnmid]V21432212/./0
Saint-Quentin-en-Yvelines|fr|48.77|2.02|SUX]aeggc]WT52222////344
Bandar Bukit Raja|my|3.09|101.43|nnoooonnnnnm626750246;>:
Blackburn|gb-eng|53.75|-2.48|RRUX[_aa]XUR854323344799
Rosemont–La Petite-Patrie|ca|45.54|-73.61|FINWafihcYQJ1///000//101
Colina|cl|-33.20|-70.67|hgea[YYZ]adg'))(((''('&&
Burāri|in|28.76|77.20|cgmsuuqppoke%%&%&(--(%%%
Ruda Śląska|pl|50.26|18.86|MOT[adffaYSN433122311225
Nouadhibou|mr|20.94|-17.04|ghiijkjknlki%######%%###
Puerto Plata|do|19.79|-70.69|jkllmoooonlk1/..0/334431
Urdaneta|ph|15.98|120.57|mmopponmmnnm&'(*159=92,)
Krishnanagar|in|23.41|88.49|ilqttqoooomj%%&'*.21.)%#
Xinji|cn|37.93|115.22|OSZdjnnlibXQ&'')),1/,*(&
Jutiapa|gt|14.28|-89.89|jkmmlkkkjjjj*)*,8?=>?9-+
Chitradurga|in|14.22|76.40|lorrqmkjllkk##%()*-,++&%
Bueng Kum|th|13.79|100.67|nopqppoonnon&&'+234783)%
Cambridge|gb-eng|52.20|0.12|STWZ^bdda[VS4200/.///143
Kampung Pasir Gudang Baru|my|1.47|103.88|lmnnnnnmnnml2.2321322499
Kampung Sungai Glugur|my|5.37|100.31|nooonnnnmmmn/.255236:<:4
Dibrugarh|in|27.48|94.91|egjjlnnnmlif'(+/14741*&%
Médéa|dz|36.26|2.75|XY]afkooke^Z//.-,'&'*,/.
Taishan|cn|22.25|112.78|_acgkmmmljfb+,/138751*)*
El Eulma|dz|36.15|5.69|WX[_eloojd]X/...,(&',+./
Pécs|hu|46.08|18.23|ORX_dhjje^VP/..0110///00
Giá Rai|vn|9.23|105.46|mnoponmmmmml,)*,24557841
Abohar|in|30.14|74.20|cfkrwwsrrpje%&&&&'*)'%%%
Tiruvannamalai|in|12.23|79.07|lnqrtsqqpnlk%%%%((**+,,(
Teixeira de Freitas|br|-17.54|-39.74|mnmljiiikkkm87;7546425<:
Gainesville|us|29.65|-82.32|bcfjmooomjfc,++*+1340-*+
Concordia|ar|-31.39|-58.02|nmkgca_cdgjm,-,-++*)+.+,
Botucatu|br|-22.89|-48.45|llkjhgghijkk:74..,+*.236
Fujieda|jp|34.87|138.27|WX[aehkmje_Y/04336746400
Spanish Town|jm|17.99|-76.96|lllmmnnonmmm+)++400153.-
Blackpool|gb-eng|53.82|-3.05|TTVY]_bb_ZWT632100122577
Urganch|uz|41.55|60.63|OR[elrsqkcWP)(()(%%%%'()
Bukoba|tz|-1.33|31.81|iiihhhhiiiih73;<9.+.29;9
Kaithal|in|29.80|76.40|cflrvuqppoje%%&%%'+*'%%%
Ingombota|ao|-8.82|13.23|lmmmkigghikk&'+,&###%&('
Brest, France|fr|48.39|-4.49|VVXZ^bcda]YW:745222228;:
Basildon|gb-eng|51.57|0.46|TTWZ_ceea[WT410/.../.133
Franco da Rocha|br|-23.32|-46.73|iiiheddefhhi?:90/..-/57;
Salamanca, Spain|es|40.97|-5.66|TWZ]chlkgaXU1/000+))-211
Villeray–Saint-Michel–Parc-Extension|ca|45.56|-73.61|FINWafihcYQJ1///000//101
Mesquite|us|32.77|-96.60|Z]cgkoqrnhb[,+,,-+))++*+
Ashikaga|jp|36.33|139.45|UVYafhlmic]W-.2348:784/-
Huyện Lâm Hà|vn|11.82|108.21|fghjjjiihhgg+)*.589;:71.
Acheng|cn|45.55|126.95|@EOZchjhcXLB*)**/121.+*+
Kelowna|ca|49.88|-119.49|JLPUZ_dd^UMI2/0.00,,-/22
Umarkot|pk|25.36|69.74|ilrvxvrprtpk#####&('&###
León|ni|12.44|-86.88|nopponnnmmmm('(*4;57<9,*
Kakamigahara|jp|35.42|136.87|UVZbfimoke^W655226756326
Le Mans|fr|48.00|0.20|TUX]aeggd]WT522220///365
Lodhran|pk|29.53|71.63|dglswxvtsqkf&'(('()('%%%
Campo Largo|br|-25.46|-49.53|iihfcbbdefgi?<:45430587;
Trois-Rivières|ca|46.35|-72.55|FHNWafhgbXQI0../11100101
Hailin|cn|44.57|129.39|@EMXafhgbWKB))*,1333/-+*
Tsuchiura|jp|36.09|140.21|UVY_dgjlhc]W-.334785740/
Elektrostal’|ru|55.79|38.46|GINXaege^UMI731102211438
Balasore|in|21.49|86.93|ilprsqnnnnli%&&'*/220*%#
Yong’an|cn|31.02|109.46|SV[cfillgaZU//1243312430
Kampong Pasir Ris|sg|1.38|103.93|lmnnnnnmnnml2.2321322499
Huelva|es|37.27|-6.94|^_cehloolgb^0///+'%&)/01
Navoiy|uz|40.08|65.38|RU]ekqsqldZT+,,*)%%#%')+
Syracuse|us|43.05|-76.15|LMRYbgihe]UO634210/./236
Pinetown|za|-29.82|30.89|ijihfedeffgi421-)'').456
Kusatsu|jp|35.02|135.97|RSW^dgkmhc[U<;:43686756<
Nanjin|cn|29.98|106.27|VY_eikooic]W0/02540/2531
Guelph|ca|43.55|-80.26|HJNW_eggbYRK62110/..0224
Qianjiang, China|cn|29.53|108.77|RUYadgjkfaZT214465311542
Godhra|in|22.78|73.61|jmrvwtomoqol#####)0.*%##
Khemisset|ma|33.82|-6.07|^_bcgjmnjgc_-,-,*&%%(,--
Çanakkale|tr|40.16|26.41|UVY_ejmmhc[W1//-+)()*,-0
Torrance|us|33.84|-118.34|bbbddfhiigeb)**'%###%&')
Três Lagoas|br|-20.79|-51.70|nnnmkjjmnono641+)('')/03
San Jose, Philippines|ph|12.35|121.07|mmooomlllmmm*(((/698750-
Ladysmith|za|-28.56|29.78|lkjhfccehijk30/+&&%')/14
Lévis|ca|46.80|-71.18|EGMT^egfaWPI300022211214
Fresnillo|mx|23.17|-102.87|cegjlkjihgec&%%%'+---)&&
Touggourt|dz|33.11|6.07|^aejouxwrle_&%&&%%##%%%&
Shillong|in|25.57|91.88|acghhiiiiheb%&(/14641*%%
Surprise|us|33.63|-112.33|bcgkpuwvsmfa(((&%%()'&&(
Norwich|gb-eng|52.63|1.30|STVY]adda[WT64110/000466
Tịnh Biên|vn|10.60|104.94|nnppponnmmmm('),155686/+
Moriguchi|jp|34.73|135.57|UVYafimoke^W788326756326
Amiens|fr|49.90|2.30|STW[_ceeb[VS532110001455
Cai Lậy|vn|10.40|106.12|mnoppnnnnmnm*(),2456772.
Rewāri|in|28.20|76.62|cgmsvuqoppke%%%%&'-,(%%%
Basirhat City|in|22.66|88.85|hkprrpnnnnli%&&'+0430*%#
Aalborg|dk|57.05|9.92|OPRX]acc^XTQ722000022667
La Trinidad|ph|16.45|120.59|iikllkjiijji(()-57;>;4,*
Ghardaïa|dz|32.49|3.67|^aeiouwwqkd_&%&&&%%%'&&&
Timika|id|-4.61|136.68|mmmmlkjjklmm5566689:5213
Pyatigorsk|ru|44.05|43.05|NOT]dikke]UP101/11.-.//0
Teófilo Otoni|br|-17.86|-41.51|mmlkihhijkkl:8:31/0./3;;
Mbanza-Ngungu|cd|-5.26|14.86|klllkihhjkkk--02-%#%'.22
Mercier–Hochelaga-Maisonneuve|ca|45.57|-73.55|FINWafihcYQJ1///000//101
Okinawa, Japan|jp|26.34|127.80|bbdfilnnmjgd:886887:::8:
Middlesbrough|gb-eng|54.58|-1.23|SSUXZ^aa^YVS642211110476
Shahrisabz|uz|39.06|66.83|SUZchnpojcYT-//-+&%#%(+,
Moro|pk|26.66|68.00|fipvzzwuusnh%%%%#%&&%###
Ch’ŏngdan-ŭp|kp|37.97|125.94|MPV]dhjlhbXP)))+-.41+*,+
Rybnik|pl|50.10|18.54|MOT[adffaYSN433122311225
Saïda|dz|34.83|0.15|WY^bfmqqke^Y,,++*&&()*+*
Tuzla|ba|44.54|18.67|PSX^dhjke^VQ0//011/./001
eMbalenhle|za|-26.53|29.07|iihfcaadghhi2.-)&&%%'-12
Trindade|br|-16.65|-49.49|llllkklmooll@>>2)&%(+5=@
Khanpur|pk|28.65|70.66|dgmsxyvusqlf%&&&&&'&&%%%
Columbia|us|34.00|-81.03|Y]bgknpolga[.-.--//.,*+.
Inezgane|ma|30.36|-9.54|bceefgiiihfc())'%%#%&(()
Puerto Cortez|hn|15.83|-87.93|jkmnoonnnmkj4-,*.3685763
Pasadena, CA|us|34.15|-118.14|^^aceimmkgb]***'%###%&')
Kāsipur|bd|23.61|90.48|hkoponnnnnli%%'+/2330*%#
Toowoomba|au|-27.56|151.95|lkjgda_behjl021..-++,./0
Paderborn|de|51.72|8.75|PQUZ_ceeaZTP523023432437
Misato, Saitama|jp|35.84|139.88|VWZafhlnjd^X-.434785850/
Chhatarpur|in|24.92|79.59|fjpuxvomoplh&%%%%*21+&%%
Kimberley|za|-28.73|24.76|pnlhebbeilmo/-,*'&%%&*+,
Alto Hospicio|cl|-20.27|-70.10|eedca_^^_ace'''######%%'
Ciego de Ávila|cu|21.84|-78.76|jllnnoooonlk*(**020232-+
Samālūţ|eg|28.31|30.71|bdhmqsssqnhd%%##########
Jieshou|cn|33.26|115.36|RV[dimnmid[T)*,---0/-,+*
Maykop|ru|44.61|40.10|QRW^dhkkf_WR21201/-,-/02
Attock City|pk|33.77|72.36|acgnsvsqqnic*,./-,01-('(
Kisaran|id|2.98|99.62|mmnnoooooomm3/132//348:6
Mojokerto|id|-7.47|112.43|nnnonnnooooo663/+*&&&(+3
Facatativá|co|4.81|-74.35|bbbbbaaabaaa-/4575334761
Masai|my|1.49|103.88|lmnnnnnmnnml2.2321322499
Punto Fijo|ve|11.69|-70.20|mmmnopppqpnm*('&()*)+.-,
Myingyan|mm|21.46|95.39|knrtrnooonlj##%'/2585/(%
Kamālshahr|ir|35.86|50.87|TV[ciorqmf[U..00-''&&+,-
Mandsaur|in|24.07|75.07|gjpuwtnlnpli####%)./*%%#
Zheleznodorozhnyy|ru|55.74|38.02|GINXaege^UMI731102211438
Chas|in|23.64|86.17|gjpturnmnmkg%&&&(.32.(%#
Jahrom|ir|28.50|53.56|]_djptutrmf_+**(%##%#%')
Tours|fr|47.39|0.70|TUY]bfhhd^WT522230///255
Pālanpur|in|24.17|72.44|jlquwupnpsok#####&,+(##%
Bondoukou|ci|8.04|-2.80|prrpnmkjkmoo%'+-.20053)%
Chichicastenango|gt|14.94|-91.11|defggfeeeddd)(),6<:;<9.+
Tarragona|es|41.12|1.25|XY]_chkkgc]Y0.../,*+..//
Cachoeirinha|br|-29.95|-51.09|lljgdbacdfik965245536645
Tobruk|ly|32.09|23.95|]_ceilmnlid_,+'%%####&(+
Sinch’ŏn-ŭp|kp|38.35|125.48|LOU]chjkgaWO))),-/41,+,*
Abbotsford|ca|49.06|-122.25|PRTX]_ddaXSP747421,,.598
Bolton|gb-eng|53.58|-2.43|RRUX[_aa]XUR854323344799
Yushu|cn|33.00|97.01|GJMRVXZZWQKH()+.69977/(&
Piteşti|ro|44.85|24.87|OQW_eikkf^VP0/0011/,,,./
Potosí|bo|-19.58|-65.75|^]^_][[]^__^530(%##%&)*1
Limoges|fr|45.83|1.25|SUY]aehgd^WT422340///144
Salto|br|-23.20|-47.29|jjjhfeefgiij=9700-.,0469
Asaka|jp|35.80|139.60|VWZafhlnjd^X-.434785850/
Ghazni|af|33.55|68.42|JLS[behhd]UO%%),+&'&%&'%
Orange|us|33.79|-117.85|aabdegjkjgda)*)'%###%&')
Wola|pl|52.23|20.96|LMT[beggaYRM422/002/0213
Sanhe, China|cn|29.87|107.73|SUZbegkkfaZT103465212541
Īlām|ir|33.64|46.42|VY^elsvvqj_X,,-,)%###'*+
Shimotoda|jp|35.81|139.69|VWZafhlnjd^X-.434785850/
Comodoro Rivadavia|ar|-45.86|-67.49|hgd_ZVVX[_df')((++))*()(
Kampung Sungai Ara|my|5.33|100.27|nooonnnnmmmn/.255236:<:4
Fullerton|us|33.87|-117.93|aabdegjkjgda)*)'%###%&')
Killeen|us|31.12|-97.73|[^chkoqrnic]+*,*-+()+**+
Norilsk|ru|69.35|88.20|46=DLW_ZRF:6;87433245;<;
Lleida|es|41.62|0.62|WY^aejmmhcZW.,-//-,*-...
Mtwara|tz|-10.27|40.18|mmmmmlkllmnm6495,((((*,4
Manjhand|pk|25.91|68.24|gkqvyxutttoi%%###%&&%###
Beni|cd|0.49|29.47|jjjjiihiiiii10576-,/3863
Debre Mark’os|et|10.35|37.73|giiihfdcdfff''),.003/+('
Norzagaray|ph|14.91|121.05|jkmnnmllllkj0-,,26998744
Qeładizê|iq|36.18|45.13|RUYagnrrmfZT..//,'&%%*+-
Nigel|za|-26.43|28.48|iihfdaadghhi1..*&&%%&,02
Catacamas|hn|14.85|-85.89|ikmnnlklllkj3.-+28889:54
Buea|cm|4.15|9.24|klkkjigghijj(+369;;@=<1)
Shuizhai|cn|23.93|115.76|^_cgjlmmlifa,-013734.))+
Al’met’yevsk|ru|54.90|52.32|CEKVbfhf^TJE732./10/0457
Motherwell|za|-33.79|25.59|jkjhfdddefgi,,-+*)*++--,
McAllen|us|26.20|-98.23|dfjmoqrspmhd('''((''*(((
Lakhīmpur|in|27.95|80.78|dhntvtpoookg%%%%&)/.+&#%
Ishinomaki|jp|38.42|141.30|QRV[behjgbZT967446986559
Mpumalanga|za|-29.81|30.64|ijihfedeffgi421-)'').456
Mian Channun|pk|30.44|72.36|cfkrwxutsqke&'()()+)(&%&
Ji Paraná|br|-10.89|-61.95|mmlmmmnpopnm8773/*)'*/25
Zaanstad|nl|52.45|4.81|RSVZ_bdeaZVS713/00222667
Kabin Buri|th|13.95|101.72|oqrrqonnnnon%&)-478:83(%
Kuwana|jp|35.05|136.67|UVZbfimoke^W655226756326
Ayacucho|pe|-13.16|-74.22|^__aaaaaa_aa373.*%%&+*-2
Torbat-e Ḩeydarīyeh|ir|35.27|59.22|TV]djoqplf]V,.0-+&%#%')*
Shanhaiguan|cn|40.00|119.75|JNU^eikjf^TL&&')+/10+*(&
Chamartín|es|40.46|-3.68|WY^aflpojc[W0-//.*((+001
Şaḩam|om|24.17|56.89|ghkquvvtsqmi%&&%#######%
Abéché|td|13.83|20.83|pruwwuqnrtrq###%'*43+&##
Peristéri|gr|38.02|23.69|XY[aglnnjd^Y,--,*'&&'*-.
Amersfoort|nl|52.16|5.39|RSVZ_ceea[VS823/01223668
Darwin|au|-12.46|130.84|nnnonmmnoppn10/-*(%'''+0
Jeongeup|kr|35.60|126.92|PSX_eilmicZS--+,,.21-*./
Bellevue|us|47.61|-122.20|TVXZ_cffc[WT6352.,(),266
Korolev|ru|55.91|37.83|HIOXadfe]UMI830012111326
Valsād|in|20.61|72.93|morsspnmnrqo#####,54,&%#
Shinyanga|tz|-3.66|33.42|kkkjkkklmmlj5143.&&&',36
Sollentuna|se|59.43|17.95|MMQW]ced]VQN530/.1111356
Al Hindīyah|iq|32.54|44.22|^cgmty{{wpf_))('%####%'(
Yaizu|jp|34.87|138.32|WX[aehkmje_Y/04336746400
Payakumbuh|id|-0.22|100.63|mnnnonooooon4146322468;:
Damoh|in|23.83|79.44|gkpuxunlnolh%%%#%+12+&%#
Āsela|et|7.95|39.13|cddccbaaaaab)(+021/1/.+)
Haldwani|in|29.22|79.53|^bglonjjjifa''''(-23-&%%
Irewe|ng|6.42|3.14|nooomlkjklnn&'+-142021+%
Batang|id|-6.48|110.71|mmmnnnnnooom6642-,('(,26
Gbongan|ng|7.48|4.35|oqqonlkjkloo&'+/034365)%
Gama|br|-16.03|-48.07|jjjjiiikmljj><<0)&%(*3;>
Anaco|ve|9.43|-64.46|mnooommmnnnm*''(,4350..+
Purwodadi|id|-7.09|110.92|llmnmnnnoonm7742-+''(+36
Koga|jp|36.18|139.72|UVZaehlmid^W,.33479684/-
Yuepu|cn|31.43|121.42|TVZbfinmjd^V102224010000
Hābra|in|22.84|88.66|hkprrpnnnnli%&&'+0430*%#
Sidoarjo|id|-7.45|112.72|nnnnnnnnopon653/**&%%')3
Şabāḩ as Sālim|kw|29.26|48.06|achnuz{{xric)()'%####%()
Balneário Camboriú|br|-26.99|-48.63|kkjiedcdefhj>;:343316:99
Lausanne|ch|46.52|6.63|OPUZ^ceeaYTP312354232334
Choloma|hn|15.61|-87.95|jkmnoonnnmkj4-,*.3685763
Barcarena|br|-1.51|-48.63|nmmnnoooppooA@BA@;75577?
Kairouan|tn|35.68|10.10|^_cfjosrnjd_****)&%&(***
Stockport|gb-eng|53.41|-2.16|SSVY]abb_ZVS732111222577
Huadian|cn|42.97|126.74|BHPZcgihcYNE+*,-1243.---
Crato|br|-7.23|-39.41|nlllkjkmnpoo8:=;=:92/-/3
Kousséri|cm|12.08|15.03|nrvxwtompsro###%(+02-'##
Weru|id|-6.71|108.50|llmmmmmmnnmm6544/.*)).56
Al-'Ubūr|eg|30.23|31.48|bcfkorrrpmhc((&%#####%%&
Kolpino|ru|59.75|30.59|IINU]bec]TNK731001221547
Itapipoca|br|-3.49|-39.58|nnlmmmnoopoo;=@@>83-*+-0
Conselheiro Lafaiete|br|-20.66|-43.79|jkihfffghihi<660-))),4:<
Sarh|td|9.15|18.38|qtutrommnprq#&%',.351-&#
Gingoog|ph|8.83|125.10|kklmnmlllllk833037966876
San Juan del Río|mx|20.39|-100.00|dfijkighffdd&%%'*.//.)&%
Sekondi-Takoradi|gh|4.93|-1.76|mmnmmkjijkmm*+/29<43493-
Liuzhi|cn|26.23|105.43|UX^dfgihfa]W301157543402
Altamira|br|-3.20|-52.21|mmmmnnnopoon>>AA?:521/06
Naga, Philippines|ph|10.21|123.76|llmoonmmmmml0-,*,3424543
Fuyu|cn|45.18|124.82|BHP[dikidYMD''(),01/,*''
Wūdān|cn|42.93|119.02|HLS]fikje[QI%&'),22/+)&%
Vespasiano|br|-19.69|-43.92|kkjiggghjjij=77/+(()+4;>
Whitby|ca|43.88|-78.93|KLQW_ehgdZTN1./00/../101
Metairie|us|29.98|-90.15|^adhknoomida/,,++021-++-
Chaohu|cn|31.60|117.87|SV[chknnjd]V..00//10.,--
Kolār|in|13.14|78.13|jmpqqnlllkji#%%'*(**,,*'
Bizerte|tn|37.27|9.87|]]_cglpplhc^2//0+'%&*-12
Táriba|ve|7.82|-72.22|ghhhhhghhhhg+,.13441122.
Ejigbo|ng|7.90|4.31|oqqonlkjklno&'*.033275(%
Santa Cruz do Sul|br|-29.72|-52.43|mlkhdbacdgjl744235534533
Ksar El Kebir|ma|35.00|-5.90|]^_behjkheb^/...*&%%).//
Dabou|ci|5.33|-4.38|mnnnmkjijlmm&(,/480//31*
Bukit Panjang New Town|sg|1.38|103.76|lmnnnnnmnnml2.2321322499
Bertoua|cm|4.58|13.68|lnmlljiijkkk&',143248:-&
Jacmel|ht|18.24|-72.54|kkllmnnonmll-,-,/-11230/
Srikakulam|in|18.30|83.90|kmoqrqnnonmk%%%&'+--,,'#
Candelaria|ph|13.93|121.42|kkmnnnmmmmlk3/,,13656758
Araruama|br|-22.87|-42.34|lmlkihhghiik93421./-1699
Vĩnh Long|vn|10.25|105.97|mnopponnmmmm*(),2455771.
Praia|cv|14.93|-23.51|gggghiijkkjh&&&&'')**(&%
Resende|br|-22.47|-44.45|jkihfeeghihj;650.,,+.48:
Liangping|cn|30.66|107.77|UX^dgjmnic[V0/1344102440
Kirdāsah|eg|30.03|31.11|bcfkorrrpmhc((&%#####%%&
Ponce|pr|18.01|-66.62|hiijklkllkji:4133587668:
Doilungdêqên|cn|29.66|90.99|JLOSWZZZXTOL&&()/4::4)&%
Jieshi|cn|22.81|115.83|abdgjlmmmkgc)+,.0543.('(
Hejiang|cn|28.81|105.83|VY_ehjnnic^X213356203632
Pasir Puteh|my|5.83|102.40|llmnonnnnmlk4../213469==
Mandya|in|12.52|76.90|knpqpkjjkkjj##%()*,*,,'%
Xiayang|cn|31.15|121.12|TVZbfinmjd^V102224010000
Bhisho|za|-32.85|27.44|iihfdbbcdefh210-)()*,/12
Subang|id|-6.57|107.76|kklllllmmmll656520-+,078
Madhurampur Dehri|in|24.97|84.20|fjpuwupooolg%%%%&)11,&##
Negombo|lk|7.21|79.84|noponmmmnmmm))*1/1/.144/
Irákleion|gr|35.33|25.14|YZ[_dhjjgd_[0/,*(&%%&),1
Hampton|us|37.03|-76.35|UW[bgkmlic]W../.../.-,,.
Wuyishan|cn|27.76|118.03|WY^dhjnmjf_Y32766723.-.1
Miramar|us|25.99|-80.23|ghijlmnnnlig++*+/54863,,
Jiagedaqi|cn|50.42|124.12|:AKVafhf_SF;*))*.243/*+-
Bilqās|eg|31.21|31.36|abdgkmnnmkgc,+(&%####&(*
Rangkasbitung|id|-6.36|106.25|mmnonnoooonn434521-+,166
Odintsovo|ru|55.67|37.28|GIOXadfe]UMI831112212438
Foggia|it|41.46|15.55|XX[afkmnhc^Y1///-,))-.01
Antsiranana|mg|-12.32|49.29|llmmlkjkklmm642/*,*,*,+1
Kānchrāpāra|in|22.96|88.43|hlprrqononli%&&'*0430*%#
San Juan Sacatepéquez|gt|14.72|-90.64|efghgfffeeee,*+-7=;<=:0-
Minoh|jp|34.83|135.47|UUYafimnje^W787326646336
Funtua|ng|11.52|7.31|mpstrolkmopn###'+.250(##
St. Catharines|ca|43.17|-79.24|LMQXafihd[UO20010.--/002
Dawei|mm|14.08|98.19|noppmkjjklnm%%'*7@BB>3(&
Igboho|ng|8.84|3.76|prrpnmkjkmop%&(,/12261&#
Gunungsitoli|id|1.29|97.61|llllkjjkklml3.110--12676
Apeldoorn|nl|52.21|5.97|RSVZ_ceeaZVS823001323568
Marīvān|ir|35.52|46.18|PSX_fmqqldYS..00-&%%%*,-
Phủ Lý|vn|20.55|105.91|bdfjnoonnkhd./2023552.+)
Divo|ci|5.84|-5.36|nooonlkjlmmm&(,.35/302/(
Huinong|cn|39.23|106.77|JOWafkmke]SL%%&&(*-,+(&%
Ebina|jp|35.38|139.40|UVY_dgjlhc^X./433785740.
Larache|ma|35.19|-6.16|^_bcehjjhfc_/..-*&%%(.//
Varginha|br|-21.55|-45.43|kkjigffhjjjj;75.-**)-379
Būsh|eg|29.15|31.13|bdglpsssqmhc&&%#######%%
Mlolongo|ke|-1.40|36.94|hiigfedeghgg-+165+)+)-70
Guarapari|br|-20.67|-40.50|lmmkihhhijjl94732/0/06<:
Tương Mai|vn|20.99|105.86|bdfjnoonnkhd./2023552.+)
San José del Cabo|mx|23.05|-109.70|ghjloppponkh%%####'+,'%%
West Valley City|us|40.69|-112.00|PSY]djpni_WP/-..-)()**,.
Kisarazu|jp|35.38|139.93|WWZaegkmjd_Y/06447747621
Gejiu|cn|23.36|103.15|^aehiihhgeb^)()-03670.)'
Bacău|ro|46.57|26.91|MPV^dhjjd]UO/./.110,-,-.
Saaba|bf|12.37|-1.41|psvvtqnmorsp##%'*-04.)##
Mingaladon|mm|16.92|96.10|oqrspmllmnon##%'5@BB=1'%
Dimāpur|in|25.91|93.72|dfjkkkkkkkhe%&),.12/.*&%
Sasolburg|za|-26.81|27.82|kkjgdabdhjjj2.-+'&%%',02
Cheras|my|3.11|101.73|mnnnnnnnnnmm846:51346:?<
Tasek Glugor|my|5.48|100.50|nooonnnnmmmn/.255236:<:4
Osorno|cl|-40.57|-73.13|ba^ZXVVWXZ]_&&(*.0/.+*('
Araras|br|-22.36|-47.38|kkkjgfghjjkk:64-,***,137
Tumxuk|cn|39.87|79.06|MT^fkopojdXN''&&())(&%'&
Kushtia|bd|23.90|89.12|gkprqonnnnlh%%&(-031/*%#
Pitalito|co|1.85|-76.05|ddcddcccddcc/15655633454
Baliuag|ph|14.95|120.90|mmoppnmlmmmm'&&'/69;84.)
Hoàn Kiếm|vn|21.03|105.85|bcfjnoponkhd..2013440-*)
Isahaya|jp|32.84|130.04|VX]cgimnkf_Y767228865037
San Juan, Philippines|ph|14.56|121.13|jkmnnmllllkj0-,,26998744
Dayton|us|39.76|-84.19|OQV^ejkkgaWQ20111/.-,-./
Cẩm Phả Mines|vn|21.02|107.30|_bdilnnmljgc--1/13330-++
Petapa|gt|14.50|-90.56|efghgfffeeee,*+-7=;<=:0-
Māler Kotla|in|30.53|75.88|bekrvvqppojd&&&%&'++(%%%
Buguma|ng|4.74|6.86|monmlkjjjklm')-1357784+'
Itaituba|br|-4.28|-55.98|mmmnnooppppn?>B?>84-,./4
Shiqiao|cn|22.95|113.36|_adhlmnnmkgb,-1148551**+
Pyay|mm|18.82|95.22|mpstrnmmnonm###&1<@@:1(%
Rabak|sd|13.18|32.74|oruxwuqpqtsp####'(-.*'##
Tây Ninh|vn|11.31|106.10|nopqponnnmmm('(+245676/+
Tyre|lb|33.27|35.19|[]aehkmnljd^21-(&####(+0
Kutaisi|ge|42.27|42.69|SUYaeijkgcZU101110/..//1
Andīmeshk|ir|32.46|48.35|_cgmu{~}xrhb-+,*&####&*+
Siwān|in|26.22|84.36|eiosuspopolg%%%%&)..+&##
Madrid, Colombia|co|4.73|-74.26|bbbbbaaabaaa-/4575334761
Angono|ph|14.53|121.15|jkmnnmllllkj0-,,26998744
Cartago|co|4.75|-75.91|iihhhhhihhgh015795225985
Shahreẕā|ir|32.01|51.86|VY_ekqssng^W*),+)%%##&))
Hinthada|mm|17.65|95.46|nprsqmllmnon###&3>BA<1(%
Apucarana|br|-23.55|-51.46|kkjiedeghjjk641--,+*-002
Cap-Haïtien|ht|19.76|-72.20|jkllmnnnnmlk.-.-0-22341/
Baturaja|id|-4.13|104.17|mmnnnnnononm4145320./487
Inazawa|jp|35.25|136.78|UVZbfimoke^W655226756326
Rodriguez|ph|14.76|121.20|jkmnnmllllkj0-,,26998744
Kalol|in|23.25|72.50|jmrvxupopspl#####'-,(###
Mīāndoāb|ir|36.97|46.11|PSX_fmppldYS..00.(&%&+,-
São Mateus|br|-18.72|-39.86|mnmlkiiijkkl86:6424326<:
Laghouat|dz|33.80|2.87|Y[aekptsmg_Z**))(&&'*)))
Nevinnomyssk|ru|44.63|41.94|OPU^dikkf^UP101011.--//1
San Mateo|ph|14.70|121.12|jkmnnmllllkj0-,,26998744
Ţahţā|eg|26.77|31.50|ceinrtttroid############
Sibiu|ro|45.80|24.15|NPV[beghc[UO0/11332.../0
Olathe|us|38.88|-94.82|QTZbgknmjcYS+,./0.,-,,,,
El Geneina Fort|sd|13.47|22.46|npsturompqpn###%'*35,&##
Ikirun|ng|7.91|4.67|nppnmkjijlnn&'*.034384(%
Shenglilu|cn|29.35|105.88|VY_fiknoid^X102356103531
San Nicolás de los Arroyos|ar|-33.33|-60.21|mkifb^]acfil,,,,+)))*.,-
Léogâne|ht|18.51|-72.63|jklllnnnmmlk-,-,0-21241/
Adiwerna|id|-6.94|109.13|lmmmnmmmnnnm6543/-)()-56
Cametá|br|-2.24|-49.50|nmnnoooppppoA@BAA<85456=
Al Qurnah|iq|31.02|47.43|_dhnuy}{yrhb*))(&####&()
Abakaliki|ng|6.32|8.11|oqqpnmlklmno%&*/356884(%
Vitória de Santo Antão|br|-8.12|-35.29|lllkjihhikll87;:>??<7224
Warren|us|42.49|-83.01|LNS[chjif^UO20010/.--./1
Cizre|tr|37.33|42.18|WY^dkrwvrjaX0/00,')*(*,.
Bānkura|in|23.23|87.07|hkqttrononlh%&&').22/)%#
İnegol|tr|40.08|29.51|SUX^dhkkgbZU3120.,))*./2
Ebetsu|jp|43.11|141.55|JKOV^cfgd[SL><<6645769=@
Anyama|ci|5.49|-4.05|mnnnmkjijlmm&(,/480//31*
Jiawang|cn|34.43|117.44|QU[dimnmidZS(**-,-20-++*
Singaraja|id|-8.11|115.09|lllllkkkllml9852,+('&(/6
Pātan, India|in|23.85|72.13|jmrvxupopspl#####',+(###
Würzburg|de|49.79|9.95|OQV[adgfbZTP522032310226
Barysaw|by|54.23|28.50|JKPXadfe^WPK531/01200234
Đồng Hới|vn|17.47|106.62|fhjmoononkif')*,269:6/)'
Randfontein|za|-26.18|27.70|jihfcaadgiii1..+'&%%&,03
Pervouralsk|ru|56.91|59.94|BDLU^dfcZRIC311/13232434
Gondā City|in|27.13|81.95|eiotvtpooolg%%%%&*/.+&#%
Madīnat Ḩamad|bh|26.12|50.51|cdhmruvvtpje)()'%#####&(
Ōme|jp|35.78|139.24|TUY_dgklhc]W,.33479683/-
Sinnūris|eg|29.41|30.87|bdhmpstsqnhd&&%#######%%
Votorantim|br|-23.55|-47.44|iihgdccdeggi?;921//.267:
Milagro|ec|-2.13|-79.59|ooooonmmnnno6983-)(&&'(+
Jaú|br|-22.30|-48.56|mmlkighjklll853,+*))+014
Thandwe|mm|18.47|94.37|mnpqpmlkmnom###&0=A@;1)%
Thornton|us|39.87|-104.97|STY]djmlh_XS)*,-.-..+*)*
Valdivia|cl|-39.81|-73.25|edb]YWWXZ]_c&&'*.//.+)('
Olmaliq|uz|40.84|69.60|OQXaflnmhaVP-...-)'&&)+-
Okrika|ng|4.74|7.08|mnnmlkjjjklm').1468995,'
High Wycombe|gb-eng|51.63|-0.75|STWZ^bdda[VT4100/../.233
Carrollton|us|32.95|-96.89|Z]cgkoqrnhb[,+,,-+))++*+
Talisay|ph|10.24|123.85|llmoonmmmmml0-,*,3424543
Gao|ml|16.27|-0.04|mptwyxusuurn####%(--*%##
Dhaulpur|in|26.69|77.88|eiouxwqopplg%%%%%'./)%%#
Tarime|tz|-1.35|34.37|lllkjjjjllkk417:70+.0474
Milton|ca|43.52|-79.88|JKPXafihdZSM1..0/.--.0/1
M'Sila|dz|35.71|4.54|XY^bgnqqlf^Y--,,+'&'**--
Narita|jp|35.78|140.32|VWZ_dgjlid^X./5347737510
Franceville|ga|-1.63|13.58|llmmljjjkkkk01442(''.573
Puqi|cn|29.72|113.88|UX]dilooke^W103421/-,.//
Tondabayashichō|jp|34.50|135.60|UVYafimoke^W788326756326
Sandachō|jp|34.88|135.23|UUYafimnje^W787326646336
Gondiā|in|21.46|80.19|jnrvxtnmnomj%%&%%-54-'%%
Dunedin|nz|-45.87|170.50|__^[YVVWXZ]^102021321333
Kislovodsk|ru|43.91|42.72|JJOW^cffaXQK113143/-.//1
Kyauktan|mm|16.64|96.33|oqrspmllmnon##%'5@BB=1'%
Schaerbeek|be|50.87|4.38|RTW[adffb[VS743121332667
Hoofddorp|nl|52.30|4.69|RSVZ_bdeaZVS713/00222667
Machiques|ve|10.06|-72.55|gghhghhhgggg&&(,.,,-/1/*
Palakkad|in|10.77|76.65|moqrpmllmmml#%%()140-/*&
Silifke|tr|36.38|33.93|XY^chloomhaY0-,+*(()))+/
Charleston|us|32.78|-79.93|[^bfilnmkgb]-,-,,012/++-
Langley|ca|49.10|-122.66|QSUX]addaYTQ74730/++.588
Midland|us|32.00|-102.08|[_einqrqmhb]((''*))**('(
Fujinomiya|jp|35.22|138.62|STX^cfikgb[V/043379674//
Mingala Tangnyunt|mm|16.79|96.17|oqrspmllmnon##%'5@BB=1'%
Bragança|br|-1.05|-46.77|mlkmmnnnoooo@?BA@73/035:
Kingston, Canada|ca|44.23|-76.48|JKPXaeihcZTM300100.-/212
Wugang|cn|26.73|110.63|TV[cgjnmid^W32656400-//0
Gloucester, England|gb-eng|51.87|-2.24|TTWZ^bdda[VT52100//00345
Kabal|pk|34.79|72.28|YZ_glqommic[*,/0--/1-)((
Waco|us|31.55|-97.15|[^chkorrnib]++,+,+()+**+
Zama|jp|35.49|139.39|UVY_dgjlhc^X./433785740.
Manokwari|id|-0.86|134.06|mmmmmmmmmmnm668742320237
Valinhos|br|-22.97|-47.00|jjiheeefhiij<86/.,,+.459
Dimitrovgrad|ru|54.21|49.62|EELWcfhf_ULF832//0///447
Zhalantun|cn|48.01|122.74|?EMWbghfaUI@''(),132.)()
Bettiah|in|26.80|84.50|fiostspppolg%%%%'*.-*&##
Maijdi|bd|22.87|91.10|gjmnnmmmmmkh#%'*/3762,&#
São Félix do Xingu|br|-6.64|-51.99|llmmnnopponm==?=<3/-./27
San Pedro Garza García|mx|25.66|-100.40|cfhloqqqmjec''('()(),)('
Sapucaia do Sul|br|-29.82|-51.15|lljgdbacdfik965245536645
Kombolcha|et|11.08|39.74|fghijkihhgff''(*-.-/-*'&
Muricay|ph|7.83|123.48|mmnoonmmnnnm0--+05433432
Sterling Heights|us|42.58|-83.03|LMSZchjie]UN20010/--.//1
Surat Thani|th|9.14|99.33|mopqpooonnml,')-56798961
Fürth|de|49.48|10.99|OPV[aeffaZSO633142320337
Ferrara|it|44.84|11.62|SV[afjllgaYS.,./0.,--00/
Quận Đức Thịnh|vn|10.31|105.74|mnopponnmmmm*(),2455771.
Isidro Casanova|ar|-34.70|-58.59|ljiea][_bdgk,,,-+*+*+.,,
Ōmuta|jp|33.03|130.45|UWZafilnje_X766217765037
Villa Mercedes|cl|-37.40|-71.98|ihe_ZWVX[_cg'(()+,++*)'(
Fuji, China|cn|29.15|105.37|VY_fiknnhc^W001246204520
Palwal|in|28.14|77.33|cgmsvuqopoke%%%%&(--(%%%
Bielany|pl|52.29|20.94|LMT[beggaYRM422/002/0213
Dawukou|cn|39.04|106.40|INU^ejkid[RK%&&')*-,,(&%
Bulaon|ph|15.08|120.66|mmoqponmmnnm'&')06:=93-)
Garut|id|-7.25|107.92|kkllkkkkkllk767631.,-188
Ajdabiya|ly|30.76|20.23|_adilpopokfa+)'%%####%'+
Abiko|jp|35.87|140.02|VWZ_dgjlid^X./5347737510
Kadoma|jp|34.74|135.57|UVYafimoke^W788326756326
Majie|cn|25.03|102.64|Z^bdffeedb^Z+()+/4762/**
Bhakkar|pk|31.63|71.06|cejpvxusspje'(*+))+*(&&&
Kāshmar|ir|35.24|58.47|UW^elqrqng^W,-0-+&%#%')*
Jijel|dz|36.82|5.76|YZ]aejmnjf_Z0///-(&',-00
Martapura|id|-3.41|114.86|llmmnmmnnonl6452/.+++-17
Villeurbanne|fr|45.77|4.88|RTY]bfiid^VS30123/./0243
Hải Châu|vn|15.92|108.13|fhjlnonomljg)(),278;73,)
Limbe|cm|4.02|9.21|klkkjigghijj(+369;;@=<1)
Rānīganj|in|23.62|87.13|hkqttrooonlh%%&&).32/(%#
Hepo|cn|23.43|115.83|_acgjlmmljfb*,./2733.(()
Iranshahr|ir|27.20|60.68|cfkqwzzyvrke('(%%%%%##%&
Soubré|ci|5.78|-6.59|noonmkjjklll&(,.4627540)
Onomichi|jp|34.42|133.20|UVYaehmnje^X454005414004
Denton|us|33.21|-97.13|Y]bfkorrmhaZ+*++-+))++*+
Etah|in|27.56|78.66|dhntwvqopplf%%%%&(-.)%##
Pīlibhīt|in|28.63|79.80|cgmsusooonje&&&%&*..*&##
Shangzhi|cn|45.21|128.00|@ENYbgihcXLB*)*,0233/,++
Lashio|mm|22.94|97.75|fjmnmlkklkif%%&*248;4/)%
Novomoskovsk|ru|54.01|38.29|GHMXbegf^UMI6321011/1338
Matsubara|jp|34.57|135.55|UVYafimoke^W788326756326
Abengourou|ci|6.73|-3.50|oqppomkklmnn')-0352147.(
Al Bāb|sy|36.37|37.52|WY_flqutqjaY1/.,)'(*(*+/
Shuangcheng|cn|45.38|126.31|AFOZdhjidYLC))*+.121-+**
Exeter|gb-eng|50.72|-3.53|TTVX[_bb_ZWT842100012688
Ho|gh|6.60|0.47|pqqpnmkklmoo*,01365388/)
Narowal|pk|32.10|74.87|adipuuqppnic(()))+/0+&%&
Lào Cai|vn|22.49|103.97|_cfiklllkhea,+-036::40+*
Al Ajaylat|ly|32.76|12.38|_adgjmopnkfa*('%&###%&(*
Udon Thani|th|17.42|102.79|lnprponnnnml&'),45796-&%
Baḥarkah|iq|36.32|44.04|VY_elrvvqjaX/...*%%%%)+-
Bayan Lepas|my|5.30|100.26|nooonnnnmmmn/.255236:<:4
Rajapalayam|in|9.45|77.55|mnpponmmmmml%&%(()*)*-,(
Zipaquirá|co|5.02|-74.00|fffffffffeef/05783225883
Jīroft|ir|28.68|57.74|]aejpttsple_*))(&##%##&'
Cedar Rapids|us|42.01|-91.64|JMT]dikjf^TM-,.010..----
Dongyang|cn|29.27|120.23|UX]dhkonje_X437556130012
Nantou|cn|22.72|113.29|_adhlmnnmkgb,-1148551**+
Botad|in|22.17|71.67|knruwtpoprpl#####(,*)%##
Nablus|ps|32.22|35.25|[^bfjmnomke_//+'%####').
New Haven|us|41.31|-72.93|OPT[bgjjf_XR/.0///-.--.1
Arcahaie|ht|18.77|-72.51|jklllnnnmmlk-,-,0-21241/
Jiazi|cn|22.88|116.07|abdgjlmmljgc)+,.0532-('(
Foumban|cm|5.73|10.90|klkkihggghij%&.489;==:+%
Roseville|us|38.75|-121.29|Y[_chmqpng_X-,,)'&##%'*-
Quilpué|cl|-33.05|-71.44|fed_[ZYZ]_ce&((''(''''&&
Rawson|ar|-31.58|-68.54|ljhc]ZY]aeik***('&&&''('
Sīdī Ḥusayn|tn|36.76|10.12|]^adhmpplhc^0...*'%&*,./
Kati|ml|12.74|-8.07|oruutqnlnppo##%'*0563*##
Seri Kembangan|my|3.03|101.72|mnnnnnnnnnmm846:51346:?<
Colchester|gb-eng|51.89|0.90|TTWZ^beeb[WT410/.....133
Umeå|se|63.83|20.26|IILRW]b_YSNK7310/1021346
Din Daeng|th|13.79|100.57|nopqppoonnon&&'+234783)%
Chaman|pk|30.92|66.45|Y[cjptuspjc[))))&#%##%&&
Sennar|sd|13.57|33.57|psvxxvrprtsq####()-/*'##
Masaya|ni|11.97|-86.10|lmooommmllll*()+5:78<9/,
Visalia|us|36.33|-119.29|Z^cfkpsroiaY***'&###%&(*
Nankana Sahib|pk|31.45|73.71|bekqvvsrqpjd()***+..+'&'
Caála|ao|-12.85|15.56|ggfghggijigf424.&###'065
Sonārgaon|bd|23.65|90.62|hkoponnnnnli%&',03430+%#
Dongxing|cn|21.55|107.97|^_chkmmmlifb.-1/14440-+-
Tottenham|gb-eng|51.60|-0.07|STWZ^beda[VT4100/../.243
Aley|lb|33.81|35.60|VW[afjlljf^X31-*(%###)+1
San Martin|pe|-5.19|-80.67|oopnljiijjkm(*)(&%%##%%&
Tychy|pl|50.14|18.97|MOT[adffaYSN433122311225
Cambridge, Canada|ca|43.36|-80.31|JKPXafihd[SM30010..-/112
Mardin|tr|37.31|40.74|UW]cjqutph^W0/0/,)+,**+/
Pingxiang, China|cn|22.10|106.76|^adimnnnmjfb.-1015540-+,
Zwolle|nl|52.51|6.09|RRVZ_beeaZVR834012434669
Baidoa|so|3.11|43.65|opqpnmlmnnnn%%&+*)+&'))'
Sầm Sơn|vn|19.73|105.90|efiloooonljg+-0/34673.*(
Santo António|cn|22.20|113.54|_adgkmmmljfb)+-.28651)((
Lugazi|ug|0.37|32.94|klkjjjijjkkk106;91.14984
Salford|gb-eng|53.49|-2.29|SSVY]abb_ZVS732111222577
Mandi Bahauddin|pk|32.59|73.49|adiotvrpqoic*+-.-.23.('(
Tokat|tr|40.31|36.55|NPU[bfijf_WP11223/()*-.0
Ô Môn|vn|10.11|105.62|mnopponnmmmm*(),2455771.
Gapan|ph|15.31|120.95|mmoqponmmnnm'&')06:=93-)
Deoria|in|26.50|83.78|eiotuspopolg%%%%&*./+&##
Bayambang|ph|15.81|120.46|llnoomlklmml%%&*36;>:2*'
Mianwali|pk|32.58|71.53|adhotwsqqoid)*-.++./,(''
Bat Yam|il|32.02|34.75|^_cgjlnnmkfb0/*&%####').
Coral Springs|us|26.27|-80.27|ghijlnoonlig,+*+.44651-+
Sherbrooke|ca|45.40|-71.90|GINV_egfbXQJ40111120/224
Al Bayḑā’|ly|32.76|21.76|ZZ^cfjkkjfb]10+(&###%',0
Sabará|br|-19.89|-43.81|kkjiggghjjij=77/+(()+4;>
Acilia-Castel Fusano-Ostia Antica|it|41.76|12.33|YZ]aeilmie_Z1/02-+()-032
Thousand Oaks|us|34.17|-118.84|__acehkkjgc^***'%###%&')
Columbia, MO|us|38.95|-92.33|PSYafkmmibYR--/02-,-,.--
Colatina|br|-19.54|-40.63|mnmljihijkkl96842/1016<;
Győr|hu|47.68|17.64|ORX_dhjjd]UP/..././-../0
Copiapó|cl|-27.37|-70.33|eeca^[[]_abd'(&%#%%#%##&
Kokubunji|jp|35.70|139.48|TUY_dgklhc]W,.33479683/-
Quibdó|co|5.69|-76.66|llmmmmmmmmll9689><<==<==
Guelmim|ma|28.99|-10.06|abdefhjjiheb'''&&&%%%&&'
Charallave|ve|10.24|-66.86|jklllkkkllkk+***/897322.
Shahr-e Kord|ir|32.33|50.86|SU[bioqqleZT,+.-*%%##'**
Malambo|co|10.86|-74.77|nnooooooonnn###'--+/13-&
Tatuí|br|-23.36|-47.86|kkkifffghijk<9700-.,0458
Iwakuni|jp|34.16|132.22|TUY_dgklid]W876116635137
Leiyang|cn|26.40|112.86|UX]dilpoke_X438664/0/.02
Białołeka|pl|52.32|20.97|LMT[beggaYRM422/002/0213
Cadiz|ph|10.95|123.29|klmnnmmmmmll0-,*.6866754
Carnot|cf|4.94|15.88|nonmlkjjjklm&(,/311467-'
Zacatecas|mx|22.77|-102.58|cegikjhhggec&%%%',//.)&&
Elizabeth|us|40.66|-74.21|PQV^dilkgaXS/.0///..--.0
Daur|pk|26.46|68.32|gjpvzzwuutnh#####%&&%###
Bingöl|tr|38.88|40.49|OQV]dkppkcXQ00122*')(,-0
Sātkhira|bd|22.71|89.07|hkoqqonnnnli%%&(,1430*&#
Parung|id|-6.42|106.73|mmnooooooonn434520-+,166
Palo Negro|ve|10.17|-67.54|lmnmlkkkllll'&'*/557431*
Stamford|us|41.05|-73.54|OQU]dikjf_WQ0.0/00..--.1
Idlib|sy|35.93|36.63|WY^ejnqqniaY20/-)&''(+,1
Moanda|cd|-5.93|12.37|mmnmlihhjkll)*+,'##'&+,+
Sīnah|iq|36.81|43.04|VX^dkrvvqi_X1///*&&&&*+-
Ōsaki|jp|38.59|140.97|NNRYadhje^WP>;;66699779@
Magelang|id|-7.47|110.22|lllllllllmml7753/-)))-47
Concord|us|37.98|-122.03|Z]^_bdeffd_Z-..*(%##%'+.
Leiria|pt|39.74|-8.81|[]_bdhkkie_[31220*')-332
Puno|pe|-15.84|-70.02|[[[[[ZZZ[]][281*&%&&(*)0
Kamyshin|ru|50.09|45.41|GHNZdiljcXOI30/,--,*,./3
Shuanglonghu|cn|29.72|106.61|VY_ehkooic]W0/13550/2541
Nimach|in|24.46|74.87|gjptvsnlnpli####%)./*%%#
Kafr ad Dawwār|eg|31.13|30.13|abdgjmnnmkgc-,(%#####&(,
Águas Claras|br|-15.84|-48.03|jjjjiiiklljj><<0(&%(*3;>
Novocheboksarsk|ru|56.11|47.48|DFLVaege]TKF:43001111659
Besançon|fr|47.25|6.02|PRV[_dgfb[UQ523343121446
Thành phố Sông Công|vn|21.48|105.84|bcfjnoponkhd..2013440-*)
Rosario, Philippines|ph|13.63|121.22|kkmnnnmmmmlk3/,,13656758
Khardah|in|22.72|88.38|hlprrqononli%&&'*0430*%#
Sakakah|sa|29.97|40.21|]aelqtwwune_%%%######%%%
Khenifra|ma|32.93|-5.66|Z[_bfkppkf_Z*+++*''()++*
Al Manāqil|sd|14.25|32.99|oqtwxvsqsuso####&'+,(&##
Rustavi|ge|41.56|44.98|QRX_ejllhaXR,,.020-,,-,,
Manzanillo, Cuba|cu|20.34|-77.12|klmmnnoonnll)(*+100032-*
Yavatmāl|in|20.39|78.13|lotwysnmnonl%%%%%,1/,'%#
Hālīsahar|in|22.93|88.42|hlprrqononli%&&'*0430*%#
Serpukhov|ru|54.92|37.42|GINXaege^UNJ732012201339
Rionegro|co|6.16|-75.37|effffffffefe0147;536::83
Shache|cn|38.42|77.24|MS]ejmomicWN%&%%&'&&&%%%
Khanna|in|30.71|76.22|bekquuqopnid&&&%&(-,)%%%
Koidu|sl|8.64|-10.97|moponlkjklll%&).47<><:-&
Norman|us|35.22|-97.44|VY_eimppkf^X**+,.-++++*+
Mosquera|co|4.71|-74.23|bbbbbaaabaaa-/4575334761
Bento Gonçalves|br|-29.17|-51.52|kkjgcaacdfik965245535645
Buôn Hồ|vn|12.95|108.30|ghjlllkkkjih*(),478;96/,
Chũ|vn|21.37|106.57|abeimnonmkgc-.1/13440,*+
Västerås|se|59.62|16.55|LLPV]adc]UPM42///0220245
Seto|jp|35.23|137.10|TUYaehlmjd]V535336856316
Titāgarh|in|22.74|88.37|hlprrqononli%&&'*0430*%#
Newcastle under Lyme|gb-eng|53.00|-2.23|SSVY]acc_ZVS531100000456
Opole|pl|50.67|17.93|MOS[aegfaYSM211/11310213
Worcester, South Africa|za|-33.65|19.45|jjifb^^^adfh'((+....,+*(
Elbląg|pl|54.15|19.41|MNSY_cfe_XSN633//0212436
Gaojing|cn|31.32|121.48|TVZbfinmjd^V102224010000
Sirajganj|bd|24.46|89.71|gjoqpnnnnmkh%%&*.131/*%#
Jequié|br|-13.86|-40.09|lllkihggikkl559676973163
Płock|pl|52.55|19.71|KMS[beggaYRL533000201324
Siguatepeque|hn|14.60|-87.83|hjlmmlklkjii0+**17688830
Wałbrzych|pl|50.77|16.28|MOSZ_cee_XRN211/21410113
Yevlakh|az|40.62|47.15|UVZdhmpokd[V()**+)''())(
Al Manzalah|eg|31.16|31.94|aacfjmnnmjfc,*(&%####&'*
Wau|ss|7.70|27.99|rtutrpnnoqrr##'*/144:.&#
Songnan|cn|31.35|121.48|TVZbfinmjd^V102224010000
Athens, GA|us|33.96|-83.38|Y[afjmnnkf_Z/-.--./.,*,/
Amaigbo|ng|5.79|7.84|oppomlkkllnn&'+/357884)&
Lafia|ng|8.49|8.52|prsqnmkklmop##%)-/122,##
Jiangyou|cn|31.77|104.72|UX]dhjkkgb[V,+/1343144.*
Cikampek|id|-6.42|107.46|mmnnnnnooonm534510,*+067
Tengyue|cn|24.99|98.51|^adfggfggeb_&'),18<;5/(&
Shajing|cn|22.75|113.82|abdhkmnnmkgb+-0038551*)*
Jinfeng|cn|28.24|116.60|VY^eilpolgaY116544//++./
Sancti Spíritus|cu|21.93|-79.44|kklmnnoonmlk*(**/20232-+
Mataró|es|41.54|2.44|WXZ]bfiifa[X0./00-+,.0//
Barretos|br|-20.56|-48.57|mmmljijlnnml631)('&&'-/2
Kent|us|47.38|-122.23|TVX[adggd]VT6352.,(),156
Pakokku|mm|21.33|95.08|knrtrnooonlj##%'/2585/(%
Murom|ru|55.57|42.02|FGMWbege^TLH831002101347
Daska|pk|32.32|74.35|adipuvrppoic)*++*-11,'&'
Sertãozinho|br|-21.14|-47.99|llkkhhhjlllk842+)(''(.14
Hāthras|in|27.60|78.05|dgntwvqopokf%%%%&(-.)%##
Pulong Santa Cruz|ph|14.27|121.08|klnoonmmmmlk0.++04777746
Klaten|id|-7.71|110.61|mmmnmmmnnnnm7742-+''(+26
Khasavyurt|ru|43.25|46.59|OPU]djllg^VQ...,--+++--.
Neftekamsk|ru|56.09|54.26|CELVaege]SJE622.02111557
Simi Valley|us|34.27|-118.78|__acehkkjgc^***'%###%&')
Bayawan|ph|9.36|122.80|klmnnmmmmmml0,+*.4543542
Shakargarh|pk|32.26|75.16|_chottqppnhb''('()./*%%&
Jorhat|in|26.76|94.20|fgkkmnnnmlif&')-/352/*&%
La Victoria|ve|10.23|-67.33|iijjjihiiiii*)),/576432-
Pakpattan|pk|30.34|73.39|cflrwxtssqke&'(('(+*(&%&
Jingzhi|cn|36.31|119.39|ORX_fjllhbXQ())+,.22-,,*
Danshui, China|cn|22.80|114.47|abdhkmnnmjgc*,//37551*))
Solihull|gb-eng|52.41|-1.78|STVZ^bdcaZVS52110//0/344
East Los Angeles|us|34.02|-118.17|^^aceimmkgb]***'%###%&')
Lalitpur|in|24.69|78.42|fjouxuomnolg%%%#%)10*%%#
Jombang|id|-7.55|112.23|nnnnnmmnnoon7640++'&&(,4
Maxixe|mz|-23.86|35.35|mmmkihghijkl221/-.-***-.
Nakhon Ratchasima|th|14.97|102.10|mpqrqpoonmlk%&*,323671(%
Chinandega|ni|12.63|-87.13|pqqrpooonnno&%')4;47=9+(
Al Jadīd|ly|27.05|14.40|achoruuusnhb############
Lambaré|py|-25.35|-57.61|ponkfeehjlmo,****)('*,,+
Iizuka|jp|33.64|130.69|UWZafhlmje^X977216755159
Hua Hin|th|12.57|99.96|lmnoonnnmmml&&()267775+&
San Carlos del Zulia|ve|9.00|-71.93|oooooopppooo''(-0---.0/*
Rafaḩ|ps|31.30|34.24|abdilnopnlgc+,(%#####&')
Ampang|my|3.15|101.77|mnnnnnnnnnmm846:51346:?<
Guntakal|in|15.17|77.36|mqtvvqononml###&'())+*&%
Ālā'ĕr|cn|40.54|81.27|MS]fknonjcWM&&%&')**'&''
Santa Clara, CA|us|37.35|-121.96|Z[^adgiiie^Z---*(%#%%'+.
Pithampur|in|22.60|75.70|ilquwrmkmolj####%+10,&%#
Paseh|id|-7.07|107.79|kkllkkkkkllk767631.,-188
Mothīhāri|in|26.65|84.92|fiostspppolg%%%%'*.-*&##
Koganei|jp|35.70|139.51|VWZafhlnjd^X-.434785850/
Nossa Senhora de Fátima|cn|22.21|113.55|_adgkmmmljfb)+-.28651)((
Topeka|us|39.05|-95.68|PSZaglnmibYR*+-.0.--,+++
Orléans|ca|45.46|-75.50|GINWafihcZRJ1///00/-/112
Paek'ak|kp|39.46|125.61|JNT^eiklgaUL))),.042,,,*
Huicheng|cn|23.04|116.29|_acgjlmmljfb*,-.1522-(()
Puerto Ayacucho|ve|5.66|-67.58|rrrqonnnoopp''+29>?;850*
Gashua|ng|12.87|11.04|lotwwuqprtqm####'*/0+%##
Les Cayes|ht|18.19|-73.75|jjkklmmmmlkk,+,,0-1023/-
Salerno|it|40.68|14.79|WWZ^dhkkgb[X3012.,))-.22
Savannakhet|la|16.57|104.76|lnpqponmnmlk%'),469;5-&%
Munūf|eg|30.47|30.93|bcfknqqqpmhc((&%#####%%'
Watford|gb-eng|51.66|-0.40|STWZ^beda[VT4100/../.243
Guará|br|-15.81|-47.97|ijiihhhjlkii=;;0(&%(*2:=
Giresun|tr|40.92|38.39|QRUZ_ehie_XS223340*+-//1
Xiazhen|cn|34.80|117.11|QU[cimnmicZS(*),,-20,++)
Chaeryŏng-ni|kp|38.74|125.23|KNU]dhjkgaVN()),-/41,+,*
Kastamonu|tr|41.38|33.78|MPUZaehhd]UO201121***-.1
Kanhangad|in|12.31|75.11|nnopoljjkmmn###')<?:1.(%
‘Ajlūn|jo|32.33|35.75|[]bgkoppoke^/.+'%####')-
Derince|tr|40.76|29.81|TVX^dhjjfb[V5320.,)*+003
Sukawati|id|-8.49|115.05|lllllkkkllml9852,+('&(/6
Jagdalpur|in|19.08|82.02|jmqstpkkllkj%%%((.450)%#
Kuopio|fi|62.89|27.68|GGLS[adbZRMI<8411333269=
Bang Sue|th|13.81|100.53|nopqppoonnon&&'+234783)%
Mailsi|pk|29.80|72.17|dgmswxutsqkf&'(('(*('%%%
Los Ángeles, Chile|cl|-37.47|-72.35|kifb[YXZ^beh&''(+,++)(''
Haimen|cn|23.19|116.61|_acgjlmmljfb*,-.1411-(()
Karabük|tr|41.20|32.63|PRW]cfijf_WQ20010/***-.1
Ntuzuma|za|-29.74|30.95|ijihfedeffgi421-)'').456
Tsuruoka|jp|38.72|139.82|OPTZbfikgaXR@==6658779<A
Saint Peters|gb-eng|51.37|1.42|TTWZ]bdda[WU420/../..243
Barbacena|br|-21.23|-43.77|ijigeedfghgi<660-***-5:<
Uruma|jp|26.38|127.86|bbdfilnnmjgd:886887:::8:
Debre Tabor|et|11.85|38.02|fghhgfcbddee'()+.003/+''
Sakiet ed Daier|tn|34.79|10.81|^_behmppmid_)((''%%%'(((
Nzega|tz|-4.22|33.18|kkkjkkjlmmlj7253,%&&&+37
Abilene|us|32.45|-99.73|Z^dhloqqmhb[*)*),+)***))
Ban Samae Dam|th|13.59|100.39|noprqpooonnm%&'*124573)%
Shahecheng|cn|36.94|114.51|PT[djonmicYR&('**+00,*)'
Kumbo|cm|6.20|10.67|ijijgfeeefgh%&.48:<=<9)%
Ottawa South|ca|45.39|-75.69|GINWafihcZRJ1///00/-/112
Willemstad|cw|12.12|-68.89|kllmmnmnonml2,,''+,+*.43
Bălţi|md|47.76|27.93|MOU^eikke[UO.-.-/0/+-,,-
Dokri|pk|27.37|68.10|fiov{{xvusng%%%%#%&&%###
Az Zulfī|sa|26.30|44.82|adhouxzywqhc'&''%#####%&
Sultan Kudarat|ph|7.23|124.26|mnooonmmnnnn0--,15543421
Jagādhri|in|30.17|77.30|bekquspoonid&&&%&)..)%%%
Huixquilucan|mx|19.36|-99.35|bdfggeddcccb&%&*/5::7/(&
Arapongas|br|-23.42|-51.42|klkjfefhjkkl530+++))+//1
Semnan|ir|35.58|53.39|PSYagnpokcXR++--,'&%%()*
León, Spain|es|42.60|-5.57|RTWY^ehgd]VS30022/.,/323
San Francisco de Macorís|do|19.29|-70.25|kklmnonoonlk2/..0/334432
Yushu, China|cn|44.83|126.54|AFOZchjidYMD))*+/131.,**
Yuanlin|tw|23.96|120.58|_acfhjjjjheb555567573235
Santa Tecla|sv|13.68|-89.28|nnponlmmkllm('),6?=>@;+(
Sorriso|br|-12.55|-55.71|nnnonooqprnn:882-*'')/36
Ciudad Valles|mx|22.00|-99.01|hjmpqqopnlig(((().0.3.*(
Ouahigouya|bf|13.58|-2.42|nquwwtpopsso###%(,/2-(##
Poblacion|ph|14.38|121.03|klnoonmmmmlk0.++04777746
Kashihara-shi|jp|34.51|135.79|UVYafimoke^W788326756326
Ashmūn|eg|30.30|30.98|bcfknqqqpmhc((&%#####%%'
Ağrı|tr|39.71|43.04|HJNV]dije[RK./135/+**--/
Leeuwarden|nl|53.20|5.81|RRUY^add_ZVS923/11444779
Bến Tre|vn|10.24|106.38|mnoppnnnnmnm*(),2456772.
Monza|it|45.58|9.27|RSX]cgiid]VR/./141010220
New Mirpur City|pk|33.15|73.75|_bgmrtqoomhb*+-.-.33.('(
Chía|co|4.86|-74.06|bbbbbaaabaaa-/4575334761
Olanchito|hn|15.48|-86.57|hiklmlklljih3-,+06787963
Targówek|pl|52.29|21.05|KMS[bfhgaYSM421/002/0213
Lecheng|cn|25.13|113.35|WY^dhknmjfaZ21756723/,.0
Nancun|cn|36.53|120.13|NQV^ehkkgaWP()(+,-21,++*
Marand|ir|38.43|45.77|MPV^djnnjbWP,,/00)'&&++,
As Sinbillāwayn|eg|30.88|31.46|abeimpppolgc*)&%#####%&(
Crawley|gb-eng|51.11|-0.18|TTWZ^beda[WT41/0/..//233
Rudnyy|kz|52.97|63.11|BDKYdijibWKD.-,,--.-,.-/
Magangué|co|9.24|-74.75|pqqpoooonnno%%'+/--./0.)
Itaguaí|br|-22.85|-43.78|mnlkhhhhijjl9341/-,,/479
Bemowo|pl|52.25|20.91|LMT[beggaYRM422/002/0213
Metz|fr|49.12|6.17|QSW]beggb[UQ633131110446
Jiupu|cn|41.07|122.95|HLT]eikkf^SJ''(*-/10+,*(
Dārjiling|in|27.03|88.27|XZ_bcddddc_[%%&)/3750'%#
Salvaleón de Higüey|do|18.62|-68.71|klmmnoooonml51//01544455
Thaton|mm|16.92|97.37|mopqnkkjkmon%#%(5?AA<2(%
Kurichchi|in|10.96|76.97|moqrpmllmmml#%%()140-/*&
Lumajang|id|-8.13|113.22|mmmnmmmnnonn763/**'%%&)3
Ise|jp|34.48|136.70|VWZaehkmje_X234237747401
Hagonoy|ph|14.83|120.73|mmoppnmlmmmm'&&'/69;84.)
Samandağ|tr|36.08|35.98|XY^cgjlmkhaY20/-*''(),,1
Caraguatatuba|br|-23.62|-45.41|jjjifedefghi8450//.-0347
Birigui|br|-21.29|-50.34|nnmljijlmnnm641+)('').03
Pinsk|by|52.12|26.07|KLRZbeggaXQL22/-001///12
Telde|ic|27.99|-15.42|bbcdegiihgec''&&%###%''(
Indramayu|id|-6.33|108.32|lmmnnnnooonm54440/+**/67
Relizane|dz|35.74|0.56|[^beiossnic^,,++*&%&(*,+
Bordj el Kiffan|dz|36.75|3.19|]]acgknokgb^//.-,&%&*+/.
Manas|kg|40.94|72.99|OR[djnpojcXP*+,+,*(&&()*
Kirishima|jp|31.74|130.76|WX]bfhlmjf_Y448339997124
Orizaba|mx|18.85|-97.10|cegihfefedcc('(+03445/*'
Luoyang, China|cn|23.16|114.27|_adhkmnnmjfb+-1148550*)*
Toba Tek Singh|pk|30.97|72.48|cfkqvxusspje'()*(*,+)&%&
Honmachi|jp|32.50|130.60|VW[bgilnje_X657228976035
Wolfsburg|de|52.42|10.78|PRU[_dffaZTP422022431225
Umuarama|br|-23.77|-53.33|kkjieddghikk21.,,+**,/.0
Niihama|jp|33.96|133.31|STX^cfijgb[U555227756114
Jiaohe|cn|43.72|127.33|AGOYbgihcYMD*)+,1243.-,+
Igarassu|br|-7.83|-34.91|mmmllkjjklmm87;:>??<7214
Dos Hermanas|es|37.28|-5.92|]_ceinrrmhb^10//+'%&*/01
Tabuk, Philippines|ph|17.41|121.44|hijllkjjjjih+*+-447;840/
Dam Dam|in|22.63|88.42|hlprrqononli%&&'*0430*%#
Hoima|ug|1.43|31.35|lmlkjjjjjjkk/.487//03751
Wuda|cn|39.50|106.71|JOWafkmke]SL%%&&(*-,+(&%
Az Zubayr|iq|30.39|47.70|adinvz{{yrhc*()(%####%()
Beppu|jp|33.28|131.50|STX_dgjkhc[U767228876026
Hardoī|in|27.39|80.13|dhntwupoookf%%%%&(..*%#%
Behbahān|ir|30.60|50.24|]_ekqvwwtne_,*,*&####&)+
Itatiba|br|-23.01|-46.84|iiiheddefhhi?:90/..-/57;
Huangzhou|cn|30.45|114.80|UX]eilpokf^W0/3211/-,-/.
Puruliya|in|23.33|86.36|gjpturnmnmkg%&&&(/33/(%#
Ubon Ratchathani|th|15.24|104.85|nprrqonnnnnm%%(+35897/(%
Virginia|za|-28.10|26.87|mljgdaadhjkl0.-+(&%%',-/
Brits|za|-25.63|27.78|llkhfccfjkkl/-,)&%%%&+.0
Recklinghausen|de|51.61|7.20|QRV[acfeb[UR733123423448
Zhoucun|cn|36.82|117.82|OSYcilmlhbXQ'((**-21,**(
Cherkessk|ru|44.22|42.05|NOT[bgiid]TO112121/-.//1
Haveli Lakha|pk|30.45|73.69|cflrwwtsrpke&&'''(+*(%%%
Al Maḩmūdīyah|iq|33.06|44.37|^bgmty{{wpf_*)((%####%')
Amherst|us|42.98|-78.80|LMRYafhhd[TO74221/.-/125
Tekirdağ|tr|40.98|27.51|TVX^dikkgb[W421/-+()*./2
Shahr-e Ṣadrā|ir|29.80|52.50|X[agnsutpjbZ,+,*&####&)*
Victorville|us|34.54|-117.29|[^bejpttoib[))('%#%%%&&(
Burton upon Trent|gb-eng|52.81|-1.64|SSVY^adc_ZVS531100000355
Calumpit|ph|14.92|120.77|mmoppnmlmmmm'&&'/69;84.)
Lat Phrao|th|13.80|100.61|nopqppoonnon&&'+234783)%
Göttingen|de|51.53|9.93|PQUZ_ceeaYSP523022431326
Titiwangsa|my|3.18|101.70|mnnnnnnnnnmm846:51346:?<
Phasi Charoen|th|13.71|100.44|noprqpooonnm%&'*124573)%
Zābol|ir|31.03|61.49|]bhotyyxtnfa('''%#####%&
Kaya|bf|13.09|-1.08|nruwvspnpsso###&(,/2,(##
Xiangcheng|cn|25.47|100.56|]_ceggggfca](')+07<:50*(
Dharmavaram|in|14.41|77.72|lpsutpnmnmlk##%&((**++'%
Ādīgrat|et|14.28|39.46|ghiijjgfggff&'')++,.+(&&
Kotamobagu|id|0.74|124.31|jjjikjjjjjjj:642352/.148
Carora|ve|10.17|-70.08|lmlmmnnnnmll'&')**+*,..*
Vallejo|us|38.10|-122.26|Z]_behjjjf_Z...+(&##%(,/
Bhadreswar|in|22.82|88.34|hlprrqononli%&&'*0430*%#
Dorūd|ir|33.49|49.06|PSY_gnqqldYR.-0/+%%##(+,
San Pedro de la Paz|cl|-36.84|-73.10|eec_[YYZ[^bd&&&(+,++)(&&
Nagaon|in|26.35|92.67|fhllmnnnnmjf%&(,./1/-(%%
Lahti|fi|60.98|25.66|IINU]bec[TNK8421/1122569
Vejalpur|in|22.69|73.56|jmrvwtomoqol#####)0.*%##
Longshui|cn|29.57|105.76|UX^ehjnnhc]W0/1255103520
Siracusa|it|37.08|15.29|]]_bfknnkgb^.,++)&%&)+..
Mubende|ug|0.56|31.39|kkjjiiiiiijj10598/.13873
Stara Zagora|bg|42.43|25.64|QTY_fkmmhbYS-,,,--*))*+-
Ondjiva|ao|-17.07|15.73|nmlmkijlpqpn-0-(#####&)-
Alberton|za|-26.27|28.12|iihfdaadghhi1..*&&%%&,02
Chikmagalūr|in|13.32|75.77|jlnomhgghiii##%**163/-(%
Ekibastuz|kz|51.72|75.32|ABJXchigaVJC-,,+,,.,+--.
Algeciras|es|36.13|-5.45|]^abeikkhea^/.--*&%%)-./
Lafayette|us|30.22|-92.02|^adhlnoomid_.,,++.//-+,-
Lianhe|cn|47.13|129.27|=DLWafigaVI>+)+,13330,+,
Chico|us|39.73|-121.84|X[^chmppmg^X...+)'%%%(,/
Bhadrak|in|21.05|86.52|ilprsqnnnnli%&&'*/220*%#
Bagé|br|-31.33|-54.11|mlkgb__bcfik331011322311
North Stamford|us|41.14|-73.54|OQU]dikjf_WQ0.0/00..--.1
Bergamo|it|45.70|9.67|QRW[bfhhc]UR/./131010120
Ruse|bg|43.85|25.95|OSXagkmmgaXQ-,--/.,***,-
Sawai Madhopur|in|26.02|76.34|eiouxvqopqlg%%%%%(..(%%#
Chơn Thành|vn|11.43|106.64|mnoppnmmmmml)'(,3567860,
Ambikāpur|in|23.12|83.20|finsurmllljf&&&%&,33-'##
Eunápolis|br|-16.38|-39.58|lllkjihijjjl98=887:635;:
Apalit|ph|14.95|120.77|mmoppnmlmmmm'&&'/69;84.)
Hartford|us|41.76|-72.69|NOT[chkjf_WP/.0/00...-.1
Bukittinggi|id|-0.31|100.37|mnnnnnnnnnnm4246322568;:
Dolisie|cg|-4.20|12.67|klllkighijkk-/00+%%&)031
Ejido|ve|8.55|-71.24|eeeeeeeeeede**-34432341,
Berkeley|us|37.87|-122.27|Z]^_bdeffd_Z-..*(%##%'+.
Nova Lima|br|-19.99|-43.85|kkjiggghjjij=77/+(()+4;>
Plaridel|ph|14.89|120.86|mmoppnmlmmmm'&&'/69;84.)
West Palm Beach|us|26.72|-80.05|fgijlnoonlig,+++.33550-,
Kashiwara|jp|34.45|135.77|RSW]ceijgbZU666338867325
Uruguaiana|br|-29.75|-57.09|omlhdbadehkm,,,-+++*,-,,
Ikoma|jp|34.68|135.70|UVYafimoke^W788326756326
Heilbronn|de|49.14|9.22|PRW]bfggb[UQ422032310325
El Mourouj|tn|36.71|10.21|]^adhmpplhc^0...*'%&*,./
Ţūz Khūrmātū|iq|34.89|44.63|]adjrx{{voe^,,+*&####&)+
Trento|it|46.07|11.12|OQUZ_dffaZTO/.014333100/
Shahdad Kot|pk|27.85|67.91|fhouz{xvusmg%%%%##&%%###
Catchiungo|ao|-12.57|16.23|ggfghggikigf424.&###'055
Ingolstadt|de|48.77|11.42|NPV[aeggaZSO634143420337
Lichuan|cn|30.30|108.85|PSW^behid^XS214465422541
Bukit Bintang|my|3.15|101.71|mnnnnnnnnnmm846:51346:?<
La Concepción|ve|10.62|-71.84|nnooopqqpooo%#%'+*)*-.+&
Ulm|de|48.40|9.99|NPUZ_dffaYSO534253431436
Mandoli|in|28.70|77.31|cgmsuuqppoke%%&%&(--(%%%
San Carlos|ve|9.66|-68.59|nopomlllmnmn'&',2847440+
Włocławek|pl|52.65|19.07|LMT]beggaYRM533000201325
Allentown|us|40.61|-75.49|OQU]diljg_WQ/.0000/....1
Satara|in|17.69|73.99|kmoqpliijmll###%&4:92*&%
Bao'an Centre|cn|22.58|113.92|abdhkmnnmkgb+-0038551*)*
Charsadda|pk|34.15|71.74|abgmsvtrqnhb)+./,*,.+(((
Fernando de la Mora|py|-25.34|-57.52|ponkfeehjlmo,****)('*,,+
Chūru|in|28.30|74.97|dhnswvrqqqlg%%%%&'+*'###
Perugia|it|43.11|12.39|UVY^dhllfaYU/..1/.*+/031
Gangāpur|in|26.47|76.72|eiouxvqopplg%%%%&(//)%%#
Zhujing|cn|30.90|121.16|TVZbgjnnje^W213224010001
Guelma|dz|36.46|7.43|XY[afkooje^Y/./.,(&',,..
Zhaoyuan|cn|37.36|120.41|MOU]dhkjf_VO(((+,.21,++)
Nabatîyé et Tahta|lb|33.38|35.48|[]aehkmnljd^21-(&####(+0
Rustaq|om|23.39|57.42|cdhnrtsrpmid%'&%#%##%##%
Orekhovo-Zuyevo|ru|55.81|38.99|HINXbege^UMI731102201438
Gereida|sd|11.28|25.14|oruvvrpoprro###%(*/5+'##
Cabudwaaq|so|6.25|46.22|opqqponopooo##%()+*(('&%
Cheremushky|ua|46.43|30.71|NPTZbgiid[UP/,-,./.+,-,-
Madhyapur Thimi|np|27.68|85.39|_agjkkjjjhea&&&&+.32.&%%
Saint-Louis-de-Terrebonne|ca|45.70|-73.79|FINWafihcYQJ1///000//101
Evansville|us|37.97|-87.56|QTZbglmmjcZT/.000.-,+,-/
Bonon|ci|6.93|-6.05|oqponmkklmmm%)-.231554,&
Bottrop|de|51.52|6.93|RSW[adffb[VS733112423458
Ghotki|pk|28.00|69.32|ehntyzwutrlg%%%%%%&&%###
Kwekwe|zw|-18.93|29.81|lllkigfjmoml2/+'%%##%(.2
Malindi|ke|-3.22|40.12|mmnmkjjjjlmm''+19430--.+
Ban I Chang|th|13.71|99.90|nprrqpooonnm%%'*134563)%
Rize|tr|41.02|40.52|UVX]bfhigb[W1022310002/1
Almirante Tamandaré|br|-25.32|-49.31|hhgecabcdfgh@<<57541599<
Palm Bay|us|28.03|-80.59|degilmnnmkge,++*-3453.++
Ann|mm|19.80|94.05|hjmonjjjkkjh%#%'/:@A;1)%
Leiden|nl|52.16|4.49|SSVZ^bddaZVT712/00223667
Thon Buri|th|13.72|100.49|noprqpooonnm%&'*124573)%
Ajax|ca|43.85|-79.03|KLPW_ehgcZSN0..//.--.0/0
Sambrial|pk|32.48|74.35|adipuvrppoic)*++*-11,'&'
Pescara|it|42.46|14.20|UVX]cgjje_ZV1000..++./12
Modakeke|ng|7.38|4.26|oqqonlkjkloo&'+/034365)%
Nobeoka|jp|32.58|131.67|WX[aegklje_Y235228886101
Silang|ph|14.22|120.97|lmnponmllmml(''(/47:75/,
Amanfrom|gh|5.54|-0.40|nooomljjkmnn+,01482146/,
Marituba|br|-1.36|-48.34|nmlmnnnoooooA?BA?843499@
Paulo Afonso|br|-9.41|-38.21|qppnlkklnpqq4698<:;81.01
Moḩammad Shahr|ir|35.76|50.92|TV[ciorqmf[U..00-''&&+,-
Īẕeh|ir|31.83|49.87|[^dipvxwtmd],+-+'####&*+
Nazilli|tr|37.92|28.32|VX]bhmpplf^X1//.,)*+)+-1
Daitō|jp|34.71|135.62|UVYafimoke^W788326756326
Hòa Cường|vn|16.04|108.18|egilnonnmkif))*,268;72+*
Lira|ug|2.25|32.90|nonllkjkkllm++055012252-
Pforzheim|de|48.88|8.70|PRV[aegfbZTQ433142321335
Salihli|tr|38.48|28.15|TVZafknnjd[V1///-*)+)+-1
Port Dickson|my|2.52|101.80|nooooononnnn5257413459=;
Berkane|ma|34.92|-2.32|[]_bfjookfa]++***&%&(*+*
Catanduva|br|-21.14|-48.97|mmlkjhiklmmk631*)(''(-/3
Dordrecht|nl|51.81|4.67|RSW[_ceea[VS712/11222557
Battambang|kh|13.10|103.20|mpqrqonnnmmm%&),225653*'
Offenbach|de|50.10|8.77|PRV]beggbZTP422021310326
Kitami|jp|43.80|143.89|HIMTZ^cdbZRK::957688579:
Vĩnh Yên|vn|21.31|105.60|bcfjnoponkhd..2013440-*)
Madhavaram|in|13.15|80.23|lnprutrqqoll%%#%&(+,*..)
Cagua|ve|10.19|-67.46|iijjjihiiiii*)),/576432-
Fujairah|ae|25.12|56.34|efjptwwvtqkg&&(%###%##%&
Mandimba|mz|-14.35|35.65|kkkjihgilnnk631+&&&&%'+4
Dohad|in|22.83|74.26|jmquwsnlnpnk#####)1.+%%#
Cheltenham|gb-eng|51.90|-2.08|TTWZ^bdda[VT52100//00345
Huaraz|pe|-9.53|-77.53|______^^^^__0110,'('+,-/
Santa Coloma de Gramenet|es|41.45|2.21|Z[^_dhjkhd_[1///.+)+.//0
Santana|br|-0.04|-51.17|mmmmnnnopppo?>A@@=:3-,.7
Araxá|br|-19.59|-46.94|ijihgffijkii;76,)'&')069
Piraquara|br|-25.44|-49.07|hhgecabcdfgh@<<57541599<
Barshi|in|18.23|75.69|mptvvqnmnoml##%%&+,,-(&#
Bắc Quang|vn|22.48|104.87|ceimopppolie,+./12650-*)
Xunchang|cn|28.45|104.71|VY_ehjmlhc^X112256324511
Hưng Yên|vn|20.65|106.05|ccfjnooonkhe-.1/12341-*)
Miramar, Mexico|mx|22.36|-97.90|fhjlooopnmig('''',-,1,)(
Bremerhaven|de|53.55|8.58|QQTZ_ceeaZUQ633022544657
Queenstown, South Africa|za|-31.90|26.88|kjheb^^adfhj///+('''),-/
Nanbin|cn|30.00|108.11|QTX_cfije^YS214476312541
Bandar-e Anzalī|ir|37.47|49.46|UVY_ekmmid]W0020/)*+-10/
Khlong Luang|th|14.06|100.65|npqrqpoonnnn%&'+234772(%
Ādilābād|in|19.67|78.54|lotwytnmnomk%%%%&+10,'%#
Fargo|us|46.88|-96.79|EGOYbhjjdZPH,+,-//.-,,*,
Jhunjhunūn|in|28.13|75.40|dhmswvrpqqkf%%%%&'+*'#%#
Iguala de la Independencia|mx|18.34|-99.54|loqrqnllklll%##%+3555-&#
Sarandi|br|-23.44|-51.87|kkjiedegijjk420+++))+//1
Zomba|mw|-15.39|35.32|kkkjiggilnnl520*&&&&&'+2
Sepatan|id|-6.12|106.58|mmnooooooonn434520-+,166
Malita|ph|6.42|125.61|llmmmkkkklll10//35532431
Zielona Góra|pl|51.94|15.51|NPU]behgbZTO311/00310113
Luodian|cn|31.42|121.33|TVZbfinmjd^V102224010000
Jetpur|in|21.75|70.62|jlprsqnmnqol#####(-+)%##
Uppal Kalan|in|17.41|78.56|kortvqnmnmlk##%&'+..,*%#
São Lourenço da Mata|br|-8.00|-35.02|lllkjihhikll87;:>??<7224
Maghāghah|eg|28.65|30.84|bdhmqstsqnhd%%%########%
Pita Kotte|lk|6.89|79.90|nnnnmmllmmmm)*+1130/244.
Guiguinto|ph|14.83|120.88|mmoppnmlmmmm'&&'/69;84.)
Gudivāda|in|16.44|81.00|lnpruspoonml%##%&*-.,,'%
Setúbal|pt|38.52|-8.89|[^acfilljfa]1/00-'%&+001
Torrejón de Ardoz|es|40.46|-3.47|WX]afkooicZW1////+(),0/1
Aizu-Wakamatsu|jp|37.49|139.95|MNRZadhid]WP=9;668;:977?
Bama|ng|11.52|13.69|nrvxwspnpsro###%(+01,&##
Ilobu|ng|7.84|4.49|oqqonlkjklno&'*.033275(%
Manolo Fortich|ph|8.37|124.86|jjlmmkjkkkkk40/.39:88864
Itabira|br|-19.62|-43.23|kljiggfhijij<77/-))*,4;>
Kiến An|vn|20.81|106.63|bcfjnooonkhe--1/12330-**
Jandira|br|-23.53|-46.90|jjiheddefghi>:811//.267:
Guaratinguetá|br|-22.82|-45.19|iihgeddeghgh;650/,-+/469
San Rafael|ar|-34.62|-68.33|nliea][_cfjm+*)(''&&((*+
Shaoshan|cn|27.92|112.52|UW]dilpoke_X217541-.,.//
Bārān|in|25.10|76.52|fjpuxvpnoplh%###%(00)%%#
Narmadapuram|in|22.75|77.73|hlqvxtmlmoli%%%#%+33,&%#
Amreli|in|21.60|71.21|kmqstrnmorol#####',*)%##
Nakhon Pathom|th|13.82|100.04|noprqpooonnm%&'*124573)%
Manfalūţ|eg|27.31|30.97|bdhnrttsqnhc############
Kakegawa|jp|34.77|138.02|WX[aehkmje_Y/04336746400
Handa|jp|34.88|136.93|VWZaehlnje_X335226746302
Wushan|cn|31.08|109.88|SV[bfilkgaZT/.124231232/
Abomey|bj|7.18|1.99|prrpomlklnpp%'+.022232(%
Sokodé|tg|8.98|1.13|qrrqomkklnpq%')-/1676/&#
Araguari|br|-18.65|-48.19|lllkjiilmnll<87-(&%&)169
Tarnów|pl|50.01|20.99|JMT[aeggaYSL3210112/0113
Bangkok Noi|th|13.76|100.48|noprqpooonnm%&'*124573)%
Jalingo|ng|8.89|11.36|prsspnlllnpo##&*.0133+##
Saanich|ca|48.55|-123.37|STVY^aeeaZUS7341.-)),267
Ibanda|ug|-0.13|30.50|jjjiiiijiiii41797-,/3996
Nyíregyháza|hu|47.96|21.72|NQW_ehjje^VO10..0//,--01
Sano|jp|36.32|139.58|UVZaehlmid^W,.33479684/-
Karatsu|jp|33.44|129.97|VWZaehkmje_X766217754047
Achinsk|ru|56.27|90.50|AEMU^fhe[SIC30/012133466
Pudukkottai|in|10.38|78.82|lnpqqppoonlk%%%&''()*-,)
Shunyi|cn|40.12|116.65|MQXbilmlhaVN%&')*.1.+*(&
Rotherham|gb-eng|53.43|-1.36|SSVY]acc_ZVS541100010356
Ciudad de Villa de Álvarez|mx|19.27|-103.74|lnopqommlmml%###&/434,&%
Rouiba|dz|36.74|3.28|]]acgknokgb^//.-,&%&*+/.
Banyuwangi|id|-8.23|114.36|kklllkkllmml8741,+(&&',4
Tebingtinggi|id|3.33|99.16|mmnnnonnnnmm2-/11./24785
Tigwav|ht|18.43|-72.87|kkllmnnonmll-,-,/-11230/
Narasaraopet|in|16.23|80.05|loqsvtpppoml%##%&),-,+'%
Lisala|cd|2.15|21.52|nonmmlkkllmm)+.02-.134/+
Badin|pk|24.66|68.84|ilquwurqrsoj#####%&&&###
Banfora|bf|10.64|-4.75|prtsqnllmoqo##&*-/263-%#
Punta Arenas|cl|-53.16|-70.91|[ZYVSQQRTWXZ-,,.-+,***+,
Kadoma, Zimbabwe|zw|-18.33|29.92|lllkjhgjnonl30+'%###%(.3
Midsayap|ph|7.19|124.53|mnooonmmnnnn0---15543431
Camboriú|br|-27.03|-48.65|kkjhecbcdfgj?<:342317:::
Pyin Oo Lwin|mm|22.04|96.46|ilprqonnnmkh#%&(0.031.(#
Clearwater|us|27.97|-82.80|cegjmnoonkgd+**(*0350+**
Himamaylan|ph|10.10|122.87|llnoonmmmnmm.+*).7866631
Independence|us|39.09|-94.42|PRYafknmibXR,,./0.,-,,,,
Heroica Guaymas|mx|27.92|-110.90|ggjlprrrrpkg&%%##%)*'&%&
Kedungwuni|id|-6.97|109.65|llmnnmmnnnnm6642.-(((-46
Ilebo|cd|-4.33|20.59|mmmmmmlmmmml..12-'&)-131
Kristiansand|no|58.15|8.00|NMPUY]a_[VQO<873423659:;
Longjing|cn|42.77|129.42|DHPYbehgcYNE&')*0132-+)(
Kroonstad|za|-27.65|27.23|lkjgdaadhijk0.-+'&%%',.1
Remscheid|de|51.18|7.19|QRV[_ceeaZUQ733133533458
Billings|us|45.78|-108.50|NPUZagmle[SN++,.//+*++*+
Möng Yang|mm|21.85|99.68|gilmlkjjjihf'&(.58<=61+'
Čačak|rs|43.89|20.35|PRW]cfiid^UQ000111.-..01
Ann Arbor|us|42.28|-83.74|LNT[dikjf^UO31010/.-../1
Los Baños|ph|14.17|121.24|klnoonmmmmlk0.++04777746
Duekoué|ci|6.74|-7.35|nppomljjklmm&(,.245994,'
Higashikurume|jp|35.75|139.51|VWZafhlnjd^X-.434785850/
Rishra|in|22.72|88.35|hlprrqononli%&&'*0430*%#
Pinhais|br|-25.44|-49.19|hhgecabcdfgh@<<57541599<
Kyzyl|ru|51.71|94.44|7<GT_fge]SE;*)),.011..,+
Cadiz, Spain|es|36.53|-6.29|^_bdgknnkgb^1///+&%&*/02
Dąbrowa Górnicza|pl|50.33|19.20|LOSZ_dff_YRM543122311235
Passos|br|-20.72|-46.61|ijiigffijkij:64,*('')047
Fāqūs|eg|30.73|31.80|abeimpppolhc*)&%#####%&(
Tacurong|ph|6.69|124.68|nnoponmnnnon/--,14422310
Hōfu|jp|34.05|131.57|STX^dfjlhc[V:8821675515:
Gabela|ao|-10.85|14.38|jkkkjhgghhii++.,%###%*-,
Funza|co|4.72|-74.21|bbbbbaaabaaa-/4575334761
Merauke|id|-8.50|140.41|mmmmllkklmmm66740..,++,2
Baripāda|in|21.93|86.73|ilpssqnnnnli%&&(+/330*%#
Kōnosu|jp|36.07|139.52|UVZaehlmid^W,.33479684/-
Soreang|id|-7.03|107.52|kkllkkkkkllk767631.,-188
Dinaig|ph|7.17|124.21|mnooonmmnnnn0--,15543421
Manp’o|kp|41.15|126.29|CIQZcgihcZOF+*,-1353.---
Muktsar|in|30.47|74.52|cfkrvwrqqpje%&&%&&*)'%%%
El Monte|us|34.07|-118.03|^^aceimmkgb]***'%###%&')
Tubarão|br|-28.47|-49.01|jjigdbbcdegi=:9433417:8:
Forlì|it|44.22|12.04|SVZ_eikkfaYT.-.00.+,.010
Azamgarh|in|26.07|83.18|eiotvtpopolg%%%#%(./+&##
Santa Maria, Brazil|br|-16.03|-48.03|jjjjiiikmljj><<0)&%(*3;>
Masaka|ug|-0.33|31.73|jjjiiiijiiii328;:/-04996
Cờ Đỏ|vn|10.09|105.43|mnopponnmmml*(),2446771.
Taldykorgan|kz|45.02|78.37|IKS_fkmlf]RK,+,,-,+)(*--
Gulin|cn|28.04|105.81|SV[behkkfaZU434467324633
Thung Khru|th|13.63|100.51|nopqppoonnon&&'+234783)%
Barnāla|in|30.37|75.55|cfkrvvrppoje%%&%&'+*'#%%
Yelahanka|in|13.10|77.60|jmpqqmkkkkji#%%(*)+,-,)&
Pattaya|th|12.93|100.88|nnnoonnnnnnm&'(+101155+&
Chittorgarh|in|24.89|74.62|fjotvsnlnplh####%(-/*%%#
Chenggu|cn|33.15|107.33|RUZbfikje^XS*+-.001021.*
Orléans, France|fr|47.90|1.90|SUY^bfhhd^WT522220///356
Rouen|fr|49.44|1.10|STW[_cffb[WT52111///0244
Tinsukia|in|27.49|95.36|efijlmmnmlif&(,-/363/*&%
Westminster|us|39.84|-105.04|RRVYagjie]VR*+--.-..+***
Dasha|cn|23.11|113.44|_adhlmnnmkgb-.3258440**+
Yakeshi|cn|49.28|120.73|:@IU_fge^SF<)()*,133.**,
Makumbako|tz|-8.85|34.83|hhhggffgikki<992(%%#%&+8
Khargone|in|21.82|75.61|knsvxtnlnqnl##%#%*0/+&%#
Mariara|ve|10.30|-67.72|lmnmlkkkllll'&'*/557431*
Digos|ph|6.75|125.36|mmnnnllllmmm1...36543431
Tshilenge|cd|-10.97|22.90|lllmmllnoonl454/%###',35
Aïn Beïda|dz|35.80|7.39|WX[afmppjd]X-,--+''(,+,,
Shahre Jadide Andisheh|ir|35.68|51.02|RTZbhnqpldYS--00-''&&*+,
Breves|br|-1.68|-50.48|nmnnoooppppoA@BAA<94223;
Alcobendas|es|40.55|-3.64|TVY[bhllg_XU1/010-*)-111
Kissidougou|gn|9.18|-10.10|lnponljjkkkk%&)-36;=<8+%
San Tung Chung Hang|hk|22.28|113.94|_adgkmmmljfb)+-.28651)((
Round Rock|us|30.51|-97.68|]_dhloqrnic^,*,+-+))++++
Noginsk|ru|55.86|38.45|GINXaege^UMI731102211438
Tinaquillo|ve|9.92|-68.30|oopomlllmmmn&&&+1808430*
Wilmington|us|34.24|-77.95|Z]afimnnkgb].-.,-/00.,,.
Cavite City|ph|14.48|120.90|lmnponmllmml(''(/47:75/,
Formosa, Brazil|br|-15.54|-47.33|jjjjiiikmljj<:;/)&%()1:<
Tandil|ar|-37.33|-59.14|jigc]YX[^bfi-,,,++***..-
Zoetermeer|nl|52.06|4.49|SSVZ^bddaZVT712/00223667
São Gonçalo do Amarante|br|-5.79|-35.33|nnnmlkkklmmn01355750+))+
Sri Jayewardenepura Kotte|lk|6.88|79.91|nnnnmmllmmmm)*+1130/244.
Nasushiobara|jp|36.98|140.07|STW^cfjkgb[U325458:88523
Várzea Paulista|br|-23.21|-46.83|iiiheddefhhi?:90/..-/57;
Baisha|cn|29.06|106.12|VY_eikooid^W1013650/2531
Banī Mazār|eg|28.49|30.81|bdhmqsssqnhd%%##########
Taunsa|pk|30.70|70.65|cfkrwyvutqke&'))'()('%%%
Urasoe|jp|26.26|127.73|bbdfilnnmjgd:886887:::8:
Yelets|ru|52.61|38.51|GHNYcfhg_VNI5320011./226
Suan Luang|th|13.73|100.65|nopqppoonnon&&'+234783)%
Parla|es|40.24|-3.77|WY^aflpojc[W0-//.*((+001
Mỹ Hào|vn|20.92|106.08|ccfjnooonkhe-.1/12341-*)
Anliu|cn|23.70|115.68|^_cgjlmmlifa,-013734.))+
Ribeirão Pires|br|-23.71|-46.41|jjjhfedefhhi<8711./-2569
Recanto das Emas|br|-15.91|-48.06|jjjjiiiklljj><<0(&%(*3;>
Chunga|zm|-15.32|28.27|jjkjhggimomk62.&#####&,4
Bīshah|sa|20.00|42.61|gjmpsuuvsokh&%&&&#%%#%%%
Novo-Peredelkino|ru|55.65|37.34|GIOXadfe]UMI831112212438
Baidyabāti|in|22.78|88.33|hlprrqononli%&&'*0430*%#
Okigwe|ng|5.83|7.35|oppomlkkklnn&'+.246783(%
Ar Rifā‘|bh|26.13|50.55|cdhmruvvtpje)()'%#####&(
Kasese|ug|0.18|30.08|kkkjiiijiiji20687.-/3874
Tianfu|cn|37.26|122.05|NPTZaehigaXQ))(+,.20+*,+
Arvada|us|39.80|-105.09|RRVYagjie]VR*+--.-..+***
Otaru|jp|43.19|141.00|JKOV]bfgd[SL?=<6645769=@
Tayabas|ph|14.03|121.59|ijkmmmlllkki840.24657:9>
Inkisi|cd|-5.13|15.05|klllljijkkkk--12-%#%(.32
Iriga City|ph|13.43|123.41|kklnnnmmmmlk842/1365789<
Thornhill|ca|43.81|-79.42|KLPW_ehgcZSN0..//.--.0/0
Vacoas|mu|-20.30|57.48|kkkjhgffghjk5674212201/3
Beaumont|us|30.09|-94.10|^adhlopqnjd_/,-++,..-+,.
Vlorë|al|40.47|19.48|WX[_eilmhd^X2011-*((,.22
Sanxia|tw|24.93|121.37|]^adfikjifc_778788574346
Provo|us|40.23|-111.66|OQW[cinmh^UO.,-.-))*+*+-
Tucuruí|br|-3.77|-49.68|nnnnooppqppo@@BAA:73433:
Bastī|in|26.79|82.72|eiotvtpopolg%%%%&)/0+&##
Peoria, IL|us|40.69|-89.59|LOV^ejlkh_VO.-/00.----..
Ezeiza|ar|-34.85|-58.52|ljiea][_bdgk,,,-+*+*+.,,
Xiva|uz|41.39|60.36|PR[elrtrldXQ((()(%%#%&()
Amasya|tr|40.65|35.83|QTY_dhklhbYS20112/(()-.1
Mendoza|ar|-32.89|-68.85|mkid_[Z_cgjm+**((&&&''))
Balkh|af|36.76|66.90|UX_gmsutng]W)+,+'####&()
Cubatão|br|-23.89|-46.43|jjjhfedefhhi<8711./-2569
Mingshui|cn|36.72|117.50|PSZcimnlicYQ'((**,21+*)(
Phong Điền|vn|16.58|107.36|egimopopnkie((*,268:61)(
Nova Serrana|br|-19.88|-44.98|llkkihijlmkk<76-*''(+29;
Wang Thonglang|th|13.79|100.61|nopqppoonnon&&'+234783)%
Carlsbad|us|33.16|-117.35|aabcegjkjgd_**)'&###%&')
Mandera|ke|3.94|41.86|rssrppooqppq%%&-)%&%%)*'
Qiaotou|cn|36.94|101.67|JNSY]acc]VPK'(*+02422,'&
Gyumri|am|40.79|43.85|IKQY_ehie]SL..0362.,+--.
Silopi|tr|37.24|42.46|WY^dkrwvrjaX0/00,')*(*,.
Gangavati|in|15.43|76.53|mptvupnmnnml###&(())+*&%
Ambur|in|12.79|78.72|knqstqooomkj%%%&)(**,,*'
Tangará da Serra|br|-14.62|-57.49|oonpnnoqpopp765/*(&&).24
Gorzów Wielkopolski|pl|52.73|15.23|MOU]cehhbZSO513/00301224
Simões Filho|br|-12.78|-38.40|nnnlkjiijllm2348:<=96020
Giridih|in|24.19|86.31|fiostqmmmmjf%%%&'-21-'##
Phool Nagar|pk|31.20|73.95|bekqvvsrqpjd()***+..+'&'
Quezon|ph|7.73|125.10|kklmmlkkkllk400/59:87764
Aryanah|tn|36.86|10.19|]^adhmpplhc^0...*'%&*,./
Tungipara|bd|22.90|89.90|hkoppnnnnnli#%&(-2540*&#
Ichinoseki|jp|38.92|141.13|PQU[behjfaYS;8955698766<
Khenchela|dz|35.44|7.14|UWZafmqpjd[W,*,,+('(+*++
Khon Kaen|th|16.45|102.83|moqrqponnnml%&(+22365-&%
Odessa|us|31.85|-102.37|[_einqrqmhb]((''*))**('(
Catalão|br|-18.17|-47.95|lllkjijlmnll=98.(&%')28;
Tando Muhammad Khan|pk|25.12|68.54|hlqvxvsrstoi#%###%''&###
Springfield, IL|us|39.80|-89.64|NQWafkmlibWQ.-/0/.-,,-.-
Somaroboro|za|-25.35|28.83|llkigddgjkll/,,)&%%%&+.0
Guadalajara de Buga|co|3.90|-76.30|fgfffffggfef/03561//2773
Pamanukan|id|-6.28|107.81|llmnnnnooonm53441/,*+067
Codó|br|-4.46|-43.89|nmnmnnopqqpp=?B@@86,**,0
Pardīs|ir|35.75|51.81|PSXagmpojcXR--/0-'&%%)++
Pleiku|vn|13.98|108.00|hjkmmmlmlkji((),379;95-*
Downey|us|33.94|-118.13|bbbddfhiigeb)**'%###%&')
Lower Hutt|nz|-41.22|174.92|cca^ZXWXY[]a-.0037564411
Yuyao|cn|30.05|121.15|UW[cgjonje_X225335020011
Rānyah|iq|36.26|44.88|UX]cjpttph^V....+&%%%)+,
Hatsukaichi|jp|34.35|132.33|TUY_dgklid]W876116635137
Tung Chung|hk|22.29|113.94|_adgkmmmljfb)+-.28651)((
Salto, Uruguay|uy|-31.39|-57.96|nljgb__bdgjm,-,-,,+*+.,-
Siirt|tr|37.93|41.94|TVZbhpttoh]V0011.()*)+-/
Zhaozhou|cn|45.71|125.27|AGPZdikidXLC('()-010-*()
Punta Cardón|ve|11.66|-70.22|mmmnopppqpnm*('&()*)+.-,
Akishima|jp|35.72|139.38|TUY_dgklhc]W,.33479683/-
Itacoatiara|br|-3.14|-58.44|mlmmmnnoopon@>B@>52--139
Chililabombwe|zm|-12.36|27.82|ijjjjhhjmnlj;87*%####(3;
Rivière-des-Prairies–Pointe-aux-Trembles|ca|45.64|-73.58|FINWafihcYQJ1///000//101
Worthing|gb-eng|50.82|-0.38|TTWZ^bdda[WT42//.--./234
Navojoa|mx|27.07|-109.44|hjmptvtssqmi&%%##&//*&%&
Offa|ng|8.15|4.72|oqrpnlkjkmoo%&),/22162&%
Tobolsk|ru|58.20|68.25|>AJT^debZRGA2//-01131243
Tōkai|jp|35.02|136.91|UVZbfimoke^W655226756326
Wardha|in|20.74|78.60|koswytnmnpnk%%%&%-20-'%#
Wansheng|cn|28.96|106.93|SV[cfhllgaZU314476102642
Pattoki|pk|31.02|73.85|bekqvvsrqpjd()***+..+'&'
Wayaobu|cn|37.14|109.66|LQXbgjkid]UN&'(*+-00/+(&
Hikone|jp|35.25|136.25|SSW^dgkmic[U;:933685645;
Nagahama|jp|35.38|136.27|SSW^dgkmic[U;:933685645;
Pingshan|cn|22.99|114.71|abdgklmmmjgb*,//27540)))
Songyuan|cn|45.13|124.83|BHP[dikidYMD''(),01/,*''
Maba|cn|24.68|113.60|Z]afjmoolid^/0546724/*+-
Fujimino|jp|35.90|139.52|VWZafhlnjd^X-.434785850/
Doncaster|gb-eng|53.52|-1.13|STVY]acc_ZVS5310/0000355
Bình Thủy|vn|10.07|105.74|mnopponnmmmm*(),2455771.
Dumaguete|ph|9.31|123.31|kklmmmlmmmll1-,+/4544553
Jaén|es|37.77|-3.79|YZ^bglqpke]Y1000.(&',002
Chengqiao|cn|31.63|121.39|SUYafimmid]V00111311///0
Chorzów|pl|50.31|18.97|MOT[adffaYSN433122311225
Louga|sn|15.62|-16.22|nopqppoopqqo#%###%(,+%##
Hoàng Mai|vn|19.27|105.72|fgjmooonnljg*,..35783-)(
Yaritagua|ve|10.08|-69.12|klmllkkllllk(((,/541/10,
Shahdadpur|pk|25.93|68.62|hkqvyxusttoi#%##%%'&&###
Itumbiara|br|-18.42|-49.22|mmmmkkkmoomm=:9.(&%&*27;
Khwisero|ke|0.17|34.59|lmmkjiijkkkk0/3894466851
Costa Mesa|us|33.64|-117.92|aabdegjkjgda)*)'%###%&')
Jauharabad|pk|32.29|72.28|bdjpuwtrroid)*,-+,//,(&'
Miami Gardens|us|25.94|-80.25|ghijlmnnnlig++*+/54863,,
Bagrām|af|34.97|69.27|QSYafkmmjeZT&',.,&&&&'('
Chesterfield|gb-eng|53.25|-1.42|SSVY]acc_ZVS541100010356
North Peoria|us|40.72|-89.58|LOV^ejlkh_VO.-/00.----..
Shchyolkovo|ru|55.92|37.97|HIOXadfe]UMI830012111326
Al Fashn|eg|28.82|30.90|bdhmqstsqnhd%%%########%
Fairfield|us|38.25|-122.04|Z]_behjjjf_Z...+(&##%(,/
Guanabacoa|cu|23.13|-82.30|hijlmnnnnlji*+))-1.012-+
Hammanskraal|za|-25.41|28.29|mmljgeehkllm.,,)&%%%&*-0
Ōshū|jp|39.14|141.17|NOSZadhie_WQ=:;666:9778>
Taourirt|ma|34.41|-2.90|Z[_bfkookf_[++***&%'(*+*
Ţalkhā|eg|31.05|31.38|abdgkmnnmkgc,+(&%####&(*
Neili|tw|24.97|121.26|]^adfikjifc_778788574346
Vihari|pk|30.04|72.36|cfkrwxutsqke&'()()+)(&%&
Taonan|cn|45.33|122.78|CIQ]ejljeZNE&&'(+/0/+)'(
Youkaichi|jp|35.12|136.20|SSW^dgkmic[U;:933685645;
Kazo|jp|36.12|139.60|UVZaehlmid^W,.33479684/-
Santa Lucía Cotzumalguapa|gt|14.34|-91.02|oppppoonnnoo'&'+4:79:7*'
Jönköping|se|57.78|14.16|LMPW]bdc]VQN862114332679
Tadepalligudem|in|16.81|81.53|knprtsooonmk%%#%'+/0--(%
Haikou, China|cn|24.78|102.58|[^beffffdb^Z-)*,/58721+,
Lansing|us|42.73|-84.56|KMS[chkie]TN4101/..-./02
Chanduasi|in|28.45|78.78|dgmsvupoooke%%%%&(--)%##
Bagaha|in|27.10|84.09|ehnrsrooonkf%%%%(+//+&##
Nefteyugansk|ru|61.10|72.60|<>GOWadaXOD?312.01032444
Reutlingen|de|48.49|9.20|OPUZ_ceeaYSO534253541436
Upata|ve|8.02|-62.41|mnoonmmnnonm2---2876/.13
Shaowu|cn|27.34|117.48|WY^dhjnmjf_Y21766702-+.0
Mengmao|cn|24.00|97.86|bdhjiihiihec&&(+28;<5/)%
Lawang|id|-7.84|112.69|mmmmmllmmnnm7640+,('&(*4
Bouskoura|ma|33.45|-7.65|_acdfikljhda,+,*(%#%&*+,
Satu Mare|ro|47.80|22.86|NQW_ehjje^VO100.100,-.02
Itanhaém|br|-24.18|-46.79|kkkjgfefghik<882200/3679
Kaiyuan, China|cn|42.53|124.04|EJS]eikjf[PH(()*.021++*)
Kisii|ke|-0.68|34.77|jjjhhgghiiii428;95045885
Petržalka|sk|48.12|17.13|NQV^cgiic[TO1///100//012
Kāzerūn|ir|29.62|51.65|X[agmrsspjbZ,+,*'%###&)*
Achalpur|in|21.26|77.51|jnrvxsmlmomk%%%%%,10-'%#
Planaltina, Brazil|br|-15.45|-47.61|jjjjjijkmljj<::/(&%'*29;
Guanare|ve|9.04|-69.73|nnnnllllmmmm'')0579633/+
Wuzhishan|cn|18.78|109.50|efiklmllkjhe-,,-023561..
Rochester, MN|us|44.02|-92.47|HJQZchjie[RJ-,.000./.---
Gondal|in|21.96|70.80|jlprsqnmnqol#####(-+)%##
Chichawatni|pk|30.53|72.69|bekqvwtsrpje'()*)*,+)&%&
Farīdpur|bd|23.61|89.84|gjoqponnnmkh%%&).132/*%#
Apopa|sv|13.81|-89.18|nnponlmmkllm('),6?=>@;+(
Carmona|ph|14.31|121.06|klnoonmmmmlk0.++04777746
Laoag|ph|18.20|120.60|jklmnmllllkj('''/1595/,*
Elgin|us|42.04|-88.28|KMSZcikjf^UN0./11/..-../
Dharashiv|in|18.18|76.04|losuvqmlmnml##%&&+---(&#
Xigang|cn|38.55|106.35|KPWagjlje]SL%%&')*,,,(&%
Chóngfú|cn|30.53|120.43|TV[chjonje^W214323120001
Taipa|mo|22.16|113.56|_adgkmmmljfb)+-.28651)((
Port Blair|in|11.67|92.75|lmnonlllllml&%%(266663.*
Minatitlán|mx|18.00|-94.56|hjlopomnmkjh-))(*265660.
Esuk Oron|ng|4.80|8.25|nonnmljjklmm')03689=;8-(
Atbara|sd|17.70|33.99|lorvyywwwvqm######%&%###
Vicenza|it|45.55|11.55|RTY^dhjje^WR-,./20/0.0..
Ciudad Guzmán|mx|19.70|-103.46|gikmmkiihihg&%%%)3765.'%
Ballarat|au|-37.57|143.85|hhea[XXY[_cf..--.//.//.-
Tocoa|hn|15.68|-86.00|jklmnmmnnlkj5/-*.4776:85
West Jordan|us|40.61|-111.94|NPUYaglkf]TN/-//-***,+,.
Bagalkot|in|16.19|75.70|mpsutollmnml###&'*++,*%%
Lomas de Zamora|ar|-34.76|-58.40|kjhda][^adgj,,,,+*+++.--
Yeoju|kr|37.30|127.63|NRXafjllhbXP+++,-.32,*,,
Dūmā|sy|33.57|36.40|TUY_eillie[U10-*(%##%)+0
Winterthur|ch|47.51|8.72|OQV[adffaYTP323353542335
Novokuybyshevsk|ru|53.10|49.94|DFLXcgihaVLF731..//-.237
Bou Saâda|dz|35.21|4.17|YZ_dhorrlf_Z,,++*&&'**,+
Abnūb|eg|27.27|31.15|bdhnrsssqnhc############
Qūchān|ir|37.11|58.51|OPW^eknmhaVQ+-0.-'%%%(**
Manacapuru|br|-3.30|-60.62|mmmmmnnopoon@>A?=51./36=
Kuningan|id|-6.98|108.48|llmnmmmnnnnm65540/+**/67
Suriāpet|in|17.14|79.62|lortvsononmk%#%%&+..,*&#
Zefta|eg|30.71|31.24|abeimpppolgc*)&%#####%&(
Bangaon|in|23.05|88.83|ilqssqoooomi%%&'+/31.)%#
Inglewood|us|33.96|-118.35|bbbddfhiigeb)**'%###%&')
Kilis|tr|36.72|37.12|VX^djossoi_X200.*'(*(+,0
Terrebonne|ca|45.70|-73.65|FINWafihcYQJ1///000//101
Set Ka Lay|mm|16.81|96.11|oqrspmllmnon##%'5@BB=1'%
Chelmsford|gb-eng|51.74|0.47|TTWZ_ceea[WT410/.../.133
Chiquimula|gt|14.80|-89.55|ijmmmlklkjii.+,-6=<=<91.
Cileunyi|id|-6.94|107.75|kklllllmmmll656520-+,078
Ashoknagar Kalyangarh|in|22.86|88.64|hkprrpnnnnli%&&'+0430*%#
Mongu|zm|-15.25|23.13|llllkiilpqnl742'#####)16
Mulhouse|fr|47.75|7.33|PRW]aegfb[UQ423243221335
Al Fqih Ben Çalah|ma|32.50|-6.69|^_cdhlqpmhc_*+,+)&%&'*++
Pulilan|ph|14.90|120.85|mmoppnmlmmmm'&&'/69;84.)
Beau Bassin-Rose Hill|mu|-20.23|57.47|kkkjhgffghjk5674212201/3
Tuscaloosa|us|33.21|-87.57|Y[bfjnoolgaZ/-.--.0.,*-.
Sogamoso|co|5.71|-72.93|aaa_^^]_^^__,.37:;<98760
Mbale|ug|1.08|34.18|lmlkjiiijjjk.-277246494/
Montreuil|fr|48.86|2.44|SUX]aeggc]WT52222////344
Terni|it|42.56|12.64|TUX[bfjjd^XT0//20/*+/031
Deesa|in|24.26|72.18|jlquwupnpsok#####&,+(##%
Navadwīp|in|23.41|88.37|ilqttqoooomj%%&'*.21.)%#
Maran|my|3.59|102.77|lmnnonnnnnml4/152/1237::
Nandurbar|in|21.37|74.24|losvvrnlnqom####%)0/+&%#
Kasuga|jp|33.53|130.46|VW[bfimnje_X876216655058
Nsukka|ng|6.86|7.40|oqqomlkkklno%&(,024460&%
Nguru|ng|12.88|10.46|loswvtqorsqm###%'*/1,%##
Mabopane|za|-25.51|28.06|kkjgebbeijjj0--)&&%%&,/2
Namur|be|50.47|4.87|RSW[adffb[VS854342344768
Cambé|br|-23.28|-51.28|klkjfefhjkkl530+++))+//1
Encheng|cn|22.19|112.30|_acgklmmljfb,-0149762**+
Herzliya|il|32.17|34.83|^_cgjlnnmkfb0/*&%####').
Turhal|tr|40.39|36.08|PRW^dhkkgaXQ10123.((),.1
Gò Vấp|vn|10.82|106.68|mnoppnnmnmmm*(),3456871-
Richardson|us|32.95|-96.73|Z]cgkoqrnhb[,+,,-+))++*+
Bokhtar|tj|37.84|68.78|UX_gmrtrnh^W.//-+&###'+-
Hadejia|ng|12.45|10.04|lotvvspnqsqm###%(+01,%##
Zhuji|cn|29.72|120.24|TW[dhkonje^W436545131012
Perpignan|fr|42.70|2.90|XX[_chkkgb[X/-/00,+,//0.
Lowell|us|42.63|-71.32|NOT[chkjf^WP/.0000.--./0
Lavras|br|-21.25|-45.00|jjihfffhijij<75.,)*),48:
São Pedro da Aldeia|br|-22.84|-42.10|lmlkihhghiik93421./-1699
Caen|fr|49.19|-0.36|UUX[_ceec]XU53211///0365
Açailândia|br|-4.95|-47.50|mmmmnnopponn@?A?A75/0028
Borāzjān|ir|29.27|51.22|_bflqtuusogb,*+(%####%)*
Yenangyaung|mm|20.47|94.87|knqsqnmmnnlj##%&/7<>80(%
Gresham|us|45.50|-122.43|STWZ_chhd]UR5242/,'(*/45
Antioch|us|38.00|-121.81|Y]adhloomh_Y---*'%##%'+.
Paulínia|br|-22.76|-47.15|kjjifefghijk;86..,,+.347
Manzini|sz|-26.50|31.38|ijigfddfgghi1/.*'&&&)-11
St. John's|ca|47.56|-52.71|LKMRW]cc^WSO644220012657
Masindi|ug|1.67|31.71|mnmkkjjjjkkl--277001264/
Matsutō|jp|36.52|136.57|RSW^dgkmic[V?<;5457677;A
Cambridge, MA|us|42.38|-71.11|NPT[chkjf_WQ/.0000..-..1
Kuchlagh|pk|30.35|66.94|WZbgmqrqnhbZ))**'%&%%%%'
Sultānpur|in|26.26|82.07|eiouwupopplg%%%#%(./+&##
Delhi Cantonment|in|28.60|77.13|cgmsuuqppoke%%&%&(--(%%%
Firozpur|in|30.93|74.61|bekqvvrqqojd&&&&&'+*(%%%
Bayugan|ph|8.76|125.77|llmoonmnnnml:45236735777
High Point|us|35.96|-80.01|WY^dhlnmjd^X.-/-./0.,+,.
Datun|cn|34.81|116.90|QU[dimnmicZS'*),,-10,*+)
Manchester, NH|us|43.00|-71.45|NOT[chkjf^WP/.0000.--./0
Bāneh|ir|36.00|45.89|SVZbiossng[U..//,&%%%)+,
Gulshan|bd|23.79|90.41|hkoponnnnnli%%'+/2330*%#
Kresek|id|-6.13|106.38|mmnonnoooonn434521-+,166
Bender|md|46.83|29.48|MOU]dhjjd[TO-,,-./.+,,+-
Mbombela|za|-25.48|30.97|hhhfecbdfggh0/-*&&&&',01
Sembawang Estate|sg|1.45|103.83|lmnnnnnmnnml2.2321322499
Gabès|tn|33.88|10.10|^_cfilopmjd_''''&%%%&'''
Orkney, South Africa|za|-26.98|26.67|lkjhebbeikkl0..*&&%%&,.1
Qingnian|cn|36.84|115.71|PT[djnnlicYR&('**,10,*)'
Temecula|us|33.49|-117.15|aabcegjkjgd_**)'&###%&')
Lucapa|ao|-8.42|20.74|klllmmnnnmlk0020(%#&)-12
Qal‘at Sukkar|iq|31.86|46.07|_dhnuy{{xrhb))((%####%()
An Nu‘mānīyah|iq|32.56|45.41|_cgmty{{wqga))((%####%'(
Kufa|iq|32.05|44.44|^chnty}{wpf_)(''%####%&(
Ressano Garcia|mz|-25.44|32.00|nnnlkihjllmn.--*'&&&'+..
Noyabrsk|ru|63.19|75.44|:<ELT^c^VMB=634223154998
Sengerema|tz|-2.67|32.65|jjjjjjjkkkji4/362)((*/34
Bataysk|ru|47.14|39.76|LMT^ejlle[SN411./.,++-04
Linshui|cn|36.42|114.20|PT[djnnlhcYR&((**+0/,+)&
Kamagaya|jp|35.77|140.00|VWZ_dgjlid^X./5347737510
Sutton Coldfield|gb-eng|52.57|-1.82|SSVY^adc_ZVS531100000355
Hailun|cn|47.45|126.92|=CMYchihbWJ?(()*.222/+)*
Maramag|ph|7.76|125.01|kklmmlkkkllk400/59:87764
Kecskemét|hu|46.91|19.69|ORXaeikkf_WP0//.00/-../0
Seversk|ru|56.60|84.89|?CLU^egd[RGA611/12123599
Ciamis|id|-7.33|108.35|lllmlkkkllml76551/,++/67
Murrieta|us|33.55|-117.21|_abdfjnolhd_)*)'%###%&')
Brovary|ua|50.51|30.79|KLR[cghhbYQL/...001./../
Santo Antônio de Jesus|br|-12.97|-39.26|nnmlkiiijlmn336799;84030
Lak Si|th|13.89|100.58|nopqppoonnon&&'+234783)%
Wakefield|gb-eng|53.68|-1.50|STVY]acc_ZVS5310/0000355
Centennial|us|39.58|-104.88|STY]djmlh_XS)*,-.-..+*)*
Shilong|cn|23.11|113.85|_adhkmnnmkgb,.2248450***
Richmond, CA|us|37.94|-122.35|Z]^_bdeffd_Z-..*(%##%'+.
Thới Lai|vn|10.07|105.56|mnopponnmmmm*(),2455771.
Vilhena|br|-12.74|-60.15|lllmllmooonm664/,)'&).12
Pandit Deen Dayal Upadhyaya Nagar|in|25.28|83.12|fjpuwvqopolh%%%#%(//+&##
Didao|cn|45.35|130.84|AENXafigcXLC))*,1333/-**
Arsuz|tr|36.41|35.89|XY^cgjlmkhaY20/-*''(),,1
Pelabuhanratu|id|-6.99|106.55|llmmmmmnmnmm545631/,-177
Marugame|jp|34.28|133.78|UVYaehlnjd^X445115525103
Habikino|jp|34.55|135.59|UVYafimoke^W788326756326
Arzamas|ru|55.40|43.84|EGLWaege]TLH832002000348
Phalaborwa|za|-23.94|31.14|oonlkihjlmno++*'%%&%%(+,
Walthamstow|gb-eng|51.59|-0.02|STWZ^beda[VT4100/../.243
Pueblo|us|38.25|-104.61|UW[aflomicZU)(+*++..*(()
Ijebu-Igbo|ng|6.97|4.00|opponlkkkmno&'+.133243*%
Sergiyev Posad|ru|56.31|38.14|GHNWadfd]TMI831112212437
Talisay, Philippines|ph|10.74|122.97|llnoonmmmmml.+)).7876641
San Juan, Argentina|ar|-31.54|-68.53|ljhc]ZY]aeik***('&&&''('
Sehore|in|23.20|77.08|gkpuwsmkmolh%%%#%+21+&%#
Jianchang|cn|27.56|116.64|VY^eikookfaY117655/0,+./
Hulan|cn|45.89|126.58|@EOZchjhcXLB*)**/121.+*+
Matagalpa|ni|12.93|-85.92|ijlllkjjjjji-**,5:78;:1/
Khlong Toei|th|13.71|100.58|nopqppoonnon&&'+234783)%
Leninsk-Kuznetsky|ru|54.66|86.17|AEMVafhe]TIC3///11111465
Kamyanets-Podilskyi|ua|48.68|26.59|LNS[cgiicZSN.---00/,--,-
Kiryū|jp|36.40|139.33|UVYafhlmic]W-.2348:784/-
Handeni|tz|-5.43|38.02|nnnkjiiiklmm-+142)*+*,11
Balombo|ao|-12.35|14.77|gggggfefhggf002.&###'.22
Thunder Bay|ca|48.38|-89.25|DGMT]cfe_VNH.,,-/1//0/-/
Iwatsuki|jp|35.96|139.70|VWZafhlnjd^X-.434785850/
Pearland|us|29.56|-95.29|^adhknopmid_/,-*+,,--,,-
Dehui|cn|44.54|125.69|AGP[dikidYMD(()*.120-+))
Pangkalanbuun|id|-2.68|111.63|mnnnnnmnmnnm74551/,--259
Waterbury|us|41.56|-73.05|MNSZcgjie]VP0/1/00..../2
Greeley|us|40.42|-104.71|STY^djnlh_XS)*,-/---**))
Boulogne-Billancourt|fr|48.84|2.24|SUX]aeggc]WT52222////344
Warīsān|ae|25.17|55.41|ghkpuwxxvrmi&'(%#######&
Kalisz|pl|51.76|18.09|MOT]bfhhbZTN533001311325
Baia Mare|ro|47.66|23.57|MOU[beggbZTN2110322.//02
Coronel Fabriciano|br|-19.52|-42.63|mnlkihhijlkl;660.+++-4;=
Mascara|dz|35.40|0.14|Z[_chmqrmga[,,++*&&'(*,*
Maranguape|br|-3.89|-38.69|mmllllllmnmn<<??=83-*,-0
Uromi|ng|6.70|6.33|oqponlkjklno%&)-035461'%
Katumba|tz|-9.23|33.62|ghhggfegikkh<991'%%%%'+9
Móng Cái|vn|21.52|107.97|^_chkmmmlifb.-1/14440-+-
Kanpur Cantonment|in|26.46|80.38|fiouxuqopplg%%%%%'..*%#%
Komatsu|jp|36.40|136.45|RSW^dglmic[U?<;4457577:@
West Covina|us|34.07|-117.94|[[]aeinnkf_Z)*)'%###%&')
Enterprise|us|36.03|-115.24|Y]afkrutoh_Y(('&%%''&&&'
Bānsbāria|in|22.95|88.40|hlprrqononli%&&'*0430*%#
Girón|co|7.07|-73.17|kkkkkkllkkjk,.246455564.
Baghlān|af|36.13|68.71|TV^ekrtsng]V(*--+%###&))
Muriaé|br|-21.13|-42.37|mnmkihhijkkl94510,,,/6:;
Hanjia|cn|29.30|108.16|SVZbfhkkgaZU104465211531
Trincomalee|lk|8.58|81.23|klnoqqqppnlk+*')('))+144
Santiago, Philippines|ph|16.69|121.55|klnoppooonlk///032465533
Taibai|cn|30.82|108.36|TW]dgjmnic]V0/1343202541
Dagenham|gb-eng|51.55|0.17|TTWZ_ceea[WT410/.../.133
Xuyong|cn|28.17|105.43|UW^dgillgb[V213457224522
North Charleston|us|32.85|-79.97|[^bfilnmkgb]-,-,,012/++-
Sohar|om|24.35|56.71|ghkquvvtsqmi%&&%#######%
Nehe|cn|48.48|124.87|>DMXchjhbVI?'((),021.)(*
Abu Gharaq|iq|32.53|44.34|^cgmty{{wpf_))('%####%'(
Oktyabrsky|ru|54.48|53.47|CEKWcfhf_UKE631./10/0346
Tadpatri|in|14.91|78.01|mqtvvrpoooml###%'(**++'%
Birnin Kebbi|ng|12.45|4.20|orvwtrnmorsp###&*-040'##
Santa Cruz|ph|14.28|121.42|klnoonmmmmlk0.++04777746
Everett|us|47.98|-122.20|TVXZ_cffc[WT6352.,(),266
An Nuhūd|sd|12.70|28.43|nqsvvtqoqsqn####&*.0+'##
Ŭllyul|kp|38.51|125.19|KNU]dhjkgaVN()),-/41,+,*
Hadera|il|32.44|34.90|^_cgjlnnmkfb0/*&%####').
Rijeka|hr|45.33|14.44|TUX]bfjje_YT0/0332002332
Douliu|tw|23.71|120.54|_acfhjjjjheb555567573235
Luis Eduardo Magalhães|br|-12.09|-45.79|lllmmmmopoml5470-(%')-44
Catbalogan|ph|11.78|124.89|llmnonnnnnml8541266468;<
College Station|us|30.63|-96.33|]adhloqrnjd^-,.+,,++,+,,
As Salţ|jo|32.04|35.73|[]bgkoppoke^/.+'%####')-
Mishima|jp|35.12|138.92|STX^cfikgb[V/043379674//
Baía Farta|ao|-12.60|13.20|jklkjfeeghij*+-*####%)++
Jalpāiguri|in|26.52|88.73|eglmmmmmmmjg%%&)/3641'##
Jalai Nur|cn|49.45|117.70|;@JWbhjgaUG='&'(+/10,)((
Tajimi|jp|35.32|137.13|TUYaehlmjd]V535336856316
Castelar|ar|-34.65|-58.64|ljiea][_bdgk,,,-+*+*+.,,
Pompano Beach|us|26.24|-80.12|ghijlnoonlig,+*+.44651-+
Coronel|cl|-37.03|-73.14|fec_[YXY[^ad&&')+,,,)('&
Bacabal|br|-4.23|-44.78|nmnnnnopqqqp>?B@@86,++,1
Novo Gama|br|-16.06|-48.04|jjjjiiikmljj><<0)&%(*3;>
Dusit|th|13.78|100.52|nopqppoonnon&&'+234783)%
Pishin|pk|30.58|66.99|VYaflqrqmgaY))**'%&%%%&'
Mandurah|au|-32.53|115.72|lljfc_^_adgj'(++/132/,((
Basingstoke|gb-eng|51.26|-1.09|STWZ^bdda[WT410//..//334
Bandırma|tr|40.35|27.98|UVY_ejllhc]W411/,*'))-/3
Maidstone|gb-eng|51.27|0.52|TTWZ^beda[WT520//.../243
Tieli|cn|46.98|128.05|=CLWafigaVI?*)*,0233/,+,
Umm Qaşr|iq|30.04|47.92|adinvz{{yrhc*()(%####%()
Butterworth|my|5.40|100.36|nooonnnnmmmn/.255236:<:4
Shaping|cn|22.77|112.96|_adhkmnnmjfb,.1248651**+
Labé|gn|11.32|-12.28|kklnnkihijkk#%&*-38<82'%
Chālūs|ir|36.66|51.42|WWZafkmmje^Y./10-))),//.
Koszalin|pl|54.19|16.17|NOTZacfeaYSO724//0312456
Bolzano|it|46.49|11.34|OQUZ_dffaZTO/.014333100/
South Fulton|us|33.59|-84.67|X[aeilnmke_Y0./--/0.,+-.
Ubá|br|-21.12|-42.94|mnlkihhijkkl:551/+++.5:;
Sherpur|bd|25.02|90.02|fimnmmmmmljg%%',13420)%#
Obninsk|ru|55.11|36.61|GINXadge]UNI842012201439
Girardot City|co|4.30|-74.81|mmmmmmnnnlll,/2440./2450
Koblenz|de|50.35|7.58|PQV[adffaZTP522022421336
Itaperuna|br|-21.20|-41.89|mnmliihijkkm93520-.-/6;:
Siegen|de|50.87|8.02|OQUZ_cee_YSP523132531437
Mangalagiri|in|16.43|80.57|lnpruspoonml%##%&*-.,,'%
Taquara|br|-22.93|-43.38|mmlkhhghijjl83520,,,/489
Thohoyandou|za|-22.95|30.48|mlljhffhjkll.-,)&&'%'*-/
As Suwayq|om|23.85|57.44|ghkquvutsqmi%&&%#######%
Norwalk|us|33.90|-118.08|bbbddfhiigeb)**'%###%&')
Yên Vinh|vn|18.67|105.67|giknoooonmkh)*--36894-('
Mitrovicë|xk|42.88|20.87|PRV[bfiid]VP0/0110-,..00
Yevpatoriya|ua|45.20|33.37|NPU]chkjd[UP0/.-./,+,./0
Pati|id|-6.76|111.04|mmmnnnnnoonm6641,+'''+15
Elista|ru|46.31|44.26|KLS^fknmf]SM1//,..,*+-/3
Dera Murad Jamali|pk|28.55|68.22|fhnu{}xvusmg%%&%%%&%%###
Taungoo|mm|18.94|96.43|mpstqmllmnnm%#%'4<??:1(%
Bedford|gb-eng|52.13|-0.47|STWZ^bdda[VT4100/../.132
Bagong Silangan|ph|14.71|121.11|jkmnnmllllkj0-,,26998744
Kangnyŏng|kp|37.91|125.51|MPV]dhjlhbXP)))+-.41+*,+
Catia La Mar|ve|10.61|-67.03|kklllllllllk+*-.-244333/
Boulder|us|40.01|-105.27|QRVZagkie]VQ*+--/-..+***
Anning|cn|24.92|102.48|]_cfggffec_],()+/59831++
Ituiutaba|br|-18.97|-49.46|mmmmkkkmoomm;87-(&%&)169
Rayong|th|12.68|101.26|nnooonnmmnnn''),222365*%
Sirte|ly|31.21|16.59|_acghklnljfb+*)&&%##%')+
Kotri|pk|25.37|68.31|hkquwvsrrtoi%%###%&&%###
Cherëmushki|ru|55.66|37.56|HIOXadfe]UMI830012111326
Broken Arrow|us|36.05|-95.79|VX_eimppke^W*+,-/-++,+++
Daly City|us|37.71|-122.46|Z]^_bdeffd_Z-..*(%##%'+.
Cikarang|id|-6.26|107.15|mmnnnnnooonm534510,*+067
Arlit|ne|18.74|7.39|imqvxxvuusoj#####&)+'###
Bahārestān|ir|32.49|51.77|VY_ekqssng^W*),+)%%##&))
Ba Đồn|vn|17.75|106.42|fhjmnnnnmkjg()+,369:5.('
Ranebennur|in|14.62|75.63|morsrmkkllll###'),0.-+&#
Longjiang|cn|47.34|123.20|@FOZdikicXKB''')+/10,)'(
Hwado|kr|37.65|127.31|MPW_fiklhbWO***,-/42,+-+
Buhe|cn|30.29|112.23|TW]dilnnje^W..12210/.//.
Hammamet|tn|36.40|10.62|]^adgloolhc_.,-,*'&&*+-.
Pindiga|ng|9.98|10.95|orttqomlmopo##%(,.120(##
Berdyansk|ua|46.76|36.79|MOT]eilke]TO20/.//,+--/2
Toufen|tw|24.69|120.91|aacgilnmljfb556567352135
Mīāneh|ir|37.42|47.72|PRX^eknnjdXS..00.('&',--
Dakhla|eh|23.68|-15.96|fgijkmnnnljg############
Paniqui|ph|15.67|120.58|mmopponmmnnm&'(*159=92,)
Novotroitsk|ru|51.20|58.31|DELZfjlkdXLF/-.,--,++..0
Bergisch Gladbach|de|50.99|7.13|QRV[adffb[UQ633132432447
Rangamati|bd|22.64|92.19|hknoonmmnmkh#%'+.4883,&#
Alchevsk|ua|48.47|38.80|JKQ[cgjicYQL532.0/-+,/16
Sơn La|vn|21.33|103.92|cehkmmmmljgd++.046:;4/+)
Mingachevir|az|40.76|47.06|UVZdhmpokd[V()**+)''())(
Legnica|pl|51.21|16.16|NPU]behhb[TO201/01300113
Drammen|no|59.74|10.20|JKPU[acb[TOL752234463656
Pare|id|-7.77|112.20|nnnnnmmnnoon7640++'&&(,4
Tokoza|za|-26.36|28.13|iihfdaadghhi1..*&&%%&,02
Balsas|br|-7.53|-46.04|mmmmnopqrqon;;=9>./*,-04
Sydney, Canada|ca|46.14|-60.18|KKMSY_eeaYTO41110/.//246
Derbent|ru|42.07|48.29|RRV]djllgaXT,,+)*(((*++,
Xinghua|cn|32.94|119.83|RUZbgkmmid]U..////22....
Khurja|in|28.25|77.86|cgmsvuqppoke%%%%&(--(%%#
Mati|ph|6.96|126.22|mmnnnmlmmmmm301145533443
Arjawinangun|id|-6.65|108.41|llmnmmmnnnnm65540/+**/67
Le Plateau-Mont-Royal|ca|45.53|-73.58|FINWafihcYQJ1///000//101
Funchal|pt-30|32.67|-16.93|^^^_bdeffdb_/..-+''&)0.0
Kishanganj|in|26.10|87.96|fhnpoonnnnkh%%%'+/41.'##
Yautepec|mx|18.88|-99.07|loqrqonmlmll%#%&+3454,&%
Jataí|br|-17.88|-51.72|kllkkjkmnnll;97/)'&'*26:
Azare|ng|11.67|10.19|mpsvtronorpm###&),02-&##
Nantou, Taiwan|tw|23.92|120.66|_acfhjjjjheb555567573235
Ipojuca|br|-8.40|-35.06|lllkjihhikll87;:>??<7224
Lahad Datu|my|5.02|118.33|kklmnmmmmmll;631346659;=
Subulussalam|id|2.66|97.88|mnnonnnnnnnn1,.//-,12575
Paragominas|br|-3.00|-47.35|nmmmnnoopppoA?BAB961234:
Bukama|cd|-9.20|25.85|llmmnnnoppnl212,%###&+14
Ponnāni|in|10.77|75.93|noppolkklmnn##%),:;80/*&
Tanza|ph|14.68|120.94|mmoppnmlmmmm'&&'/69;84.)
Inzai|jp|35.83|140.16|VWZ_dgjlid^X./5347737510
Bhairab Bāzār|bd|24.05|90.98|hknoonnnnnli%&'-13430*%#
Hindaun|in|26.73|77.04|dhotwvqopplg%%%%&(//)%%#
Jamālpur, India|in|25.31|86.49|einssqonnnkg%%%%'*0.,'##
Abū Tīj|eg|27.05|31.32|bdhnrsssqnhc############
Coatepeque|gt|14.70|-91.86|ijkkkjjjiiii'&'+5;89;7+(
Baraki|dz|36.67|3.10|]]acgknokgb^//.-,&%&*+/.
Robāţ Karīm|ir|35.48|51.08|VY_flrutoh^X-,//,'&&&*+,
'Ākra|iq|36.73|43.88|VX^dkquuqi_W0.//+&&&&*+-
Sandy Springs|us|33.92|-84.38|XZaeilnmje^Y0./--/0.,*-/
Burbank|us|34.18|-118.31|^^aceimmkgb]***'%###%&')
Taling Chan|th|13.78|100.46|noprqpooonnm%&'*124573)%
San Justo|ar|-34.68|-58.56|ljiea][_bdgk,,,-+*+*+.,,
Hòa Bình|vn|20.82|105.34|cdgjnnnnmkhe-.1135673.+)
Saint-Paul, Réunion|re|-21.01|55.27|hhhfecbbcefg789642332515
Ourense|es|42.34|-7.86|VX[]bgiifaYW51332.,,/555
Nāgaur|in|27.20|73.73|fiouxvsqrrmh###%&&**'###
Riacho Fundo II|br|-15.90|-48.05|jjjjiiiklljj><<0(&%(*3;>
Green Bay|us|44.52|-88.02|HJPXagihdZRK0-/0//./././
Mityana|ug|0.42|32.02|kkkjiiijjjjj217;:0.14984
Jizan|sa|16.89|42.55|mnpsuvvuuspn##%###%%####
Texcoco de Mora|mx|19.51|-98.88|dfhiigefdddc&%'*-0231+(%
Bang Bon|th|13.66|100.40|noprqpooonnm%&'*124573)%
Nikopol|ua|47.57|34.39|MNT]eikke[TN0.--//-+,-./
Santa Maria, CA|us|34.95|-120.44|_^_abdeffeb_+,+(&%##%'(*
San Francisco De Borja|pe|-12.09|-77.00|fggecbaaabce'()'&%%%&%''
Yidu|cn|36.77|118.42|ORYbhlmlhbXQ')(++.22-++)
Nancy|fr|48.68|6.18|QSW]aeggc[UR633131110446
Kuala Krai|my|5.53|102.20|llmnonnnnmlk4../213469==
Zhonghe|cn|28.45|108.99|RUYaehkkgaZU216565210421
Puyang Chengguanzhen|cn|35.71|115.03|PT[djnnmicYR&((+*,0/,**(
Ikeda|jp|34.82|135.43|UUYafimnje^W787326646336
Waterloo|ca|43.47|-80.52|JKPXafhgcZSM62110/.-/224
Ambala Sadar|in|30.34|76.86|bfkqutqopnje&&&%&(--(%%%
Chinautla|gt|14.70|-90.50|ghjkjiiihhgg-+,-8=<<=:1.
Salzgitter|de|52.16|10.42|PRU[adffaZTQ422022431325
Ville-Marie|ca|45.50|-73.57|HIOWafihcZRK0///000./101
Bhiwadi|in|28.21|76.86|cgmsvuqoppke%%%%&'-,(%%%
Būndi|in|25.44|75.64|fjpuxvpnpqmh####%(-.(%%#
Miryalaguda|in|16.87|79.56|lortvspoooml##%%&*,,+*&#
Daxing|cn|39.74|116.33|NRYcimnlhaVO%%&((-.,*(&%
Assis|br|-22.66|-50.41|mmlkgghjklll641,++)),003
Santa Cruz do Capibaribe|br|-7.96|-36.20|nmmljihiklmm77;:=>=:3013
Yezhou|cn|30.60|109.72|RUZbehkkfaYT102353321430
Hidalgo del Parral|mx|26.93|-105.67|acfjmolkihda&%%%&)00-(%%
Saijō|jp|33.92|133.18|STX^cfijgb[U555227756114
Jena|de|50.93|11.59|OPTZ_dffaYSO412021421225
Wichita Falls|us|33.91|-98.49|Y]bgkorrmgaZ))++-+)***)*
Brantford|ca|43.13|-80.27|JKPXafihd[SM30010..-/112
Gera|de|50.88|12.08|NPTZadffaYSO311/21421225
Tuyên Quang|vn|21.82|105.21|cdhlopppolie--0013550-**
Al Fāw|iq|29.97|48.47|achnvz{{xric*()(%####%(*
Angoche|mz|-16.23|39.91|nnnmkjijkmnn423.***'&&)/
Depok, Indonesia|id|-7.76|110.43|mmmnmmmmmmmm7752-,('(,36
Toride|jp|35.90|140.08|VWZ_dgjlid^X./5347737510
Mazyr|by|52.04|29.22|JLR[cfggaXQL20/-001./002
Kamloops|ca|50.67|-120.32|KMSX^bff_VNJ/-,,//-,--/0
Mazabuka|zm|-15.86|27.75|kklkjhgjnpol40-&#####&,2
Lakeland|us|28.04|-81.95|efhknoppnlhe++*)+2451,**
Zhezqazghan|kz|47.79|67.71|CEM]flmldYNF,+***)(''*++
Pailou|cn|30.80|108.39|TW]dgjmnic]V0/1343202541
Lo Prado|cl|-33.44|-70.73|hgea[YYZ]adg'))(((''('&&
Tizi Ouzou|dz|36.71|4.05|ZZ^aejmnjfa[0/..-'&'*,//
Pulandian|cn|39.40|121.97|KNT[cgijg_UN'''*,.1/++*(
Helsingborg|se|56.05|12.69|OPSY^bed_XTP632001222557
Abreu e Lima|br|-7.91|-34.90|mmmllkjjklmm87;:>??<7214
Kot Addu|pk|30.47|70.97|cflrxyvutqkf&'(('()''%%%
Bouaflé|ci|6.99|-5.74|oqqpnmkklmnn&)-.220233,'
Kara|tg|9.55|1.19|qrsrpmlkloqq%&(,016980&#
Clovis|us|36.83|-119.70|Z^bfkpsroiaY+++(&%##%&)+
Kafue|zm|-15.77|28.18|jkkjiggjmonk51.&#####&-3
Campo Mourão|br|-24.04|-52.38|kkjhdcdfgijk430--,++-002
Salaqi|cn|40.54|110.51|FKRZcgifaXOG'&()+-20.)''
Kalulushi|zm|-12.84|28.09|jjjjjihknomj;65)%####(2:
Lewisville|us|33.05|-96.99|Y[bfjnqqmgaZ+*,,.+))++*+
Oued Zem|ma|32.86|-6.57|^_cdhlqpmhc_*+,+)&%&'*++
Weldiya|et|11.83|39.59|hjklmnkjjiih&&')+-,.,)&&
Soyībug|in|34.08|74.71|ORW^cgihfaYR)*+,,+,+)'&'
Kiselëvsk|ru|53.99|86.66|BEMVafhe^TIC2/./10111354
Jishu|cn|44.32|126.80|AGPZchjhdYMD*)+,0132.-++
El Kelaa des Srarhna|ma|32.05|-7.41|_begjnrrnjea**+)'%%&')**
Séguéla|ci|7.96|-6.67|pqqpnmkklmnn%'+-014772)%
Ourinhos|br|-22.98|-49.87|lmljgggijlll753-,+**,014
Totonicapán|gt|14.91|-91.36|defggfeeeddd)(),6<:;<9.+
Ad-Damir|sd|17.60|33.97|lorvyywwwvqm######%&%###
Jagtiāl|in|18.79|78.92|lpsvxsnmnoml%%%&&,21,(%#
Woking|gb-eng|51.32|-0.56|TTWZ_beda[WT5200/..//344
Roorkee|in|29.87|77.89|cflruspponje&%&%&)-.)%%%
Edéa|cm|3.80|10.13|nonnmljjklmm(+35788=<<2*
Yuxi|cn|24.36|102.54|]_dfggfgfc_],)*,059831++
Lincoln, England|gb-eng|53.23|-0.54|STVY^adcaZVS53110//0/345
Poá|br|-23.53|-46.34|jjjhfedefhhi<8711./-2569
Bashan|cn|27.77|116.05|VX^eilpolfaX117555/0,+./
Nkpor|ng|6.15|6.83|oqqonlkklmno%&*-135561'%
Berbérati|cf|4.26|15.79|mnnmlkjjjkll&)-/210358.'
Sangla Hill|pk|31.72|73.38|bejpuwsrrpjd)*+,+-00,'&'
Tongren|cn|35.51|102.02|KOSY]_cb]VQM(),-25645/(&
Tyler|us|32.35|-95.30|Z^bgjnpqmhb[-,-,-,++++,-
Male|mv|4.18|73.51|mmnnnmmmmmmm*(+.41323421
El Cajon|us|32.79|-116.96|^^_behkljfb^**)'&%%%%%')
Piacenza|it|45.05|9.69|RU[afjllgaXS.-.01.,..02/
Gardez|af|33.60|69.23|LNT]cgihe^VP%%*.-))(''(%
Zhanaozen|kz|43.34|52.86|NOU_gmpoh_UP*)*)('&&'))*
Gangu Chengguanzhen|cn|34.74|105.33|MQV^bfgfaYTN(*,.012031+&
Teziutlan|mx|19.82|-97.36|bdfhhhfgedcb+)++,24451-*
Kolda|sn|12.89|-14.94|qtvvvrnmnpqq####&,385,%#
Udgīr|in|18.39|77.12|losuvqmlmnlk##%&&-//.)%#
San Mateo, CA|us|37.56|-122.33|Z]^_bdeffd_Z-..*(%##%'+.
Viseu|pt|40.66|-7.91|WY[^bgijgaZX41221,**.333
Nagda|in|23.46|75.42|hkquvsmkmomj####%+11+%%#
Moers|de|51.45|6.63|RSW[adffb[VR733122433458
Brandon|us|27.94|-82.29|dfhknooonlhe+**)*1361,**
Buzău|ro|45.15|26.83|NQW_eikke^VO/..-10.+,,,.
Reus|es|41.16|1.11|XY]_chkkgc]Y0.../,*+..//
Prabumulih|id|-3.43|104.23|mnnooooooonm4045310//587
Itabaiana|br|-10.69|-37.43|nmnmkjiijlmm3458<=>;5210
Francistown|bw|-21.17|27.51|nmlkiffimnnn.+*(%%##%(,-
Isehara|jp|35.40|139.31|UVY_dgjlhc^X./433785740.
Queluz|pt|38.76|-9.25|[]abehjkhe_]1010-'&&+112
Betūl|in|21.90|77.90|hlptvrkjlmki%%&%%,33-'%#
Chikushino-shi|jp|33.50|130.52|TVZafhlmid^W767227865036
Turgutlu|tr|38.50|27.70|VX[bhmopke^W1//.,)*,)*-1
Lida|by|53.88|25.30|JLQYadff_WPL541/012/0124
Taitung|tw|22.76|121.14|ddfijlllljhe554356475446
San|ml|13.30|-4.90|orvwvsomnrro##%#)-25/)##
Jahānābād|in|25.21|84.99|eiotvtpoonkg%%%%&)00,&##
Lethbridge|ca|49.70|-112.82|KMRX_dhhbYQL+*++-.+*+))+
Velikiye Luki|ru|56.34|30.54|IKPYaege^VOK631/22112335
Kashipur|in|29.21|78.96|cflrusooonje&%&%&(..)%##
Rialto|us|34.11|-117.37|]^_cglqqmhb[)))'%#%%%&&(
West Bromwich|gb-eng|52.52|-1.99|SSVY^adc_ZVS531100000355
Ghazīpur|in|25.58|83.59|fiouvupopolg%%%#%(..+&##
Tanjung Pandan|id|-2.73|107.63|mmnooooononm5/3542/--489
Ikere-Ekiti|ng|7.50|5.23|oppnmkjiklnn%'+.146573(%
Hildesheim|de|52.15|9.95|PRU[adffaZTQ422022431325
Kharian|pk|32.82|73.89|bdiouvrpqojd*+,-,.23-('(
Bendigo|au|-36.76|144.28|lkhc^ZY[^cfi--,+,..,-..,
Rantauprapat|id|2.10|99.83|nnooppoooonn40232/0348:7
Nkayi|cg|-4.18|13.29|klmmlihhikkk-.00,%#&)031
Amaravati|in|16.51|80.52|knqsusooonml##%%'+//,+&#
Pārsābād|ir|39.65|47.92|UVZchnpokd[V)*+*+(''(**)
Lahān|np|26.72|86.48|egmpqpnonnkf%%%&)+1.+&##
Liberec|cz|50.77|15.06|MNRY^bdd^XRN312022421214
Nagapattinam|in|10.76|79.84|klnpssrqpnlk&%%%&&()).0,
Qurayyat|sa|31.33|37.34|]adkpsuusmf_((&%#####%%'
Buxar|in|25.58|83.98|fiouvupopolg%%%#%(..+&##
Portmore|jm|17.97|-76.89|lllmmnnonmmm+)++400153.-
Santa Rosa, Argentina|ar|-36.62|-64.29|nlie_[[_bfjm,,+*)))'*-+,
Palma Soriano|cu|20.21|-75.99|jjjkklnnmmkj))+,1.1143-*
Pushkino|ru|55.99|37.83|HIOXadfe]UMI830012111326
Khushāb|pk|32.30|72.35|bdjpuwtrroid)*,-+,//,(&'
Lafiagi|ng|8.85|5.42|qstronlkmnqq#%'*.1125/%#
Caieiras|br|-23.36|-46.74|iiiheddefhhi?:90/..-/57;
Xincheng|cn|41.71|82.93|JQZdhlmmhaUL''&&')+*'&&&
Pasrur|pk|32.26|74.66|adipuuqppnic(()))+/0+&%&
Belawan|id|3.78|98.68|nnooonnnnnnn0+-/0-.22564
Pano Aqil|pk|27.86|69.11|ehnuyywutrmg%%%%%%&&%###
Piatra Neamţ|ro|46.92|26.33|KMSYadffaYSM0/0/332..-./
Cabudare|ve|10.03|-69.26|klmllkkllllk(((,/541/10,
Erlangen|de|49.59|11.01|OQU[adffaYSO623032321236
Tepexpan|mx|19.61|-98.94|dfhiigefdddc&%'*-0231+(%
Tivaouane|sn|14.95|-16.82|mnpppponopqo#####&*0.'##
Entebbe|ug|0.06|32.48|kkkjiiijjjjj217;:0.14984
Davenport|us|41.52|-90.58|KNU]ejlkg_UN.-/11/.---..
Darnah|ly|32.77|22.64|[]acgjkljhc^0.*'&###%(*/
Dayrūţ|eg|27.56|30.81|bdhmqstsqnhd############
Edison|us|40.52|-74.41|PQV^dilkgaXS/.0///..--.0
Curicó|cl|-34.98|-71.24|ihe_[YX[]adg'(''()((('''
Kangsŏn|kp|38.94|125.58|KOU^diklhaVM))),-/41,+,*
La Vega|do|19.22|-70.53|hijkkllmmlji1//.00444542
Shāhzādpur|bd|24.18|89.60|gjoqpnnnnmkh%%&*.131/*%#
Tulancingo|mx|20.08|-98.37|dfhjjhggeedc)()+,1325/,(
Yono|jp|35.88|139.63|VWZafhlnjd^X-.434785850/
Apatzingán|mx|19.09|-102.36|jlnppmkkjkkj%%#%'2767-&%
Hillsboro|us|45.52|-122.99|TVX[adhhe^WT73640-()+268
Mormugao|in|15.39|73.81|nnooomkklnoo###%(:>=2+&#
Seoni|in|22.09|79.55|hlquwsmlmnli%&&%%.44-'%%
Shabqadar|pk|34.22|71.55|abgmsvtrqnhb)+./,*,.+(((
Sabanalarga|co|10.63|-74.92|nnooooooonnn###'--+/13-&
Jishou|cn|28.32|109.73|TW[cgjnnid]V31545310.221
Ngong|ke|-1.35|36.67|hiigfedeghgg-+165+)+)-70
Francisco Beltrão|br|-26.08|-53.05|jjigbbadegij430///.-/211
Sebeta|et|8.92|38.62|giiiigeefggg('*-/0/1/,)'
Artëm|ru|43.36|132.19|EHOW]aegcZPG((,-3453.-+*
Tsuyama|jp|35.05|134.00|RSW^cfjlgbZT<:922574646=
Limerick|ie|52.66|-8.62|TUWY]_ba^ZWU:765547768::
Aurangābād, India|in|24.75|84.37|fjpuwupooolg%%%%&)11,&##
Lampa|cl|-33.29|-70.88|hgea[YYZ]adg'))(((''('&&
Sungai Penuh|id|-2.06|101.39|mlmnnnnnopom415642234799
Ukhta|ru|63.57|53.69|?AIQXad_WOGB854222245789
Japeri|br|-22.64|-43.65|mnlkhhhhijjl9341/-,,/479
Nakhon Si Thammarat|th|8.43|99.97|mnopoooonmll0)*.54457986
Shuifu|cn|28.63|104.41|VY^ehjllhb^X./02464255//
Kani|jp|35.40|137.06|TUYaehlmjd]V535336856316
Ōnojō|jp|33.54|130.48|VW[bfimnje_X876216655058
Kot Radha Kishan|pk|31.17|74.10|bekqvvrqqpjd())))*..*&%&
Al Jumayl|ly|32.85|12.06|_adgjmopnkfa*('%&###%&(*
Maldonado|uy|-34.90|-54.95|ihgd_][]_beh/0-/./..././
Venlo|nl|51.37|6.17|RSW[adffb[VR833122333558
Mairiporã|br|-23.32|-46.59|iiiheddefhhi?:90/..-/57;
Novara|it|45.45|8.62|SV[aeilkgaXT.-.130-//22/
Shūshtar|ir|32.05|48.85|_bgmtz}{xqga-+,+'####&++
Al-Musayab|iq|32.78|44.29|^cgmty{{wpf_))('%####%'(
Parintins|br|-2.63|-56.74|mmmmnnnopppo?=A?=73-,./6
Hedong|cn|23.92|115.78|^_cgjlmmlifa,-013734.))+
Hinganghāt|in|20.55|78.84|koswytnmnpnk%%%&%-20-'%#
Zonguldak|tr|41.45|31.79|TUX]bfiifaZU5321//*,,/04
Iğdır|tr|39.92|44.05|LNT[bhllh_VN+,-02-*()+++
Kawachi-Nagano|jp|34.44|135.58|RSW]ceijgbZU666338867325
Eastbourne|gb-eng|50.77|0.28|TTWZ^adda[WU520/.-.//244
Dhamtari|in|20.71|81.55|jmrvxsmlmnlj%%%&&,22-'%#
Delta|ca|49.09|-123.05|QSUX]_dd_XTQ8463/.*+-588
Orsha|by|54.51|30.40|IJOXadfe^VOK742011202447
Worcester, England|gb-eng|52.19|-2.22|STVZ^bddaZVS52110//0/355
Las Cruces|us|32.31|-106.78|[^cglqqolgaZ''&&&',+)(&'
Székesfehérvár|hu|47.19|18.41|ORW_dhjje]UP/../0/0...00
Lagarto|br|-10.92|-37.65|nnnmkiiikmnn3457<<<95010
Sidi Slimane|ma|34.26|-5.93|^_cdgjmnkhc_.--,*&#%(,.-
Leme|br|-22.19|-47.39|kkkjgfghjjkk:64-,***,137
Iida|jp|35.52|137.82|NOSZadghd]VP856447;87338
Los Puertos de Altagracia|ve|10.71|-71.52|nnooopqqpooo%#%'+*)*-.+&
South Bend|us|41.68|-86.25|LNT[dikif^UO30010...-//1
Kansk|ru|56.20|95.72|?CMV_ghe[SH@1/./12132243
Chilliwack|ca|49.17|-121.95|OPSW[_cd_XQN636320,,/587
Queenstown Estate|sg|1.29|103.80|lmnnnnnmnnml2.2321322499
Argenteuil|fr|48.95|2.25|SUX]aeggc]WT52222////344
Khanty-Mansiysk|ru|61.00|69.03|=?IQZbeaYPE?2/0./1031222
Isulan|ph|6.63|124.61|nnoponmnnnon/--,14422310
Mbaké|sn|14.79|-15.91|psuvvtqppstq#####'+1.'##
Pavlohrad|ua|48.53|35.87|KMR]dhjjdZRM1/..00/,--.0
Burayu|et|9.04|38.66|effgfecccddd((*-01/2/,)(
Chilakalūrupet|in|16.09|80.17|loqsvtpppoml%##%&),-,+'%
Malappuram|in|11.04|76.08|mnppnkjjllll##%)*573./)&
Ébolowa|cm|2.90|11.15|lmklkjiijjkk(,2463.19;4*
Dartmouth|ca|44.67|-63.58|LLOU[bffbZTO1/000/.--013
Orihuela|es|38.08|-0.94|[]acfkmnjfa]1//-,('(+-/0
Sangju|kr|36.42|128.16|PRXafjklhcYR**+,,.21-*,*
Perling|my|1.48|103.68|lmnnnnnmnnml2.2321322499
Albany|us|42.65|-73.76|LNSZchkje]UN0/1010/...01
São Cristóvão|br|-11.01|-37.21|mmnmkjiijlmm3468<=>:621/
Medina Estates|gh|5.67|-0.16|nooomljjkmnn+,01482146/,
Chakwal|pk|32.93|72.85|_chmsuqppnhc*+-.-.23.)'(
Ngã Bảy|vn|9.81|105.82|mnopommmmmmm+)*,24557730
Gillingham|gb-eng|51.39|0.55|TTWZ^beda[WT520//.../243
Suruç|tr|36.98|38.43|WY_flruuqjaY1//,*'),)),/
Huacheng|cn|24.07|115.61|^adhkmoomjfa,.224623.)*+
Ocaña|co|8.24|-73.36|hhiiiiiiihhh**-12000244.
Hồng Ngự|vn|10.80|105.35|nnpqponnmmmm('),144576/,
Daoukro|ci|7.06|-3.96|prqpomlklmoo&(+.020/23*&
Tokuyama|jp|34.05|131.82|STX^dfjlhc[V:8821675515:
Ţimā|eg|26.91|31.43|cehnrtttrnhd############
Donghae City|kr|37.54|129.11|QRW^dgijfbYS*,,,,/22.,+)
Standerton|za|-26.93|29.24|iihfcaadghhi2.-)&&%%'-12
Kanoya|jp|31.38|130.85|YZ^cfhlmkgb[65834:898335
Mokopane|za|-24.19|29.01|kkjhfdcfijjk.,+(&%%%%*./
Dikirnis|eg|31.09|31.59|aacfjmnnmjfc,*(&%####&'*
New Bedford|us|41.64|-70.93|PPTZagjie^XR/.0//0.--..1
Lāhījān|ir|37.20|50.01|WWY^ejllid^Y/021.**+.21/
Leuven|be|50.88|4.70|RSW]adffb[VS753121332657
Mezhdurechensk|ru|53.69|88.06|AEMWafhe]TIC0--.00111232
Bānswāra|in|23.54|74.44|ilrvwtomoqnk#####)//*%##
Jolo|ph|6.05|121.00|nnmmmlkkllmn0-.,/2210333
Elbasan|al|41.11|20.08|QRVZaehid]WR10131.*+..11
Ijok|my|3.32|101.40|nnoooonnnnnm626750246;>:
Vista|us|33.20|-117.24|aabcegjkjgd_**)'&###%&')
Davie|us|26.06|-80.23|ghijlnoonlig,+*+.44651-+
Errachidia|ma|31.93|-4.43|]adhlruuoic^&''&'&&'('&'
Twifu Praso|gh|5.61|-1.55|nooonlkjklnn*,037:548<3,
Red Deer|ca|52.27|-113.80|FINV^bed_WMH+)**-1/.-)))
Solikamsk|ru|59.67|56.74|ADLT]cfaYQHC:5422324589:
El Progreso|hn|15.40|-87.80|jlnonmmmmljj1,**/5576741
Chirmiri|in|23.19|82.35|finsvsmllljg&&&%&-44.'%%
Barra do Piraí|br|-22.47|-43.83|llkigffghijk:551/,,+/59:
Chikusei|jp|36.32|139.98|UVZaehlmid^W,.33479684/-
Sungailiat|id|-1.85|106.12|lmmnmmmnmnml4/35310//598
Arezzo|it|43.46|11.88|VWZ_dhllgaZV0..10-**/131
Calasiao|ph|16.01|120.36|mmopponmmnnm%%&*35:<91)&
Glazov|ru|58.14|52.66|BDKT^dfcZQID833013123778
Rosarito|mx|32.36|-117.05|babcdeghhfeb**)'&####%')
Kallithéa|gr|37.95|23.70|YZ]bglookeaZ,-,+)&%&&)-.
Ahar|ir|38.48|47.07|MOT[bhllgaUO--000*('',,,
Juan Díaz|pa|9.04|-79.44|klmmlkkkkkjk,*),67996:;3
Yên Bái|vn|21.72|104.91|cehlopponlie,,/023661-*)
Grogol|id|-7.60|110.82|mmmnmmmnnnnm7742-+''(+26
Nāḩiyat al Iskandarīyah|iq|32.89|44.35|^cgmty{{wpf_))('%####%'(
Puerto Barrios|gt|15.73|-88.60|jlnooonnnmjj0,+*.78:7621
Bakwa|cd|4.13|27.40|pqpnmlkkllnn(),03/1242,)
Itārsi|in|22.61|77.76|hlqvxtmlmoli%%%#%+33,&%#
Votuporanga|br|-20.42|-49.97|nnnmkjkmnonn742+('&&(.14
Si Maha Phot|th|13.97|101.51|oqrrqonnnnon%&)-478:83(%
Hà Tiên|vn|10.38|104.49|mmoppnnnmmml*(*-2657870-
Masjed Soleymān|ir|31.94|49.30|_bglty{zwpga,+,*&####&*+
Los Rastrojos|ve|10.03|-69.24|klmllkkllllk(((,/541/10,
Vasco da Gama|in|15.40|73.82|nnooomkklnoo###%(:>=2+&#
Torbat-e Jām|ir|35.24|60.62|VX^ekprplf^W,./,)%###&(*
Thākurgaon|bd|26.03|88.47|fhmonnmnnmkh%%%(-1520'##
Barakaldo|es|43.30|-2.99|WX[]beggeb[X524530/01355
Ermelo|za|-26.53|29.98|hhgec__cfggh1-,)&&%%'-11
Klagenfurt am Wörthersee|at|46.62|14.31|MPUZ_dffaYSN../24443111/
Linxi|cn|39.71|118.45|MQXahkllhaVO&&')*.1/++(&
Tiébo|sn|14.63|-16.23|ortutsqoprsq#####&+0/'##
Gangtok|in|27.33|88.61|XY^abdcdcb^Z%%')/4751'%#
Datia|in|25.67|78.46|eipuxwqnpplg%%%#%(//)%%#
Sakado|jp|35.96|139.39|TUY_dgklhc]W,.33479683/-
Sakata|jp|38.92|139.85|OPTZbfikgaXR@==6658779<A
Ust’-Ilimsk|ru|58.00|102.66|<BLS[fheZPE<2/-.10000234
Girona|es|41.98|2.82|YY]_chkkhc]Z0//00,*,.///
Renton|us|47.48|-122.22|TVX[adggd]VT6352.,(),156
Chust|uz|41.00|71.24|KNU^djlkf]SM,----*)'&)+,
Kalmunai|lk|7.41|81.83|kmnnnnnnnmlk+))-+++-.141
Udine|it|46.07|13.24|QSW]bfhhc]VR/.0244332210
Xinzhai|cn|36.40|118.62|ORXagjlkgbXQ()),,.32-,,)
Phagwāra|in|31.22|75.77|adjquuqppnic&&&&&(,+(%%%
Izumisano|jp|34.42|135.32|UVYaehlmjd^W556226646324
Trier|de|49.76|6.64|PRV[adffbZTQ633132331447
Ginowan|jp|26.26|127.76|bbdfilnnmjgd:886887:::8:
Inda Silasē|et|14.10|38.28|jlmnnmjikkkj&&&'*+-/+(&&
Negara|id|-8.36|114.62|kllllkkllmml8741+*'&%',4
Caçapava|br|-23.10|-45.71|iiiheddefghi;760/..,0469
Qaşr Bin Ghashīr|ly|32.68|13.18|_adhlpqrolfa,*(&&%##%'),
Renala Khurd|pk|30.88|73.60|bfkqvwsrrpje'(()(),,)&%&
Punta Cana|do|18.58|-68.40|kkllmnnnnnlk61/001544466
Roanoke|us|37.27|-79.94|TVZbgjllhc[U.-//0.0/-,-.
Yanjia|cn|29.83|107.00|VY_ehkooic]W0/13550/2541
Kangding|cn|30.00|101.96|NPRUXY[[YURO)).27<=;:3+'
Suifenhe|cn|44.40|131.15|CGNXadggbYME'(*,1343.,*(
Airoli|in|19.15|73.00|mnpppollmppn#####3<;2(%#
Shahrak-e Pardīsān|ir|34.56|50.80|VY_flsutpi_X-,//,&&%&)+,
P’yŏngsŏng|kp|39.25|125.87|JNT^eiklgaUL))),.042,,,*
Tājūrā’|ly|32.88|13.35|_adhlpqrolfa,*(&&%##%'),
Sentul|my|3.18|101.68|mnnnnnnnnnmm846:51346:?<
Seri Manjung|my|4.20|100.67|lmmmmmmmmmml302540247:<7
Bandar Mahkota Cheras|my|3.05|101.80|mnnnnnnnnnmm846:51346:?<
Alasia|ng|6.47|3.17|nooomlkjklnn&'+-142021+%
Raja Jang|pk|31.22|74.25|bekqvvrqqpjd())))*..*&%&
Model Town|pk|31.48|74.33|bekqvvrqqpjd())))*..*&%&
Subotica|rs|46.10|19.67|ORXaeikkf_WQ////00/-..00
Nyagatare|rw|-1.30|30.32|hihhghhiihhh638:7,*-29:8
Sabt Alalayah|sa|19.58|41.96|fhjlorrrpmif&%'''%%&%%&%
Sakiet ez Zit|tn|34.80|10.76|^_behmppmid_)((''%%%'(((`;

Object.assign(PLACES, {
  "@Amsterdam": [["Rijksmuseum", "Rijksmuseum", "Museum in Amsterdam, Netherlands", 0, "u"], ["Van Gogh Museum", "Van Gogh Museum", "Art museum in Amsterdam, Netherlands", 0, "u"], ["Anne Frank House", "Anne Frank House", "Museum in Amsterdam, Netherlands, dedicated to Jewish wartime diarist Anne Frank", 0, "u"], ["Canals of Amsterdam", "Canals of Amsterdam", "Grachten dug in the 17th century during the Dutch Golden Age; UNESCO World Heritage Site", 1, "o"]],
  "@Rotterdam": [["Erasmusbrug", "Erasmusbrug", "Bridge in Rotterdam, Netherlands", 0, "l"], ["Euromast", "Euromast", "Observation tower in Rotterdam, Netherlands", 0, "l"], ["Kinderdijk", "Kinderdijk", "Farm village in the Netherlands", 1, "l"], ["Markthal", "Market Hall (Rotterdam)", "Residential building with market hall underneath, located in Rotterdam, Netherlands", 0, "l"]],
  "@The Hague": [["Mauritshuis", "Mauritshuis", "Art museum in The Hague, Netherlands", 0, "u"], ["Binnenhof", "Binnenhof", "Complex of buildings in The Hague, the Netherlands", 0, "c"], ["Scheveningen", "Scheveningen", "District of The Hague", 0, "n"], ["Peace Palace", "Peace Palace", "International law administrative building in The Hague, Netherlands", 0, "l"]],
  "@Utrecht": [["Dom Tower of Utrecht", "Dom Tower of Utrecht", "Church tower in the city of Utrecht, Netherlands", 0, "rl"], ["Rietveld Schröder House", "Rietveld Schröder House", "House in the Dutch city of Utrecht built in 1924 by Gerrit Rietveld", 1, "l"], ["De Haar Castle", "De Haar Castle", "Castle complex in Haarzuilens, the Netherlands", 0, "c"], ["Centraal Museum", "Centraal Museum", "Museum in Utrecht, Netherlands", 0, "u"]],
  "@Schiermonnikoog": [["Schiermonnikoog National Park", "Schiermonnikoog National Park", "National park in the Netherlands", 0, "n"], ["Noordertoren", "North Tower (lighthouse)", "Lighthouse in the Netherlands", 0, "l"], ["Wadden Sea", "Wadden Sea", "Intertidal zone in the southeastern part of the North Sea", 1, "n"], ["Mudflat hiking", "Mudflat hiking", "Type of walking recreation", 0, "n"]],
  "@Maastricht": [["Basilica of Saint Servatius", "Basilica of Saint Servatius", "Church in Maastricht, Netherlands", 0, "r"], ["Bonnefantenmuseum", "Bonnefantenmuseum", "Museum in Maastricht, Netherlands", 0, "u"], ["Vrijthof", "Vrijthof", "Square in Maastricht, the Netherlands", 0, "o"], ["Mount Saint Peter", "Mount Saint Peter", "Hill in the Netherlands and Belgium", 0, "n"]],
  "@Brussels": [["Grand-Place", "Grand-Place", "Main square in Brussels, Belgium", 1, "o"], ["Atomium", "Atomium", "Architectural landmark originally constructed as the centerpiece for Expo 58 in Brussels", 0, "l"], ["Manneken Pis", "Manneken Pis", "Bronze sculpture and fountain by Jérôme Duquesnoy the Elder in Brussels, Belgium", 0, "l"], ["Magritte Museum", "Magritte Museum", "Art museum in Brussels, part of the Royal Museums of Fine Arts of Belgium", 0, "u"]],
  "@Bruges": [["Belfry of Bruges", "Belfry of Bruges", "Medieval bell tower", 1, "l"], ["Church of Our Lady", "Church of Our Lady, Bruges", "Church in Bruges, Belgium", 0, "r"], ["Groeningemuseum", "Groeningemuseum", "Art museum in Bruges, Belgium", 0, "u"], ["Markt", "Markt, Bruges", "Square in Bruges, Belgium", 0, "o"]],
  "@Ghent": [["Gravensteen", "Gravensteen", "Museum", 0, "c"], ["Saint Bavo's Cathedral", "Saint Bavo's Cathedral, Ghent", "Church in Ghent, Belgium", 0, "r"], ["Graslei", "Graslei", "Street in Ghent, Belgium", 0, "o"], ["Belfry of Ghent", "Belfry of Ghent", "Medieval tower in Ghent, Belgium", 1, "l"]],
  "@Antwerp": [["Cathedral of Our Lady", "Cathedral of Our Lady (Antwerp)", "Roman-Catholic cathedral in Antwerp, Belgium", 1, "r"], ["Plantin–Moretus Museum", "Plantin–Moretus Museum", "Museum in Antwerp, Belgium", 1, "u"], ["Central Station", "Antwerpen-Centraal railway station", "Railway station in Belgium", 0, "l"], ["Rubenshuis", "Rubenshuis", "Museum in Antwerp, Belgium, formerly the home and studio of Peter Paul Rubens", 0, "u"]],
  "@Paris": [["Eiffel Tower", "Eiffel Tower", "Tower located on the Champ de Mars in Paris, France", 0, "l"], ["Louvre", "Louvre", "Art and archeology museum in Paris, France", 0, "u"], ["Notre-Dame de Paris", "Notre-Dame de Paris", "Cathedral in Paris", 0, "r"], ["Sacré-Cœur", "Sacré-Cœur, Paris", "Roman Catholic church in Paris, France", 0, "r"]],
  "@Nice": [["Promenade des Anglais", "Promenade des Anglais", "Beach boulevard in Nice, France", 0, "n"], ["Nice Cathedral", "Nice Cathedral", "Cathedral located in Alpes-Maritimes, in France", 0, "r"], ["Matisse Museum", "Musée Matisse (Nice)", "Art museum in Nice, France", 0, "u"], ["Castle Hill", "Castle of Nice", "Fortified structure in Nice, France", 0, "n"]],
  "@Lyon": [["Basilica of Notre-Dame de Fourvière", "Basilica of Notre-Dame de Fourvière", "Building in Lyon, France (1872-)", 0, "r"], ["Vieux Lyon", "Vieux Lyon", "Renaissance district of Lyon, France", 1, "o"], ["Musée des Confluences", "Musée des Confluences", "Museum in the 2nd arrondissement of Lyon, France", 0, "u"], ["Parc de la Tête d'or", "Parc de la Tête d'or", "Urban park in Lyon, France", 0, "n"]],
  "@Marseille": [["Calanques National Park", "Calanques National Park", "National park in France", 0, "n"], ["Notre-Dame de la Garde", "Notre-Dame de la Garde", "Basilica located in Bouches-du-Rhône, in France", 0, "r"], ["Château d'If", "Château d'If", "Fortification near Marseille, France", 0, "c"], ["Museum of European and Mediterranean Civilisations", "Museum of European and Mediterranean Civilisations", "National museum of ethnology in Marseille, France", 0, "u"]],
  "@Bordeaux": [["Place de la Bourse", "Place de la Bourse, Bordeaux", "Square in Bordeaux, France", 0, "o"], ["Cité du Vin", "Cité du Vin", "Museum as well as a place of exhibitions", 0, "u"], ["Dune of Pilat", "Dune of Pilat", "Tallest sand dune in Europe", 0, "n"], ["Bordeaux Cathedral", "Bordeaux Cathedral", "Cathedral located in Bordeaux", 1, "r"]],
  "@Strasbourg": [["Strasbourg Cathedral", "Strasbourg Cathedral", "Cathedral located in Bas-Rhin, in France", 0, "r"], ["Petite France", "Petite France, Strasbourg", "Historic quarter of the French city of Strasbourg", 0, "o"], ["Palais Rohan", "Palais Rohan, Strasbourg", "18th-century palace, home of MBAS, MADS, and MAS", 0, "cu"], ["Strasbourg Museum of Modern and Contemporary Art", "Strasbourg Museum of Modern and Contemporary Art", "Art museum in Strasbourg, France", 0, "u"]],
  "@Toulouse": [["Basilica of Saint-Sernin", "Basilica of Saint-Sernin, Toulouse", "Church in Toulouse, France", 1, "r"], ["Cité de l'espace", "Cité de l'espace", "French theme park", 0, "u"], ["Canal du Midi", "Canal du Midi", "Canal in Southern France", 1, "n"], ["Capitole de Toulouse", "Capitole de Toulouse", "Center of municipal administration of Toulouse", 0, "l"]],
  "@Avignon": [["Palais des Papes", "Palais des Papes", "Palace and museum in Avignon, France", 0, "c"], ["Pont Saint-Bénézet", "Pont Saint-Bénézet", "Bridge in Avignon, France", 0, "c"], ["Pont du Gard", "Pont du Gard", "Ancient Roman aqueduct bridge that crosses the Gardon River in Vers-Pont-du-Gard, France", 1, "c"], ["Avignon Cathedral", "Avignon Cathedral", "Cathedral in France", 0, "r"]],
  "@London": [["Tower of London", "Tower of London", "Castle in central London, United Kingdom", 1, "c"], ["British Museum", "British Museum", "National museum in London, United Kingdom", 0, "u"], ["Westminster Abbey", "Westminster Abbey", "Gothic abbey church in London, England, UK", 0, "r"], ["Tower Bridge", "Tower Bridge", "Bascule and suspension bridge in London", 0, "l"]],
  "@Oxford": [["Bodleian Library", "Bodleian Library", "Main research library of the University of Oxford", 0, "l"], ["Ashmolean Museum", "Ashmolean Museum", "Museum in Oxford, England, UK", 0, "u"], ["Christ Church", "Christ Church, Oxford", "Constituent college of the University of Oxford in England", 0, "r"], ["Radcliffe Camera", "Radcliffe Camera", "Library building in Oxford, United Kingdom", 0, "l"]],
  "@Bath": [["Roman Baths", "Roman Baths (Bath)", "Museum and site in Bath, United Kingdom", 0, "cu"], ["Bath Abbey", "Bath Abbey", "Church building in Bath, Somerset, England, UK", 0, "r"], ["Royal Crescent", "Royal Crescent", "Row of 30 terraced houses laid out in a sweeping crescent in the city of Bath, England", 0, "o"], ["Pulteney Bridge", "Pulteney Bridge", "Grade I listed bridge in Bath, Somerset, England", 0, "l"]],
  "@Liverpool": [["Royal Albert Dock", "Royal Albert Dock, Liverpool", "Complex of dock buildings and warehouses in Liverpool, England", 0, "l"], ["Liverpool Cathedral", "Liverpool Cathedral", "Cathedral of the Diocese of Liverpool, Merseyside, England, UK", 0, "r"], ["The Beatles Story", "The Beatles Story", "Museum in Liverpool, England", 0, "u"], ["Walker Art Gallery", "Walker Art Gallery", "Art museum in Liverpool, Merseyside, England, UK", 0, "u"]],
  "@Manchester": [["John Rylands Library", "John Rylands Research Institute and Library", "Building on Deansgate in Manchester, England", 0, "l"], ["Science and Industry Museum", "Science and Industry Museum", "Museum in Manchester, England, UK", 0, "u"], ["Manchester Cathedral", "Manchester Cathedral", "Church of England cathedral in Manchester, England, UK", 0, "r"], ["National Football Museum", "National Football Museum", "Sports museum in Manchester, United Kingdom", 0, "u"]],
  "@York": [["York Minster", "York Minster", "Cathedral of York, North Yorkshire, England, UK", 0, "r"], ["The Shambles", "The Shambles", "Old street in York, England", 0, "o"], ["National Railway Museum", "National Railway Museum", "National rail transport museum in York, England, United Kingdom", 0, "u"], ["York city walls", "York city walls", "Grade I listed urban defence in York, United Kingdom", 0, "c"]],
  "@Brighton": [["Royal Pavilion", "Royal Pavilion", "Former royal residence located in Brighton, England, United Kingdom", 0, "c"], ["Brighton Palace Pier", "Brighton Palace Pier", "Pleasure pier in Brighton, UK", 0, "l"], ["Seven Sisters", "Seven Sisters, East Sussex", "Series of chalk cliffs by the English Channel", 0, "n"], ["The Lanes", "The Lanes", "Collection of narrow lanes in Brighton, England", 0, "o"]],
  "@Edinburgh": [["Edinburgh Castle", "Edinburgh Castle", "Castle in Edinburgh, Scotland, UK", 0, "c"], ["Arthur's Seat", "Arthur's Seat", "Mountain in Edinburgh, Scotland, UK", 0, "n"], ["Royal Mile", "Royal Mile", "Succession of streets forming the main thoroughfare of the Old Town of the city of…", 0, "o"], ["National Museum of Scotland", "National Museum of Scotland", "Combined museum in Edinburgh", 0, "u"]],
  "@Glasgow": [["Kelvingrove Art Gallery and Museum", "Kelvingrove Art Gallery and Museum", "Museum and art gallery near Glasgow in Scotland", 0, "u"], ["Glasgow Cathedral", "Glasgow Cathedral", "Church in Glasgow, Scotland, UK", 0, "r"], ["Glasgow Necropolis", "Glasgow Necropolis", "Cemetery in Glasgow, Scotland, UK", 0, "c"], ["Loch Lomond", "Loch Lomond", "Freshwater lake in Scotland, UK", 0, "n"]],
  "@Cardiff": [["Cardiff Castle", "Cardiff Castle", "Castle in Cardiff, Wales", 0, "c"], ["National Museum Cardiff", "National Museum Cardiff", "Main site of the national museum of Wales, United Kingdom", 0, "u"], ["Cardiff Bay", "Cardiff Bay", "Bay and area created by the Cardiff Barrage in South Cardiff, Wales", 0, "n"], ["Caerphilly Castle", "Caerphilly Castle", "Castle in Caerphilly, Wales", 0, "c"]],
  "@Belfast": [["Titanic Belfast", "Titanic Belfast", "Convention center", 0, "u"], ["Belfast Castle", "Belfast Castle", "Mansion in Cavehill country Park, Belfast, Northern Ireland", 0, "c"], ["Ulster Museum", "Ulster Museum", "Part of the National Museum of Northern Ireland", 0, "u"], ["Cavehill", "Cavehill", "Hill overlooking the city of Belfast in Northern Ireland", 0, "n"]],
  "@Dublin": [["Trinity College Dublin", "Trinity College Dublin", "Constituent college of the University of Dublin in Ireland", 0, "l"], ["Guinness Storehouse", "Guinness Storehouse", "Museum and visitor attraction in Dublin, Ireland", 0, "u"], ["Dublin Castle", "Dublin Castle", "Castle", 0, "c"], ["Phoenix Park", "Phoenix Park", "Park in Dublin, Ireland", 0, "n"]],
  "@Galway": [["Cliffs of Moher", "Cliffs of Moher", "Cliffs in Western Ireland, on the Atlantic shore", 0, "n"], ["Spanish Arch", "Spanish Arch", "Arch and square in Galway city, Ireland", 0, "c"], ["Galway Cathedral", "Cathedral of Our Lady Assumed into Heaven and St Nicholas, Galway", "Church in County Galway, Ireland", 0, "r"], ["Connemara", "Connemara", "Cultural region in County Galway, Ireland", 0, "n"]],
  "@Berlin": [["Brandenburg Gate", "Brandenburg Gate", "Triumphal arch in Berlin, Germany", 0, "l"], ["Museum Island", "Museum Island", "Northern part of Spree Island in the Spree river in central Berlin", 1, "u"], ["East Side Gallery", "East Side Gallery", "Art museum", 0, "l"], ["Reichstag building", "Reichstag building", "Seat of the German Bundestag and", 0, "l"]],
  "@Munich": [["Marienplatz", "Marienplatz", "Square in Munich, Germany", 0, "o"], ["Nymphenburg Palace", "Nymphenburg Palace", "Baroque palace in Munich, Bavaria, southern Germany", 0, "c"], ["Deutsches Museum", "Deutsches Museum", "Museum of science and technology in Munich, Germany", 0, "u"], ["Englischer Garten", "Englischer Garten", "A large public park in the centre of Munich", 0, "n"]],
  "@Hamburg": [["Miniatur Wunderland", "Miniatur Wunderland", "Model railway and miniature airport attraction in Hamburg, Germany", 0, "u"], ["Elbphilharmonie", "Elbphilharmonie", "Concert hall", 0, "l"], ["Speicherstadt", "Speicherstadt", "Warehouse district in Hamburg, Germany", 1, "l"], ["St. Michael's Church", "St. Michael's Church, Hamburg", "Lutheran church in Hamburg, Germany", 0, "r"]],
  "@Cologne": [["Cologne Cathedral", "Cologne Cathedral", "Roman-Catholic cathedral in Cologne, Germany", 1, "r"], ["Museum Ludwig", "Museum Ludwig", "Museum in Cologne, Germany", 0, "u"], ["Romano-Germanic Museum", "Romano-Germanic Museum", "Archaeological museum of ancient roman and germanic cultures in Cologne, Germany", 0, "u"], ["Hohenzollern Bridge", "Hohenzollern Bridge", "Bridge in Cologne, Germany", 0, "l"]],
  "@Dresden": [["Frauenkirche", "Frauenkirche, Dresden", "Lutheran church in Dresden, Germany", 0, "r"], ["Zwinger", "Zwinger (Dresden)", "Palace in Dresden, eastern Germany", 0, "cu"], ["Semperoper", "Semperoper", "Opera house in Dresden", 0, "l"], ["Saxon Switzerland", "Saxon Switzerland", "Mountain range", 0, "n"]],
  "@Heidelberg": [["Heidelberg Castle", "Heidelberg Castle", "Castle in Germany", 0, "c"], ["Old Bridge", "Old Bridge (Heidelberg)", "Bridge over the Neckar in Heidelberg, Germany", 0, "l"], ["Heidelberg University", "Heidelberg University", "Public research university in Heidelberg, Baden-Württemberg, Germany", 0, "l"], ["Church of the Holy Spirit", "Church of the Holy Spirit, Heidelberg", "Church in Heidelberg", 0, "r"]],
  "@Nuremberg": [["Nuremberg Castle", "Nuremberg Castle", "Fortification", 0, "c"], ["Germanisches Nationalmuseum", "Germanisches Nationalmuseum", "Museum about German National cultural history in Nuremberg, Germany", 0, "u"], ["Albrecht Dürer's House", "Albrecht Dürer's House", "Preserved artist's house and art museum", 0, "u"], ["St. Sebaldus Church", "St. Sebaldus Church, Nuremberg", "Church building in Nuremberg, Germany", 0, "r"]],
  "@Leipzig": [["St. Thomas Church", "St. Thomas Church, Leipzig", "Lutheran church in Leipzig, Germany", 0, "r"], ["Monument to the Battle of the Nations", "Monument to the Battle of the Nations", "Historical monument in Leipzig, Germany", 0, "l"], ["Leipzig Zoological Garden", "Leipzig Zoological Garden", "Zoological garden northwest of downtown Leipzig", 0, "n"], ["Museum der bildenden Künste", "Museum der bildenden Künste", "Art museum in Leipzig, Germany", 0, "u"]],
  "@Frankfurt": [["Römer", "Römer", "Building in Frankfurt", 0, "o"], ["Städel", "Städel", "Art museum in Frankfurt, Germany", 0, "u"], ["Frankfurt Cathedral", "Frankfurt Cathedral", "Gothic church located in the centre of Frankfurt am Main, Germany", 0, "r"], ["Palmengarten", "Palmengarten", "Botanical garden in Frankfurt, Hesse, Germany", 0, "n"]],
  "@Vienna": [["Schönbrunn Palace", "Schönbrunn Palace", "Palace in Vienna, Austria", 0, "c"], ["St. Stephen's Cathedral", "St. Stephen's Cathedral, Vienna", "Church in Vienna, Austria", 0, "r"], ["Kunsthistorisches Museum", "Kunsthistorisches Museum", "Art museum in Vienna, Austria", 0, "u"], ["Hofburg", "Hofburg", "Palace located in Vienna, Austria", 0, "c"]],
  "@Salzburg": [["Hohensalzburg Fortress", "Hohensalzburg Fortress", "Fortress in Salzburg, Austria", 0, "c"], ["Mirabell Palace", "Mirabell Palace", "Château in Salzburg, Austria", 0, "c"], ["Mozart's birthplace", "Mozart's birthplace", "Building and museum in Salzburg, Austria", 0, "u"], ["Salzburg Cathedral", "Salzburg Cathedral", "Church in Austria", 0, "r"]],
  "@Innsbruck": [["Goldenes Dachl", "Goldenes Dachl", "Building in Innsbruck, Austria", 0, "o"], ["Ambras Castle", "Ambras Castle", "Castle in Innsbruck, Austria", 0, "c"], ["Bergisel Ski Jump", "Bergisel Ski Jump", "Ski jump hill at Innsbruck, Austria", 0, "l"], ["Nordkette", "Nordkette", "Group of mountains in Tyrol, Austria", 0, "n"]],
  "@Graz": [["Schlossberg", "Schlossberg (Graz)", "Hill and former fortress with park in the city of Graz, Austria", 0, "cn"], ["Kunsthaus Graz", "Kunsthaus Graz", "Art museum in Graz, Austria", 0, "u"], ["Eggenberg Palace", "Eggenberg Palace, Graz", "Building in Graz, Austria", 1, "c"], ["Graz Cathedral", "Graz Cathedral", "Cathedral of the catholic diocese of Graz-Seckau", 0, "r"]],
  "@Zurich": [["Grossmünster", "Grossmünster", "Church buildings in the city of Zurich, Switzerland", 0, "r"], ["Kunsthaus Zürich", "Kunsthaus Zürich", "Art museum in Zürich, Switzerland", 0, "u"], ["Uetliberg", "Uetliberg", "Mountain in the Swiss plateau", 0, "n"], ["Swiss National Museum", "Swiss National Museum", "Museum in Switzerland", 0, "u"]],
  "@Geneva": [["Jet d'Eau", "Jet d'Eau", "Fountain in Geneva, Switzerland", 0, "l"], ["St. Pierre Cathedral", "St. Pierre Cathedral", "Protestant cathedral in Geneva", 0, "r"], ["Palace of Nations", "Palace of Nations", "Building in Geneva, Switzerland", 0, "l"], ["Museum of Art and History", "Musée d'Art et d'Histoire (Geneva)", "Museum in Geneva, Switzerland", 0, "u"]],
  "@Lucerne": [["Kapellbrücke", "Kapellbrücke", "Historic wooden bridge over the Reuss River in the city of Lucerne, Switzerland", 0, "ol"], ["Pilatus", "Pilatus (mountain)", "Mountain massif in central Switzerland", 0, "n"], ["Lion Monument", "Lion Monument", "Memorial in city of Lucerne, Switzerland", 0, "l"], ["Swiss Museum of Transport", "Swiss Museum of Transport", "Museum in Lucerne, Switzerland", 0, "u"]],
  "@Bern": [["Zytglogge", "Zytglogge", "Medieval clock tower with astronomical clock and carillon in the city of Bern, Switzerland", 0, "o"], ["Bern Minster", "Bern Minster", "Church building in the old city of Bern, Switzerland", 0, "r"], ["Zentrum Paul Klee", "Zentrum Paul Klee", "Museum collection in the city of Bern, Switzerland", 0, "u"], ["Federal Palace of Switzerland", "Federal Palace of Switzerland", "Federal building in Bern, Switzerland", 0, "l"]],
  "@Basel": [["Kunstmuseum Basel", "Kunstmuseum Basel", "Art museum in Basel, Switzerland", 0, "u"], ["Basel Minster", "Basel Minster", "Church", 0, "r"], ["Zoo Basel", "Zoo Basel", "Zoo in Basel, Switzerland", 0, "n"], ["Museum Tinguely", "Museum Tinguely", "Museum in Basel (Switzerland)", 0, "u"]],
  "@Rome": [["Colosseum", "Colosseum", "Ancient Roman amphitheatre, a landmark of Rome, Italy", 0, "c"], ["Vatican Museums", "Vatican Museums", "Museums of the Vatican City", 0, "u"], ["Pantheon", "Pantheon, Rome", "Ancient Roman temple in Rome, Italy", 0, "rc"], ["Trevi Fountain", "Trevi Fountain", "Baroque fountain in Rome, Italy", 0, "l"]],
  "@Venice": [["St Mark's Basilica", "St Mark's Basilica", "Church in Venice, Italy", 0, "r"], ["Doge's Palace", "Doge's Palace", "Palace in Venice, Italy", 0, "c"], ["Rialto Bridge", "Rialto Bridge", "One of four bridges spanning the Grand Canal in Venice, Italy", 0, "l"], ["Murano", "Murano", "Series of islands in the Venetian Lagoon, Italy", 0, "no"]],
  "@Florence": [["Uffizi", "Uffizi", "Palace and art museum in Florence, Italy", 0, "u"], ["Florence Cathedral", "Florence Cathedral", "13th-century cathedral in Florence, Italy", 0, "r"], ["Ponte Vecchio", "Ponte Vecchio", "Bridge in Florence, Italy", 0, "l"], ["Palazzo Vecchio", "Palazzo Vecchio", "Palace in Florence, Italy", 0, "c"]],
  "@Milan": [["Milan Cathedral", "Milan Cathedral", "Cathedral church of Milan, Italy", 0, "r"], ["Santa Maria delle Grazie", "Santa Maria delle Grazie, Milan", "Church in Milan", 1, "r"], ["Sforza Castle", "Sforza Castle", "Castle in Milan, Italy", 0, "c"], ["Galleria Vittorio Emanuele II", "Galleria Vittorio Emanuele II", "Shopping mall in Milan", 0, "l"]],
  "@Naples": [["Pompeii", "Pompeii", "Ancient Roman city near modern Naples, Italy", 0, "c"], ["Mount Vesuvius", "Mount Vesuvius", "Active stratovolcano in the Gulf of Naples, Italy", 0, "n"], ["National Archaeological Museum", "National Archaeological Museum, Naples", "Italian archeological museum known for Roman materials", 0, "u"], ["Castel dell'Ovo", "Castel dell'Ovo", "Castle in Naples, Italy", 0, "c"]],
  "@Turin": [["Mole Antonelliana", "Mole Antonelliana", "Major landmark building in Turin, Italy", 0, "lu"], ["Museo Egizio", "Museo Egizio", "Ancient Egyptian art and history museum in Turin, Italy", 0, "u"], ["Royal Palace of Turin", "Royal Palace of Turin", "Palace in Turin", 1, "c"], ["Basilica of Superga", "Basilica of Superga", "Church in the vicinity of Turin, Italy", 0, "r"]],
  "@Bologna": [["Two Towers", "Two Towers, Bologna", "12th-century buildings in Bologna, Italy", 0, "c"], ["San Petronio", "San Petronio, Bologna", "Minor basilica", 0, "r"], ["Piazza Maggiore", "Piazza Maggiore", "Square in Bologna, Italy", 0, "o"], ["Archiginnasio of Bologna", "Archiginnasio of Bologna", "Palace in Bologna", 0, "l"]],
  "@Verona": [["Verona Arena", "Verona Arena", "Roman amphitheatre in Verona, Italy", 0, "c"], ["Castelvecchio", "Castelvecchio (Verona)", "Castle", 0, "cu"], ["Piazza delle Erbe", "Piazza delle Erbe, Verona", "Square in Vérone, Italy", 0, "o"], ["Verona Cathedral", "Verona Cathedral", "Church building in Verona, Italy", 0, "r"]],
  "@Pisa": [["Leaning Tower of Pisa", "Leaning Tower of Pisa", "Cathedral bell tower in Pisa, Italy", 0, "rl"], ["Pisa Cathedral", "Pisa Cathedral", "Church in Pisa, Italy", 0, "r"], ["Piazza dei Cavalieri", "Piazza dei Cavalieri, Pisa", "Square in Pisa, Italy", 0, "o"], ["Camposanto", "Camposanto Monumentale", "Monumental cemetery in Pisa, Italy", 0, "r"]],
  "@Palermo": [["Palermo Cathedral", "Palermo Cathedral", "Cathedral in Italy", 1, "r"], ["Cappella Palatina", "Cappella Palatina", "Royal chapel in Palermo, Sicily", 0, "r"], ["Teatro Massimo", "Teatro Massimo", "Opera house in Palermo, Italy", 0, "l"], ["Mondello", "Mondello", "Frazione of Palermo", 0, "n"]],
  "@Genoa": [["Aquarium of Genoa", "Aquarium of Genoa", "Aquarium in Genoa, Italy", 0, "n"], ["Genoa Cathedral", "Genoa Cathedral", "Cathedral in Genoa, Italy", 0, "r"], ["Lighthouse of Genoa", "Lighthouse of Genoa", "Lighthouse in Genoa, Italy", 0, "l"], ["Portofino", "Portofino", "Italian comune", 0, "no"]],
  "@Siena": [["Piazza del Campo", "Piazza del Campo", "Square in Siena, Italy", 0, "o"], ["Siena Cathedral", "Siena Cathedral", "Medieval church in Siena, Italy", 0, "r"], ["Torre del Mangia", "Torre del Mangia", "Tower and museum in Siena", 0, "l"], ["Palazzo Pubblico", "Palazzo Pubblico", "City hall of Siena, Italy", 0, "c"]],
  "@Barcelona": [["Sagrada Família", "Sagrada Família", "Basilica under construction since 1882 in Barcelona, Spain", 1, "rl"], ["Park Güell", "Park Güell", "Public park system in Barcelona, Spain", 1, "l"], ["Casa Batlló", "Casa Batlló", "Modernist building in Barcelona", 1, "l"], ["Museu Picasso", "Museu Picasso", "Art museum in Barcelona, Spain", 0, "u"]],
  "@Madrid": [["Museo del Prado", "Museo del Prado", "Spanish national art museum in Madrid, Spain", 0, "u"], ["Royal Palace of Madrid", "Royal Palace of Madrid", "Official residence of the Spanish Royal Family", 0, "c"], ["Plaza Mayor", "Plaza Mayor, Madrid", "Square in Madrid, Spain", 0, "o"]],
  "@Seville": [["Seville Cathedral", "Seville Cathedral", "Catholic cathedral in Seville, Spain, formerly a mosque", 1, "r"], ["Alcázar of Seville", "Alcázar of Seville", "Royal palace in Seville, Spain", 1, "c"], ["Plaza de España", "Plaza de España, Seville", "Plaza in Seville, Spain", 0, "l"], ["Triana", "Triana, Seville", "Administrative district in Seville, Spain", 0, "o"]],
  "@Granada": [["Alhambra", "Alhambra", "Palace and fortress complex in Granada, Andalusia, Spain", 1, "c"], ["Albaicín", "Albaicín", "Historic neighborhood in Granada, Spain", 1, "o"], ["Granada Cathedral", "Granada Cathedral", "Cultural property in Granada, Spain", 0, "r"], ["Sierra Nevada", "Sierra Nevada (Spain)", "Mountain range in southern Spain", 0, "n"]],
  "@Valencia": [["City of Arts and Sciences", "City of Arts and Sciences", "Cultural complex in the city of Valencia, Spain", 0, "lu"], ["Lonja de la Seda", "Lonja de la Seda", "Late Gothic civil building in Valencia, Spain", 1, "c"], ["Valencia Cathedral", "Valencia Cathedral", "Cathedral in Valencia, Spain. Valencian Gothic style", 0, "r"], ["Albufera Natural Park", "Albufera Natural Park", "Protected area in Sueca, Spain", 0, "n"]],
  "@Bilbao": [["Guggenheim Museum Bilbao", "Guggenheim Museum Bilbao", "Museum of modern and contemporary art in Bilbao, Spain", 0, "ul"], ["Vizcaya Bridge", "Vizcaya Bridge", "Transporter bridge between Portugalete and Getxo, Spain", 1, "l"], ["Bilbao Cathedral", "Bilbao Cathedral", "Cultural property in Bilbao, Spain", 0, "r"], ["Gaztelugatxe", "Gaztelugatxe", "Island and hermitage in Bakio", 0, "nr"]],
  "@San Sebastián": [["Beach of La Concha", "Beach of La Concha", "Beach in Donostia-San Sebastian, Basque Country", 0, "n"], ["Santa Clara Island", "Santa Clara Island (San Sebastián)", "Island in San Sebastian, Spain", 0, "n"], ["San Telmo Museoa", "San Telmo Museoa", "An ethnographic and art museum in San Sebastian Spain", 0, "u"], ["The Comb of the Wind", "The Comb of the Wind", "Group of three sculptures by Eduardo Chillida", 0, "l"]],
  "@Málaga": [["Alcazaba of Málaga", "Alcazaba of Málaga", "Palatial fortification in Málaga", 0, "c"], ["Museo Picasso Málaga", "Museo Picasso Málaga", "Art museum", 0, "u"], ["Málaga Cathedral", "Málaga Cathedral", "Renaissance church in Málaga, Spain", 0, "r"], ["Caminito del Rey", "Caminito del Rey", "Walking path", 0, "n"]],
  "@Córdoba": [["Mosque–Cathedral of Córdoba", "Mosque–Cathedral of Córdoba", "Cathedral (former mosque) in Cordoba, Spain", 1, "rc"], ["Roman bridge of Córdoba", "Roman bridge of Córdoba", "Bridge in Córdoba, Spain", 0, "c"], ["Alcázar de los Reyes Cristianos", "Alcázar de los Reyes Cristianos", "Castle in Córdoba, Spain", 0, "c"], ["Madinat al-Zahra", "Madinat al-Zahra", "Archeological site of Moorish palace in Spain", 1, "c"]],
  "@Palma": [["Palma Cathedral", "Palma Cathedral", "Cathedral and minor basilica in Spain", 0, "r"], ["Bellver Castle", "Bellver Castle", "Castle in Mallorca", 0, "c"], ["Royal Palace of La Almudaina", "Royal Palace of La Almudaina", "Cultural property in Palma de Mallorca, Spain", 0, "c"], ["Serra de Tramuntana", "Serra de Tramuntana", "Mountain range in the northwest of Mallorca", 0, "n"]],
  "@Toledo": [["Alcázar of Toledo", "Alcázar of Toledo", "Stone fortification located in the highest part of Toledo, Spain", 0, "cu"], ["Toledo Cathedral", "Toledo Cathedral", "Cathedral in Toledo, Spain", 0, "r"], ["El Greco Museum", "El Greco Museum, Toledo", "Museum in Toledo, Spain", 0, "u"], ["Synagogue of El Tránsito", "Synagogue of El Tránsito", "Historic building in Toledo, Spain", 0, "r"]],
  "@Santiago de Compostela": [["Santiago de Compostela Cathedral", "Santiago de Compostela Cathedral", "Roman Catholic cathedral of the archdiocese of Santiago de Compostela in Galicia, Spain", 1, "r"], ["Camino de Santiago", "Camino de Santiago", "Catholic pilgrimage to Santiago de Compostela, Spain", 0, "n"], ["Monte do Gozo", "Monte do Gozo", "Mountain near Santiago de Compostela (Spain)", 0, "n"], ["City of Culture of Galicia", "City of Culture of Galicia", "Complex of cultural buildings in Santiago de Compostela, Galicia, Spain", 0, "u"]],
  "@Lisbon": [["Belém Tower", "Belém Tower", "Fortified tower located in the civil parish of Santa Maria de Belém in the municipality…", 1, "c"], ["Jerónimos Monastery", "Jerónimos Monastery", "Building in Santa Maria de Belém, Lisbon District, Portugal", 1, "r"], ["São Jorge Castle", "São Jorge Castle", "Moorish castle in Lisbon, Portugal", 0, "c"], ["Alfama", "Alfama", "City district of Lisbon, Portugal", 0, "o"]],
  "@Porto": [["Dom Luís I Bridge", "Dom Luís I Bridge", "Bridge in Porto, Portugal", 0, "l"], ["Clérigos Church", "Clérigos Church", "Baroque church in Portugal", 0, "r"], ["Livraria Lello", "Livraria Lello", "Portuguese publisher", 0, "l"], ["Porto Cathedral", "Porto Cathedral", "Cathedral", 0, "r"]],
  "@Coimbra": [["University of Coimbra", "University of Coimbra", "Public university in Coimbra, Portugal", 0, "l"], ["Old Cathedral of Coimbra", "Old Cathedral of Coimbra", "Catholic parish church in Almedina, municipality of Coimbra, Portugal", 0, "r"], ["Conímbriga", "Conímbriga", "Building or structure in Condeixa-a-Nova, Portugal", 0, "c"], ["Portugal dos Pequenitos", "Portugal dos Pequenitos", "Building or structure in Coimbra, Portugal", 0, "l"]],
  "@Athens": [["Acropolis of Athens", "Acropolis of Athens", "Ancient citadel above the city of Athens", 1, "c"], ["Acropolis Museum", "Acropolis Museum", "Museum in Athens, Greece", 0, "u"], ["Ancient Agora of Athens", "Ancient Agora of Athens", "Major archaeological site of Athens", 0, "c"], ["Plaka", "Plaka", "Neighborhood of Athens, Greece", 0, "o"]],
  "@Thessaloniki": [["White Tower of Thessaloniki", "White Tower of Thessaloniki", "Fortified tower", 0, "c"], ["Rotunda and Arch of Galerius", "Arch of Galerius and Rotunda", "Monument in Thessaloniki, Greece", 1, "rc"], ["Archaeological Museum of Thessaloniki", "Archaeological Museum of Thessaloniki", "Museum in Greece", 0, "u"], ["Hagia Sophia", "Hagia Sophia, Thessaloniki", "Church in Thessaloniki, Greece", 1, "r"]],
  "@Dubrovnik": [["Walls of Dubrovnik", "Walls of Dubrovnik", "Defensive walls around the city of Dubrovnik, Croatia", 0, "oc"], ["Lokrum", "Lokrum", "Islet in Croatia", 1, "n"], ["Rector's Palace", "Rector's Palace, Dubrovnik", "Building in Croatia", 0, "cu"], ["Dubrovnik Cathedral", "Dubrovnik Cathedral", "Cathedral", 0, "r"]],
  "@Split": [["Diocletian's Palace", "Diocletian's Palace", "Ancient palace built for the Roman emperor Diocletian", 1, "c"], ["Marjan", "Marjan, Split", "Hill in Split, Croatia", 0, "n"], ["Cathedral of Saint Domnius", "Cathedral of Saint Domnius", "Cathedral in Split, Croatia", 0, "r"], ["Ivan Meštrović Gallery", "Ivan Meštrović Gallery", "Gallery in Šetalište Ivana Meštrovića , Split", 0, "u"]],
  "@Zagreb": [["Zagreb Cathedral", "Zagreb Cathedral", "Cathedral in the town of Zagreb", 0, "r"], ["St. Mark's Church", "St. Mark's Church, Zagreb", "Church building in Zagreb, Croatia", 0, "r"], ["Museum of Broken Relationships", "Museum of Broken Relationships", "Specialized museum in Zagreb, Croatia", 0, "u"], ["Medvednica", "Medvednica", "Mountain in central Croatia", 0, "n"]],
  "@Ljubljana": [["Ljubljana Castle", "Ljubljana Castle", "Castle in Slovenia", 0, "c"], ["Triple Bridge", "Triple Bridge", "Stone arch bridge in Ljubljana, Slovenia", 0, "l"], ["Dragon Bridge", "Dragon Bridge (Ljubljana)", "Arch bridge in Ljubljana, Slovenia", 0, "l"], ["Tivoli City Park", "Tivoli City Park", "Park in Ljubljana, Slovenia", 0, "n"]],
  "@Budapest": [["Hungarian Parliament Building", "Hungarian Parliament Building", "Neo-Gothic government building and landmark in Budapest, Hungary", 0, "l"], ["Buda Castle", "Buda Castle", "Castle and palace complex of the Hungarian kings in Budapest", 1, "c"], ["Széchenyi thermal bath", "Széchenyi thermal bath", "Public bath", 0, "l"], ["Fisherman's Bastion", "Fisherman's Bastion", "Building in Budapest, Hungary", 0, "cl"]],
  "@Prague": [["Prague Castle", "Prague Castle", "Castle complex in Prague, Czech Republic, dating from the 9th century", 0, "c"], ["Charles Bridge", "Charles Bridge", "Bridge in Prague, Czech Republic", 0, "ol"], ["Prague astronomical clock", "Prague astronomical clock", "Astronomical clock in Prague, Czech Republic", 0, "l"], ["Old Town Square", "Old Town Square", "Square in the Old Town quarter of Prague", 0, "o"]],
  "@Brno": [["Villa Tugendhat", "Villa Tugendhat", "House in Brno, Czech Republic, designed by Mies van der Rohe", 1, "l"], ["Špilberk Castle", "Špilberk Castle", "Building in the Czech Republic, used as prison", 0, "c"], ["Cathedral of St. Peter and Paul", "Cathedral of St. Peter and Paul, Brno", "Cathedral in Brno, Czech Republic", 0, "r"], ["Moravian Karst", "Moravian Karst", "Karst landscape and protected landscape area in Czech Republic", 0, "n"]],
  "@Bratislava": [["Bratislava Castle", "Bratislava Castle", "Castle in Europe", 0, "c"], ["Devín Castle", "Devín Castle", "Castle ruins in Bratislava, suburb Devín, Slovakia", 0, "c"], ["St Martin's Cathedral", "St Martin's Cathedral, Bratislava", "Cathedral", 0, "r"], ["Most SNP", "Most SNP", "Bridge over Danube in Bratislava, Slovakia", 0, "l"]],
  "@Kraków": [["Wawel Castle", "Wawel Castle", "Castle in Krakow, the former royal seat", 0, "c"], ["Wieliczka Salt Mine", "Wieliczka Salt Mine", "Salt mine (Wieliczka, Poland)", 1, "l"], ["Main Square", "Main Square, Kraków", "Market square of the Old Town in Kraków, Poland", 0, "o"]],
  "@Warsaw": [["Royal Castle", "Royal Castle, Warsaw", "Castle residency in Warsaw, Poland", 0, "c"], ["Łazienki Park", "Łazienki Park", "Park in Warsaw", 0, "n"], ["Warsaw Rising Museum", "Warsaw Rising Museum", "Polish museum about the Warsaw Uprising", 0, "u"], ["Palace of Culture and Science", "Palace of Culture and Science", "High-rise building and house of culture in Warsaw, Poland", 0, "l"]],
  "@Gdańsk": [["St. Mary's Church", "St. Mary's Church, Gdańsk", "Church building in Gdańsk, Poland", 0, "r"], ["European Solidarity Centre", "European Solidarity Centre", "Cultural institution", 0, "u"], ["Museum of the Second World War", "Museum of the Second World War", "History museum in Gdańsk, Poland", 0, "u"], ["Malbork Castle", "Malbork Castle", "Castle built in Prussia (now Poland) by the Teutonic Knights", 1, "c"]],
  "@Wrocław": [["Centennial Hall", "Centennial Hall (Wrocław)", "Multi-purpose hall in Wrocław, Poland", 1, "l"], ["Wrocław Cathedral", "Wrocław Cathedral", "Historic catholic church in Poland", 0, "r"], ["Racławice Panorama", "Racławice Panorama", "Museum in Wrocław, Poland presenting monumental cycloramic painting depicting the Battle…", 0, "u"], ["Market Square", "Market Square, Wrocław", "Square in Wrocław, Poland", 0, "o"]],
  "@Vilnius": [["Vilnius Old Town", "Vilnius Old Town", "UNESCO World Heritage Site in Vilnius, Lithuania", 1, "o"], ["Trakai Island Castle", "Trakai Island Castle", "Island castle in Trakai, Lithuania", 0, "c"], ["Vilnius Cathedral", "Vilnius Cathedral", "Cathedral in Lithuania", 0, "r"]],
  "@Kaunas": [["Kaunas Castle", "Kaunas Castle", "Medieval Gothic castle in Kaunas, Lithuania", 0, "c"], ["Pažaislis Monastery", "Pažaislis Monastery", "Monastery complex in Lithuania", 0, "r"], ["Devils' Museum", "Žmuidzinavičius Museum", "Museum in Kaunas, Lithuania dedicated to devil sculptures", 0, "u"], ["Ninth Fort", "Ninth Fort", "Historic fort and temporary Nazi concentration camp in Kaunas, Lithuania", 0, "cu"]],
  "@Klaipėda": [["Curonian Spit", "Curonian Spit", "Dune spit in Lithuania and Russia", 1, "n"], ["Nida", "Nida, Lithuania", "Resort town in Lithuania", 0, "no"], ["Palanga Amber Museum", "Palanga Amber Museum", "Art Museum in Palanga, Lithuania", 0, "u"], ["Klaipėda Castle", "Klaipėda Castle", "Castle in Lithuania", 0, "c"]],
  "@Riga": [["House of the Blackheads", "House of the Blackheads (Riga)", "Building situated in the old town of Riga, Latvia", 0, "ol"], ["St. Peter's Church", "St. Peter's Church, Riga", "Church in Riga", 0, "r"], ["Freedom Monument", "Freedom Monument", "Memorial located in Riga, Latvia", 0, "l"], ["Art Nouveau architecture in Riga", "Art Nouveau architecture in Riga", "Architectural style in Riga", 0, "o"]],
  "@Tallinn": [["Tallinn Old Town", "Tallinn Old Town", "Historic centre of Tallinn, Estonia", 1, "o"], ["Alexander Nevsky Cathedral", "Alexander Nevsky Cathedral, Tallinn", "Orthodox church in Tallinn, Estonia", 0, "r"], ["Kadriorg Palace", "Kadriorg Palace", "Palace in Tallinn, Estonia", 0, "cu"], ["Seaplane Harbour", "Seaplane Harbour", "Port in Tallinn, Estonia", 0, "u"]],
  "@Helsinki": [["Suomenlinna", "Suomenlinna", "Sea fortress by Helsinki, Finland", 1, "c"], ["Helsinki Cathedral", "Helsinki Cathedral", "Cathedral in Helsinki, Church of Finland", 0, "r"], ["Temppeliaukio Church", "Temppeliaukio Church", "Church building in Helsinki, Finland", 0, "r"], ["Ateneum", "Ateneum", "Art museum in Helsinki, Finland", 0, "u"]],
  "@Rovaniemi": [["Santa Claus Village", "Santa Claus Village", "Amusement Park in Rovaniemi, Finland", 0, "l"], ["Arktikum", "Arktikum", "Museum and science centre in Rovaniemi, Finland", 0, "u"], ["Arctic Circle", "Arctic Circle", "Boundary of the Arctic", 0, "n"]],
  "@Stockholm": [["Vasa Museum", "Vasa Museum", "Museum in Stockholm, Sweden", 0, "u"], ["Gamla Stan", "Gamla Stan", "Urban district in Stockholm, Sweden", 0, "o"], ["Skansen", "Skansen", "Open-air museum and zoo", 0, "u"], ["Stockholm Palace", "Stockholm Palace", "Official residence of the Swedish monarch", 0, "c"]],
  "@Gothenburg": [["Liseberg", "Liseberg", "Amusement park in Gothenburg, Sweden", 0, "l"], ["Gothenburg Museum of Art", "Gothenburg Museum of Art", "Art museum in Gothenburg, Sweden", 0, "u"], ["Slottsskogen", "Slottsskogen", "Urban district in Gothenburg, Sweden", 0, "n"], ["New Älvsborg", "New Älvsborg", "Fortress built to defend the city Gothenburg against the Danish fleet", 0, "c"]],
  "@Oslo": [["Vigeland Park", "Frogner Park", "Park in Oslo", 0, "l"], ["Oslo Opera House", "Oslo Opera House", "Opera house in Oslo, Norway", 0, "l"], ["Fram Museum", "Fram Museum", "Museum on the peninsula of Bygdøy in Oslo, Norway", 0, "u"], ["Akershus Fortress", "Akershus Fortress", "Former medieval castle in Oslo, Norway", 0, "c"]],
  "@Bergen": [["Bryggen", "Bryggen", "Series of Hanseatic commercial buildings in Bergen, Norway", 1, "o"], ["Fløibanen", "Fløibanen", "Funicular railway in Bergen, Norway", 0, "l"], ["Bergenhus Fortress", "Bergenhus Fortress", "Medieval fortress located in Bergen, Norway", 0, "c"], ["Fantoft Stave Church", "Fantoft Stave Church", "Stave church", 0, "r"]],
  "@Tromsø": [["Arctic Cathedral", "Arctic Cathedral", "Church in Tromsø, Norway", 0, "r"], ["Polaria", "Polaria", "Aquarium in Tromsø, Norway", 0, "n"], ["Tromsø University Museum", "Tromsø University Museum", "Heritage institution", 0, "u"], ["Tromsø Bridge", "Tromsø Bridge", "Road bridge in Tromsø, Norway", 0, "l"]],
  "@Copenhagen": [["Tivoli Gardens", "Tivoli Gardens", "Amusement park in Copenhagen, Denmark", 0, "l"], ["Nyhavn", "Nyhavn", "Street, canal and district in Copenhagen", 0, "o"], ["The Little Mermaid", "The Little Mermaid (statue)", "1913 bronze statue by Edvard Eriksen in Copenhagen, Denmark", 0, "l"], ["Rosenborg Castle", "Rosenborg Castle", "Palace in Copenhagen", 0, "c"]],
  "@Aarhus": [["ARoS Aarhus Kunstmuseum", "ARoS Aarhus Kunstmuseum", "Art museum in Aarhus, Denmark", 0, "u"], ["Den Gamle By", "Den Gamle By", "Open-air town museum in Aarhus, Denmark", 0, "u"], ["Aarhus Cathedral", "Aarhus Cathedral", "Cathedral", 0, "r"], ["Moesgaard Museum", "Moesgaard Museum", "Cultural history museum, archaeological museum in Højbjerg, Denmark", 0, "u"]],
  "@Reykjavík": [["Hallgrímskirkja", "Hallgrímskirkja", "Church in Reykjavík, Iceland", 0, "r"], ["Harpa", "Harpa (concert hall)", "Concert hall and conference center in Reykjavík, Iceland", 0, "l"], ["Perlan", "Perlan", "A landmark in the Icelandic capital of Reykjavík", 0, "lu"], ["Blue Lagoon", "Blue Lagoon (geothermal spa)", "Lake in Iceland", 0, "n"]],
  "@Bucharest": [["Palace of the Parliament", "Palace of the Parliament", "Multi-purpose building in Romania", 0, "l"], ["Village Museum", "Dimitrie Gusti National Village Museum", "Ethnographic museum in Herăstrău Park, Bucharest, Romania", 0, "u"], ["Romanian Athenaeum", "Romanian Athenaeum", "Neoclassical concert hall in Bucharest, Romania", 0, "l"], ["Stavropoleos Monastery", "Stavropoleos Monastery", "Heritage site in Bucharest, Romania", 0, "r"]],
  "@Brașov": [["Black Church", "Biserica Neagră", "Cathedral in Brașov, Transylvania, Romania", 0, "r"], ["Bran Castle", "Bran Castle", "Medieval castle in Braşov county, Romania", 0, "c"], ["Râșnov Fortress", "Râșnov Fortress", "Heritage site in Braşov County, Romania", 0, "c"]],
  "@Sofia": [["Alexander Nevsky Cathedral", "Saint Alexander Nevsky Cathedral, Sofia", "Bulgarian Orthodox cathedral in Sofia, Bulgaria", 0, "r"], ["Boyana Church", "Boyana Church", "Church in Sofia, Bulgaria", 1, "r"], ["Vitosha", "Vitosha", "Mountain massif in Bulgaria", 0, "n"], ["National Historical Museum", "National Historical Museum, Bulgaria", "Museum in Sofia, Bulgaria", 0, "u"]],
  "@Belgrade": [["Belgrade Fortress", "Belgrade Fortress", "Fortress in Serbia", 0, "c"], ["Church of Saint Sava", "Church of Saint Sava", "Church in Belgrade, Serbia", 0, "r"], ["Nikola Tesla Museum", "Nikola Tesla Museum", "Museum in Serbia", 0, "u"], ["Skadarlija", "Skadarlija", "Street in Belgrade", 0, "o"]],
  "@Sarajevo": [["Baščaršija", "Baščaršija", "Old bazaar, part of Sarajevo", 0, "o"], ["Latin Bridge", "Latin Bridge", "Ottoman stone-arch bridge over Miljacka in Sarajevo, Bosnia and Herzegovina", 0, "l"], ["Gazi Husrev-beg Mosque", "Gazi Husrev-beg Mosque", "Mosque in Sarajevo", 0, "r"], ["Tunnel of Hope", "Sarajevo Tunnel", "", 0, "u"]],
  "@Mostar": [["Stari Most", "Stari Most", "Bridge in Mostar over the river Neretva", 0, "ol"], ["Kravica", "Kravica (waterfall)", "Waterfall in Bosnia and Herzegovina", 0, "n"], ["Blagaj", "Blagaj Tekke", "Khanqah, the natural and architectural ensemble, Bosnia and Herzegovina", 0, "rn"], ["Počitelj", "Počitelj", "Human settlement in Bosnia and Herzegovina", 0, "oc"]],
  "@Kotor": [["Cathedral of Saint Tryphon", "Kotor Cathedral", "Seat of the Catholic Bishopric of Kotor", 0, "r"], ["Our Lady of the Rocks", "Our Lady of the Rocks", "Island", 0, "rn"], ["Lovćen", "Lovćen", "Mountain and national park in southwestern Montenegro", 0, "n"], ["Perast", "Perast", "Town in Montenegro", 0, "o"]],
  "@Tirana": [["Skanderbeg Square", "Skanderbeg Square", "Square in Tirana", 0, "o"], ["Et'hem Bey Mosque", "Et'hem Bey Mosque", "Mosque in Albania", 0, "r"], ["National History Museum", "National History Museum (Albania)", "National historical museum in Tirana, Albania", 0, "u"], ["Dajti", "Dajti", "Mountain in Albania", 0, "n"]],
  "@Valletta": [["St John's Co-Cathedral", "St John's Co-Cathedral", "Cathedral in Valletta, Malta", 1, "r"], ["Grandmaster's Palace", "Grandmaster's Palace, Valletta", "Palace in Valletta, Malta", 0, "c"], ["Fort Saint Elmo", "Fort Saint Elmo", "Fortification in Malta", 0, "cu"], ["Upper Barrakka Gardens", "Upper Barrakka Gardens", "Garden in Valletta, Malta", 0, "n"]],
  "@Kyiv": [["Saint Sophia Cathedral", "Saint Sophia Cathedral, Kyiv", "Cathedral in Kyiv, Ukraine", 1, "r"], ["Kyiv Pechersk Lavra", "Kyiv Pechersk Lavra", "Historic Orthodox Christian monastery in Kyiv", 1, "r"], ["Golden Gate", "Golden Gate, Kyiv", "Museum in Kyiv, Ukraine", 0, "c"], ["Andriivskyi Descent", "Andriivskyi Descent", "Historic descent connecting Kyiv's Upper Town neighborhood and the historically…", 0, "o"]],
  "@Lviv": [["Rynok Square", "Market Square (Lviv)", "Central square of the city of Lviv, Ukraine", 0, "o"], ["Opera House", "Lviv Theatre of Opera and Ballet", "Opera theater in Lviv, Ukraine", 0, "l"], ["High Castle", "Lviv High Castle", "Ruined castle in Lviv, Ukraine", 0, "cn"], ["Lychakiv Cemetery", "Lychakiv Cemetery", "Cemetery in Lviv, Ukraine", 0, "c"]],
  "@Moscow": [["Red Square", "Red Square", "The main square in Moscow, Russia", 1, "ol"], ["Kremlin", "Kremlin", "Fortified complex in Moscow, Russia", 0, "c"], ["Saint Basil's Cathedral", "Saint Basil's Cathedral", "Church in Moscow", 0, "r"], ["Tretyakov Gallery", "Tretyakov Gallery", "Art museum in Moscow, Russia", 0, "u"]],
  "@Saint Petersburg": [["Hermitage Museum", "Hermitage Museum", "Museum in Saint Petersburg, Russia", 0, "u"], ["Church of the Savior on Blood", "Church of the Savior on Blood", "Cathedral in St. Petersburg, Russia", 0, "r"], ["Peterhof Palace", "Peterhof Palace", "Peterhof Palace & Park ensemble", 1, "c"], ["Peter and Paul Fortress", "Peter and Paul Fortress", "Original citadel of St. Petersburg, Russia", 0, "c"]],
  "@Istanbul": [["Hagia Sophia", "Hagia Sophia", "Mosque, museum, and former church in Istanbul, Turkey", 1, "r"], ["Topkapı Palace", "Topkapı Palace", "Palace museum in Istanbul, Turkey", 0, "cu"], ["Blue Mosque", "Blue Mosque, Istanbul", "Historic mosque located in Istanbul, Turkey, also known as Blue Mosque", 0, "r"], ["Grand Bazaar", "Grand Bazaar, Istanbul", "Bazaar in Istanbul, Turkey", 0, "o"]],
  "@Antalya": [["Hadrian's Gate", "Hadrian's Gate", "Triumphal arch in Antalya", 0, "c"], ["Düden Waterfalls", "Düden Waterfalls", "Group of waterfalls in the province of Antalya, Turkey", 0, "n"], ["Aspendos", "Aspendos", "Ancient Greco-Roman city in Antalya province of Turkey", 0, "c"], ["Antalya Museum", "Antalya Museum", "Archaeology museum in Konyaaltı, Turkey", 0, "u"]],
  "@Tbilisi": [["Narikala", "Narikala", "Ancient fortress overlooking Tbilisi", 0, "c"], ["Holy Trinity Cathedral of Tbilisi", "Holy Trinity Cathedral of Tbilisi", "Cathedral in Tbilisi, Georgia", 0, "r"], ["Bridge of Peace", "Bridge of Peace", "Bridge in Tbilisi, Georgia", 0, "l"], ["Old Tbilisi", "Old Tbilisi", "Historical core of Tbilisi", 0, "o"]],
  "@Yerevan": [["Matenadaran", "Matenadaran", "Repository of ancient manuscripts and documents in Armenia", 0, "u"], ["Yerevan Cascade", "Yerevan Cascade", "Architectural complex in Yerevan", 0, "l"], ["Erebuni Fortress", "Erebuni Fortress", "Fortress", 0, "c"], ["Garni Temple", "Garni Temple", "Sacred architecture", 0, "rc"]],
  "@Baku": [["Old City", "Old City (Baku)", "The historical core of Baku, World Heritage Site", 1, "o"], ["Flame Towers", "Flame Towers", "Skyscraper", 0, "l"], ["Maiden Tower", "Maiden Tower (Baku)", "12th-century monument in the Old City, Baku, Azerbaijan", 1, "c"], ["Heydar Aliyev Center", "Heydar Aliyev Center", "Performing arts venue", 0, "l"]],
  "@Limassol": [["Limassol Castle", "Limassol Castle", "Archaeological museum", 0, "c"], ["Kourion", "Kourion", "Ancient city, excavation area", 0, "c"], ["Kolossi Castle", "Kolossi Castle", "Building in Limassol, Cyprus", 0, "c"], ["Amathus", "Amathus", "Ancient city and one of the ancient royal cities of Cyprus until about 300 BC.", 0, "c"]],
  "@Cairo": [["Giza pyramid complex", "Giza pyramid complex", "Archaeological site on the Giza Plateau, Egypt", 0, "c"], ["Egyptian Museum", "Egyptian Museum", "Museum in Cairo", 0, "u"], ["Khan el-Khalili", "Khan el-Khalili", "Major souk in Cairo", 0, "o"], ["Muhammad Ali Mosque", "Muhammad Ali Mosque", "Mosque in Egypt", 0, "r"]],
  "@Luxor": [["Karnak", "Karnak", "Ancient Egyptian temple complex", 1, "cr"], ["Valley of the Kings", "Valley of the Kings", "Necropolis in ancient Egypt", 0, "c"], ["Luxor Temple", "Luxor Temple", "Ancient Egyptian temple", 1, "c"], ["Luxor Museum", "Luxor Museum", "Egyptological museum in Luxor, Egypt", 0, "u"]],
  "@Alexandria": [["Bibliotheca Alexandrina", "Bibliotheca Alexandrina", "Major library and cultural center in Alexandria, Egypt", 0, "lu"], ["Citadel of Qaitbay", "Citadel of Qaitbay", "Building in Alexandria, Egypt", 0, "c"], ["Catacombs of Kom El Shoqafa", "Catacombs of Kom El Shoqafa", "Archaeological site in Egypt", 0, "c"], ["Pompey's Pillar", "Pompey's Pillar", "Roman triumphal column in Alexandria, Egypt", 0, "c"]],
  "@Marrakesh": [["Jemaa el-Fnaa", "Jemaa el-Fnaa", "Urban square and market in Marrakech and Moroccan cultural heritage site", 0, "o"], ["Majorelle Garden", "Majorelle Garden", "Art museum garden in Marrakesh, Morocco", 0, "n"], ["Kutubiyya Mosque", "Kutubiyya Mosque", "Mosque in Marrakesh, Morocco", 0, "r"], ["El Badi Palace", "El Badi Palace", "Moroccan cultural heritage site", 0, "c"]],
  "@Fez": [["Fes el Bali", "Fes el Bali", "Quarter of Fes, Morocco", 1, "o"], ["University of al-Qarawiyyin", "University of al-Qarawiyyin", "University in Fez, Morocco", 0, "r"], ["Bou Inania Madrasa", "Bou Inania Madrasa", "Cultural heritage site in Fez, Morocco", 0, "r"], ["Chouara Tannery", "Chouara Tannery", "Moroccan Tannery in Fez", 0, "o"]],
  "@Casablanca": [["Hassan II Mosque", "Hassan II Mosque", "Mosque in Casablanca, Morocco", 0, "r"], ["Casablanca Cathedral", "Casablanca Cathedral", "Moroccan cultural heritage site", 0, "r"], ["Museum of Moroccan Judaism", "Museum of Moroccan Judaism", "Museum for Jewish cultures in Casablanca, Morocco", 0, "u"]],
  "@Tunis": [["Medina of Tunis", "Medina of Tunis", "Old city of Tunis, Tunisia", 1, "o"], ["Carthage", "Carthage", "Historical city in Tunisia", 0, "c"], ["Bardo National Museum", "Bardo National Museum (Tunis)", "National museum in Tunis, Tunisia", 0, "u"], ["Sidi Bou Said", "Sidi Bou Said", "Tunisian town", 1, "o"]],
  "@Cape Town": [["Table Mountain", "Table Mountain", "Mountain in Cape Town, South Africa", 0, "n"], ["Robben Island", "Robben Island", "Island in Table Bay, South Africa", 1, "cu"], ["Kirstenbosch National Botanical Garden", "Kirstenbosch National Botanical Garden", "Botanical garden", 0, "n"], ["Boulders Beach", "Boulders Beach", "Beach in Cape Town, South Africa", 0, "n"]],
  "@Johannesburg": [["Apartheid Museum", "Apartheid Museum", "Museum on the history of Apartheid in South Africa", 0, "u"], ["Constitution Hill", "Constitution Hill, Johannesburg", "Building in South Africa", 0, "cu"], ["Cradle of Humankind", "Cradle of Humankind", "Paleoanthropological site near Johannesburg, South Africa", 1, "cn"], ["Soweto", "Soweto", "Township of South Africa", 0, "o"]],
  "@Nairobi": [["Nairobi National Park", "Nairobi National Park", "First national park in Kenya, Africa", 0, "n"], ["Karen Blixen Museum", "Karen Blixen Museum, Kenya", "Museum in Kenya", 0, "u"], ["Karura Forest", "Karura Forest", "Urban forest in Nairobi, Kenya", 0, "n"], ["Giraffe Centre", "Giraffe Centre", "Zoo in Langata, Kenya", 0, "n"]],
  "@Mombasa": [["Fort Jesus", "Fort Jesus", "Fort in Mombasa, Kenya", 1, "c"], ["Shimba Hills National Reserve", "Shimba Hills National Reserve", "Protected area of Kenya", 0, "n"], ["Diani Beach", "Diani Beach", "Beach on the Indian Ocean coast of Kenya", 0, "n"], ["Mandhry Mosque", "Mandhry Mosque", "Place of worship in Mombasa, Kenya", 0, "r"]],
  "@Zanzibar": [["Stone Town", "Stone Town", "Old part of Zanzibar City, the main city of Zanzibar, in Tanzania", 1, "o"], ["House of Wonders", "House of Wonders", "Landmark building in Stone Town, Zanzibar", 0, "c"], ["Jozani Chwaka Bay National Park", "Jozani Chwaka Bay National Park", "National park in Tanzania, East Africa", 0, "n"], ["Old Fort of Zanzibar", "Old Fort of Zanzibar", "Building in Tanzania", 0, "c"]],
  "@Addis Ababa": [["National Museum of Ethiopia", "National Museum of Ethiopia", "Museum in Addis Ababa, Ethiopia", 0, "u"], ["Holy Trinity Cathedral", "Holy Trinity Cathedral, Addis Ababa", "Cathedral in Addis Ababa, Ethiopia", 0, "r"], ["Mount Entoto", "Mount Entoto", "Mountain in Ethiopia", 0, "n"], ["Addis Mercato", "Addis Mercato", "Marketplace in Addis Ababa, Ethiopia", 0, "o"]],
  "@Dakar": [["Gorée", "Gorée", "One of the 19 communes d'arrondissement", 1, "oc"], ["African Renaissance Monument", "African Renaissance Monument", "Memorial outside of Dakar, Senegal", 0, "l"], ["Museum of Black Civilisations", "Museum of Black Civilisations", "Museum in Dakar, Senegal", 0, "u"], ["Lake Retba", "Lake Retba", "Pink lake in Senegal", 0, "n"]],
  "@Accra": [["Black Star Gate", "Black Star Gate", "Monument in Ghana", 0, "l"], ["Jamestown", "Jamestown/Usshertown, Accra", "Old town of Accra", 0, "o"], ["Kwame Nkrumah Memorial Park", "Kwame Nkrumah Memorial Park", "Location of Kwame Nkrumah's tomb", 0, "l"], ["National Museum of Ghana", "National Museum of Ghana", "Material cultural heritage site in Ghana", 0, "u"]],
  "@Tokyo": [["Sensō-ji", "Sensō-ji", "Buddhist temple in Tokyo, Japan", 0, "r"], ["Meiji Shrine", "Meiji Shrine", "Shinto shrine in Tokyo, Japan", 0, "r"], ["Tokyo Skytree", "Tokyo Skytree", "Tower in Tokyo, Japan", 0, "l"], ["Tokyo National Museum", "Tokyo National Museum", "Art museum in Tokyo, Japan", 0, "u"]],
  "@Kyoto": [["Fushimi Inari-taisha", "Fushimi Inari-taisha", "Shinto shrines in Kyoto, Japan", 0, "r"], ["Kinkaku-ji", "Kinkaku-ji", "Zen Buddhist temple in Kyoto, Japan", 1, "r"], ["Nijō Castle", "Nijō Castle", "Castle in Kyoto, Japan", 1, "c"], ["Gion", "Gion", "Neighborhood in Kyoto, Japan", 0, "o"]],
  "@Osaka": [["Osaka Castle", "Osaka Castle", "Japanese castle in Chūō-ku, Osaka, Japan", 0, "c"], ["Dōtonbori", "Dōtonbori", "Human settlement in Japan", 0, "l"], ["Shitennō-ji", "Shitennō-ji", "Built in 593 A.D.", 0, "r"], ["Osaka Aquarium Kaiyukan", "Osaka Aquarium Kaiyukan", "Aquarium in Osaka, Japan", 0, "n"]],
  "@Hiroshima": [["Hiroshima Peace Memorial", "Hiroshima Peace Memorial", "Ruin of the atomic bombing in Hiroshima Peace Memorial Park, Japan", 1, "l"], ["Itsukushima Shrine", "Itsukushima Shrine", "Shinto shrine in Hiroshima Prefecture, Japan", 1, "r"], ["Hiroshima Peace Memorial Museum", "Hiroshima Peace Memorial Museum", "Peace museum in Hiroshima, Hiroshima, Japan", 0, "u"], ["Hiroshima Castle", "Hiroshima Castle", "Castle", 0, "c"]],
  "@Sapporo": [["Odori Park", "Odori Park", "Park in Sapporo, Japan", 0, "n"], ["Sapporo Beer Museum", "Sapporo Beer Museum", "Museum in Sapporo, Hokkaido, Japan", 0, "u"], ["Hokkaidō Shrine", "Hokkaidō Shrine", "Shinto shrine in Chūō-ku, Sapporo, Hokkaidō, Japan", 0, "r"], ["Sapporo Clock Tower", "Sapporo Clock Tower", "Building in Chuo-ku, Hokkaido Prefecture, Japan", 0, "l"]],
  "@Seoul": [["Gyeongbokgung", "Gyeongbokgung", "Palace in Seoul, South Korea", 0, "c"], ["Bukchon Hanok Village", "Bukchon Hanok Village", "Neighborhood with many traditional Korean houses in Seoul", 0, "o"], ["National Museum of Korea", "National Museum of Korea", "Museum located in Seoul, Republic of Korea", 0, "u"]],
  "@Busan": [["Haeundae Beach", "Haeundae Beach", "Beach in Busan, South Korea", 0, "n"], ["Beomeosa", "Beomeosa", "Temple", 0, "r"], ["Gamcheon Culture Village", "Gamcheon Culture Village", "Village in South Korea", 0, "o"], ["Haedong Yonggungsa", "Haedong Yonggungsa", "Temple in South Korea", 0, "r"]],
  "@Beijing": [["Forbidden City", "Forbidden City", "Chinese imperial palace in Beijing", 1, "c"], ["Great Wall of China", "Great Wall of China", "Series of fortifications built along the historical border of China", 0, "c"], ["Temple of Heaven", "Temple of Heaven", "Imperial complex of religious buildings in Beijing, China", 1, "r"], ["Summer Palace", "Summer Palace", "Ensemble of lakes, gardens and palaces in Beijing, China", 1, "cn"]],
  "@Shanghai": [["The Bund", "The Bund", "Historical district in central Shanghai, China", 0, "o"], ["Yu Garden", "Yu Garden", "Classical garden in Shanghai", 0, "n"], ["Oriental Pearl Tower", "Oriental Pearl Tower", "TV tower in Shanghai, China", 0, "l"], ["Shanghai Museum", "Shanghai Museum", "Museum in the Huangpu District of Shanghai, China", 0, "u"]],
  "@Xi'an": [["Terracotta Army", "Terracotta Army", "Collection of ancient Chinese military statues", 0, "cu"], ["Giant Wild Goose Pagoda", "Giant Wild Goose Pagoda", "Pagoda", 1, "r"], ["City walls", "Fortifications of Xi'an", "Rampart", 0, "c"], ["Great Mosque of Xi'an", "Great Mosque of Xi'an", "Mosque in China", 0, "r"]],
  "@Chengdu": [["Chengdu Research Base of Giant Panda Breeding", "Chengdu Research Base of Giant Panda Breeding", "A zoo operated by the Chengdu Municipal Government to protect and breed giant pandas", 0, "n"], ["Leshan Giant Buddha", "Leshan Giant Buddha", "Monumental sculpture", 1, "r"], ["Mount Qingcheng", "Mount Qingcheng", "Mountain in Sichuan, China", 0, "nr"]],
  "@Guilin": [["Reed Flute Cave", "Reed Flute Cave", "Cave and tourist attraction in Guilin, Guangxi Province, China", 0, "n"], ["Elephant Trunk Hill", "Elephant Trunk Hill", "Landmark and tourist attraction in Guilin, Guangxi, China", 0, "n"], ["Li River", "Li River", "River in the People's Republic of China", 0, "n"], ["Longsheng Rice Terraces", "Longsheng Rice Terraces", "Agricultural area in Guangxi, China", 0, "n"]],
  "@Taipei": [["Taipei 101", "Taipei 101", "Skyscraper located in Xinyi District, Taipei, Taiwan", 0, "l"], ["National Palace Museum", "National Palace Museum", "Ancient Chinese imperial artifacts and artworks museum in Taipei, Taiwan", 0, "u"], ["Longshan Temple", "Longshan Temple (Taipei)", "Guanyin temple in Wanhua, Taipei, Taiwan", 0, "r"], ["Yangmingshan", "Yangmingshan", "National park in northern Taiwan", 0, "n"]],
  "@Bangkok": [["Grand Palace", "Grand Palace", "Official residence of the King of Thailand since 1782", 0, "cr"], ["Wat Pho", "Wat Pho", "Buddhist temple in central Bangkok, Thailand", 0, "r"], ["Wat Arun", "Wat Arun", "Buddhist temple in central Bangkok, Thailand", 0, "r"], ["Chatuchak Weekend Market", "Chatuchak Weekend Market", "Largest market in Thailand", 0, "o"]],
  "@Chiang Mai": [["Wat Phra That Doi Suthep", "Wat Phra That Doi Suthep", "Buddhist temple in Chiang Mai province, Thailand", 0, "r"], ["Doi Inthanon National Park", "Doi Inthanon National Park", "National park in Thailand", 0, "n"], ["Wat Chedi Luang", "Wat Chedi Luang", "Buddhist temple in Chiang Mai, Thailand", 0, "r"], ["Night Bazaar", "Chiang Mai Night Bazaar", "Street market", 0, "o"]],
  "@Phuket": [["Patong", "Patong", "Beach on Phuket island, Thailand", 0, "n"], ["Phuket Big Buddha", "Phuket Big Buddha", "Buddha statue in Phuket province, Thailand", 0, "r"], ["Phang Nga Bay", "Phang Nga Bay", "Large bay of Thailand", 0, "n"], ["Wat Chalong", "Wat Chalong", "Buddhist temple in Phuket Province, Thailand", 0, "r"]],
  "@Hanoi": [["Hoàn Kiếm Lake", "Hoàn Kiếm Lake", "Water area in Hoàn Kiếm Ward", 0, "n"], ["Temple of Literature", "Temple of Literature, Hanoi", "Complex of monuments in Hanoi", 0, "r"], ["Imperial Citadel of Thăng Long", "Imperial Citadel of Thăng Long", "Imperial citadel in Hanoi, Vietnam", 1, "c"], ["Old Quarter", "Old Quarter, Hanoi", "Vietnamese historical civic urban core", 0, "o"]],
  "@Ho Chi Minh City": [["War Remnants Museum", "War Remnants Museum", "Military museum in Vietnam", 0, "u"], ["Independence Palace", "Independence Palace", "Presidential Palace of South Vietnam", 0, "l"], ["Notre-Dame Cathedral", "Notre-Dame Cathedral Basilica of Saigon", "Cathedral located in Ho Chi Minh City, Vietnam", 0, "r"], ["Củ Chi tunnels", "Củ Chi tunnels", "Network of underground tunnels used by Viet Cong soldiers during combat", 0, "c"]],
  "@Hội An": [["Ancient Town", "Hội An Ancient Town", "The World Cultural Heritage in Vietnam", 1, "o"], ["Mỹ Sơn", "Mỹ Sơn Sanctuary", "Cham temple complex and UNESCO World Heritage Site in Vietnam", 1, "cr"], ["Hội An Museum", "Hội An Museum", "History museum in Hội An, Vietnam", 0, "nr"], ["Chàm Islands", "Chàm Islands", "Islands in Vietnam", 0, "n"]],
  "@Siem Reap": [["Angkor Wat", "Angkor Wat", "Hindu-Buddhist temple complex in Cambodia", 1, "rc"], ["Bayon", "Bayon", "Khmer temple in Cambodia", 0, "rc"], ["Ta Prohm", "Ta Prohm", "Buddhist temple in Siem Reap, Cambodia", 0, "c"], ["Tonle Sap", "Tonle Sap", "Lake in Cambodia", 0, "n"]],
  "@Luang Prabang": [["Wat Xieng Thong", "Wat Xieng Thong", "Buddhist temple in Luang Phrabang, Laos", 0, "r"], ["Kuang Si Falls", "Kuang Si Falls", "Laos falls", 0, "n"], ["Mount Phou Si", "Mount Phou Si", "Hill in Laos", 0, "nr"], ["Royal Palace", "Royal Palace, Luang Prabang", "Palace in Luang Prabang, Laos", 0, "cu"]],
  "@Kuala Lumpur": [["Petronas Towers", "Petronas Towers", "Twin skyscrapers in Kuala Lumpur, Malaysia", 0, "l"], ["Batu Caves", "Batu Caves", "Limestone hill that has a series of caves and cave temples in Gombak, Selangor, Malaysia", 0, "rn"], ["Islamic Arts Museum Malaysia", "Islamic Arts Museum Malaysia", "Art museum in Kuala Lumpur", 0, "u"], ["Jamek Mosque", "Jamek Mosque", "Mosque in Kuala Lumpur, Malaysia", 0, "r"]],
  "@George Town": [["Kek Lok Si", "Kek Lok Si", "Buddhist temple situated in Air Itam in Penang", 0, "r"], ["Penang Hill", "Penang Hill", "Mountain", 0, "n"], ["Cheong Fatt Tze Mansion", "Cheong Fatt Tze Mansion", "Former mansion (and now hotel and museum) in George Town, Penang, Malaysia", 0, "c"], ["Penang National Park", "Penang National Park", "National park in Malaysia", 0, "n"]],
  "@Yogyakarta": [["Borobudur", "Borobudur", "Buddhist temple in Java, Indonesia", 1, "rc"], ["Prambanan", "Prambanan", "Hindu temple in Yogyakarta and Central Java, Indonesia", 1, "rc"], ["Sultan's Palace", "Kraton Ngayogyakarta Hadiningrat", "Palace complex in Yogyakarta, Indonesia", 0, "c"], ["Mount Merapi", "Mount Merapi", "Active volcano in Central Java and Yogyakarta, Indonesia", 0, "n"]],
  "@Jakarta": [["National Monument", "National Monument (Indonesia)", "National monument and architectural icon of Jakarta, Indonesia", 0, "l"], ["Istiqlal Mosque", "Istiqlal Mosque, Jakarta", "Mosque in Jakarta, Indonesia", 0, "r"], ["Old Town", "Kota Tua Jakarta", "Neighborhood in Jakarta, Indonesia", 0, "o"], ["National Museum of Indonesia", "National Museum of Indonesia", "Archaeological, historical, ethnological, and geographical museum located in Jakarta", 0, "u"]],
  "@Ubud": [["Ubud Monkey Forest", "Ubud Monkey Forest", "Bali, Indonesia", 0, "nr"], ["Goa Gajah", "Goa Gajah", "Hindu temple in Indonesia", 0, "rc"], ["Tegallalang rice terraces", "Tegallalang", "District in Gianyar Regency, Bali Province, Indonesia", 0, "n"], ["Neka Art Museum", "Neka Art Museum", "Art museum in Bali, Indonesia", 0, "u"]],
  "@Manila": [["Intramuros", "Intramuros", "District of Manila, Philippines", 0, "oc"], ["San Agustin Church", "San Agustin Church (Manila)", "Roman Catholic church in Intramuros, Manila, Philippines", 1, "r"], ["Rizal Park", "Rizal Park", "Historic urban park in Manila, Philippines", 0, "n"], ["National Museum of Fine Arts", "National Museum of Fine Arts (Manila)", "Constituent museum of the National Museum of the Philippines", 0, "u"]],
  "@Delhi": [["Red Fort", "Red Fort", "Historic fortress in Delhi, India", 1, "c"], ["Qutb Minar", "Qutb Minar", "Minaret in the Mehrauli area of Delhi, India", 1, "c"], ["Humayun's Tomb", "Humayun's tomb", "Tomb of the Mughal Emperor Humayun in Delhi, India", 1, "c"], ["Lotus Temple", "Lotus Temple", "Bahá'í House of Worship in Delhi, India", 0, "r"]],
  "@Mumbai": [["Gateway of India", "Gateway of India", "Monument in Mumbai, India", 0, "l"], ["Elephanta Caves", "Elephanta Caves", "Shiva cave temples and UNESCO world heritage site on a Mumbai harbor island", 1, "rc"], ["Chhatrapati Shivaji Terminus", "Chhatrapati Shivaji Terminus", "Railway station and UNESCO World Heritage Site in Mumbai", 1, "l"], ["Haji Ali Dargah", "Haji Ali Dargah", "Dargah and mosque in India", 0, "r"]],
  "@Jaipur": [["Amber Fort", "Amber Fort", "Fort and palace in Rajasthan, India", 1, "c"], ["Hawa Mahal", "Hawa Mahal", "Palace in Jaipur, Rajasthan, India", 0, "c"], ["Jantar Mantar", "Jantar Mantar, Jaipur", "Monument site, collection of astronomical instruments in Jaipur, Rajasthan, India", 1, "c"], ["City Palace", "City Palace, Jaipur", "Palace complex in Jaipur, India", 0, "cu"]],
  "@Agra": [["Taj Mahal", "Taj Mahal", "Marble mausoleum in Agra, India", 1, "c"], ["Agra Fort", "Agra Fort", "Fort in Agra, Uttar Pradesh, India", 1, "c"], ["Fatehpur Sikri", "Fatehpur Sikri", "Town in Agra District, Uttar Pradesh, India", 1, "c"]],
  "@Varanasi": [["Kashi Vishwanath Temple", "Kashi Vishwanath Temple", "Hindu temple in Varanasi, Uttar Pradesh, India", 0, "r"], ["Sarnath", "Sarnath", "Town in Varanasi district, Uttar Pradesh, India", 1, "r"], ["Dashashwamedh Ghat", "Dashashwamedh Ghat", "Ghat of the Ganges, in Varanasi, Uttar Pradesh, India", 0, "r"], ["Ramnagar Fort", "Ramnagar Fort", "Fortification near the Ganga River in Varanasi, India", 0, "c"]],
  "@Kochi": [["Fort Kochi", "Fort Kochi", "Neighborhood in Kochi, Ernakulam district, Kerala, India", 0, "o"], ["Mattancherry Palace", "Mattancherry Palace", "Palace in Ernakulam district, Keralam, India", 0, "cu"], ["Paradesi Synagogue", "Paradesi Synagogue", "Synagogue in India", 0, "r"], ["Santa Cruz Basilica", "Santa Cruz Cathedral Basilica, Kochi", "Church in Kerala, India", 0, "r"]],
  "@Kathmandu": [["Boudha Stupa", "Boudha Stupa", "Buddhist stupa in Kathmandu, Nepal", 1, "r"], ["Swayambhunath", "Swayambhunath", "Hindus and Buddhist holy place and tourist center in Kathmandu, Nepal", 1, "r"], ["Pashupatinath Temple", "Pashupatinath Temple", "Hindu temple in Kathmandu", 1, "r"], ["Kathmandu Durbar Square", "Kathmandu Durbar Square", "Square in Kathmandu, Nepal", 1, "oc"]],
  "@Kandy": [["Temple of the Tooth", "Temple of the Tooth", "Buddhist temple housing the relic of the tooth of Buddha", 0, "r"], ["Royal Botanic Gardens", "Royal Botanic Gardens, Peradeniya", "Botanical garden in Sri Lanka", 0, "n"], ["Kandy Lake", "Kandy Lake", "Body of water", 0, "n"], ["Pinnawala Elephant Orphanage", "Pinnawala Elephant Orphanage", "Elephant orphanage in Sri Lanka", 0, "n"]],
  "@Samarkand": [["Registan", "Registan", "Historical center of Samarkand, Uzbekistan", 0, "rc"], ["Gur-e-Amir", "Gur-e-Amir", "Mausoleum in Samarkand, Uzbekistan", 0, "c"], ["Bibi-Khanym Mosque", "Bibi-Khanym Mosque", "Historical mosque in Samarkand, Uzbekistan", 0, "r"], ["Shah-i-Zinda", "Shah-i-Zinda", "Necropolis in Samarkand, Uzbekistan", 0, "rc"]],
  "@Bukhara": [["Po-i-Kalyan", "Po-i-Kalyan", "Islamic religious complex in Bukhara, Uzbekistan", 0, "r"], ["Ark of Bukhara", "Ark of Bukhara", "Fortress located in the city of Bukhara, Uzbekistan", 0, "c"], ["Samanid Mausoleum", "Samanid Mausoleum", "Mausoleum in Bukhara, Uzbekistan", 0, "c"], ["Chor Minor", "Chor Minor", "Mosque in Bukhara, Uzbekistan", 0, "r"]],
  "@Almaty": [["Ascension Cathedral", "Ascension Cathedral, Almaty", "Church in Almaty, Kazakhstan", 0, "r"], ["Big Almaty Lake", "Big Almaty Lake", "Lake in Kazakhstan", 0, "n"], ["Medeu", "Medeu", "Outdoor speed skating and bandy rink", 0, "l"], ["Central State Museum of Kazakhstan", "Central State Museum of Kazakhstan", "Museum in Almaty, Kazakhstan", 0, "u"]],
  "@Isfahan": [["Naqsh-e Jahan Square", "Naqsh-e Jahan Square", "Square in Isfahan, Iranian national heritage site", 1, "o"], ["Shah Mosque", "Shah Mosque (Isfahan)", "Mosque in Isfahan, Iranian national heritage site", 0, "r"], ["Si-o-se-pol", "Si-o-se-pol", "Bridge in Isfahan, Iranian national heritage site", 0, "l"], ["Chehel Sotoun", "Chehel Sotoun", "Palace in Isfahan, Iranian national heritage site", 0, "c"]],
  "@Jerusalem": [["Church of the Holy Sepulchre", "Church of the Holy Sepulchre", "Church in Jerusalem, containing the two holiest sites in Christianity", 0, "r"], ["Israel Museum", "Israel Museum", "National museum of the state of Israel in Jerusalem", 0, "u"], ["Mount of Olives", "Mount of Olives", "Mountain in Jerusalem that is mentioned several times in the Bible", 0, "nr"], ["Yad Vashem", "Yad Vashem", "Israel's official memorial to the Jewish victims of the Holocaust", 0, "u"]],
  "@Tel Aviv": [["White City", "White City, Tel Aviv", "Neighborhood of Tel Aviv, Israel", 1, "o"], ["Jaffa", "Jaffa", "Southern and oldest part of Tel Aviv", 0, "o"], ["Tel Aviv Museum of Art", "Tel Aviv Museum of Art", "Art museum", 0, "u"], ["Carmel Market", "Carmel Market", "Marketplace in Tel Aviv, Israel", 0, "o"]],
  "@Amman": [["Amman Citadel", "Amman Citadel", "Archaeological site in Amman", 0, "c"], ["Roman Theatre", "Roman Theatre (Amman)", "Ancient Roman theatre in Amman, Jordan", 0, "c"], ["Jordan Museum", "Jordan Museum", "Art museum, archaeological museum in Amman, Jordan", 0, "u"], ["King Abdullah I Mosque", "King Abdullah I Mosque", "Mosque in Jordan", 0, "r"]],
  "@Beirut": [["National Museum of Beirut", "National Museum of Beirut", "Museum in Lebanon", 0, "u"], ["Raouché", "Raouché", "38th sector of Beirut", 0, "n"], ["Mohammad Al-Amin Mosque", "Mohammad Al-Amin Mosque", "Muslim mosque", 0, "r"], ["Sursock Museum", "Sursock Museum", "Modern art and contemporary art museum in Beirut, Lebanon", 0, "u"]],
  "@Dubai": [["Burj Khalifa", "Burj Khalifa", "Skyscraper in Dubai, United Arab Emirates", 0, "l"], ["Museum of the Future", "Museum of the Future", "Exhibition space in the UAE", 0, "ul"], ["Al Bastakiya", "Al Bastakiya", "Neighborhood in Dubai, UAE", 0, "o"], ["Palm Jumeirah", "Palm Jumeirah", "Artificial archipelago in Dubai, United Arab Emirates", 0, "l"]],
  "@Abu Dhabi": [["Sheikh Zayed Grand Mosque", "Sheikh Zayed Grand Mosque", "Grand mosque in Abu Dhabi", 0, "r"], ["Louvre Abu Dhabi", "Louvre Abu Dhabi", "Art museum in Abu Dhabi, United Arab Emirates", 0, "ul"], ["Qasr Al Hosn", "Qasr Al Hosn", "Historic site in Sheikh Zayed the First Street", 0, "c"], ["Yas Island", "Yas Island", "Island in Abu Dhabi, United Arab Emirates", 0, "l"]],
  "@Sydney": [["Sydney Opera House", "Sydney Opera House", "Multi-venue performing arts centre in Sydney, New South Wales, Australia", 1, "l"], ["Sydney Harbour Bridge", "Sydney Harbour Bridge", "Bridge crossing Sydney Harbour in Australia", 0, "l"], ["Bondi Beach", "Bondi Beach", "Suburb in Sydney, New South Wales, Australia", 0, "n"], ["Royal Botanic Garden", "Royal Botanic Garden, Sydney", "Botanic gardens in Sydney, New South Wales, Australia", 0, "n"]],
  "@Melbourne": [["National Gallery of Victoria", "National Gallery of Victoria", "Art museum in Melbourne, Australia", 0, "u"], ["Royal Botanic Gardens Victoria", "Royal Botanic Gardens Victoria", "Botanic gardens at Melbourne and Cranbourne", 0, "n"], ["Royal Exhibition Building", "Royal Exhibition Building", "Heritage building in Melbourne, Victoria, Australia", 0, "l"], ["Flinders Street Station", "Flinders Street railway station", "Metropolitan railway station in Melbourne, Victoria, Australia", 0, "l"]],
  "@Brisbane": [["Story Bridge", "Story Bridge", "Heritage-listed bridge in Brisbane, Australia", 0, "l"], ["Lone Pine Koala Sanctuary", "Lone Pine Koala Sanctuary", "Zoo in Brisbane, Australia", 0, "n"], ["Queensland Art Gallery", "Queensland Art Gallery", "Art museum in Brisbane, Queensland, Australia", 0, "u"], ["K'gari", "K'gari", "Island located along the southern coast of Queensland, Australia", 1, "n"]],
  "@Perth": [["Kings Park", "Kings Park, Western Australia", "Park and botanical gardens in Perth, Western Australia", 0, "n"], ["Rottnest Island", "Rottnest Island", "Island near Perth, Western Australia", 0, "n"], ["Fremantle Prison", "Fremantle Prison", "Former prison in Fremantle, Western Australia", 1, "c"], ["Art Gallery of Western Australia", "Art Gallery of Western Australia", "Art gallery in Perth, Western Australia", 0, "u"]],
  "@Cairns": [["Great Barrier Reef", "Great Barrier Reef", "Over 2300 km long coral reef off Australia's northeast coast, UNESCO World Heritage Site", 1, "n"], ["Daintree Rainforest", "Daintree Rainforest", "Rainforest in the region of the Daintree River, Queensland, Australia", 0, "n"], ["Kuranda Scenic Railway", "Kuranda Scenic Railway", "Railway line in Queensland, Australia", 0, "ln"], ["Green Island", "Green Island (Queensland)", "Coral cay offshore from Queensland, Australia", 0, "n"]],
  "@Auckland": [["Sky Tower", "Sky Tower (Auckland)", "Observation and communication tower in Auckland, New Zealand", 0, "l"], ["Auckland War Memorial Museum", "Auckland War Memorial Museum", "Museum and war memorial in Auckland, New Zealand", 0, "u"], ["Rangitoto Island", "Rangitoto Island", "Island in New Zealand", 0, "n"], ["Waiheke Island", "Waiheke Island", "Island in the Hauraki Gulf of New Zealand", 0, "n"]],
  "@Wellington": [["Te Papa", "Te Papa", "National museum of New Zealand", 0, "u"], ["Wellington Cable Car", "Wellington Cable Car", "Funicular railway in New Zealand", 0, "l"], ["Zealandia", "Zealandia (wildlife sanctuary)", "Wildlife sanctuary in Wellington, New Zealand", 0, "n"], ["Mount Victoria", "Mount Victoria (Wellington hill)", "Hill in Wellington, New Zealand", 0, "n"]],
  "@Queenstown": [["Milford Sound", "Milford Sound", "Fiord in the southwest of New Zealand's South Island", 0, "n"], ["Lake Wakatipu", "Lake Wakatipu", "Lake in Otago Region, New Zealand", 0, "n"], ["The Remarkables", "The Remarkables", "Mountain range in New Zealand", 0, "n"], ["TSS Earnslaw", "TSS Earnslaw", "Historic ship operating from Queenstown, New Zealand", 0, "l"]],
  "@New York City": [["Statue of Liberty", "Statue of Liberty", "Monument in New York", 1, "l"], ["Empire State Building", "Empire State Building", "Skyscraper located in Midtown Manhattan, New York City, USA", 0, "l"], ["Metropolitan Museum of Art", "Metropolitan Museum of Art", "Art museum in New York City, United States", 0, "u"], ["Central Park", "Central Park", "Public park at the center of Manhattan in New York City, New York, United States", 0, "n"]],
  "@San Francisco": [["Golden Gate Bridge", "Golden Gate Bridge", "Suspension bridge on the San Francisco Bay", 0, "l"], ["Alcatraz Island", "Alcatraz Island", "Island in San Francisco, California, United States of America", 0, "cn"], ["Chinatown", "Chinatown, San Francisco", "Neighborhood in San Francisco, California, United States", 0, "o"], ["Muir Woods National Monument", "Muir Woods National Monument", "National Monument in the United States", 0, "n"]],
  "@Los Angeles": [["Hollywood Sign", "Hollywood Sign", "Sign reading \"HOLLYWOOD\" located in Los Angeles, California, United States", 0, "l"], ["Getty Center", "Getty Center", "Campus of the Getty Museum and other programs of the Getty Trust in Los Angeles", 0, "u"], ["Santa Monica Pier", "Santa Monica Pier", "Pier in Santa Monica, California, USA", 0, "l"], ["Griffith Observatory", "Griffith Observatory", "Observatory in Los Angeles, California, USA", 0, "lu"]],
  "@Las Vegas": [["Las Vegas Strip", "Las Vegas Strip", "Approximately 4 mile stretch of Las Vegas Boulevard in Paradise", 0, "l"], ["Hoover Dam", "Hoover Dam", "Hydroelectric dam on the Colorado River, United States", 0, "l"], ["Red Rock Canyon National Conservation Area", "Red Rock Canyon National Conservation Area", "Protected area in Clark County, Nevada, United States", 0, "n"], ["Neon Museum", "Neon Museum", "Art museum in Las Vegas, Nevada", 0, "u"]],
  "@Chicago": [["Willis Tower", "Willis Tower", "Skyscraper in Chicago, Illinois, USA", 0, "l"], ["Art Institute of Chicago", "Art Institute of Chicago", "Art museum and school in Chicago, United States", 0, "u"], ["Millennium Park", "Millennium Park", "Public park in Chicago, Illinois, USA", 0, "l"], ["Field Museum of Natural History", "Field Museum of Natural History", "Natural history museum in Chicago, Illinois, United States", 0, "u"]],
  "@Boston": [["Freedom Trail", "Freedom Trail", "Historical walking trail in Boston, Massachusetts", 0, "o"], ["Museum of Fine Arts", "Museum of Fine Arts, Boston", "Art museum in Boston, Massachusetts, United States", 0, "u"], ["Boston Public Garden", "Boston Public Garden", "Botanical garden in Boston, MA", 0, "n"], ["USS Constitution", "USS Constitution", "1797 heavy frigate of the United States Navy, oldest commissioned naval vessel afloat", 0, "u"]],
  "@New Orleans": [["French Quarter", "French Quarter", "Neighborhood of and historic district in New Orleans, Louisiana, United States", 0, "o"], ["St. Louis Cathedral", "St. Louis Cathedral (New Orleans)", "Cathedral in New Orleans, USA", 0, "r"], ["The National WWII Museum", "The National WWII Museum", "Military history museum and non-profit organization in New Orleans", 0, "u"], ["Garden District", "Garden District, New Orleans", "Human settlement in New Orleans, Louisiana, United States of America", 0, "o"]],
  "@Miami": [["Everglades National Park", "Everglades National Park", "One-and-a-half million acres in Florida (US) managed by the National Park Service", 1, "n"], ["Vizcaya Museum and Gardens", "Vizcaya Museum and Gardens", "Historic estate on Biscayne Bay; Coconut Grove neighborhood of Miami, Florida", 0, "cu"], ["Art Deco District", "Miami Beach Architectural District", "U.S. historic district in Miami Beach, Florida", 0, "o"], ["Little Havana", "Little Havana", "Neighborhood in Miami, Florida", 0, "o"]],
  "@Seattle": [["Space Needle", "Space Needle", "Observation tower in Seattle, Washington, United States", 0, "l"], ["Pike Place Market", "Pike Place Market", "Public market and tourist attraction in Seattle, Washington", 0, "o"], ["Mount Rainier", "Mount Rainier", "Stratovolcano in the U.S. state of Washington", 0, "n"], ["Museum of Pop Culture", "Museum of Pop Culture", "Museum in Seattle, Washington, USA", 0, "u"]],
  "@Honolulu": [["Waikīkī", "Waikīkī", "Beachfront resort neighborhood on the south shore of Honolulu, Oahu, Hawaii, United States", 0, "n"], ["Diamond Head", "Diamond Head, Hawaii", "Volcanic tuff cone and state monument on the southeast edge of Waikīkī", 0, "n"], ["Pearl Harbor National Memorial", "Pearl Harbor National Memorial", "National Memorial of the United States in Hawaii", 0, "u"], ["ʻIolani Palace", "ʻIolani Palace", "Former royal residence and capitol building in Hawaii", 0, "c"]],
  "@Toronto": [["CN Tower", "CN Tower", "Communications and observation tower in Toronto, Canada", 0, "l"], ["Royal Ontario Museum", "Royal Ontario Museum", "Museum of world culture and natural history in Toronto, Ontario, Canada", 0, "u"], ["Toronto Islands", "Toronto Islands", "Archipelago in Lake Ontario, Canada", 0, "n"], ["Casa Loma", "Casa Loma", "Mansion in Toronto, Canada.", 0, "c"]],
  "@Vancouver": [["Stanley Park", "Stanley Park", "Park in Vancouver, British Columbia, Canada", 0, "n"], ["Capilano Suspension Bridge", "Capilano Suspension Bridge", "Suspension bridge in North Vancouver, British Columbia, Canada", 0, "nl"], ["Museum of Anthropology at UBC", "Museum of Anthropology at UBC", "Museum of Anthropology in Vancouver, British Columbia, Canada", 0, "u"], ["Grouse Mountain", "Grouse Mountain", "Mountain in British Columbia, Canada", 0, "n"]],
  "@Montreal": [["Notre-Dame Basilica", "Notre-Dame Basilica (Montreal)", "Catholic basilica in Montreal, Quebec, Canada", 0, "r"], ["Old Montreal", "Old Montreal", "Historic city centre in Montreal, Quebec, Canada", 0, "o"], ["Mount Royal", "Mount Royal", "Hill in Montreal, Quebec, Canada", 0, "n"], ["Montreal Museum of Fine Arts", "Montreal Museum of Fine Arts", "Art museum in Montreal, Quebec, Canada", 0, "u"]],
  "@Quebec City": [["Old Quebec", "Old Quebec", "Historic neighborhood in Quebec City, Canada, designated a UNESCO World Heritage Site", 1, "o"], ["Château Frontenac", "Château Frontenac", "Grand hotel in Quebec City", 0, "l"], ["Montmorency Falls", "Montmorency Falls", "Waterfall in Quebec, Canada", 0, "n"], ["Citadelle of Quebec", "Citadelle of Quebec", "Citadel in Quebec, Canada", 0, "c"]],
  "@Mexico City": [["Teotihuacan", "Teotihuacan", "Ancient Mesoamerican city", 1, "c"], ["Frida Kahlo Museum", "Frida Kahlo Museum", "Historic house museum and art museum dedicated to the life and work of Mexican artist…", 0, "u"], ["National Museum of Anthropology", "National Museum of Anthropology (Mexico)", "National museum of Mexico", 0, "u"], ["Mexico City Metropolitan Cathedral", "Mexico City Metropolitan Cathedral", "Cathedral in Mexico City", 0, "r"]],
  "@Cancún": [["Chichen Itza", "Chichen Itza", "Pre-Columbian Maya city in Mexico", 1, "c"], ["Isla Mujeres", "Isla Mujeres", "Island of Quintana Roo, Mexico", 0, "n"], ["Tulum", "Tulum", "Protected area in Quintana Roo, Mexico", 0, "c"], ["Xcaret Park", "Xcaret Park", "Theme park in Mexico", 0, "n"]],
  "@Oaxaca": [["Monte Albán", "Monte Albán", "Pre-Columbian archaeological site in Mexico", 1, "c"], ["Santo Domingo Church", "Church of Santo Domingo de Guzmán", "Church building in Oaxaca de Juárez, Mexico", 0, "r"], ["Hierve el Agua", "Hierve el Agua", "Waterfall", 0, "n"], ["Mitla", "Mitla", "Human settlement", 0, "c"]],
  "@Havana": [["Old Havana", "Old Havana", "World Heritage site and municipality of Havana, Cuba", 1, "o"], ["Malecón", "Malecón, Havana", "Broad esplanade, roadway and seawall in Havana, Cuba", 0, "l"], ["Castillo de los Tres Reyes Del Morro", "Castillo de los Tres Reyes Del Morro", "Spanish colonial fortification in Havana, Cuba", 1, "c"], ["El Capitolio", "National Capitol of Cuba", "Former seat of the Cuban legislature and current seat of National Assembly of People's…", 0, "l"]],
  "@Cartagena": [["Castillo San Felipe de Barajas", "Castillo San Felipe de Barajas", "Castle in Colombia", 0, "c"], ["Cartagena Cathedral", "Cartagena Cathedral, Colombia", "National monument of Colombia", 0, "r"], ["Rosario Islands", "Rosario Islands", "Caribbean archipelago off the coast of Colombia", 0, "n"]],
  "@Bogotá": [["Monserrate", "Monserrate", "Mountain in Bogota, Colombia", 0, "nr"], ["Gold Museum", "Gold Museum, Bogotá", "Pre-Columbian archaeology museum in Bogota, Colombia", 0, "u"], ["La Candelaria", "La Candelaria, Bogotá", "Locality of the Capital District of Bogotá, Colombia", 0, "o"], ["Museo Botero", "Museo Botero", "Museum in Bogota, Colombia", 0, "u"]],
  "@Medellín": [["Botero Plaza", "Botero Plaza", "Park in Medellín, Colombia", 0, "l"], ["Museum of Antioquia", "Museum of Antioquia", "National monument of Colombia", 0, "u"], ["El Peñón de Guatapé", "El Peñón de Guatapé", "Inselberg in Colombia", 0, "n"], ["Botanical Garden", "Botanical Garden of Medellín", "14-hectare botanical garden in Medellín, Colombia", 0, "n"]],
  "@Cusco": [["Machu Picchu", "Machu Picchu", "15th-century Inca citadel in the Peruvian Andes and UNESCO World Heritage Site", 1, "cn"], ["Sacsayhuamán", "Sacsayhuamán", "Archaeological site", 0, "c"], ["Cusco Cathedral", "Cusco Cathedral", "Mother church of the Roman Catholic Archdiocese of Cusco", 1, "r"], ["Coricancha", "Coricancha", "Sun temple", 0, "cr"]],
  "@Lima": [["Larco Museum", "Larco Museum", "Archaeological museum in Lima, Peru", 0, "u"], ["Huaca Pucllana", "Huaca Pucllana", "Archaeological site", 0, "c"], ["San Francisco Monastery", "Basilica and Convent of San Francisco, Lima", "Cultural heritage site in Peru", 1, "r"], ["Plaza Mayor", "Plaza Mayor, Lima", "Cultural heritage site in Peru", 0, "o"]],
  "@Quito": [["Historic Centre", "Historic Center of Quito", "UNESCO World Heritage Site", 1, "o"], ["San Francisco Church", "Basilica and Convent of San Francisco, Quito", "Church building in Quito, Ecuador", 0, "r"], ["Cotopaxi", "Cotopaxi", "Active stratovolcano in Ecuador", 0, "n"], ["TelefériQo", "TelefériQo", "Aerial lift", 0, "ln"]],
  "@La Paz": [["Mi Teleférico", "Mi Teleférico", "Cable car system in La Paz and El Alto, Bolivia", 0, "l"], ["Valle de la Luna", "Valle de la Luna (Bolivia)", "Valley in La Paz, Bolivia", 0, "n"], ["Tiwanaku", "Tiwanaku", "Archaeological site in Bolivia", 1, "c"], ["San Francisco Basilica", "Basilica of San Francisco, La Paz", "Church in La Paz", 0, "r"]],
  "@Santiago": [["San Cristóbal Hill", "San Cristóbal Hill", "Santiago", 0, "n"], ["La Moneda Palace", "La Moneda Palace", "Seat of the president of the Republic of Chile", 0, "c"], ["Museo Chileno de Arte Precolombino", "Museo Chileno de Arte Precolombino", "Art museum in Chile", 0, "u"], ["Santiago Metropolitan Cathedral", "Santiago Metropolitan Cathedral", "National monument of Chile", 0, "r"]],
  "@Buenos Aires": [["Teatro Colón", "Teatro Colón", "Opera house in Buenos Aires", 0, "l"], ["La Boca", "La Boca", "Neighborhood of Buenos Aires, Argentina", 0, "o"], ["La Recoleta Cemetery", "La Recoleta Cemetery", "Cemetery in Buenos Aires, Argentina", 0, "c"], ["National Museum of Fine Arts", "Museo Nacional de Bellas Artes (Buenos Aires)", "National art museum in Buenos Aires, Argentina", 0, "u"]],
  "@Ushuaia": [["Tierra del Fuego National Park", "Tierra del Fuego National Park", "National park of Argentina", 0, "n"], ["Beagle Channel", "Beagle Channel", "Strait of Chile and Argentina", 0, "n"], ["Martial Mountains", "Martial Mountains", "Mountain in Argentina", 0, "n"], ["Les Eclaireurs Lighthouse", "Les Eclaireurs Lighthouse", "Lighthouse in Argentina", 0, "l"]],
  "@Rio de Janeiro": [["Christ the Redeemer", "Christ the Redeemer (statue)", "Colossal statue of Jesus in Rio de Janeiro, Brazil", 0, "rl"], ["Sugarloaf Mountain", "Sugarloaf Mountain", "Peak situated in Rio de Janeiro, Brazil", 0, "n"], ["Copacabana", "Copacabana, Rio de Janeiro", "Neighborhood of Rio de Janeiro", 0, "n"], ["Tijuca National Park", "Tijuca National Park", "Brazilian national park", 0, "n"]],
  "@São Paulo": [["São Paulo Museum of Art", "São Paulo Museum of Art", "Art museum in São Paulo, Brazil", 0, "u"], ["Ibirapuera Park", "Ibirapuera Park", "Park in São Paulo", 0, "n"], ["São Paulo Cathedral", "São Paulo Cathedral", "Cathedral in São Paulo city, Brazil", 0, "r"], ["Pinacoteca", "Pinacoteca do Estado de São Paulo", "Art museum in São Paulo, Brazil", 0, "u"]],
  "@Salvador": [["Pelourinho", "Historic Center of Salvador", "World Heritage Site in Salvador, Bahia, Brazil", 1, "o"], ["Bonfim Church", "Church of Nosso Senhor do Bonfim, Salvador", "Church in Salvador, Brazil", 0, "r"], ["Elevador Lacerda", "Elevador Lacerda", "Public elevator in Salvador, Brazil", 0, "l"], ["Barra Lighthouse", "Barra Lighthouse", "Lighthouse in Bahia, Brazil", 0, "l"]],
  "@Texel": [["Duinen van Texel National Park", "Duinen van Texel National Park", "National park in the Netherlands", 0, "n"], ["Ecomare", "Ecomare", "Museum and bird/seal sanctuary", 0, "u"], ["Eierland Lighthouse", "Eierland Lighthouse", "Lighthouse in the Netherlands", 0, "l"], ["Wadden Sea", "Wadden Sea", "Intertidal zone in the southeastern part of the North Sea", 1, "n"]],
  "@Vlieland": [["Wadden Sea", "Wadden Sea", "Intertidal zone in the southeastern part of the North Sea", 1, "n"], ["Oost-Vlieland", "Oost-Vlieland", "Village in Vlieland, Netherlands", 0, "o"], ["Vuurduin", "Vuurduin", "Lighthouse in the Netherlands", 0, "l"], ["Mudflat hiking", "Mudflat hiking", "Type of walking recreation", 0, "n"]],
  "@Terschelling": [["Brandaris", "Brandaris", "Lighthouse on the island Terschelling, Netherlands", 0, "l"], ["Mudflat hiking", "Mudflat hiking", "Type of walking recreation", 0, "n"], ["Oerol Festival", "Oerol Festival", "Annual cultural festival in the Netherlands", 0, "l"], ["Wadden Sea", "Wadden Sea", "Intertidal zone in the southeastern part of the North Sea", 1, "n"]],
  "@Ameland": [["Bornrif", "Bornrif", "Lighthouse in the Netherlands", 0, "l"], ["Nes", "Nes, Ameland", "Village in Ameland, Netherlands", 0, "o"], ["Wadden Sea", "Wadden Sea", "Intertidal zone in the southeastern part of the North Sea", 1, "n"], ["Mudflat hiking", "Mudflat hiking", "Type of walking recreation", 0, "n"]],
  "@Sylt": [["Rotes Kliff", "Rotes Kliff", "Steep coast on Sylt", 0, "n"], ["List", "List auf Sylt", "Municipality in Schleswig-Holstein, Germany", 0, "n"], ["Keitum", "Keitum", "District of the municipality of Sylt", 0, "o"], ["Wadden Sea", "Wadden Sea", "Intertidal zone in the southeastern part of the North Sea", 1, "n"]],
  "@Rügen": [["Jasmund National Park", "Jasmund National Park", "National park in Germany", 1, "n"], ["Cape Arkona", "Cape Arkona", "Cape on the island of Rügen in Mecklenburg-Vorpommern, Germany", 0, "nl"], ["Prora", "Prora", "Human settlement", 0, "cu"], ["Granitz Hunting Lodge", "Granitz Hunting Lodge", "Castle on Rugia", 0, "c"]],
  "@Borkum": [["Wadden Sea", "Wadden Sea", "Intertidal zone in the southeastern part of the North Sea", 1, "n"], ["Borkumer Kleinbahn", "Borkumer Kleinbahn", "Railway line", 0, "l"], ["Wadden Sea National Park", "Lower Saxon Wadden Sea National Park", "German national park in Lower Saxony", 0, "n"], ["Mudflat hiking", "Mudflat hiking", "Type of walking recreation", 0, "n"]],
  "@Norderney": [["Mudflat hiking", "Mudflat hiking", "Type of walking recreation", 0, "n"], ["Wadden Sea", "Wadden Sea", "Intertidal zone in the southeastern part of the North Sea", 1, "n"], ["Wadden Sea National Park", "Lower Saxon Wadden Sea National Park", "German national park in Lower Saxony", 0, "n"]],
  "@Heligoland": [["Lange Anna", "Lange Anna", "Rock formation", 0, "n"], ["Heligoland Lighthouse", "Heligoland Lighthouse", "Lighthouse on the island of Heligoland, Germany", 0, "l"], ["Düne", "Düne", "German Island", 0, "n"]],
  "@Usedom": [["Heringsdorf Pier", "Heringsdorf Pier", "Longest pier in Germany", 0, "l"], ["Peenemünde Museum", "Historical Technical Museum, Peenemünde", "Technology museum in Peenemünde, Germany", 0, "u"], ["Usedom Island Nature Park", "Usedom Island Nature Park", "Nature park in Mecklenburg-Vorpommern, Germany", 0, "n"]],
  "@Black Forest": [["Triberg Waterfalls", "Triberg Waterfalls", "Waterfall in Black Forest, Germany", 0, "n"], ["Freiburg Minster", "Freiburg Minster", "Roman-catholic cathedral in Freiburg im Breisgau, Baden-Württemberg, Germany", 0, "r"], ["Titisee", "Titisee", "Lake in the southern Black Forest", 0, "n"], ["Feldberg", "Feldberg (Black Forest)", "Highest mountain in the Black Forest, Baden-Württemberg, Germany", 0, "n"]],
  "@Bavarian Alps": [["Neuschwanstein Castle", "Neuschwanstein Castle", "Castle in Bavaria, Germany, Europe", 1, "c"], ["Zugspitze", "Zugspitze", "Highest peak of the Wetterstein Mountains (Eastern Alps)", 0, "n"], ["Königssee", "Königssee", "Lake in Schönau am Königsee, Bavaria, Germany", 0, "n"], ["Linderhof Palace", "Linderhof Palace", "Palace in Bavaria, Germany", 1, "c"]],
  "@Bornholm": [["Hammershus", "Hammershus", "Ruins of fortress on the Danish island Bornholm", 0, "c"], ["Østerlars Church", "Østerlars Church", "Church building in Bornholm Regional Municipality, Denmark", 0, "r"], ["Dueodde", "Dueodde", "Beach in Denmark", 0, "n"], ["Christiansø", "Christiansø", "Island of Denmark", 0, "no"]],
  "@Gotland": [["Visby", "Visby", "Urban area in Gotland Municipality, Sweden", 0, "o"], ["Fårö", "Fårö", "Swedish Baltic Sea island", 0, "n"], ["Visby Cathedral", "Visby Cathedral", "Cathedral in Visby, Sweden", 0, "r"], ["Gotland Museum", "Gotland Museum", "Museum in Visby, Gotland in Sweden", 0, "u"]],
  "@Öland": [["Borgholm Castle", "Borgholm Castle", "Historic fortress in Sweden", 0, "c"], ["Stora Alvaret", "Stora Alvaret", "Alvar", 0, "n"], ["Solliden Palace", "Solliden Palace", "Palace in Borgholm Municipality, Sweden", 0, "c"], ["Eketorp", "Eketorp", "Was built in the Iron Age around 400 AD", 0, "c"]],
  "@Saaremaa": [["Kuressaare Castle", "Kuressaare Castle", "Castle in Kuressaare, Estonia", 0, "c"], ["Kaali crater", "Kaali crater", "Meteorite crater in Estonia, main crater of a crater field", 0, "n"], ["Angla", "Angla", "Village in Saaremaa Rural Municipality, Saare County, Estonia", 0, "l"], ["Vilsandi National Park", "Vilsandi National Park", "Protected area in Estonia", 0, "n"]],
  "@Hiiumaa": [["Kõpu Lighthouse", "Kõpu Lighthouse", "Lighthouse in Estonia", 0, "l"], ["Tahkuna Lighthouse", "Tahkuna Lighthouse", "Lighthouse in Estonia", 0, "l"], ["Käina Bay", "Käina Bay", "Bay between Hiiumaa and Kassari in Hiiumaa Rural Municipality, Estonia", 0, "n"]],
  "@Curonian Spit": [["Curonian Spit", "Curonian Spit", "Dune spit in Lithuania and Russia", 1, "n"], ["Hill of Witches", "Hill of Witches", "Outdoor sculpture gallery in Lithuania", 0, "l"], ["Nida", "Nida, Lithuania", "Resort town in Lithuania", 0, "no"], ["Parnidis Dune", "Parnidis Dune", "Dune on Curonian Spit, Lithuania", 0, "n"]],
  "@Masurian Lakes": [["Śniardwy", "Śniardwy", "Lake in Poland", 0, "n"], ["Wolf's Lair", "Wolf's Lair", "One of Nazi Germany's military headquarters during WW2, now in Gierłoż, Kętrzyn, Poland", 0, "c"], ["Masurian Landscape Park", "Masurian Landscape Park", "Protected area in Masuria", 0, "n"], ["Święta Lipka", "Święta Lipka", "Village of Poland", 0, "r"]],
  "@Tatra Mountains": [["Morskie Oko", "Morskie Oko", "Lake in the Tatra Mountains, Poland", 0, "n"], ["Giewont", "Giewont", "Mountain range in the Western Tatras, Poland", 0, "n"], ["Kasprowy Wierch", "Kasprowy Wierch", "Peak in the Western Tatras between Slovakia and Poland", 0, "n"], ["Tatra National Park", "Tatra National Park, Poland", "National park in Poland", 0, "n"]],
  "@Lofoten": [["Reine", "Reine, Norway", "Settlement in Moskenes Municipality, Norway", 0, "no"], ["Lofotr Viking Museum", "Lofotr Viking Museum", "Viking age museum at Lofoten, Norway", 0, "u"], ["Nusfjord", "Nusfjord", "Village in Flakstad Municipality, Norway", 0, "o"], ["Trollfjord", "Trollfjord", "Fjord in Hadsel, Norway", 0, "n"]],
  "@Lapland": [["Santa Claus Village", "Santa Claus Village", "Amusement Park in Rovaniemi, Finland", 0, "l"], ["Pallas-Yllästunturi National Park", "Pallas-Yllästunturi National Park", "National park in Lapland region, Finland", 0, "n"], ["Urho Kekkonen National Park", "Urho Kekkonen National Park", "National park in Lapland region, Finland", 0, "n"], ["Lake Inari", "Lake Inari", "Lake in Inari, Finland", 0, "n"]],
  "@Isle of Wight": [["The Needles", "The Needles", "3 distinctive stacks of chalk, ca. 30 m tall, off the western end of the Isle of Wight, UK", 0, "n"], ["Osborne House", "Osborne House", "Former royal residence in East Cowes, Isle of Wight, England, UK", 0, "c"], ["Carisbrooke Castle", "Carisbrooke Castle", "Motte and bailey castle and museum on the Isle of Wight, England, UK", 0, "c"], ["Alum Bay", "Alum Bay", "Bay", 0, "n"]],
  "@Isles of Scilly": [["Tresco Abbey Gardens", "Tresco Abbey Gardens", "Garden in Tresco, Isles of Scilly, UK", 0, "n"], ["Star Castle", "Star Castle, Isles of Scilly", "Fortress on St Mary's, Isles of Scilly", 0, "c"], ["St Mary's", "St Mary's, Isles of Scilly", "UK island of the Isles of Scilly", 0, "n"]],
  "@Cornwall": [["Eden Project", "Eden Project", "Visitor attraction in Cornwall in the United Kingdom", 0, "n"], ["St Michael's Mount", "St Michael's Mount", "Tidal island in Mount's Bay, Cornwall", 0, "cn"], ["Tintagel Castle", "Tintagel Castle", "Castle in Cornwall, England, UK", 0, "c"], ["Land's End", "Land's End", "Cape in Cornwall, England, UK", 0, "n"]],
  "@Lake District": [["Windermere", "Windermere", "Largest natural lake in England", 0, "n"], ["Scafell Pike", "Scafell Pike", "Highest mountain in England", 0, "n"], ["Hill Top", "Hill Top, Cumbria", "Writer's house museum in Hawkshead, Cumbria, England, UK", 0, "u"], ["Castlerigg stone circle", "Castlerigg stone circle", "Stone circle near Keswick in Cumbria, North West England", 0, "c"]],
  "@Skye": [["Cuillin", "Cuillin", "Mountain range on the Isle of Skye, Scotland, UK", 0, "n"], ["The Storr", "Old Man of Storr", "Rock on the Isle of Skye in Highland, Scotland, UK", 0, "n"], ["Dunvegan Castle", "Dunvegan Castle", "Castle in Duirinish, Highland, Scotland, UK", 0, "c"], ["Quiraing", "Quiraing", "342m high mountain on the Isle of Skye, in Highland, Scotland, UK", 0, "n"]],
  "@Orkney": [["Skara Brae", "Skara Brae", "Neolithic archaeological site in Scotland", 1, "c"], ["Ring of Brodgar", "Ring of Brodgar", "Neolithic henge and stone circle on Mainland, Orkney, Scotland", 1, "c"], ["St Magnus Cathedral", "St Magnus Cathedral", "Cathedral in Kirkwall, Orkney, Scotland", 0, "r"], ["Old Man of Hoy", "Old Man of Hoy", "Sea stack in Orkney Islands, Scotland, UK", 0, "n"]],
  "@Shetland": [["Jarlshof", "Jarlshof", "Archeological site in Shetland, Scotland", 0, "c"], ["Mousa Broch", "Broch of Mousa", "Tallest preserved example of an Iron Age broch or round tower", 0, "cn"], ["Sumburgh Head", "Sumburgh Head", "Headland located at the southern tip of the Shetland Mainland", 0, "n"], ["Shetland Museum", "Shetland Museum", "Maritime museum in Shetland Islands, Scotland, United Kingdom", 0, "u"]],
  "@Outer Hebrides": [["Callanish Stones", "Callanish Stones", "Neolithic standing stones near Calanais, Scotland", 0, "c"], ["Luskentyre", "Luskentyre", "Human settlement in Outer Hebrides, Scotland, UK", 0, "n"], ["Lews Castle", "Lews Castle", "1848-1860 country house in Stornoway, Lewis, Outer Hebrides, Scotland, UK", 0, "c"], ["St Kilda", "St Kilda, Scotland", "Archipelago in Outer Hebrides, Scotland, United Kingdom", 1, "n"]],
  "@Scottish Highlands": [["Loch Ness", "Loch Ness", "Lake in Highland", 0, "n"], ["Ben Nevis", "Ben Nevis", "Highest mountain of Great Britain", 0, "n"], ["Glen Coe", "Glen Coe", "Glen in Highland, Scotland, UK", 0, "n"], ["Eilean Donan", "Eilean Donan", "Small tidal island in the western Highlands of Scotland", 0, "c"]],
  "@Anglesey": [["Beaumaris Castle", "Beaumaris Castle", "Castle in Beaumaris, Anglesey, Wales", 1, "c"], ["South Stack Lighthouse", "South Stack Lighthouse", "Lighthouse on South Stack, in Anglesey, Wales", 0, "l"], ["Ynys Llanddwyn", "Ynys Llanddwyn", "Tidal island in Anglesey, Wales", 0, "n"], ["Menai Suspension Bridge", "Menai Suspension Bridge", "Bridge between Anglesey and mainland Wales", 0, "l"]],
  "@Ring of Kerry": [["Skellig Michael", "Skellig Michael", "UNESCO heritage island off coast of Kerry, Ireland", 1, "nr"], ["Killarney National Park", "Killarney National Park", "National park in Killarney, Co Kerry, Ireland", 0, "n"], ["Muckross House", "Muckross House", "Public building in Ireland", 0, "c"], ["Staigue stone fort", "Staigue stone fort", "Cashel in Staigue", 0, "c"]],
  "@Ardennes": [["Caves of Han-sur-Lesse", "Caves of Han-sur-Lesse", "Caves near the village of Han-sur-Lesse, Belgium", 0, "n"], ["Bouillon Castle", "Bouillon Castle", "Castle in Wallonia", 0, "c"], ["High Fens", "High Fens", "Upland area in Belgium and Germany", 0, "n"], ["Durbuy", "Durbuy", "City in Wallonia, Belgium", 0, "o"]],
  "@Corsica": [["Scandola Nature Reserve", "Scandola Nature Reserve", "Natural reserves of Corsica", 0, "n"], ["Bonifacio", "Bonifacio, Corse-du-Sud", "French commune in Corse-du-Sud, Corsica", 0, "o"], ["Calanques de Piana", "Calanques de Piana", "Calanques near Piana, Corsica, France", 0, "n"], ["Maison Bonaparte", "Maison Bonaparte", "Museum in France", 0, "u"]],
  "@Île de Ré": [["Saint-Martin-de-Ré", "Saint-Martin-de-Ré", "Commune in Charente-Maritime, France", 0, "oc"], ["Ars-en-Ré", "Ars-en-Ré", "Commune in Charente-Maritime, France", 0, "o"], ["Île de Ré bridge", "Île de Ré bridge", "Bridge in France", 0, "l"]],
  "@Provence": [["Verdon Gorge", "Verdon Gorge", "River canyon in Provence-Alpes-Côte d'Azur, France", 0, "n"], ["Palais des Papes", "Palais des Papes", "Palace and museum in Avignon, France", 0, "c"], ["Pont du Gard", "Pont du Gard", "Ancient Roman aqueduct bridge that crosses the Gardon River in Vers-Pont-du-Gard, France", 1, "c"], ["Mont Ventoux", "Mont Ventoux", "Mountain of the Alps in southern France", 0, "n"]],
  "@Brittany": [["Carnac stones", "Carnac stones", "Stone rows in Carnac, France", 1, "c"], ["Saint-Malo", "Saint-Malo", "Commune in Ille-et-Vilaine, France", 0, "oc"], ["Pointe du Raz", "Pointe du Raz", "Cape in France", 0, "n"], ["Quimper Cathedral", "Quimper Cathedral", "Cathedral located in Finistère, in France", 0, "r"]],
  "@Normandy": [["Mont-Saint-Michel", "Mont-Saint-Michel", "French commune in the Manche department", 0, "roc"], ["Étretat", "Étretat", "Commune in Seine-Maritime, France", 0, "n"], ["Omaha Beach", "Omaha Beach", "1944 one of the five sectors of the Allied invasion of German-occupied France", 0, "n"], ["Bayeux Tapestry", "Bayeux Tapestry", "Embroidered wall-hanging art depicting the Norman invasion of England", 0, "u"]],
  "@Loire Valley": [["Château de Chambord", "Château de Chambord", "Castle in Chambord, Centre-Val de Loire, France", 1, "c"], ["Château de Chenonceau", "Château de Chenonceau", "Castle spanning the River Cher in the Loire Valley, France", 0, "c"], ["Château d'Amboise", "Château d'Amboise", "Château located in Amboise, France", 0, "c"], ["Château de Villandry", "Château de Villandry", "French Renaissance castle in the Loire Valley", 0, "c"]],
  "@Sicily": [["Mount Etna", "Mount Etna", "Active stratovolcano on the east coast of Sicily, Italy", 0, "n"], ["Valle dei Templi", "Valle dei Templi", "Archaeological site in Sicily, Italy", 1, "c"], ["Ancient theatre of Taormina", "Ancient theatre of Taormina", "Ancient Greek theatre", 0, "c"], ["Palermo Cathedral", "Palermo Cathedral", "Cathedral in Italy", 1, "r"]],
  "@Sardinia": [["Su Nuraxi", "Su Nuraxi (Barumini)", "Nuraghe in Barumini, Sardinia, Italy", 1, "c"], ["Costa Smeralda", "Costa Smeralda", "Coastal area and tourist destination in northern Sardinia, Italy", 0, "n"], ["Neptune's Grotto", "Neptune's Grotto", "Cave near Alghero", 0, "n"], ["Cagliari Cathedral", "Cagliari Cathedral", "Cathedral in Sardinia, Italy", 0, "r"]],
  "@Capri": [["Blue Grotto", "Blue Grotto (Capri)", "Sea cave on the coast of Capri, Italy", 0, "n"], ["Faraglioni", "Faraglioni", "Italian term used to refer to rock stacks", 0, "n"], ["Villa Jovis", "Villa Jovis", "Historical building in Capri, Italy", 0, "c"], ["Villa San Michele", "Villa San Michele", "House museum in Italy, built by the Swedish doctor Axel Munthe", 0, "u"]],
  "@Ischia": [["Aragonese Castle", "Aragonese Castle", "Fortified volcanic islet near the island of Ischia, northwest of the bay of Naples", 0, "c"], ["Mount Epomeo", "Mount Epomeo", "Mountain in Italy", 0, "n"], ["La Mortella", "La Mortella", "Museum in Forio, Italy", 0, "n"]],
  "@Elba": [["Mount Capanne", "Mount Capanne", "Mountain in Italy", 0, "n"], ["Porto Azzurro", "Porto Azzurro", "Italian comune", 0, "o"], ["Tuscan Archipelago National Park", "Arcipelago Toscano National Park", "National park", 0, "n"]],
  "@Aeolian Islands": [["Stromboli", "Stromboli", "Island in Italy (about volcano see Q31445600)", 0, "n"], ["Vulcano", "Vulcano", "Small volcanic island north of Sicily", 0, "n"], ["Salina", "Salina, Sicily", "Island north of Sicily", 0, "n"]],
  "@Tuscany": [["Uffizi", "Uffizi", "Palace and art museum in Florence, Italy", 0, "u"], ["Leaning Tower of Pisa", "Leaning Tower of Pisa", "Cathedral bell tower in Pisa, Italy", 0, "rl"], ["San Gimignano", "San Gimignano", "Italian comune", 0, "o"], ["Siena Cathedral", "Siena Cathedral", "Medieval church in Siena, Italy", 0, "r"]],
  "@Cinque Terre": [["Cinque Terre National Park", "Cinque Terre National Park", "National park in Italy", 0, "n"], ["Vernazza", "Vernazza", "Comune located in the province of La Spezia, Liguria, northwestern Italy", 0, "o"], ["Manarola", "Manarola", "Human settlement in Riomaggiore, Italy", 0, "o"], ["Riomaggiore", "Riomaggiore", "Italian comune", 0, "o"]],
  "@Amalfi Coast": [["Amalfi Cathedral", "Amalfi Cathedral", "Cathedral in Italy", 0, "r"], ["Positano", "Positano", "Italian commune", 0, "o"], ["Villa Rufolo", "Villa Rufolo", "Villa of Ravello", 0, "c"], ["Ravello", "Ravello", "Italian comune", 0, "o"]],
  "@Lake Garda": [["Scaligero Castle", "Scaligero Castle (Sirmione)", "Castle in Sirmione, Italy", 0, "c"], ["Grottoes of Catullus", "Grottoes of Catullus", "Ruins of a Roman villa in Sirmione, Italy", 0, "c"], ["Monte Baldo", "Monte Baldo", "Mountain in Italy", 0, "n"], ["Vittoriale", "Vittoriale degli Italiani", "Building", 0, "u"]],
  "@Lake Como": [["Bellagio", "Bellagio, Lombardy", "Italian comune", 0, "o"], ["Villa Carlotta", "Villa Carlotta", "Building in Tremezzina, Italy", 0, "cn"], ["Como Cathedral", "Como Cathedral", "Master cathedral in Como", 0, "r"], ["Villa del Balbianello", "Villa del Balbianello", "Villa in Lenno, Italy", 0, "c"]],
  "@Dolomites": [["Tre Cime di Lavaredo", "Tre Cime di Lavaredo", "Mountain range in the Dolomites", 0, "n"], ["Marmolada", "Marmolada", "Mountain in Northern Italy", 1, "n"], ["Pragser Wildsee", "Pragser Wildsee", "Lake in the Dolomites", 0, "n"], ["Seiser Alm", "Seiser Alm", "Alpine meadow in South Tyrol, Italy", 0, "n"]],
  "@Puglia": [["Alberobello", "Alberobello", "Italian comune", 0, "o"], ["Castel del Monte", "Castel del Monte, Apulia", "Medieval castle in Andria, Apulia, Italy", 1, "c"], ["Basilica of Saint Nicholas", "Basilica of Saint Nicholas, Bari", "Church in Bari", 0, "r"], ["Ostuni", "Ostuni", "Italian comune", 0, "o"]],
  "@Mallorca": [["Palma Cathedral", "Palma Cathedral", "Cathedral and minor basilica in Spain", 0, "r"], ["Serra de Tramuntana", "Serra de Tramuntana", "Mountain range in the northwest of Mallorca", 0, "n"], ["Drach Caves", "Cuevas del Drach", "Cave on Mallorca", 0, "n"], ["Bellver Castle", "Bellver Castle", "Castle in Mallorca", 0, "c"]],
  "@Menorca": [["Naveta d'Es Tudons", "Naveta d'Es Tudons", "Cultural property in Ciutadella, Spain", 0, "c"], ["Ciutadella", "Ciutadella de Menorca", "Municipality of Menorca, Spain", 0, "o"], ["Cova d'en Xoroi", "Cova d'en Xoroi", "Cave in Alaior, Balearic Islands, Spain", 0, "n"]],
  "@Ibiza": [["Es Vedrà", "Es Vedrà", "Rock island off the western coast of Ibiza", 0, "n"], ["Ibiza Cathedral", "Ibiza Cathedral", "Catholic Temple of the Balearic Islands, Spain", 0, "r"], ["Sa Caleta Phoenician Settlement", "Sa Caleta Phoenician Settlement", "Human settlement", 1, "c"], ["Ibiza Town", "Ibiza (city)", "Municipality and capital of Ibiza, Balearic Islands, Spain", 0, "oc"]],
  "@Formentera": [["S'Espalmador", "S'Espalmador", "Island in Spain", 0, "n"], ["Cape Barbaria", "Cape Barbaria", "Headland of Spain", 0, "n"], ["Sant Francesc Xavier", "Sant Francesc Xavier", "Human settlement in Formentera, Spain", 0, "o"]],
  "@Andalusia": [["Alhambra", "Alhambra", "Palace and fortress complex in Granada, Andalusia, Spain", 1, "c"], ["Mosque–Cathedral of Córdoba", "Mosque–Cathedral of Córdoba", "Cathedral (former mosque) in Cordoba, Spain", 1, "rc"], ["Doñana National Park", "Doñana National Park", "National park in Andalusia, Spain", 1, "n"], ["Ronda", "Ronda", "City in the Spanish province of Málaga", 0, "o"]],
  "@Tenerife": [["Teide", "Teide", "Volcano on Tenerife in the Canary Islands", 0, "n"], ["Loro Parque", "Loro Parque", "Zoo in Tenerife, Canary Islands", 0, "n"], ["Los Gigantes", "Los Gigantes", "Human settlement", 0, "n"], ["San Cristóbal de La Laguna", "San Cristóbal de La Laguna", "Municipality in Tenerife", 1, "o"]],
  "@Gran Canaria": [["Maspalomas Dunes", "Maspalomas Dunes", "Natural space in San Bartolomé de Tirajana, Spain", 0, "n"], ["Roque Nublo", "Roque Nublo", "Mountain", 0, "n"], ["Las Palmas Cathedral", "Las Palmas Cathedral", "Cathedral in Las Palmas, Canary Islands", 0, "r"], ["Museo Canario", "Museo Canario", "Museum in Las Palmas, Canary Islands, Spain (European Union)", 0, "u"]],
  "@Lanzarote": [["Timanfaya National Park", "Timanfaya National Park", "National park in the Canary Islands, Spain", 0, "n"], ["Jameos del Agua", "Jameos del Agua", "Architectural structure", 0, "n"], ["Cueva de los Verdes", "Cueva de los Verdes", "Lava tube and tourist attraction in Haria, Lanzarote, Canary Islands, Spain", 0, "n"], ["César Manrique's works", "César Manrique", "Spanish artist, sculptor, architect and nature activist (1919–1992)", 0, "l"]],
  "@Fuerteventura": [["Corralejo", "Corralejo", "Town in the Canary Islands, Spain", 0, "n"], ["Betancuria", "Betancuria", "Municipality of Spain", 0, "o"], ["Lobos Island", "Lobos Island", "Uninhabited volcanic island in the Canary Islands, Spain", 0, "n"]],
  "@La Palma": [["Caldera de Taburiente National Park", "Caldera de Taburiente National Park", "National park in Spain", 0, "n"], ["Roque de los Muchachos Observatory", "Roque de los Muchachos Observatory", "Spanish astronomical observatory", 0, "l"], ["Cumbre Vieja", "Cumbre Vieja", "Volcano in La Palma, Spain", 0, "n"], ["Santa Cruz de La Palma", "Santa Cruz de La Palma", "Municipality of Spain", 0, "o"]],
  "@Algarve": [["Benagil", "Benagil", "Beach in Lagoa, Algarve, Portugal", 0, "n"], ["Ponta da Piedade", "Ponta da Piedade", "Portuguese rock formation", 0, "n"], ["Ria Formosa", "Ria Formosa", "Lagoon in the Algarve, Portugal", 0, "n"], ["Silves Castle", "Castle of Silves", "Castle in Portugal", 0, "c"]],
  "@São Miguel": [["Lagoa das Sete Cidades", "Lagoa das Sete Cidades", "Crater lake", 0, "n"], ["Furnas", "Furnas", "Civil parish in the municipality of Povoação, Azores, Portugal", 0, "n"], ["Lagoa do Fogo", "Lagoa do Fogo", "Crater lake, on the island of São Miguel", 0, "n"]],
  "@Crete": [["Knossos", "Knossos", "Ancient Minoan through Roman administrative center and city", 1, "c"], ["Samaria Gorge", "Samaria Gorge", "National park in Crete, Greece", 0, "n"], ["Heraklion Archaeological Museum", "Heraklion Archaeological Museum", "Archaeological museum in Heraklion", 0, "u"], ["Elafonisi", "Elafonisi", "Island in Crete, Greece", 0, "n"]],
  "@Santorini": [["Oia", "Oia, Greece", "Village in Thira, Greece", 0, "o"], ["Akrotiri", "Akrotiri (prehistoric city)", "Bronze Age settlement on the volcanic Greek island of Santorini (Thera)", 0, "c"], ["Nea Kameni", "Nea Kameni", "Island in the Santorini caldera", 0, "n"], ["Museum of Prehistoric Thera", "Museum of Prehistoric Thera", "Museum in Greece", 0, "u"]],
  "@Mykonos": [["Delos", "Delos", "Island in Greece with famous Apollo sanctuary", 1, "c"], ["Paraportiani Church", "Church of Panagia Paraportiani", "Church building in Mykonos, South Aegean, Greece", 0, "r"], ["Mykonos windmills", "Mykonos windmills", "Feature on the Greek island", 0, "l"], ["Archaeological Museum of Mykonos", "Archaeological Museum of Mykonos", "Museum on Mykonos in Greece", 0, "u"]],
  "@Rhodes": [["Palace of the Grand Master", "Palace of the Grand Master of the Knights of Rhodes", "Medieval fortress and palace of the Knights in the historic center of Rhodes, Greece", 0, "c"], ["Lindos", "Lindos", "Modern village on the island of Rhodes, Greece", 0, "oc"], ["Valley of the Butterflies", "Petaloudes", "Place in Greece", 0, "n"]],
  "@Corfu": [["Achilleion", "Achilleion (Corfu)", "Palace on Corfu island, Greece", 0, "c"], ["Old Fortress", "Old Fortress, Corfu", "Fortress in Corfu, Greece", 0, "c"], ["Palaiokastritsa", "Palaiokastritsa", "Village in Corfu, Greece", 0, "n"], ["Pontikonisi", "Pontikonisi", "Islet of Pontikonisi, Corfu", 0, "n"]],
  "@Zakynthos": [["Navagio Beach", "Navagio Beach", "Beach on Zakynthos, Greece", 0, "n"], ["National Marine Park of Zakynthos", "National Marine Park of Zakynthos", "Marine protected area in Ionian sea, Greece", 0, "n"], ["Marathonisi", "Marathonisi", "Greek island near Zakynthos", 0, "n"]],
  "@Kos": [["Asklepieion", "Temple of Asclepius, Kos", "Asclepeion in Kos Municipality, Greece", 0, "c"], ["Tree of Hippocrates", "Tree of Hippocrates", "Remarkable tree", 0, "n"], ["Loggia Mosque", "Gazi Hasan Pasha Mosque, Loggia", "Historical mosque in Kos, Greece", 0, "r"], ["Kefalos", "Kefalos", "Town on the Greek island of Kos", 0, "no"]],
  "@Naxos": [["Temple of Apollo", "Temple of Apollo (Naxos)", "Archaic temple with doorway still standing, Naxos, Greece", 0, "c"], ["Mount Zas", "Mount Zas", "Tallest mountain of Naxos island, Greece", 0, "n"], ["Temple of Sangri", "Temple of Sangri", "A temple of Demeter in Naxos, Greece", 0, "c"], ["Apeiranthos", "Apeiranthos", "Village in Naxos, Greece", 0, "o"]],
  "@Kefalonia": [["Myrtos Beach", "Myrtos Beach", "Beach in Kefalonia, Greece", 0, "n"], ["Melissani Cave", "Melissani Cave", "Cave and cenote in Kefalonia, Greece", 0, "n"], ["Mount Ainos", "Mount Ainos", "Mountain of Kefalonia, Greece", 0, "n"], ["Fiskardo", "Fiskardo", "Village in Kefalonia, Greece", 0, "o"]],
  "@Lesbos": [["Lesvos Petrified Forest", "Lesvos Petrified Forest", "Petrified wood forest found on the island of Lesbos, Greece", 0, "n"], ["Castle of Mytilene", "Castle of Mytilene", "Castle on Lesvos, Greece", 0, "c"], ["Molyvos", "Mithymna", "Modern village on the island Lesbos, Greece", 0, "o"]],
  "@Hvar": [["Stari Grad Plain", "Stari Grad Plain", "Agricultural landscape on Hvar, Croatia", 1, "n"], ["Tvrdalj Castle", "Tvrdalj Castle", "Building in Stari Grad, Hvar, Croatia", 0, "c"], ["Pakleni Islands", "Pakleni Islands", "Hvar, south-west islands", 0, "n"], ["Hvar Cathedral", "Hvar Cathedral", "Church in Croatia", 0, "r"]],
  "@Korčula": [["Korčula Cathedral", "Korčula Cathedral", "Church in Korčula, Croatia", 0, "r"], ["Korčula old town", "Korčula (town)", "Town and settlement in Dubrovnik-Neretva County, Croatia", 0, "o"], ["Vela Spila", "Vela Spila", "Cave and archaeological site in Croatia", 0, "c"]],
  "@Brač": [["Zlatni Rat", "Zlatni Rat", "Beach", 0, "n"], ["Vidova gora", "Vidova gora", "Highest peak on Brač, Croatia", 0, "n"], ["Blaca hermitage", "Blaca hermitage", "Former hermitage on Brač, Croatia", 0, "r"]],
  "@Krk": [["Krk Bridge", "Krk Bridge", "Deck arch bridge", 0, "l"], ["Vrbnik", "Vrbnik", "Municipality and settlement in Primorje-Gorski Kotar County, Croatia", 0, "o"], ["Krk Cathedral", "Krk Cathedral", "Cathedral in the town of Krk", 0, "r"], ["Baška", "Baška, Croatia", "Municipality and settlement in Primorje-Gorski Kotar County, Croatia", 0, "n"]],
  "@Istria": [["Pula Arena", "Pula Arena", "Roman amphitheatre in Pula, Croatia", 0, "c"], ["Euphrasian Basilica", "Euphrasian Basilica", "Basilica in Poreč, Croatia", 1, "r"], ["Brijuni", "Brijuni", "Archipelago in Croatia", 0, "n"], ["Rovinj", "Rovinj", "Town and settlement in Istria County, Croatia", 0, "o"]],
  "@Gozo": [["Ġgantija", "Ġgantija", "Megalithic temple complex from the Neolithic on the Mediterranean island of Gozo", 1, "c"], ["Cittadella", "Cittadella (Gozo)", "Citadel in Victoria, Gozo", 0, "oc"], ["Ramla Bay", "Ramla Bay", "Bay", 0, "n"], ["Inland Sea", "Inland Sea, Gozo", "Lagoon in Gozo formed because of a sinkhole", 0, "n"]],
  "@Cappadocia": [["Göreme Historical National Park", "Göreme Historical National Park", "National park in Turkey", 1, "nc"], ["Derinkuyu underground city", "Derinkuyu underground city", "Ancient city in Turkey", 1, "c"], ["Uçhisar", "Uçhisar", "Municipality in Nevşehir Province, Turkey", 0, "oc"], ["Ihlara", "Ihlara", "Town in Aksaray, Turkey", 0, "n"]],
  "@Transylvania": [["Bran Castle", "Bran Castle", "Medieval castle in Braşov county, Romania", 0, "c"], ["Corvin Castle", "Corvin Castle", "Castle in Hunedoara, Romania", 0, "c"], ["Sighișoara", "Sighișoara", "City in Mureș County, Romania", 0, "o"], ["Black Church", "Biserica Neagră", "Cathedral in Brașov, Transylvania, Romania", 0, "r"]],
  "@Danube Delta": [["Letea Forest", "Letea Forest", "Natural reservation in Romania", 0, "n"], ["Danube Delta", "Danube Delta", "River delta in Eastern Europe located on the territory of Romania and Ukraine", 1, "n"], ["Sulina", "Sulina", "Town in Tulcea County, Romania", 0, "o"]],
  "@Djerba": [["El Ghriba Synagogue", "El Ghriba Synagogue", "Tunisian Synagogue, located in Djerba", 0, "r"], ["Borj El Kebir", "Borj El Kebir", "Fort in Houmt Souk, Tunisia", 0, "c"], ["Djerbahood", "Djerbahood", "Street art in Tunisia", 0, "o"]],
  "@Lamu": [["Lamu", "Lamu", "Town on Lamu Island, Kenya", 1, "o"], ["Lamu Fort", "Lamu Fort", "National Monument of Kenya", 0, "c"], ["Manda Island", "Manda Island", "Island of the Lamu Archipelago of Kenya", 0, "n"], ["Takwa", "Takwa", "Ruins of a town on Manda Island in Kenya", 0, "c"]],
  "@Nosy Be": [["Lokobe National Park", "Lokobe National Park", "Nature reserve in northwestern Madagascar", 0, "n"], ["Nosy Komba", "Nosy Komba", "Island in Madagascar", 0, "n"], ["Nosy Tanikely National Park", "Nosy Tanikely National Park", "Park in Madagascar", 0, "n"]],
  "@Socotra": [["Dragon blood trees", "Dracaena cinnabari", "Species of plant", 0, "n"], ["Hajhir Mountains", "Hajhir Mountains", "Mountain range situated on the island of Socotra, Yemen", 0, "n"], ["Hoq Cave", "Hoq Cave", "Cave of the island of Socotra (Yemen)", 0, "n"]],
  "@Bali": [["Tanah Lot", "Tanah Lot", "Rock formation off the Indonesian island of Bali", 0, "r"], ["Uluwatu Temple", "Uluwatu Temple", "Balinese temple in Indonesia", 0, "r"], ["Mount Batur", "Mount Batur", "Volcano in Bali, Indonesia", 0, "n"], ["Besakih Temple", "Besakih Temple", "Major Hindu temple in Bali, in Indonesia", 0, "r"]],
  "@Lombok": [["Mount Rinjani", "Mount Rinjani", "Active volcano in Lombok, Indonesia", 0, "n"], ["Gili Islands", "Gili Islands", "Island group in Indonesia", 0, "n"], ["Pura Lingsar", "Pura Lingsar", "Balinese temple in Indonesia", 0, "r"]],
  "@Komodo": [["Komodo National Park", "Komodo National Park", "National park in Indonesia", 1, "n"], ["Padar", "Padar, Indonesia", "Island in West Manggarai Regency, East Nusa Tenggara Province, Indonesia", 0, "n"], ["Rinca", "Rinca", "Island in West Manggarai Regency, East Nusa Tenggara Province, Indonesia", 0, "n"], ["Kelimutu", "Kelimutu", "Volcano on the island of Flores in Indonesia", 0, "n"]],
  "@Langkawi": [["Langkawi Sky Bridge", "Langkawi Sky Bridge", "Footbridge in Langkawi, Kedah, Malaysia", 0, "l"], ["Langkawi Cable Car", "Langkawi Cable Car", "Gondola lift in Langkawi Island, Kedah, Malaysia", 0, "l"]],
  "@Sabah": [["Mount Kinabalu", "Mount Kinabalu", "Mountain in Malaysia", 0, "n"], ["Sepilok Orangutan Centre", "Sepilok Orangutan Rehabilitation Centre", "Wildlife sanctuary in Malaysia", 0, "n"], ["Danum Valley Conservation Area", "Danum Valley Conservation Area", "Protected area", 0, "n"], ["Sipadan", "Sipadan", "Island in Malaysia", 0, "n"]],
  "@Koh Samui": [["Mu Ko Ang Thong National Park", "Mu Ko Ang Thong National Park", "National park of Thailand", 0, "n"], ["Wat Phra Yai", "Wat Phra Yai", "Buddhist temple on Ko Samui, Thailand", 0, "r"], ["Wat Plai Laem", "Wat Plai Laem", "Buddhist temple on Samui island, Surat Thani province, Thailand", 0, "r"]],
  "@Koh Phangan": [["Full Moon Party", "Full Moon Party", "Beach Party in Thailand", 0, "l"], ["Than Sadet National Park", "Than Sadet–Ko Pha-ngan National Park", "National park of Thailand", 0, "n"], ["Mu Ko Ang Thong National Park", "Mu Ko Ang Thong National Park", "National park of Thailand", 0, "n"]],
  "@Phú Quốc": [["Phú Quốc National Park", "Phú Quốc National Park", "National park in Vietnam", 0, "n"], ["Phú Quốc Prison", "Phú Quốc Prison", "US military prison and POW camp during Vietnam war", 0, "cu"], ["Grand World Phú Quốc", "Grand World Phú Quốc", "Water channel in Phú Quốc, Vietnam", 0, "l"]],
  "@Palawan": [["Puerto Princesa Subterranean River National Park", "Puerto Princesa Subterranean River National Park", "National park in the Philippines", 1, "n"], ["El Nido", "El Nido, Palawan", "Municipality of the Philippines in the province of Palawan", 0, "n"], ["Coron", "Coron, Palawan", "Municipality of the Philippines in the province of Palawan", 0, "n"], ["Tubbataha Reef", "Tubbataha Reef", "Marine protected area in the Sulu Sea, Philippines", 1, "n"]],
  "@Bohol": [["Chocolate Hills", "Chocolate Hills", "Geological formation in Bohol, Philippines", 0, "n"], ["Baclayon Church", "Baclayon Church", "Roman Catholic parish church in Baclayon, Bohol", 0, "r"], ["Panglao Island", "Panglao Island", "Island in Philippines", 0, "n"], ["Loboc River", "Loboc River", "River in the Bohol province of the Philippines", 0, "n"]],
  "@Siargao": [["Cloud 9", "Cloud 9 (Siargao)", "Surf spot in Siargao, Philippines", 0, "n"], ["Del Carmen mangroves", "Del Carmen, Surigao del Norte", "Municipality of the Philippines in the province of Surigao del Norte", 0, "n"], ["Bucas Grande", "Bucas Grande", "Island in the Philippines", 0, "n"]],
  "@Okinawa": [["Shuri Castle", "Shuri Castle", "Ryukyuan gusuku castle", 1, "c"], ["Okinawa Churaumi Aquarium", "Okinawa Churaumi Aquarium", "Aquarium in Okinawa, Japan", 0, "n"], ["Nakagusuku Castle", "Nakagusuku Castle", "Castle", 1, "c"], ["Peace Memorial Museum", "Okinawa Prefectural Peace Memorial Museum", "Museum and memorial monument in Japan", 0, "u"]],
  "@Hokkaido": [["Shiretoko National Park", "Shiretoko National Park", "National park in Hokkaidō, Japan", 0, "n"], ["Daisetsuzan National Park", "Daisetsuzan National Park", "National park of Japan", 0, "n"], ["Lake Tōya", "Lake Tōya", "Crater lake in Hokkaido, Japan", 0, "n"], ["Goryōkaku", "Goryōkaku", "Fortress", 0, "c"]],
  "@Jeju": [["Hallasan", "Hallasan", "Mountain in Jeju, South Korea", 0, "n"], ["Seongsan Ilchulbong", "Seongsan Ilchulbong", "South Korean protected area", 1, "n"], ["Manjanggul", "Manjanggul", "Lavea tube cave area in Jeju city, Jeju-do, South Korea", 0, "n"], ["Seongeup Folk Village", "Seongeup Folk Village", "Folk village in Seogwipo, South Korea", 0, "o"]],
  "@Hainan": [["Yalong Bay", "Yalong Bay", "Bay in Sanya, Hainan, China", 0, "n"], ["Guanyin of Nanshan", "Guanyin of Nanshan", "Statue in Sanya, Hainan, China", 0, "r"], ["Wuzhi Mountain", "Wuzhi Mountain", "Mountain in Hainan, China", 0, "n"], ["Yanoda", "Yanoda", "Park in Baoting Li and Miao Autonomous County, Hainan, People's Republic of China", 0, "n"]],
  "@Goa": [["Basilica of Bom Jesus", "Basilica of Bom Jesus", "Church in Velha Goa, India", 0, "r"], ["Fort Aguada", "Fort Aguada", "Seventeenth-century Portuguese fort in Goa", 0, "c"], ["Dudhsagar Falls", "Dudhsagar Falls", "Tiered waterfall located on the Mandovi River in the Indian state of Goa", 0, "n"], ["Shanta Durga Temple", "Shanta Durga Temple", "Hindu temple in Goa, India", 0, "r"]],
  "@Andaman Islands": [["Cellular Jail", "Cellular Jail", "Colonial prison in India", 0, "cu"], ["Swaraj Island", "Havelock Island", "Island", 0, "n"], ["Radhanagar Beach", "Radhanagar Beach", "Beach on Havelock Island, India", 0, "n"], ["Ross Island", "Ross Island, South Andaman district", "Island in South Andaman Islands, India", 0, "cn"]],
  "@Kerala": [["Kerala backwaters", "Kerala backwaters", "Water Bodies and Lagoons of Kerala, a southern state of India.", 0, "n"], ["Munnar", "Munnar", "Town in Idukki district, Kerala, India", 0, "n"], ["Periyar National Park", "Periyar National Park", "National park and wildlife sanctuary in Kerala, India", 1, "n"], ["Padmanabhaswamy Temple", "Padmanabhaswamy Temple", "Temple in Thiruvananthapuram, Kerala", 0, "r"]],
  "@Tasmania": [["Port Arthur", "Port Arthur, Tasmania", "Small town and former convict settlement on the Tasman Peninsula, in Tasmania, Australia", 1, "c"], ["Cradle Mountain", "Cradle Mountain", "Mountain in Tasmania, Australia", 0, "n"], ["Museum of Old and New Art", "Museum of Old and New Art", "Art museum in Hobart, Tasmania, Australia", 0, "u"], ["Freycinet National Park", "Freycinet National Park", "National park in Tasmania, Australia", 0, "n"]],
  "@Kangaroo Island": [["Flinders Chase National Park", "Flinders Chase National Park", "National park in Australia", 0, "n"], ["Kelly Hill Conservation Park", "Kelly Hill Conservation Park", "Protected area in South Australia", 0, "n"], ["Seal Bay Conservation Park", "Seal Bay Conservation Park", "Protected area in South Australia", 0, "n"], ["Cape Willoughby", "Cape Willoughby", "South Australia", 0, "l"]],
  "@Maui": [["Haleakalā National Park", "Haleakalā National Park", "National park of the United States", 0, "n"], ["ʻĪao Valley", "Iao Valley", "Valley in the West Maui Mountains", 0, "n"], ["Hāna Highway", "Hāna Highway", "State highway on Maui, Hawaii, US", 0, "n"], ["Lahaina", "Lahaina, Hawaii", "Census designated place in West Maui, Maui County, Hawaii, United States", 0, "o"]],
  "@Hawaii Big Island": [["Kīlauea", "Kīlauea", "Active volcano in Hawaii", 0, "n"], ["Mauna Kea", "Mauna Kea", "Hawaiian volcano", 0, "n"], ["ʻAkaka Falls State Park", "ʻAkaka Falls State Park", "State park in Hawaii, United States", 0, "n"], ["Puʻuhonua o Hōnaunau National Historical Park", "Puʻuhonua o Hōnaunau National Historical Park", "U.S. national park in Hawaiʻi", 0, "c"]],
  "@Kauai": [["Nā Pali Coast State Park", "Nā Pali Coast State Park", "State park in Hawaii, United States", 0, "n"], ["Waimea Canyon State Park", "Waimea Canyon State Park", "Protected area of Kauai County, Hawaii, United States", 0, "n"], ["Hanalei Bay", "Hanalei Bay", "The largest bay on the north shore of Kauaʻi island in Hawaii", 0, "n"], ["Kīlauea Point National Wildlife Refuge", "Kīlauea Point National Wildlife Refuge", "National Wildlife Refuge on Kauaʻi Island, Hawaiʻi", 0, "n"]],
  "@Florida Keys": [["Seven Mile Bridge", "Seven Mile Bridge", "Bridge in Florida, United States of America", 0, "l"], ["Ernest Hemingway House", "Ernest Hemingway House", "House and museum in Key West, Florida, USA", 0, "u"], ["Dry Tortugas National Park", "Dry Tortugas National Park", "64,657 acres in Florida (US) managed by the National Park Service", 0, "nc"], ["John Pennekamp Coral Reef State Park", "John Pennekamp Coral Reef State Park", "State park located on Key Largo, Florida, USA", 0, "n"]],
  "@Martha's Vineyard": [["Gay Head Light", "Gay Head Light", "Lighthouse in Massachusetts, United States", 0, "l"], ["Edgartown Harbor Light", "Edgartown Harbor Light", "Lighthouse in Massachusetts, United States", 0, "l"], ["Martha's Vineyard Museum", "Martha's Vineyard Museum", "Archive organization in Edgartown, United States", 0, "u"]],
  "@Vancouver Island": [["Butchart Gardens", "Butchart Gardens", "Floral display gardens and performing arts organization in Brentwood Bay", 0, "n"], ["Pacific Rim National Park Reserve", "Pacific Rim National Park Reserve", "National park of Canada located in British Columbia", 0, "n"], ["Royal British Columbia Museum", "Royal British Columbia Museum", "Museum in Victoria, British Columbia, Canada", 0, "u"], ["Strathcona Provincial Park", "Strathcona Provincial Park", "Provincial park in British Columbia, Canada", 0, "n"]],
  "@Prince Edward Island": [["Green Gables", "Green Gables (Prince Edward Island)", "19th century farm in Prince Edward Island, Canada", 0, "u"], ["Prince Edward Island National Park", "Prince Edward Island National Park", "National park in Prince Edward Island, Canada", 0, "n"], ["Confederation Bridge", "Confederation Bridge", "Fixed link connecting Canadian province of Prince Edward Island with the mainland", 0, "l"], ["Province House", "Province House (Prince Edward Island)", "Seat of the Legislative Assembly of Prince Edward Island, Canada", 0, "l"]],
  "@Newfoundland": [["Gros Morne National Park", "Gros Morne National Park", "National Park on the west coast of Newfoundland", 1, "n"], ["L'Anse aux Meadows", "L'Anse aux Meadows", "Archaeological site on the island of Newfoundland, Canada", 1, "c"], ["Signal Hill", "Signal Hill, St. John's", "Hill in St. John's, Canada", 0, "c"], ["Cape Spear", "Cape Spear", "Cape in Newfoundland and Labrador, Canada", 0, "n"]],
  "@Cozumel": [["San Gervasio", "San Gervasio (Maya site)", "Archaeological Maya site on Cozumel in Mexico", 0, "c"], ["Cozumel Reefs National Park", "Arrecifes de Cozumel National Park", "Marine protected area in the Cozumel reef system off Mexico", 0, "n"]],
  "@Roatán": [["Mesoamerican Barrier Reef System", "Mesoamerican Barrier Reef System", "Protected area in Mexico", 0, "n"], ["West Bay", "West Bay, Roatán", "Human settlement in Honduras", 0, "n"], ["Coxen Hole", "Coxen Hole", "City in Honduras", 0, "o"]],
  "@Galápagos Islands": [["Galápagos National Park", "Galápagos National Park", "National park and UNESCO World Heritage Site in Ecuador", 1, "n"], ["Charles Darwin Foundation", "Charles Darwin Research Station", "Biological research institute in the Galapagos Islands, Ecuador", 0, "u"], ["Bartolomé Island", "Bartolomé Island", "Island in the Pacific Ocean", 0, "n"], ["Isabela Island", "Isabela Island (Galápagos)", "Largest of the Galápagos Islands", 0, "n"]],
  "@Easter Island": [["Rapa Nui National Park", "Rapa Nui National Park", "Chilean national park, in Easter Island", 1, "cn"], ["Ahu Tongariki", "Ahu Tongariki", "Ahu on Easter Island", 0, "c"], ["Rano Raraku", "Rano Raraku", "Volcanic crater on Easter Island", 0, "cn"], ["Orongo", "Orongo", "Stone village and ceremonial center on Easter Island", 0, "c"]],
  "@Patagonia": [["Perito Moreno Glacier", "Perito Moreno Glacier", "Glacier located in the Patagonian Andes", 0, "n"], ["Fitz Roy", "Fitz Roy", "Mountain on the border of Argentina and Chile", 0, "n"], ["Cueva de las Manos", "Cueva de las Manos", "Cave with cave paintings in Santa Cruz, Argentina", 1, "c"], ["Valdes Peninsula", "Valdés Peninsula", "Argentinian peninsula", 1, "n"]],
  "@High Tatras": [["Štrbské pleso", "Štrbské pleso", "Lake in the High Tatra Mountains", 0, "n"], ["Lomnický štít", "Lomnický štít", "Mountain in Slovakia", 0, "n"], ["Belianska Cave", "Belianska Cave", "Cave in Slovakia", 0, "n"], ["Tatra Electric Railway", "Tatra Electric Railway", "Railway line in Slovakia", 0, "l"]],
});

Object.assign(LANDSCAPES, {
  "@Amsterdam": [["canals", "w"], ["flat polders", "g"], ["North Sea dunes", "b"]],
  "@Rotterdam": [["river harbour", "w"], ["flat polders", "g"], ["North Sea beaches", "b"]],
  "@The Hague": [["North Sea beaches", "b"], ["dunes", "b"], ["flat polders", "g"]],
  "@Utrecht": [["canals", "w"], ["wooded ridge", "f"], ["green meadows", "g"]],
  "@Schiermonnikoog": [["wide beaches", "b"], ["North Sea dunes", "b"], ["salt marshes", "w"], ["tidal mudflats", "b"]],
  "@Maastricht": [["river valley", "wg"], ["limestone hills", "g"], ["green farmland", "g"]],
  "@Brussels": [["beech forest", "f"], ["city parks", "g"]],
  "@Bruges": [["canals", "w"], ["flat polders", "g"], ["North Sea coast", "b"]],
  "@Ghent": [["rivers and canals", "w"], ["flat farmland", "g"]],
  "@Antwerp": [["wide river", "w"], ["flat polders", "g"]],
  "@Paris": [["river Seine", "w"], ["city parks", "g"], ["forests of Fontainebleau", "f"]],
  "@Nice": [["Mediterranean coast", "b"], ["Alpine foothills", "m"], ["pebble beaches", "b"]],
  "@Lyon": [["two rivers", "w"], ["green hills", "g"], ["vineyards", "g"]],
  "@Marseille": [["rocky inlets", "b"], ["Mediterranean coast", "b"], ["limestone hills", "m"]],
  "@Bordeaux": [["vineyards", "g"], ["wide river", "w"], ["Atlantic dunes", "b"]],
  "@Strasbourg": [["canals", "w"], ["vineyards", "g"], ["Vosges mountains", "m"]],
  "@Toulouse": [["river Garonne", "w"], ["rolling farmland", "g"]],
  "@Avignon": [["river Rhône", "w"], ["vineyards", "g"], ["limestone hills", "m"]],
  "@London": [["river Thames", "w"], ["city parks", "g"]],
  "@Oxford": [["rivers and meadows", "wg"], ["green hills", "g"]],
  "@Bath": [["green hills", "g"], ["river valley", "wg"]],
  "@Liverpool": [["river estuary", "w"], ["sandy coast", "b"]],
  "@Manchester": [["Peak District hills", "mg"], ["canals", "w"]],
  "@York": [["river plains", "wg"], ["heather moorland", "g"]],
  "@Brighton": [["pebble beaches", "b"], ["chalk hills", "g"], ["chalk cliffs", "b"]],
  "@Edinburgh": [["rocky hills", "m"], ["green hills", "g"], ["sea inlet", "b"]],
  "@Glasgow": [["river Clyde", "w"], ["green hills", "g"], ["lochs", "w"]],
  "@Cardiff": [["coastal bay", "b"], ["green valleys", "g"]],
  "@Belfast": [["sea inlet", "b"], ["green hills", "g"]],
  "@Dublin": [["sandy bay", "b"], ["green mountains", "m"], ["river Liffey", "w"]],
  "@Galway": [["Atlantic coast", "b"], ["limestone hills", "m"], ["lakes", "w"]],
  "@Berlin": [["rivers and lakes", "w"], ["city parks", "g"], ["pine forest", "f"]],
  "@Munich": [["Alps nearby", "m"], ["lakes", "w"], ["river Isar", "w"]],
  "@Hamburg": [["river harbour", "w"], ["city lakes", "w"]],
  "@Cologne": [["river Rhine", "w"], ["flat farmland", "g"]],
  "@Dresden": [["river valley", "wg"], ["sandstone mountains nearby", "m"]],
  "@Heidelberg": [["river valley", "wg"], ["wooded hills", "fg"]],
  "@Nuremberg": [["pine forest", "f"], ["green valleys", "g"]],
  "@Leipzig": [["lakes", "w"], ["riverside forest", "f"]],
  "@Frankfurt": [["river Main", "w"], ["forested hills", "fg"]],
  "@Vienna": [["river Danube", "w"], ["vineyards", "g"], ["Vienna Woods", "f"]],
  "@Salzburg": [["Alpine peaks", "m"], ["lakes", "w"], ["river Salzach", "w"]],
  "@Innsbruck": [["Alpine peaks", "m"], ["river valley", "wg"], ["mountain meadows", "mg"]],
  "@Graz": [["river Mur", "w"], ["wooded hills", "fg"], ["vineyards", "g"]],
  "@Zurich": [["lake", "w"], ["Alps nearby", "m"], ["wooded hills", "fg"]],
  "@Geneva": [["Lake Geneva", "w"], ["Alpine peaks", "m"], ["vineyards", "g"]],
  "@Lucerne": [["Lake Lucerne", "w"], ["Alpine peaks", "m"]],
  "@Bern": [["river Aare", "w"], ["Alps in view", "m"], ["green hills", "g"]],
  "@Basel": [["river Rhine", "w"], ["wooded hills", "fg"]],
  "@Rome": [["seven hills", "g"], ["river Tiber", "w"], ["volcanic lakes", "w"]],
  "@Venice": [["lagoon", "b"], ["canals", "w"], ["sandy islands", "b"]],
  "@Florence": [["river Arno", "w"], ["rolling Tuscan hills", "g"], ["vineyards", "g"]],
  "@Milan": [["farmland plains", "g"], ["lakes nearby", "w"]],
  "@Naples": [["volcano", "m"], ["Mediterranean bay", "b"], ["islands", "b"]],
  "@Turin": [["Alps in view", "m"], ["river Po", "w"], ["green hills", "g"]],
  "@Bologna": [["green hills", "g"], ["farmland plains", "g"]],
  "@Verona": [["river Adige", "w"], ["vineyards", "g"], ["Lake Garda nearby", "w"]],
  "@Pisa": [["river Arno", "w"], ["flat coast", "b"], ["green hills", "g"]],
  "@Palermo": [["Mediterranean bay", "b"], ["limestone mountains", "m"], ["sandy beaches", "b"]],
  "@Genoa": [["rocky coast", "b"], ["steep green hills", "g"]],
  "@Siena": [["rolling Tuscan hills", "g"], ["vineyards", "g"]],
  "@Barcelona": [["Mediterranean beaches", "b"], ["green hills", "g"], ["rocky mountains nearby", "m"]],
  "@Madrid": [["high plains", "d"], ["mountains nearby", "m"], ["city parks", "g"]],
  "@Seville": [["wide river", "w"], ["olive groves", "g"], ["wetlands nearby", "w"]],
  "@Granada": [["snow-capped mountains", "m"], ["dry hills", "g"]],
  "@Valencia": [["sandy beaches", "b"], ["orange groves", "g"], ["lagoon", "w"]],
  "@Bilbao": [["green mountains", "m"], ["Atlantic cliffs", "b"], ["river estuary", "w"]],
  "@San Sebastián": [["sandy bay", "b"], ["green hills", "g"], ["Atlantic cliffs", "b"]],
  "@Málaga": [["Mediterranean beaches", "b"], ["dry mountains", "m"]],
  "@Córdoba": [["wide river", "w"], ["olive groves", "g"], ["wooded hills", "fg"]],
  "@Palma": [["Mediterranean beaches", "b"], ["limestone mountains", "m"], ["rocky coves", "b"]],
  "@Toledo": [["river gorge", "wm"], ["dry plains", "d"]],
  "@Santiago de Compostela": [["green hills", "g"], ["oak forest", "f"]],
  "@Lisbon": [["wide river mouth", "w"], ["Atlantic beaches", "b"], ["green hills", "g"]],
  "@Porto": [["river Douro", "w"], ["Atlantic beaches", "b"], ["vineyards nearby", "g"]],
  "@Coimbra": [["river valley", "wg"], ["wooded hills", "fg"]],
  "@Athens": [["rocky hills", "m"], ["coast nearby", "b"], ["dry mountains", "m"]],
  "@Thessaloniki": [["Aegean coast", "b"], ["wooded hills", "fg"]],
  "@Dubrovnik": [["Adriatic coast", "b"], ["rocky mountains", "m"], ["islands", "b"]],
  "@Split": [["Adriatic coast", "b"], ["limestone mountains", "m"], ["islands", "b"]],
  "@Zagreb": [["wooded mountain", "mf"], ["river plain", "wg"]],
  "@Ljubljana": [["green hills", "g"], ["Alps nearby", "m"], ["river Ljubljanica", "w"]],
  "@Budapest": [["river Danube", "w"], ["green hills", "g"], ["hot springs", "w"]],
  "@Prague": [["river Vltava", "w"], ["green hills", "g"]],
  "@Brno": [["vineyards", "g"], ["wooded hills", "fg"], ["limestone caves nearby", "m"]],
  "@Bratislava": [["river Danube", "w"], ["vineyards", "g"], ["wooded hills", "fg"]],
  "@Kraków": [["river Vistula", "w"], ["limestone hills", "g"], ["mountains nearby", "m"]],
  "@Warsaw": [["river Vistula", "w"], ["flat farmland", "g"], ["pine forest", "f"]],
  "@Gdańsk": [["Baltic beaches", "b"], ["wooded hills", "fg"]],
  "@Wrocław": [["rivers and islands", "w"], ["flat farmland", "g"]],
  "@Vilnius": [["wooded hills", "fg"], ["rivers", "w"], ["lakes nearby", "w"]],
  "@Kaunas": [["two rivers", "w"], ["wooded valleys", "fg"]],
  "@Klaipėda": [["Baltic beaches", "b"], ["lagoon", "w"], ["dunes and pine forest", "bf"]],
  "@Riga": [["river Daugava", "w"], ["Baltic beaches", "b"], ["pine forest", "f"]],
  "@Tallinn": [["Baltic coast", "b"], ["pine forest", "f"], ["bogs nearby", "w"]],
  "@Helsinki": [["rocky islands", "b"], ["Baltic coast", "b"], ["forest", "f"]],
  "@Rovaniemi": [["boreal forest", "f"], ["great rivers", "w"], ["Lapland fells nearby", "m"]],
  "@Stockholm": [["islands", "b"], ["lakes", "w"], ["forest", "f"]],
  "@Gothenburg": [["rocky islands", "b"], ["river harbour", "w"]],
  "@Oslo": [["fjord", "w"], ["forested hills", "fg"], ["islands", "b"]],
  "@Bergen": [["fjords", "wm"], ["green mountains", "m"], ["rocky islands", "b"]],
  "@Tromsø": [["high mountains", "m"], ["fjords", "wm"], ["Arctic islands", "b"]],
  "@Copenhagen": [["Baltic coast", "b"], ["sandy beaches", "b"], ["flat farmland", "g"]],
  "@Aarhus": [["sandy bay", "b"], ["beech forest", "f"], ["green hills", "g"]],
  "@Reykjavík": [["rocky coast", "b"], ["lava fields", "m"], ["hot springs", "w"]],
  "@Bucharest": [["city lakes", "w"], ["flat farmland", "g"]],
  "@Brașov": [["Carpathian mountains", "m"], ["forest", "f"]],
  "@Sofia": [["green mountain", "m"], ["high plain", "g"]],
  "@Belgrade": [["two great rivers", "w"], ["low green hills", "g"]],
  "@Sarajevo": [["steep mountains", "m"], ["river valley", "wg"]],
  "@Mostar": [["green river", "w"], ["rocky mountains", "m"]],
  "@Kotor": [["Fjord-like bay", "bw"], ["steep mountains", "m"]],
  "@Tirana": [["green mountains", "m"], ["city park and lake", "w"]],
  "@Valletta": [["limestone coast", "b"], ["harbour", "b"]],
  "@Kyiv": [["river Dnipro", "w"], ["green hills", "g"], ["forest", "f"]],
  "@Lviv": [["green hills", "g"], ["forest", "f"]],
  "@Moscow": [["river Moskva", "w"], ["birch forest", "f"]],
  "@Saint Petersburg": [["rivers and canals", "w"], ["Baltic coast", "b"]],
  "@Istanbul": [["Bosphorus strait", "b"], ["islands", "b"], ["green hills", "g"]],
  "@Antalya": [["Mediterranean beaches", "b"], ["high mountains", "m"], ["waterfalls", "w"]],
  "@Tbilisi": [["river gorge", "wm"], ["dry hills", "g"], ["hot springs", "w"]],
  "@Yerevan": [["snow-capped mountain in view", "m"], ["river gorge", "wm"]],
  "@Baku": [["Caspian coast", "b"], ["semi-desert", "d"], ["mud volcanoes", "m"]],
  "@Limassol": [["Mediterranean beaches", "b"], ["mountain vineyards", "mg"]],
  "@Cairo": [["river Nile", "w"], ["desert", "d"]],
  "@Luxor": [["river Nile", "w"], ["desert mountains", "md"]],
  "@Alexandria": [["Mediterranean coast", "b"], ["lagoon", "w"]],
  "@Marrakesh": [["palm groves", "f"], ["snow-capped mountains", "m"], ["dry plains", "d"]],
  "@Fez": [["green hills", "g"], ["olive groves", "g"]],
  "@Casablanca": [["Atlantic beaches", "b"], ["flat farmland", "g"]],
  "@Tunis": [["Mediterranean coast", "b"], ["lagoon", "w"], ["green hills", "g"]],
  "@Cape Town": [["flat-topped mountain", "m"], ["Atlantic beaches", "b"], ["vineyards", "g"]],
  "@Johannesburg": [["high grassland", "d"], ["rocky ridges", "m"]],
  "@Nairobi": [["savanna", "d"], ["green highlands", "mg"], ["forest", "f"]],
  "@Mombasa": [["coral reefs", "b"], ["palm beaches", "b"], ["mangroves", "f"]],
  "@Zanzibar": [["white beaches", "b"], ["coral reefs", "b"], ["palm groves", "f"]],
  "@Addis Ababa": [["green highlands", "mg"], ["eucalyptus forest", "f"]],
  "@Dakar": [["Atlantic coast", "b"], ["small islands", "b"]],
  "@Accra": [["Atlantic beaches", "b"], ["grassy plains", "d"]],
  "@Tokyo": [["Pacific bay", "b"], ["city parks", "g"], ["mountains nearby", "m"]],
  "@Kyoto": [["wooded hills", "fg"], ["bamboo groves", "f"], ["river Kamo", "w"]],
  "@Osaka": [["sea bay", "b"], ["mountains nearby", "m"]],
  "@Hiroshima": [["river delta", "w"], ["green mountains", "m"], ["Inland Sea islands", "b"]],
  "@Sapporo": [["snowy mountains", "m"], ["forest", "f"]],
  "@Seoul": [["rocky mountains", "m"], ["river Han", "w"]],
  "@Busan": [["sandy beaches", "b"], ["green mountains", "m"]],
  "@Beijing": [["dry mountains", "m"], ["flat plains", "g"]],
  "@Shanghai": [["great river", "w"], ["flat delta", "w"]],
  "@Xi'an": [["dry plains", "d"], ["high mountains nearby", "m"]],
  "@Chengdu": [["river plain", "wg"], ["bamboo forest", "f"], ["high mountains nearby", "m"]],
  "@Guilin": [["karst mountains", "m"], ["river Li", "w"], ["rice terraces", "g"]],
  "@Taipei": [["green mountains", "m"], ["hot springs", "w"], ["river plain", "wg"]],
  "@Bangkok": [["great river", "w"], ["canals", "w"], ["flat rice fields", "g"]],
  "@Chiang Mai": [["forested mountains", "mf"], ["rice fields", "g"], ["waterfalls", "w"]],
  "@Phuket": [["white beaches", "b"], ["islands", "b"], ["green hills", "g"]],
  "@Hanoi": [["city lakes", "w"], ["river plain", "wg"]],
  "@Ho Chi Minh City": [["river", "w"], ["mangroves nearby", "f"]],
  "@Hội An": [["sandy beaches", "b"], ["river", "w"], ["rice fields", "g"]],
  "@Siem Reap": [["jungle", "f"], ["great lake", "w"], ["rice fields", "g"]],
  "@Luang Prabang": [["great river", "w"], ["green mountains", "m"], ["waterfalls", "w"]],
  "@Kuala Lumpur": [["green hills", "g"], ["rainforest", "f"], ["limestone caves nearby", "m"]],
  "@George Town": [["palm beaches", "b"], ["rainforest hills", "fg"]],
  "@Yogyakarta": [["active volcano", "m"], ["rice fields", "g"], ["black beaches", "b"]],
  "@Jakarta": [["shallow bay", "b"], ["small islands", "b"]],
  "@Ubud": [["rice terraces", "g"], ["jungle", "f"], ["river gorges", "wm"]],
  "@Manila": [["wide bay", "b"], ["lakes nearby", "w"]],
  "@Delhi": [["river plain", "wg"], ["rocky ridge", "m"]],
  "@Mumbai": [["Arabian Sea coast", "b"], ["forested hills", "fg"]],
  "@Jaipur": [["dry hills", "d"], ["semi-desert", "d"]],
  "@Agra": [["river plain", "wg"], ["flat farmland", "g"]],
  "@Varanasi": [["river Ganges", "w"], ["flat farmland", "g"]],
  "@Kochi": [["tropical backwaters", "w"], ["palm beaches", "b"]],
  "@Kathmandu": [["green valley", "g"], ["Himalayan peaks in view", "m"]],
  "@Kandy": [["green hills", "g"], ["city lake", "w"], ["tea hills", "g"]],
  "@Samarkand": [["dry plains", "d"], ["mountains nearby", "m"]],
  "@Bukhara": [["desert plains", "d"], ["oasis", "d"]],
  "@Almaty": [["snow-capped mountains", "m"], ["spruce forest", "f"], ["steppe", "d"]],
  "@Isfahan": [["dry mountains", "m"], ["desert plains", "d"]],
  "@Jerusalem": [["rocky hills", "m"], ["desert nearby", "d"]],
  "@Tel Aviv": [["Mediterranean beaches", "b"], ["flat coast", "b"]],
  "@Amman": [["rocky hills", "m"], ["desert nearby", "d"]],
  "@Beirut": [["Mediterranean coast", "b"], ["high mountains nearby", "m"]],
  "@Dubai": [["desert dunes", "d"], ["Gulf beaches", "b"]],
  "@Abu Dhabi": [["mangroves", "f"], ["Gulf beaches", "b"], ["desert dunes", "d"]],
  "@Sydney": [["ocean beaches", "b"], ["harbour", "b"], ["eucalyptus forest", "f"]],
  "@Melbourne": [["wide bay", "b"], ["vineyards nearby", "g"], ["river Yarra", "w"]],
  "@Brisbane": [["wide river", "w"], ["sandy islands", "b"], ["forested hills", "fg"]],
  "@Perth": [["ocean beaches", "b"], ["wide river", "w"], ["dry woodland", "f"]],
  "@Cairns": [["coral reefs", "b"], ["rainforest", "f"], ["green mountains", "m"]],
  "@Auckland": [["volcanic hills", "mg"], ["harbours", "b"], ["islands", "b"]],
  "@Wellington": [["windy harbour", "b"], ["green hills", "g"]],
  "@Queenstown": [["alpine lake", "mw"], ["sharp peaks", "m"], ["river gorges", "wm"]],
  "@New York City": [["river harbour", "w"], ["city parks", "g"], ["Atlantic beaches", "b"]],
  "@San Francisco": [["steep hills", "g"], ["ocean bay", "b"], ["redwood forest nearby", "f"]],
  "@Los Angeles": [["Pacific beaches", "b"], ["dry mountains", "m"]],
  "@Las Vegas": [["desert", "d"], ["red rock canyons", "m"]],
  "@Chicago": [["great lake", "w"], ["flat prairie", "g"]],
  "@Boston": [["Atlantic harbour", "b"], ["city parks", "g"]],
  "@New Orleans": [["great river", "w"], ["swamps", "fw"]],
  "@Miami": [["palm beaches", "b"], ["mangroves", "f"], ["wetlands", "w"]],
  "@Seattle": [["sea inlet", "b"], ["snow-capped mountains", "m"], ["evergreen forest", "f"]],
  "@Honolulu": [["palm beaches", "b"], ["green volcanic ridges", "m"], ["coral reefs", "b"]],
  "@Toronto": [["great lake", "w"], ["wooded ravines", "f"]],
  "@Vancouver": [["snow-capped mountains", "m"], ["sea inlets", "b"], ["rainforest", "f"]],
  "@Montreal": [["great river", "w"], ["wooded hill", "fg"]],
  "@Quebec City": [["great river", "w"], ["forest", "f"], ["waterfall", "w"]],
  "@Mexico City": [["volcanoes in view", "m"], ["high valley", "g"], ["old canals", "w"]],
  "@Cancún": [["white beaches", "b"], ["coral reefs", "b"], ["jungle", "f"]],
  "@Oaxaca": [["dry mountains", "m"], ["high valley", "g"]],
  "@Havana": [["Caribbean-style beaches", "b"], ["sea harbour", "b"]],
  "@Cartagena": [["Caribbean beaches", "b"], ["coral islands", "b"], ["mangroves", "f"]],
  "@Bogotá": [["green mountains", "m"], ["high plateau", "m"]],
  "@Medellín": [["green mountains", "m"], ["deep valley", "g"]],
  "@Cusco": [["Andes peaks", "m"], ["high valleys", "g"]],
  "@Lima": [["Pacific cliffs", "b"], ["coastal desert", "d"]],
  "@Quito": [["high volcanoes", "m"], ["green valleys", "g"], ["cloud forest nearby", "f"]],
  "@La Paz": [["snow-capped mountains", "m"], ["deep canyon", "m"], ["high plateau", "m"]],
  "@Santiago": [["snow-capped mountains", "m"], ["vineyards", "g"], ["dry hills", "g"]],
  "@Buenos Aires": [["wide river mouth", "w"], ["flat grassland", "dg"]],
  "@Ushuaia": [["snow-capped mountains", "m"], ["sea channel", "b"], ["beech forest", "f"]],
  "@Rio de Janeiro": [["Atlantic beaches", "b"], ["granite peaks", "m"], ["rainforest", "f"]],
  "@São Paulo": [["green hills", "g"], ["rainforest nearby", "f"]],
  "@Salvador": [["palm beaches", "b"], ["wide bay", "b"]],
  "@Texel": [["wide beaches", "b"], ["dunes", "b"], ["green pastures", "g"], ["pine forest", "f"]],
  "@Vlieland": [["wide beaches", "b"], ["dunes", "b"], ["pine forest", "f"], ["sand flats", "b"]],
  "@Terschelling": [["wide beaches", "b"], ["dunes", "b"], ["salt marshes", "w"], ["pine forest", "f"]],
  "@Ameland": [["wide beaches", "b"], ["dunes", "b"], ["green pastures", "g"], ["tidal mudflats", "b"]],
  "@Sylt": [["long beaches", "b"], ["dunes", "b"], ["heathland", "g"], ["tidal mudflats", "b"]],
  "@Rügen": [["chalk cliffs", "b"], ["Baltic beaches", "b"], ["beech forest", "f"]],
  "@Borkum": [["long beaches", "b"], ["dunes", "b"], ["tidal mudflats", "b"]],
  "@Norderney": [["long beaches", "b"], ["dunes", "b"], ["salt marshes", "w"]],
  "@Heligoland": [["red sea cliffs", "b"], ["small beaches", "b"], ["green plateau", "g"]],
  "@Usedom": [["Baltic beaches", "b"], ["beech forest", "f"], ["lakes", "w"]],
  "@Black Forest": [["dark fir forest", "f"], ["green hills", "g"], ["lakes", "w"]],
  "@Bavarian Alps": [["Alpine peaks", "m"], ["clear lakes", "w"], ["mountain meadows", "mg"], ["forest", "f"]],
  "@Bornholm": [["rocky cliffs", "b"], ["sandy beaches", "b"], ["forest", "f"]],
  "@Gotland": [["limestone coast", "b"], ["pebble beaches", "b"], ["pine forest", "f"]],
  "@Öland": [["limestone plains", "g"], ["Baltic beaches", "b"], ["farmland", "g"]],
  "@Saaremaa": [["Baltic coast", "b"], ["pine forest", "f"], ["juniper meadows", "g"]],
  "@Hiiumaa": [["quiet beaches", "b"], ["pine forest", "f"], ["small islets", "b"]],
  "@Curonian Spit": [["high sand dunes", "db"], ["Baltic beaches", "b"], ["pine forest", "f"], ["lagoon", "w"]],
  "@Masurian Lakes": [["lakes", "w"], ["forest", "f"], ["low green hills", "g"]],
  "@Tatra Mountains": [["rocky peaks", "m"], ["mountain lakes", "mw"], ["spruce forest", "f"]],
  "@Lofoten": [["sharp peaks", "m"], ["fjords", "wm"], ["white beaches", "b"]],
  "@Lapland": [["boreal forest", "f"], ["fells", "m"], ["lakes and rivers", "w"], ["bogs", "w"]],
  "@Isle of Wight": [["chalk cliffs", "b"], ["sandy beaches", "b"], ["green hills", "g"]],
  "@Isles of Scilly": [["white beaches", "b"], ["rocky islets", "b"], ["heathland", "g"]],
  "@Cornwall": [["sea cliffs", "b"], ["sandy beaches", "b"], ["moorland", "g"]],
  "@Lake District": [["lakes", "w"], ["green mountains", "m"], ["green valleys", "g"]],
  "@Skye": [["jagged mountains", "m"], ["sea cliffs", "b"], ["moorland", "g"]],
  "@Orkney": [["sea cliffs", "b"], ["green farmland", "g"], ["sandy bays", "b"]],
  "@Shetland": [["sea cliffs", "b"], ["moorland", "g"], ["sea inlets", "b"]],
  "@Outer Hebrides": [["white beaches", "b"], ["bogs", "w"], ["rocky hills", "m"]],
  "@Scottish Highlands": [["rugged mountains", "m"], ["lochs", "w"], ["moorland", "g"]],
  "@Anglesey": [["rocky coast", "b"], ["sandy beaches", "b"], ["green farmland", "g"]],
  "@Ring of Kerry": [["green mountains", "m"], ["Atlantic coast", "b"], ["lakes", "w"]],
  "@Ardennes": [["forest", "f"], ["river valleys", "wg"], ["rolling hills", "g"]],
  "@Corsica": [["high mountains", "m"], ["Mediterranean beaches", "b"], ["red sea cliffs", "b"], ["pine forest", "f"]],
  "@Île de Ré": [["sandy beaches", "b"], ["salt marshes", "w"], ["vineyards", "g"]],
  "@Provence": [["lavender fields", "g"], ["limestone hills", "m"], ["vineyards", "g"], ["river gorges", "wm"]],
  "@Brittany": [["rocky coast", "b"], ["sandy bays", "b"], ["green farmland", "g"]],
  "@Normandy": [["chalk cliffs", "b"], ["long beaches", "b"], ["green pastures", "g"]],
  "@Loire Valley": [["wide river", "w"], ["vineyards", "g"], ["forest", "f"]],
  "@Sicily": [["active volcano", "m"], ["Mediterranean beaches", "b"], ["dry hills", "g"]],
  "@Sardinia": [["turquoise bays", "b"], ["granite mountains", "m"], ["cork oak forest", "f"]],
  "@Capri": [["limestone cliffs", "b"], ["rocky coves", "b"], ["lemon groves", "g"]],
  "@Ischia": [["volcanic hills", "mg"], ["hot springs", "w"], ["sandy beaches", "b"]],
  "@Elba": [["rocky bays", "b"], ["sandy beaches", "b"], ["green mountains", "m"]],
  "@Aeolian Islands": [["volcanoes", "m"], ["black beaches", "b"], ["rocky coast", "b"]],
  "@Tuscany": [["rolling hills", "g"], ["vineyards", "g"], ["sandy coast", "b"]],
  "@Cinque Terre": [["sea cliffs", "b"], ["terraced vineyards", "g"], ["rocky coves", "b"]],
  "@Amalfi Coast": [["steep sea cliffs", "b"], ["lemon terraces", "g"], ["mountains", "m"]],
  "@Lake Garda": [["large lake", "w"], ["mountains", "m"], ["olive groves", "g"]],
  "@Lake Como": [["deep lake", "w"], ["Alpine foothills", "m"], ["forest", "f"]],
  "@Dolomites": [["pale rock peaks", "m"], ["mountain meadows", "mg"], ["lakes", "w"], ["forest", "f"]],
  "@Puglia": [["long coast", "b"], ["olive groves", "g"], ["red farmland", "g"]],
  "@Mallorca": [["Mediterranean beaches", "b"], ["limestone mountains", "m"], ["olive groves", "g"]],
  "@Menorca": [["turquoise coves", "b"], ["green farmland", "g"], ["pine woods", "f"]],
  "@Ibiza": [["sandy coves", "b"], ["pine-covered hills", "fg"], ["salt pans", "d"]],
  "@Formentera": [["white beaches", "b"], ["salt lakes", "w"], ["pine woods", "f"]],
  "@Andalusia": [["snow-capped mountains", "m"], ["olive groves", "g"], ["Atlantic beaches", "b"], ["wetlands", "w"]],
  "@Tenerife": [["high volcano", "m"], ["black beaches", "b"], ["laurel forest", "f"]],
  "@Gran Canaria": [["sand dunes", "db"], ["rugged mountains", "m"], ["sandy beaches", "b"]],
  "@Lanzarote": [["lava fields", "m"], ["volcanoes", "m"], ["golden beaches", "b"]],
  "@Fuerteventura": [["long beaches", "b"], ["sand dunes", "db"], ["dry volcanic hills", "md"]],
  "@La Palma": [["deep volcanic crater", "m"], ["laurel forest", "f"], ["black beaches", "b"]],
  "@Algarve": [["golden cliffs", "b"], ["Atlantic beaches", "b"], ["dry hills", "g"]],
  "@São Miguel": [["crater lakes", "w"], ["green volcanoes", "m"], ["green pastures", "g"], ["sea cliffs", "b"]],
  "@Crete": [["high mountains", "m"], ["sandy beaches", "b"], ["deep gorges", "m"], ["olive groves", "g"]],
  "@Santorini": [["volcanic cliffs", "mb"], ["black and red beaches", "b"], ["dry vineyards", "g"]],
  "@Mykonos": [["sandy beaches", "b"], ["dry rocky hills", "m"]],
  "@Rhodes": [["long beaches", "b"], ["pine-covered hills", "fg"], ["rocky coves", "b"]],
  "@Corfu": [["green hills", "g"], ["olive groves", "g"], ["sandy bays", "b"]],
  "@Zakynthos": [["white sea cliffs", "b"], ["turtle beaches", "b"], ["olive groves", "g"]],
  "@Kos": [["sandy beaches", "b"], ["green plains", "g"], ["mountain ridge", "m"]],
  "@Naxos": [["long beaches", "b"], ["mountains", "m"], ["green valleys", "g"]],
  "@Kefalonia": [["white beaches", "b"], ["green mountains", "m"], ["sea caves", "b"]],
  "@Lesbos": [["olive groves", "g"], ["pine forest", "f"], ["quiet beaches", "b"]],
  "@Hvar": [["rocky coves", "b"], ["lavender hills", "g"], ["small islets", "b"]],
  "@Korčula": [["rocky coast", "b"], ["pine forest", "f"], ["vineyards", "g"]],
  "@Brač": [["pebble beaches", "b"], ["limestone hills", "m"], ["olive groves", "g"]],
  "@Krk": [["rocky coves", "b"], ["dry hills", "g"], ["pebble beaches", "b"]],
  "@Istria": [["Adriatic coast", "b"], ["green hills", "g"], ["vineyards", "g"]],
  "@Gozo": [["limestone cliffs", "b"], ["terraced fields", "g"], ["red sand beach", "b"]],
  "@Cappadocia": [["rock pillars", "m"], ["dry valleys", "dg"], ["high plains", "d"]],
  "@Transylvania": [["Carpathian mountains", "m"], ["forest", "f"], ["rolling hills", "g"]],
  "@Danube Delta": [["river channels", "w"], ["reed marshes", "w"], ["sandy coast", "b"]],
  "@Djerba": [["sandy beaches", "b"], ["palm groves", "f"], ["lagoon", "b"]],
  "@Lamu": [["sand dunes", "db"], ["mangroves", "f"], ["coral reefs", "b"]],
  "@Nosy Be": [["palm beaches", "b"], ["rainforest", "f"], ["volcanic lakes", "w"]],
  "@Socotra": [["dragon blood trees", "f"], ["white dunes", "db"], ["limestone mountains", "m"]],
  "@Bali": [["rice terraces", "g"], ["volcanoes", "m"], ["surf beaches", "b"], ["rainforest", "f"]],
  "@Lombok": [["high volcano", "m"], ["white beaches", "b"], ["rice fields", "g"]],
  "@Komodo": [["dry savanna hills", "dg"], ["pink beaches", "b"], ["coral reefs", "b"]],
  "@Langkawi": [["rainforest", "f"], ["limestone hills", "m"], ["white beaches", "b"], ["mangroves", "f"]],
  "@Sabah": [["rainforest", "f"], ["high granite peak", "m"], ["coral islands", "b"]],
  "@Koh Samui": [["palm beaches", "b"], ["jungle hills", "fg"], ["waterfalls", "w"]],
  "@Koh Phangan": [["palm beaches", "b"], ["jungle hills", "fg"]],
  "@Phú Quốc": [["white beaches", "b"], ["jungle", "f"], ["low green mountains", "m"]],
  "@Palawan": [["limestone cliffs", "mb"], ["lagoons", "b"], ["rainforest", "f"]],
  "@Bohol": [["round green hills", "g"], ["white beaches", "b"], ["jungle river", "wf"]],
  "@Siargao": [["surf beaches", "b"], ["palm forest", "f"], ["mangroves", "f"]],
  "@Okinawa": [["coral reefs", "b"], ["white beaches", "b"], ["subtropical forest", "f"]],
  "@Hokkaido": [["volcanoes", "m"], ["lakes", "w"], ["forest", "f"], ["flower fields", "g"]],
  "@Jeju": [["high volcano", "m"], ["black rocky coast", "b"], ["green pastures", "g"]],
  "@Hainan": [["palm beaches", "b"], ["rainforest", "f"], ["green mountains", "m"]],
  "@Goa": [["palm beaches", "b"], ["rivers", "w"], ["jungle hills", "fg"]],
  "@Andaman Islands": [["coral reefs", "b"], ["white beaches", "b"], ["rainforest", "f"]],
  "@Kerala": [["tropical backwaters", "w"], ["tea hills", "g"], ["palm beaches", "b"], ["rainforest", "f"]],
  "@Tasmania": [["rugged mountains", "m"], ["temperate rainforest", "f"], ["white beaches", "b"], ["lakes", "w"]],
  "@Kangaroo Island": [["sea cliffs", "b"], ["eucalyptus forest", "f"], ["sandy bays", "b"]],
  "@Maui": [["volcanoes", "m"], ["palm beaches", "b"], ["rainforest", "f"]],
  "@Hawaii Big Island": [["active volcanoes", "m"], ["black beaches", "b"], ["rainforest", "f"], ["lava fields", "m"]],
  "@Kauai": [["green sea cliffs", "b"], ["deep canyon", "m"], ["rainforest", "f"]],
  "@Florida Keys": [["coral reefs", "b"], ["mangroves", "f"], ["turquoise shallows", "b"]],
  "@Martha's Vineyard": [["sandy beaches", "b"], ["clay cliffs", "b"], ["oak woods", "f"]],
  "@Vancouver Island": [["rainforest", "f"], ["high mountains", "m"], ["wild beaches", "b"]],
  "@Prince Edward Island": [["red cliffs", "b"], ["sandy beaches", "b"], ["rolling farmland", "g"]],
  "@Newfoundland": [["rocky coast", "b"], ["icebergs offshore"], ["boreal forest", "f"], ["bogs", "w"]],
  "@Cozumel": [["coral reefs", "b"], ["white beaches", "b"], ["jungle", "f"]],
  "@Roatán": [["coral reefs", "b"], ["white beaches", "b"], ["green hills", "g"]],
  "@Galápagos Islands": [["volcanoes", "m"], ["lava coast", "b"], ["dry cactus scrub", "d"], ["white beaches", "b"]],
  "@Easter Island": [["grassy volcanoes", "mg"], ["rocky coast", "b"], ["small beaches", "b"]],
  "@Patagonia": [["glaciers", "m"], ["jagged peaks", "m"], ["windy steppe", "d"], ["lakes", "w"]],
  "@High Tatras": [["rocky peaks", "m"], ["mountain lakes", "mw"], ["spruce forest", "f"], ["waterfalls", "w"]],
});
