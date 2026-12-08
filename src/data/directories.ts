import type { AppSection } from '../types';

export interface EducationEntry {
  name: string;
  province: string;
  city: string;
  type: string;
  url: string;
}

export interface ResourceEntry {
  name: string;
  category: string;
  description: string;
  url: string;
}

export interface AIAssistantEntry {
  id: string;
  name: string;
  developer: string;
  category: string;
  pricing: string;
  description: string;
  url: string;
  accent: string;
  monogram: string;
}

export interface CarDepartment {
  id: string;
  name: string;
  summary: string;
  providers: { name: string; detail: string; url: string }[];
}

export interface TaxiFareRoute {
  id: string;
  route: string;
  region: string;
  fare: number;
  distanceNote: string;
}

export interface CommunityLeaderGroup {
  community: string;
  province: string;
  leaders: { name: string; role: string; ward: string }[];
}

export interface SearchTagItem {
  label: string;
  section: AppSection;
  keywords: string[];
  subTab?: string;
}

// 1. ALL 26 SOUTH AFRICAN PUBLIC UNIVERSITIES
export const PUBLIC_UNIVERSITIES: EducationEntry[] = [
  { name: 'University of Cape Town (UCT)', province: 'Western Cape', city: 'Cape Town', type: 'Traditional', url: 'https://www.uct.ac.za' },
  { name: 'University of the Witwatersrand (Wits)', province: 'Gauteng', city: 'Johannesburg', type: 'Traditional', url: 'https://www.wits.ac.za' },
  { name: 'Stellenbosch University (SU)', province: 'Western Cape', city: 'Stellenbosch', type: 'Traditional', url: 'https://www.sun.ac.za' },
  { name: 'University of Pretoria (UP)', province: 'Gauteng', city: 'Pretoria', type: 'Traditional', url: 'https://www.up.ac.za' },
  { name: 'University of KwaZulu-Natal (UKZN)', province: 'KwaZulu-Natal', city: 'Durban / Pietermaritzburg', type: 'Traditional', url: 'https://www.ukzn.ac.za' },
  { name: 'University of Johannesburg (UJ)', province: 'Gauteng', city: 'Johannesburg', type: 'Comprehensive', url: 'https://www.uj.ac.za' },
  { name: 'North-West University (NWU)', province: 'North West', city: 'Potchefstroom / Mahikeng', type: 'Traditional', url: 'https://www.nwu.ac.za' },
  { name: 'University of the Free State (UFS)', province: 'Free State', city: 'Bloemfontein', type: 'Traditional', url: 'https://www.ufs.ac.za' },
  { name: 'Rhodes University (RU)', province: 'Eastern Cape', city: 'Makhanda', type: 'Traditional', url: 'https://www.ru.ac.za' },
  { name: 'University of the Western Cape (UWC)', province: 'Western Cape', city: 'Bellville', type: 'Traditional', url: 'https://www.uwc.ac.za' },
  { name: 'University of South Africa (UNISA)', province: 'Gauteng', city: 'Pretoria (Distance)', type: 'Comprehensive', url: 'https://www.unisa.ac.za' },
  { name: 'Nelson Mandela University (NMU)', province: 'Eastern Cape', city: 'Gqeberha', type: 'Comprehensive', url: 'https://www.mandela.ac.za' },
  { name: 'University of Fort Hare (UFH)', province: 'Eastern Cape', city: 'Alice / East London', type: 'Traditional', url: 'https://www.ufh.ac.za' },
  { name: 'University of Limpopo (UL)', province: 'Limpopo', city: 'Polokwane / Mankweng', type: 'Traditional', url: 'https://www.ul.ac.za' },
  { name: 'University of Venda (UNIVEN)', province: 'Limpopo', city: 'Thohoyandou', type: 'Comprehensive', url: 'https://www.univen.ac.za' },
  { name: 'University of Zululand (UNIZULU)', province: 'KwaZulu-Natal', city: 'KwaDlangezwa', type: 'Comprehensive', url: 'https://www.unizulu.ac.za' },
  { name: 'Walter Sisulu University (WSU)', province: 'Eastern Cape', city: 'Mthatha / East London', type: 'Comprehensive', url: 'https://www.wsu.ac.za' },
  { name: 'Cape Peninsula University of Technology (CPUT)', province: 'Western Cape', city: 'Cape Town', type: 'University of Technology', url: 'https://www.cput.ac.za' },
  { name: 'Tshwane University of Technology (TUT)', province: 'Gauteng', city: 'Pretoria', type: 'University of Technology', url: 'https://www.tut.ac.za' },
  { name: 'Durban University of Technology (DUT)', province: 'KwaZulu-Natal', city: 'Durban', type: 'University of Technology', url: 'https://www.dut.ac.za' },
  { name: 'Vaal University of Technology (VUT)', province: 'Gauteng', city: 'Vanderbijlpark', type: 'University of Technology', url: 'https://www.vut.ac.za' },
  { name: 'Central University of Technology (CUT)', province: 'Free State', city: 'Bloemfontein', type: 'University of Technology', url: 'https://www.cut.ac.za' },
  { name: 'Mangosuthu University of Technology (MUT)', province: 'KwaZulu-Natal', city: 'Umlazi', type: 'University of Technology', url: 'https://www.mut.ac.za' },
  { name: 'Sefako Makgatho Health Sciences University (SMU)', province: 'Gauteng', city: 'Ga-Rankuwa', type: 'Health Sciences', url: 'https://www.smu.ac.za' },
  { name: 'Sol Plaatje University (SPU)', province: 'Northern Cape', city: 'Kimberley', type: 'Comprehensive', url: 'https://www.spu.ac.za' },
  { name: 'University of Mpumalanga (UMP)', province: 'Mpumalanga', city: 'Mbombela', type: 'Comprehensive', url: 'https://www.ump.ac.za' },
];

// 2. ALL 50 SOUTH AFRICAN PUBLIC TVET COLLEGES
export const TVET_COLLEGES: EducationEntry[] = [
  // Eastern Cape (8)
  { name: 'Buffalo City TVET College', province: 'Eastern Cape', city: 'East London', type: 'Public TVET', url: 'https://www.bccollege.co.za' },
  { name: 'Eastcape Midlands TVET College', province: 'Eastern Cape', city: 'Kariega', type: 'Public TVET', url: 'https://www.emcol.co.za' },
  { name: 'Ikhala TVET College', province: 'Eastern Cape', city: 'Queenstown', type: 'Public TVET', url: 'https://www.ikhala.edu.za' },
  { name: 'Ingwe TVET College', province: 'Eastern Cape', city: 'Mount Frere', type: 'Public TVET', url: 'https://www.ingwecollege.edu.za' },
  { name: 'King Hintsa TVET College', province: 'Eastern Cape', city: 'Butterworth', type: 'Public TVET', url: 'https://www.kinghintsacollege.edu.za' },
  { name: 'King Sabata Dalindyebo TVET College', province: 'Eastern Cape', city: 'Mthatha', type: 'Public TVET', url: 'https://www.ksdcollege.edu.za' },
  { name: 'Lovedale TVET College', province: 'Eastern Cape', city: 'King William\'s Town', type: 'Public TVET', url: 'https://www.lovedale.edu.za' },
  { name: 'Port Elizabeth TVET College', province: 'Eastern Cape', city: 'Gqeberha', type: 'Public TVET', url: 'https://www.pecollege.edu.za' },
  // Free State (4)
  { name: 'Flavius Mareka TVET College', province: 'Free State', city: 'Sasolburg', type: 'Public TVET', url: 'https://www.flaviusmareka.net' },
  { name: 'Goldfields TVET College', province: 'Free State', city: 'Welkom', type: 'Public TVET', url: 'https://www.goldfieldstvet.edu.za' },
  { name: 'Maluti TVET College', province: 'Free State', city: 'Phuthaditjhaba', type: 'Public TVET', url: 'https://www.malutitvet.co.za' },
  { name: 'Motheo TVET College', province: 'Free State', city: 'Bloemfontein', type: 'Public TVET', url: 'https://www.motheotvet.edu.za' },
  // Gauteng (8)
  { name: 'Central Johannesburg TVET College', province: 'Gauteng', city: 'Johannesburg', type: 'Public TVET', url: 'https://www.cjc.edu.za' },
  { name: 'Ekurhuleni East TVET College', province: 'Gauteng', city: 'Springs', type: 'Public TVET', url: 'https://www.eec.edu.za' },
  { name: 'Ekurhuleni West TVET College', province: 'Gauteng', city: 'Germiston', type: 'Public TVET', url: 'https://www.ewc.edu.za' },
  { name: 'Sedibeng TVET College', province: 'Gauteng', city: 'Vereeniging', type: 'Public TVET', url: 'https://www.sedcol.co.za' },
  { name: 'South West Gauteng TVET College', province: 'Gauteng', city: 'Soweto / Roodepoort', type: 'Public TVET', url: 'https://www.swgc.co.za' },
  { name: 'Tshwane North TVET College', province: 'Gauteng', city: 'Pretoria', type: 'Public TVET', url: 'https://www.tnc.edu.za' },
  { name: 'Tshwane South TVET College', province: 'Gauteng', city: 'Centurion / Atteridgeville', type: 'Public TVET', url: 'https://www.tsc.edu.za' },
  { name: 'Western TVET College (Westcol)', province: 'Gauteng', city: 'Krugersdorp', type: 'Public TVET', url: 'https://www.westcol.co.za' },
  // KwaZulu-Natal (9)
  { name: 'Coastal KZN TVET College', province: 'KwaZulu-Natal', city: 'Umlazi / Amanzimtoti', type: 'Public TVET', url: 'https://www.coastalkzn.co.za' },
  { name: 'Elangeni TVET College', province: 'KwaZulu-Natal', city: 'Pinetown', type: 'Public TVET', url: 'https://www.elangeni.edu.za' },
  { name: 'Esayidi TVET College', province: 'KwaZulu-Natal', city: 'Port Shepstone', type: 'Public TVET', url: 'https://www.esayidifet.co.za' },
  { name: 'Majuba TVET College', province: 'KwaZulu-Natal', city: 'Newcastle', type: 'Public TVET', url: 'https://www.majuba.edu.za' },
  { name: 'Mnambithi TVET College', province: 'KwaZulu-Natal', city: 'Ladysmith', type: 'Public TVET', url: 'https://www.mnambithicollege.co.za' },
  { name: 'Mthashana TVET College', province: 'KwaZulu-Natal', city: 'Vryheid', type: 'Public TVET', url: 'https://www.mthashanacollege.co.za' },
  { name: 'Thekwini TVET College', province: 'KwaZulu-Natal', city: 'Durban', type: 'Public TVET', url: 'https://www.thekwinicollege.co.za' },
  { name: 'uMfolozi TVET College', province: 'KwaZulu-Natal', city: 'Richards Bay', type: 'Public TVET', url: 'https://www.umfolozicollege.co.za' },
  { name: 'uMgungundlovu TVET College', province: 'KwaZulu-Natal', city: 'Pietermaritzburg', type: 'Public TVET', url: 'https://www.ufetcollege.co.za' },
  // Limpopo (7)
  { name: 'Capricorn TVET College', province: 'Limpopo', city: 'Polokwane', type: 'Public TVET', url: 'https://www.capricorncollege.edu.za' },
  { name: 'Lephalale TVET College', province: 'Limpopo', city: 'Lephalale', type: 'Public TVET', url: 'https://www.lephalaletvet.edu.za' },
  { name: 'Letaba TVET College', province: 'Limpopo', city: 'Tzaneen', type: 'Public TVET', url: 'https://www.letabatvet.co.za' },
  { name: 'Mopani South East TVET College', province: 'Limpopo', city: 'Phalaborwa', type: 'Public TVET', url: 'https://www.mopanicollege.edu.za' },
  { name: 'Sekhukhune TVET College', province: 'Limpopo', city: 'Groblersdal', type: 'Public TVET', url: 'https://www.sekfetcol.co.za' },
  { name: 'Vhembe TVET College', province: 'Limpopo', city: 'Sibasa / Thohoyandou', type: 'Public TVET', url: 'https://www.vhembecollege.edu.za' },
  { name: 'Waterberg TVET College', province: 'Limpopo', city: 'Mokopane', type: 'Public TVET', url: 'https://www.waterbergcollege.co.za' },
  // Mpumalanga (3)
  { name: 'Ehlanzeni TVET College', province: 'Mpumalanga', city: 'Mbombela', type: 'Public TVET', url: 'https://www.ehlanzenicollege.co.za' },
  { name: 'Gert Sibande TVET College', province: 'Mpumalanga', city: 'Standerton', type: 'Public TVET', url: 'https://www.gscollege.edu.za' },
  { name: 'Nkangala TVET College', province: 'Mpumalanga', city: 'eMalahleni', type: 'Public TVET', url: 'https://www.nkangalafet.edu.za' },
  // Northern Cape (2)
  { name: 'Northern Cape Rural TVET College', province: 'Northern Cape', city: 'Upington', type: 'Public TVET', url: 'https://www.ncrtvet.com' },
  { name: 'Northern Cape Urban TVET College', province: 'Northern Cape', city: 'Kimberley', type: 'Public TVET', url: 'https://www.ncutvet.edu.za' },
  // North West (3)
  { name: 'Orbit TVET College', province: 'North West', city: 'Rustenburg', type: 'Public TVET', url: 'https://www.orbitcollege.co.za' },
  { name: 'Taletso TVET College', province: 'North West', city: 'Mahikeng', type: 'Public TVET', url: 'https://www.taletso.edu.za' },
  { name: 'Vuselela TVET College', province: 'North West', city: 'Klerksdorp', type: 'Public TVET', url: 'https://www.vuselelacollege.co.za' },
  // Western Cape (6)
  { name: 'Boland TVET College', province: 'Western Cape', city: 'Stellenbosch / Paarl', type: 'Public TVET', url: 'https://www.bolandcollege.com' },
  { name: 'College of Cape Town', province: 'Western Cape', city: 'Cape Town', type: 'Public TVET', url: 'https://www.cct.edu.za' },
  { name: 'False Bay TVET College', province: 'Western Cape', city: 'Muizenberg / Khayelitsha', type: 'Public TVET', url: 'https://www.falsebaycollege.co.za' },
  { name: 'Northlink TVET College', province: 'Western Cape', city: 'Bellville / Parow', type: 'Public TVET', url: 'https://www.northlink.co.za' },
  { name: 'South Cape TVET College', province: 'Western Cape', city: 'George', type: 'Public TVET', url: 'https://www.sccollege.co.za' },
  { name: 'West Coast TVET College', province: 'Western Cape', city: 'Malmesbury / Vredenburg', type: 'Public TVET', url: 'https://www.westcoastcollege.co.za' },
];

// 3. 63 SOUTH AFRICAN PRIVATE COLLEGES & HIGHER EDUCATION INSTITUTIONS
export const PRIVATE_COLLEGES: EducationEntry[] = [
  { name: 'IIE Varsity College', province: 'National', city: 'Sandton / Cape Town / Durban', type: 'Private HEI', url: 'https://www.varsitycollege.co.za' },
  { name: 'IIE Rosebank College', province: 'National', city: 'Braamfontein / Pretoria / Durban', type: 'Private HEI', url: 'https://www.rosebankcollege.co.za' },
  { name: 'IIE Vega School', province: 'National', city: 'Johannesburg / Cape Town', type: 'Brand & Design', url: 'https://www.vegaschool.com' },
  { name: 'STADIO Higher Education', province: 'National', city: 'Bellville / Centurion / Waterfall', type: 'Private University', url: 'https://www.stadio.ac.za' },
  { name: 'MANCOSA', province: 'KwaZulu-Natal', city: 'Durban / National', type: 'Business & Management', url: 'https://www.mancosa.co.za' },
  { name: 'Regent Business School', province: 'KwaZulu-Natal', city: 'Durban / Johannesburg', type: 'Business School', url: 'https://regent.ac.za' },
  { name: 'Richfield Graduate Institute of Technology', province: 'National', city: 'Umhlanga / Johannesburg', type: 'IT & Business', url: 'https://www.richfield.ac.za' },
  { name: 'Eduvos (formerly Pearson Institute)', province: 'National', city: 'Midrand / Tyger Valley', type: 'Private HEI', url: 'https://www.eduvos.com' },
  { name: 'Boston City Campus', province: 'National', city: 'Johannesburg / National', type: 'Private College', url: 'https://www.boston.co.za' },
  { name: 'Damelin', province: 'National', city: 'Johannesburg / Durban / Cape Town', type: 'Private College', url: 'https://www.damelin.co.za' },
  { name: 'AFDA School for the Creative Economy', province: 'National', city: 'Johannesburg / Cape Town / Durban', type: 'Film & Performing Arts', url: 'https://www.afda.co.za' },
  { name: 'Inscape Education Group', province: 'Gauteng', city: 'Pretoria / Midrand / Cape Town', type: 'Design & Architecture', url: 'https://www.inscape.ac' },
  { name: 'AAA School of Advertising', province: 'Gauteng', city: 'Johannesburg / Cape Town', type: 'Advertising & Media', url: 'https://www.aaaschool.ac.za' },
  { name: 'Red & Yellow Creative School of Business', province: 'Western Cape', city: 'Cape Town', type: 'Marketing & Creative', url: 'https://www.redandyellow.co.za' },
  { name: 'CTU Training Solutions', province: 'National', city: 'Pretoria / Stellenbosch / Polokwane', type: 'IT & Engineering', url: 'https://ctutraining.ac.za' },
  { name: 'Belgium Campus iTversity', province: 'Gauteng', city: 'Pretoria / Kempton Park', type: 'Computing & IT', url: 'https://www.belgiumcampus.ac.za' },
  { name: 'Milpark Education', province: 'Western Cape', city: 'Cape Town / Johannesburg', type: 'Finance & Business', url: 'https://www.milpark.ac.za' },
  { name: 'IMM Graduate School', province: 'Gauteng', city: 'Johannesburg / Cape Town', type: 'Marketing & Supply Chain', url: 'https://www.imm.ac.za' },
  { name: 'The Da Vinci Institute', province: 'Gauteng', city: 'Modderfontein', type: 'Technology & Innovation', url: 'https://www.davinci.ac.za' },
  { name: 'Henley Business School Africa', province: 'Gauteng', city: 'Sandton', type: 'Executive MBA', url: 'https://www.henleysa.ac.za' },
  { name: 'SACAP (SA College of Applied Psychology)', province: 'National', city: 'Cape Town / Johannesburg / Durban', type: 'Psychology & Counselling', url: 'https://www.sacap.edu.za' },
  { name: 'Cornerstone Institute', province: 'Western Cape', city: 'Cape Town', type: 'Humanities & Leadership', url: 'https://cornerstone.ac.za' },
  { name: 'Helderberg College of Higher Education', province: 'Western Cape', city: 'Somerset West', type: 'Private HEI', url: 'https://www.hche.ac.za' },
  { name: 'Oakfields College', province: 'Gauteng', city: 'Pretoria / Johannesburg', type: 'Creative & Sound', url: 'https://www.oakfieldscollege.co.za' },
  { name: 'ETA College', province: 'National', city: 'Cape Town / Johannesburg / Durban', type: 'Sport & Fitness', url: 'https://www.etacollege.com' },
  { name: 'HFPA Fitness Academy', province: 'Gauteng', city: 'Johannesburg / Cape Town', type: 'Health & Fitness', url: 'https://www.hfpa.co.za' },
  { name: 'FEDISA Fashion School', province: 'Western Cape', city: 'Cape Town / Sandton', type: 'Fashion Design', url: 'https://www.fedisa.co.za' },
  { name: 'LISOF (STADIO School of Fashion)', province: 'Gauteng', city: 'Blairgowrie / Hatfield', type: 'Fashion & Retail', url: 'https://www.stadio.ac.za' },
  { name: 'Greenside Design Center', province: 'Gauteng', city: 'Johannesburg', type: 'Graphic & Interior Design', url: 'https://www.designcenter.co.za' },
  { name: 'Open Window Institute', province: 'Gauteng', city: 'Centurion', type: 'Digital Arts & Film', url: 'https://www.openwindow.co.za' },
  { name: 'SAE Institute South Africa', province: 'Western Cape', city: 'Cape Town', type: 'Audio & Animation', url: 'https://www.sae.edu.za' },
  { name: 'Academy of Sound Engineering (ASE)', province: 'Gauteng', city: 'Auckland Park', type: 'Sound Engineering', url: 'https://www.ase.co.za' },
  { name: 'Campus of Performing Arts (COPA)', province: 'Gauteng', city: 'Johannesburg / Durban', type: 'Music & Production', url: 'https://www.copacampus.co.za' },
  { name: 'Capsicum Culinary Studio', province: 'National', city: 'Johannesburg / Cape Town / Durban', type: 'Culinary Arts', url: 'https://www.capsicumcooking.com' },
  { name: 'Silwood School of Cookery', province: 'Western Cape', city: 'Rondebosch', type: 'Culinary Arts', url: 'https://www.silwood.co.za' },
  { name: 'Prue Leith Culinary Institute', province: 'Gauteng', city: 'Centurion', type: 'Hospitality & Culinary', url: 'https://www.prueleith.co.za' },
  { name: 'International Hotel School', province: 'National', city: 'Sandton / Cape Town / Umhlanga', type: 'Hospitality', url: 'https://www.hotelschool.co.za' },
  { name: 'Swiss Hotel School', province: 'Gauteng', city: 'Randburg', type: 'Hospitality Management', url: 'https://www.swisshotelschool.co.za' },
  { name: 'Berea Technical College', province: 'KwaZulu-Natal', city: 'Durban', type: 'Engineering & Business', url: 'https://www.btc.edu.za' },
  { name: 'Durbanville College / Prestige Academy', province: 'Western Cape', city: 'Bellville', type: 'Private HEI', url: 'https://www.stadio.ac.za' },
  { name: 'Lyceum College', province: 'Gauteng', city: 'Johannesburg', type: 'Distance Higher Ed', url: 'https://www.lyceum.co.za' },
  { name: 'Oxbridge Academy', province: 'Western Cape', city: 'Stellenbosch', type: 'Distance College', url: 'https://www.oxbridgeacademy.edu.za' },
  { name: 'INTEC College', province: 'National', city: 'Cape Town / Johannesburg', type: 'Distance College', url: 'https://www.intec.edu.za' },
  { name: 'Aros (Akademie Reformatoriese Opleiding)', province: 'Gauteng', city: 'Pretoria', type: 'Education', url: 'https://www.aros.ac.za' },
  { name: 'Akademia', province: 'Gauteng', city: 'Centurion / Pretoria', type: 'Private University', url: 'https://akademia.ac.za' },
  { name: 'Two Oceans Graduate Institute', province: 'Western Cape', city: 'Cape Town', type: 'Teacher Education', url: 'https://www.togi.ac.za' },
  { name: 'SANTS Private Higher Education Institution', province: 'Gauteng', city: 'Pretoria', type: 'Teacher Education', url: 'https://www.sants.co.za' },
  { name: 'Embury Institute for Higher Education', province: 'KwaZulu-Natal', city: 'Durban / Pretoria', type: 'Teacher Education', url: 'https://www.stadio.ac.za' },
  { name: 'Monash South Africa (IIE MSA)', province: 'Gauteng', city: 'Ruimsig', type: 'Private University', url: 'https://www.iiemsa.co.za' },
  { name: 'Regenesys Business School', province: 'Gauteng', city: 'Sandton', type: 'Business & Public Mgmt', url: 'https://www.regenesys.net' },
  { name: 'TSIBA Business School', province: 'Western Cape', city: 'Cape Town', type: 'Entrepreneurship', url: 'https://www.tsiba.ac.za' },
  { name: 'African Leadership Academy', province: 'Gauteng', city: 'Honeydew', type: 'Leadership', url: 'https://www.africanleadershipacademy.org' },
  { name: 'Gordon Institute of Business Science (GIBS)', province: 'Gauteng', city: 'Illovo, Sandton', type: 'Business School', url: 'https://www.gibs.co.za' },
  { name: 'Chartall Business College', province: 'Gauteng', city: 'Johannesburg', type: 'Banking & Business', url: 'https://chartall.co.za' },
  { name: 'Cranefield College', province: 'Gauteng', city: 'Midrand', type: 'Project Management', url: 'https://www.cranefield.ac.za' },
  { name: 'Foundation for Professional Development (FPD)', province: 'Gauteng', city: 'Pretoria', type: 'Health & Management', url: 'https://www.foundation.co.za' },
  { name: 'St Augustine College of South Africa', province: 'Gauteng', city: 'Victory Park', type: 'Humanities & Ethics', url: 'https://www.staugustine.ac.za' },
  { name: 'Baptist Theological College', province: 'Gauteng', city: 'Randburg', type: 'Theology', url: 'https://www.btc.co.za' },
  { name: 'South African Theological Seminary (SATS)', province: 'Gauteng', city: 'Sandton', type: 'Theology', url: 'https://www.sats.ac.za' },
  { name: 'International Peace College South Africa (IPSA)', province: 'Western Cape', city: 'Cape Town', type: 'Islamic & Arabic Studies', url: 'https://www.ipsa-edu.org' },
  { name: 'Moonstone Business School of Excellence', province: 'Western Cape', city: 'Stellenbosch', type: 'Financial Planning', url: 'https://www.mbse.ac.za' },
  { name: 'Towerstone Leadership Centre', province: 'Gauteng', city: 'Centurion', type: 'Leadership & Management', url: 'https://www.towerstone-global.com' },
  { name: 'BHC School of Design', province: 'Western Cape', city: 'Cape Town', type: 'Interior Design', url: 'https://www.bhc.co.za' },
];

export const ONLINE_COURSES: ResourceEntry[] = [
  { name: 'ALX Africa', category: 'Tech & Software', description: 'Sponsored software engineering, data science, and AI career accelerators for African youth.', url: 'https://www.alxafrica.com' },
  { name: 'Coursera', category: 'University Certificates', description: 'Industry certificates from Google, Meta, IBM, and global partner universities.', url: 'https://www.coursera.org' },
  { name: 'edX', category: 'Higher Ed', description: 'Open courses and MicroBachelors from MIT, Harvard, WitsX, and UCT.', url: 'https://www.edx.org' },
  { name: 'freeCodeCamp', category: 'Coding', description: '100% free interactive full-stack web development and Python certifications.', url: 'https://www.freecodecamp.org' },
  { name: 'Google Digital Skills for Africa', category: 'Digital Marketing', description: 'Free fundamentals of digital marketing, cloud basics, and small business growth.', url: 'https://skillshop.exceedlms.com' },
  { name: 'Khan Academy', category: 'School & STEM', description: 'Free mathematics, physical sciences, and computing lessons for matric & varsity.', url: 'https://www.khanacademy.org' },
  { name: 'MIT OpenCourseWare', category: 'Engineering & Science', description: 'Free lecture notes, exams, and videos from MIT undergraduate and graduate courses.', url: 'https://ocw.mit.edu' },
  { name: 'Harvard Online (CS50)', category: 'Computer Science', description: 'World-famous introductory computer science and web programming courses.', url: 'https://cs50.harvard.edu' },
  { name: 'Cisco Networking Academy', category: 'Networking & Cyber', description: 'Free cybersecurity, networking, and IoT foundational badges.', url: 'https://www.netacad.com' },
  { name: 'Udemy', category: 'Skills Marketplace', description: 'Practical video courses across design, Excel, bookkeeping, and coding.', url: 'https://www.udemy.com' },
  { name: 'FutureLearn', category: 'Short Courses', description: 'Online degrees and short courses including UCT & Stellenbosch modules.', url: 'https://www.futurelearn.com' },
  { name: 'IBM SkillsBuild', category: 'Cloud & AI', description: 'Free digital credentials in AI fundamentals, data analytics, and workplace readiness.', url: 'https://skillsbuild.org' },
];

export const SA_BURSARIES: ResourceEntry[] = [
  { name: 'NSFAS (National Student Financial Aid Scheme)', category: 'Government', description: 'Full funding for eligible South African public university and TVET students.', url: 'https://www.nsfas.org.za' },
  { name: 'Funza Lushaka Bursary', category: 'Education', description: 'Full-cost bursary for BEd and PGCE teaching students in priority subjects.', url: 'https://www.funzalushaka.doe.gov.za' },
  { name: 'Sasol Bursary Programme', category: 'Engineering & Science', description: 'Comprehensive engineering, chemistry, and data science bursaries.', url: 'https://www.sasolbursaries.com' },
  { name: 'Allan Gray Orbis Foundation', category: 'Entrepreneurship', description: 'Fellowship covering full university tuition plus entrepreneurial mentorship.', url: 'https://www.allangrayorbis.org' },
  { name: 'Eskom Bursary', category: 'Engineering', description: 'Electrical, mechanical, and civil engineering funding for SA citizens.', url: 'https://www.eskom.co.za' },
  { name: 'Investec Bursary', category: 'Commerce & IT', description: 'Funding for BCom, Actuarial Science, CA(SA), and Computer Science students.', url: 'https://www.investec.com' },
  { name: 'Anglo American Bursary', category: 'Mining & Engineering', description: 'Mining, metallurgy, geology, and mechanical engineering support.', url: 'https://www.angloamerican.com' },
  { name: 'Nedbank External Bursary', category: 'Finance & STEM', description: 'Undergraduate bursary supporting scarce skills across South Africa.', url: 'https://www.nedbank.co.za' },
  { name: 'Vodacom Bursary Scheme', category: 'ICT & Engineering', description: 'ICT, computer science, and electronic engineering student funding.', url: 'https://www.vodacom.com' },
  { name: 'Transnet Bursary', category: 'Logistics & Rail', description: 'Civil, industrial, and electrical engineering funding with vacation work.', url: 'https://www.transnet.net' },
];

export const STUDENT_ACCOMMODATION: ResourceEntry[] = [
  { name: 'South Point', category: 'NSFAS Accredited', description: 'Student residences across Johannesburg, Pretoria, Cape Town, Durban, and Gqeberha.', url: 'https://www.staysouthpoint.co.za' },
  { name: 'Respublica', category: 'Purpose-Built', description: 'Modern student communities near UJ, UP, Wits, CPUT, and UWC with Wi-Fi and study hubs.', url: 'https://www.respublica.co.za' },
  { name: 'CampusKey', category: 'Student Living', description: 'All-inclusive student housing in Stellenbosch, Pretoria, Cape Town, and Bloemfontein.', url: 'https://www.campuskey.co.za' },
  { name: 'Durban & Joburg Diggs', category: 'Shared Housing', description: 'Verified room shares, cottages, and communes close to campus transport.', url: 'https://www.diggs.co.za' },
  { name: 'Urban Circle', category: 'City Residences', description: 'Braamfontein and Doornfontein accredited student accommodation.', url: 'https://www.urbancircle.co.za' },
  { name: 'Varsity Lodge', category: 'Multi-Campus', description: 'Secure, NSFAS-aligned accommodation in Soweto, Pretoria, and Potchefstroom.', url: 'https://www.varsitylodge.co.za' },
];

export const TEXTBOOK_STORES: ResourceEntry[] = [
  { name: 'Van Schaik Bookstore', category: 'Academic & TVET', description: 'Official prescribed textbooks for SA universities, TVET colleges, and UNISA.', url: 'https://www.vanschaik.com' },
  { name: 'Protea Boekwinkel', category: 'University Textbooks', description: 'Prescribed academic titles in Pretoria, Stellenbosch, and Bloemfontein.', url: 'https://www.proteaboekwinkel.com' },
  { name: 'Takealot Academic Books', category: 'Online Delivery', description: 'Nationwide courier delivery on university textbooks and study guides.', url: 'https://www.takealot.com' },
  { name: 'Juta Academic', category: 'Law & Commerce', description: 'South African law, accounting, nursing, and business textbooks.', url: 'https://juta.co.za' },
  { name: 'Exclusive Books', category: 'General & Study', description: 'Reference books, stationery, and academic titles nationwide.', url: 'https://exclusivebooks.co.za' },
  { name: 'Adams Booksellers', category: 'KZN Academic', description: 'Durban & KZN campus textbooks and professional study materials.', url: 'https://www.adamsbooks.co.za' },
];

export const LAPTOP_GADGET_STORES: ResourceEntry[] = [
  { name: 'Incredible Connection', category: 'National Retail', description: 'Student laptops, printers, routers, and NSFAS device specials.', url: 'https://www.incredible.co.za' },
  { name: 'Evetech', category: 'Performance & Workstations', description: 'Engineering, architecture, and developer laptops at competitive SA pricing.', url: 'https://www.evetech.co.za' },
  { name: 'Wootware', category: 'PC & Components', description: 'Trusted South African tech retailer for laptops, SSDs, and peripherals.', url: 'https://www.wootware.co.za' },
  { name: 'Takealot Tech', category: 'Online Electronics', description: 'Laptops, tablets, power banks, and study accessories delivered.', url: 'https://www.takealot.com' },
  { name: 'iStore South Africa', category: 'Apple Student', description: 'MacBook Air, iPad, and student education trade-in programmes.', url: 'https://www.istore.co.za' },
  { name: 'Computer Mania', category: 'Student Hardware', description: 'Affordable student notebooks, accessories, and campus IT repairs.', url: 'https://computermania.co.za' },
];

// AI STORE
export const AI_ASSISTANTS: AIAssistantEntry[] = [
  { id: 'gemini', name: 'Google Gemini', developer: 'Google', category: 'Multimodal & Research', pricing: 'Free / Pro', description: 'Multimodal reasoning, Workspace integration, coding, and deep research.', url: 'https://gemini.google.com', accent: '#4285F4', monogram: 'G' },
  { id: 'chatgpt', name: 'ChatGPT', developer: 'OpenAI', category: 'General & Coding', pricing: 'Free / Plus', description: 'Conversational assistant for writing, analysis, voice, and custom GPTs.', url: 'https://chatgpt.com', accent: '#10A37F', monogram: 'OA' },
  { id: 'claude', name: 'Claude', developer: 'Anthropic', category: 'Writing & Engineering', pricing: 'Free / Pro', description: 'Long-context document analysis, nuanced prose, and software architecture.', url: 'https://claude.ai', accent: '#D97757', monogram: 'CL' },
  { id: 'perplexity', name: 'Perplexity', developer: 'Perplexity AI', category: 'Search & Citations', pricing: 'Free / Pro', description: 'Real-time answer engine with live web citations for academic & market research.', url: 'https://www.perplexity.ai', accent: '#20B8CD', monogram: 'PX' },
  { id: 'copilot', name: 'Microsoft Copilot', developer: 'Microsoft', category: 'Office & Productivity', pricing: 'Free / M365', description: 'AI companion integrated with Word, Excel, PowerPoint, and Edge.', url: 'https://copilot.microsoft.com', accent: '#0078D4', monogram: 'CP' },
  { id: 'deepseek', name: 'DeepSeek', developer: 'DeepSeek', category: 'Reasoning & Code', pricing: 'Free / Open', description: 'High-efficiency open-weight reasoning and mathematics assistant.', url: 'https://chat.deepseek.com', accent: '#4D6BFE', monogram: 'DS' },
  { id: 'meta-ai', name: 'Meta AI', developer: 'Meta', category: 'Social & Messaging', pricing: 'Free', description: 'Built into WhatsApp and web for quick daily answers and image generation.', url: 'https://www.meta.ai', accent: '#0668E1', monogram: 'MA' },
  { id: 'grok', name: 'Grok', developer: 'xAI', category: 'Real-Time News', pricing: 'Free / X Premium', description: 'Live trends analysis, reasoning, and fast visual generation.', url: 'https://grok.com', accent: '#18181B', monogram: 'GK' },
  { id: 'mistral', name: 'Le Chat', developer: 'Mistral AI', category: 'Fast Assistant', pricing: 'Free / Pro', description: 'Lightning-fast multilingual assistant with document & canvas workflows.', url: 'https://chat.mistral.ai', accent: '#F97316', monogram: 'M' },
  { id: 'github-copilot', name: 'GitHub Copilot', developer: 'GitHub', category: 'Developer IDE', pricing: 'Free / Pro', description: 'Inline code completion, PR reviews, and repository chat for programmers.', url: 'https://github.com/features/copilot', accent: '#24292F', monogram: 'GH' },
  { id: 'midjourney', name: 'Midjourney', developer: 'Midjourney', category: 'Image Creation', pricing: 'Subscription', description: 'Photorealistic and editorial visual synthesis for designers and brands.', url: 'https://www.midjourney.com', accent: '#1E293B', monogram: 'MJ' },
  { id: 'canva-ai', name: 'Canva Magic Studio', developer: 'Canva', category: 'Design & Marketing', pricing: 'Free / Pro', description: 'Generate flyers, CVs, 1500x500 banners, and social graphics rapidly.', url: 'https://www.canva.com', accent: '#00C4CC', monogram: 'CV' },
  { id: 'elevenlabs', name: 'ElevenLabs', developer: 'ElevenLabs', category: 'Voice & Audio', pricing: 'Free / Starter', description: 'Lifelike text-to-speech, dubbing, and voiceovers for creators.', url: 'https://elevenlabs.io', accent: '#111827', monogram: '11' },
  { id: 'suno', name: 'Suno', developer: 'Suno AI', category: 'Music Generation', pricing: 'Free / Pro', description: 'Create full radio-ready tracks, jingles, and instrumentals from text.', url: 'https://suno.com', accent: '#EC4899', monogram: 'SN' },
  { id: 'runway', name: 'Runway', developer: 'RunwayML', category: 'Video Synthesis', pricing: 'Free / Standard', description: 'AI video generation, background removal, and commercial motion editing.', url: 'https://runwayml.com', accent: '#6366F1', monogram: 'RW' },
  { id: 'poe', name: 'Poe', developer: 'Quora', category: 'Multi-Model Hub', pricing: 'Free / Sub', description: 'Switch between multiple frontier AI bots inside one unified workspace.', url: 'https://poe.com', accent: '#7C3AED', monogram: 'PE' },
];

// EVERYTHING CARS (ALL 9 DEPARTMENTS)
export const CAR_DEPARTMENTS: CarDepartment[] = [
  {
    id: 'dealerships',
    name: 'Car Dealerships (South Africa)',
    summary: 'Verified new and pre-owned vehicle marketplaces and franchise dealers across South Africa.',
    providers: [
      { name: 'AutoTrader South Africa', detail: 'Largest online marketplace for new & used cars nationwide.', url: 'https://www.autotrader.co.za' },
      { name: 'Cars.co.za', detail: 'Compare dealer stock, vehicle reviews, and finance calculators.', url: 'https://www.cars.co.za' },
      { name: 'WeBuyCars', detail: 'Nationwide warehouse supermarkets for inspected pre-owned vehicles.', url: 'https://www.webuycars.co.za' },
      { name: 'Motus Select', detail: 'Certified pre-owned franchise dealership network.', url: 'https://www.motus.cars' },
    ],
  },
  {
    id: 'auctions',
    name: 'Car Auctions',
    summary: 'Bank repossession, fleet disposal, and salvage vehicle auction houses in SA.',
    providers: [
      { name: 'Aucor Automotive', detail: 'Live and timed online auctions for passenger & commercial vehicles.', url: 'https://www.aucor.com' },
      { name: 'MFC / Nedbank Auctions', detail: 'Bank-repossessed vehicle auctions across Gauteng, KZN & WC.', url: 'https://www.mfc.co.za' },
      { name: 'SMD (Salvage Management)', detail: 'Code 2 & Code 3 insurance salvage vehicle bidding.', url: 'https://www.smd.co.za' },
      { name: 'Bidders Choice', detail: 'Commercial fleet, bakkie, and SUV public auctions.', url: 'https://www.bidderschoice.co.za' },
    ],
  },
  {
    id: 'insurance',
    name: 'Car Insurance',
    summary: 'Comprehensive, third-party, and telematics-backed motor insurance providers.',
    providers: [
      { name: 'OUTsurance', detail: 'Comprehensive cover with fixed excess and OUTbonus rewards.', url: 'https://www.outsurance.co.za' },
      { name: 'King Price Insurance', detail: 'Monthly decreasing car insurance premiums as car value depreciates.', url: 'https://www.kingprice.co.za' },
      { name: 'MiWay', detail: 'Online motor cover with roadside & accident assistance.', url: 'https://www.miway.co.za' },
      { name: 'Discovery Insure', detail: 'Vitality Drive rewards including fuel cashback for safe driving.', url: 'https://www.discovery.co.za' },
    ],
  },
  {
    id: 'trackers',
    name: 'Car Trackers',
    summary: 'GPS stolen-vehicle recovery, fleet telematics, and emergency dispatch units.',
    providers: [
      { name: 'Tracker South Africa', detail: 'Stolen vehicle recovery and real-time CareGuard app monitoring.', url: 'https://www.tracker.co.za' },
      { name: 'Netstar', detail: 'Altech Netstar GPS tracking, jammer detection & fleet management.', url: 'https://www.netstar.co.za' },
      { name: 'Cartrack', detail: 'Stolen vehicle recovery with crash alerts and live trip logs.', url: 'https://www.cartrack.co.za' },
      { name: 'Matrix Vehicle Tracking', detail: 'Beame wireless recovery and smartphone geo-fencing.', url: 'https://www.matrix.co.za' },
    ],
  },
  {
    id: 'service',
    name: 'Car Service & Repair Outlets',
    summary: 'RMI-approved workshops, tyre fitment centres, diagnostics, and genuine spares.',
    providers: [
      { name: 'Bosch Car Service', detail: 'Multi-brand computer diagnostics, major services, and brakes.', url: 'https://www.boschcarservice.co.za' },
      { name: 'Tiger Wheel & Tyre', detail: 'Tyres, wheel alignment, batteries, and suspension checks.', url: 'https://www.twt.to' },
      { name: 'Hi-Q South Africa', detail: 'Exhausts, shocks, brakes, and Goodyear tyre fitment.', url: 'https://www.hiq.co.za' },
      { name: 'AutoZone / Midas', detail: 'DIY spares, oils, filters, and workshop replacement parts.', url: 'https://www.autozone.co.za' },
    ],
  },
  {
    id: 'fuel',
    name: 'Fuel Stations',
    summary: 'Major South African forecourt networks, fuel rewards programmes, and 24-hour stops.',
    providers: [
      { name: 'Engen Convenience', detail: 'Primax Unleaded, Dynamic Diesel & Quickshop forecourts.', url: 'https://www.engen.co.za' },
      { name: 'Shell South Africa', detail: 'V-Power fuels, Select stores, and ClubSmart rewards.', url: 'https://www.shell.co.za' },
      { name: 'Astron Energy (Caltex)', detail: 'Techron fuels and FreshStop 24/7 convenience outlets.', url: 'https://www.astronenergy.co.za' },
      { name: 'Sasol & TotalEnergies', detail: 'Clean-burn fuels, rewards partners, and highway plazas.', url: 'https://www.sasol.com' },
    ],
  },
  {
    id: 'courses',
    name: 'Car Mechanic Engineering Courses',
    summary: 'Accredited merSETA, Red Seal trade test, and N1–N6 motor mechanic training.',
    providers: [
      { name: 'TVET Motor Mechanic N1–N6', detail: 'National Engineering Studies at South African public TVET colleges.', url: 'https://www.dhet.gov.za' },
      { name: 'RMI / MIWA Apprenticeships', detail: 'Accredited automotive workshop apprenticeships leading to Red Seal.', url: 'https://www.rmi.org.za' },
      { name: 'Imperial Technical Training Academy', detail: 'Light & heavy commercial diesel and auto-electrical trade training.', url: 'https://www.itta.co.za' },
      { name: 'BMW / VW / Toyota Technical Academies', detail: 'OEM mechatronics and diagnostic technician programmes.', url: 'https://www.merseta.org.za' },
    ],
  },
  {
    id: 'rentals',
    name: 'Car Rentals',
    summary: 'Daily, weekend, and monthly passenger & bakkie rentals across SA airports and cities.',
    providers: [
      { name: 'Avis South Africa', detail: 'Airport and city branch passenger & SUV rentals.', url: 'https://www.avis.co.za' },
      { name: 'Hertz / First Car Rental', detail: 'Competitive daily rates and long-term business mobility.', url: 'https://www.firstcarrental.co.za' },
      { name: 'Tempest Car Hire', detail: 'Budget-friendly hatchbacks and sedans for local travel.', url: 'https://www.tempestcarhire.co.za' },
      { name: 'Woodford Car Hire', detail: 'Independent South African car & 7-seater rentals.', url: 'https://www.woodford.co.za' },
    ],
  },
  {
    id: 'ehailing',
    name: 'Uber and Bolt',
    summary: 'E-hailing rider portals, driver onboarding, PrDP licensing, and rental-to-drive fleets.',
    providers: [
      { name: 'Uber South Africa (Drivers & Riders)', detail: 'Sign up to drive, locate Greenlight Hubs, or book Uber Go / X / Black.', url: 'https://www.uber.com/za/en/' },
      { name: 'Bolt South Africa', detail: 'Driver partner onboarding, Bolt Go/Economy, and fleet management.', url: 'https://bolt.eu/en-za/' },
      { name: 'Planet42 / Moove Vehicle Access', detail: 'Rent-to-buy vehicles tailored for verified e-hailing drivers.', url: 'https://www.moove.io' },
      { name: 'eNaTIS PrDP Booking', detail: 'Professional Driving Permit renewal & testing centre bookings.', url: 'https://online.natis.gov.za' },
    ],
  },
];

// JOB PORTALS & FREE CV BUILDERS
export const SA_JOB_PORTALS: ResourceEntry[] = [
  { name: 'PNet', category: 'Corporate & Skilled', description: 'One of South Africa\'s largest career portals for permanent and contract roles.', url: 'https://www.pnet.co.za' },
  { name: 'Careers24', category: 'All Industries', description: 'Daily vacancies across Gauteng, Western Cape, KZN, and remote SA.', url: 'https://www.careers24.com' },
  { name: 'SAYouth.mobi', category: 'Zero-Rated Youth Jobs', description: 'Data-free platform connecting young South Africans to entry-level jobs & learnerships.', url: 'https://sayouth.mobi' },
  { name: 'Indeed South Africa', category: 'Aggregator', description: 'Search thousands of local company listings and upload your CV.', url: 'https://za.indeed.com' },
  { name: 'LinkedIn Jobs SA', category: 'Professional Network', description: 'Direct applications, recruiter alerts, and company insights.', url: 'https://www.linkedin.com/jobs' },
  { name: 'OfferZen', category: 'Software & Tech', description: 'Curated tech hiring marketplace for SA software engineers and designers.', url: 'https://www.offerzen.com' },
  { name: 'GovPage', category: 'Public Sector', description: 'Latest South African government, municipal, and DPSA Z83 vacancies.', url: 'https://www.govpage.co.za' },
];

export const FREE_CV_BUILDERS: ResourceEntry[] = [
  { name: 'Canva Free CV Maker', category: 'Visual Templates', description: 'Clean modern CV layouts exportable directly as PDF.', url: 'https://www.canva.com/create/resumes/' },
  { name: 'FlowCV', category: 'ATS-Friendly', description: 'Fast, free modern resume builder with clean typography.', url: 'https://flowcv.com' },
  { name: 'Reactive Resume', category: 'Open Source Free', description: 'Zero-paywall, privacy-friendly resume builder with JSON export.', url: 'https://rxresu.me' },
  { name: 'Novoresume', category: 'Structured CV', description: 'One-page modern CV layouts with guided skill sections.', url: 'https://novoresume.com' },
  { name: 'Europass CV', category: 'Academic & Global', description: 'Standardized international CV format accepted across institutions.', url: 'https://europa.eu/europass' },
  { name: 'CV.co.za', category: 'South Africa', description: 'Local South African CV templates, Z83 tips, and cover letter examples.', url: 'https://www.cv.co.za' },
];

// LATEST TAXI FARES
export const LATEST_TAXI_FARES: TaxiFareRoute[] = [
  { id: 'tx1', route: 'Bree Rank (Joburg CBD) ↔ Soweto (Baragwanath / Maponya)', region: 'Gauteng', fare: 22, distanceNote: '18 km · Standard Minibus' },
  { id: 'tx2', route: 'Noord / Wanderers ↔ Sandton City / Wynberg', region: 'Gauteng', fare: 20, distanceNote: '15 km · Standard Minibus' },
  { id: 'tx3', route: 'Pretoria Bosman ↔ Mamelodi / Denneboom', region: 'Gauteng', fare: 24, distanceNote: '23 km · Standard Minibus' },
  { id: 'tx4', route: 'Cape Town Station Deck ↔ Khayelitsha', region: 'Western Cape', fare: 26, distanceNote: '29 km · Standard Minibus' },
  { id: 'tx5', route: 'Cape Town Bellville ↔ Mitchells Plain', region: 'Western Cape', fare: 22, distanceNote: '20 km · Standard Minibus' },
  { id: 'tx6', route: 'Durban Warwick Junction ↔ Umlazi', region: 'KwaZulu-Natal', fare: 21, distanceNote: '21 km · Standard Minibus' },
  { id: 'tx7', route: 'Durban CBD ↔ Pinetown', region: 'KwaZulu-Natal', fare: 19, distanceNote: '18 km · Standard Minibus' },
  { id: 'tx8', route: 'Gqeberha Central ↔ Motherwell', region: 'Eastern Cape', fare: 20, distanceNote: '22 km · Standard Minibus' },
  { id: 'tx9', route: 'Polokwane CBD ↔ Seshego / Mankweng', region: 'Limpopo', fare: 23, distanceNote: '28 km · Standard Minibus' },
];

// COMMUNITY LEADERS PER COMMUNITY
export const COMMUNITY_LEADERS: CommunityLeaderGroup[] = [
  {
    community: 'Soweto (Orlando / Dobsonville)',
    province: 'Gauteng',
    leaders: [
      { name: 'Thabo Mokoena', role: 'Ward Committee Chair', ward: 'Ward 39' },
      { name: 'Nomsa Dlamini', role: 'Community Development Forum Lead', ward: 'Ward 42' },
      { name: 'Sello Mahlangu', role: 'Youth & Safety Coordinator', ward: 'Dobsonville' },
    ],
  },
  {
    community: 'Khayelitsha',
    province: 'Western Cape',
    leaders: [
      { name: 'Zukiswa Ndlovu', role: 'Civic Association Chairperson', ward: 'Site B' },
      { name: 'Luyanda Jacobs', role: 'Youth Enterprise Desk', ward: 'Harare' },
    ],
  },
  {
    community: 'Umlazi',
    province: 'KwaZulu-Natal',
    leaders: [
      { name: 'Sipho Zungu', role: 'Ward Councillor Liaison', ward: 'Section V' },
      { name: 'Buhle Khumalo', role: 'Women & Traders Forum', ward: 'Mega City Hub' },
    ],
  },
  {
    community: 'Mamelodi',
    province: 'Gauteng',
    leaders: [
      { name: 'Kagiso Baloyi', role: 'Resident Committee Secretary', ward: 'Mamelodi East' },
      { name: 'Lerato Chauke', role: 'Education & Bursary Desk', ward: 'Mamelodi West' },
    ],
  },
  {
    community: 'Polokwane / Seshego',
    province: 'Limpopo',
    leaders: [
      { name: 'Matome Malatji', role: 'Community Forum Chairperson', ward: 'Zone 4' },
      { name: 'Rethabile Mphahlele', role: 'Small Business Coordinator', ward: 'Seshego' },
    ],
  },
  {
    community: 'Gqeberha (New Brighton / Motherwell)',
    province: 'Eastern Cape',
    leaders: [
      { name: 'Ayanda Klaas', role: 'Civic Outreach Coordinator', ward: 'NU 7' },
      { name: 'Vuyani Gqada', role: 'Transport & Safety Representative', ward: 'New Brighton' },
    ],
  },
];

// GLOBAL MAIN SEARCH TAGS (covers every feature, department, and capability)
export const ALL_PLATFORM_TAGS: SearchTagItem[] = [
  { label: 'Errand Running', section: 'errands', keywords: ['errand', 'task', 'delivery', 'runner', 'post job', 'R1.00', 'wallet'] },
  { label: 'Shop & Businesses', section: 'businesses', keywords: ['shop', 'business', 'store', 'products', 'register business', 'cipc', 'bizportal', 'side hustle'] },
  { label: 'BizPortal / CIPC', section: 'businesses', keywords: ['cipc', 'bizportal', 'company registration', 'pty ltd'] },
  { label: 'Events & Tickets', section: 'events', keywords: ['event', 'ticket', 'vip', 'vvip', 'standard', '5-digit code', 'proof of payment', 'free event'] },
  { label: '26 Public Universities', section: 'education', subTab: 'universities', keywords: ['uct', 'wits', 'up', 'uj', 'unisa', 'ukzn', 'university', 'varsity', 'degree'] },
  { label: '50 TVET Colleges', section: 'education', subTab: 'tvet', keywords: ['tvet', 'college', 'nated', 'ncv', 'artisan', 'diploma'] },
  { label: '63 Private Colleges', section: 'education', subTab: 'private', keywords: ['private college', 'varsity college', 'rosebank', 'stadio', 'damelin', 'boston', 'eduvos'] },
  { label: 'Online Courses', section: 'education', subTab: 'courses', keywords: ['online course', 'alx', 'coursera', 'edx', 'coding', 'certificate'] },
  { label: 'Bursaries', section: 'education', subTab: 'bursaries', keywords: ['nsfas', 'bursary', 'scholarship', 'funza lushaka', 'funding'] },
  { label: 'Student Accommodation', section: 'education', subTab: 'accommodation', keywords: ['accommodation', 'res', 'diggs', 'south point', 'respublica', 'housing'] },
  { label: 'Textbook Stores', section: 'education', subTab: 'textbooks', keywords: ['textbook', 'van schaik', 'books', 'study guide'] },
  { label: 'Laptop & Gadget Stores', section: 'education', subTab: 'laptops', keywords: ['laptop', 'computer', 'gadget', 'evetech', 'incredible connection', 'istore'] },
  { label: 'AI Store', section: 'ai-store', keywords: ['ai', 'chatgpt', 'gemini', 'claude', 'perplexity', 'copilot', 'deepseek', 'midjourney', 'assistants'] },
  { label: 'Everything Cars', section: 'cars', keywords: ['car', 'dealership', 'auction', 'insurance', 'tracker', 'service', 'fuel', 'mechanic', 'rental', 'uber', 'bolt'] },
  { label: 'Uber & Bolt', section: 'cars', keywords: ['uber', 'bolt', 'e-hailing', 'prdp', 'driver'] },
  { label: 'Taxi Fare Calculator', section: 'taxi', keywords: ['taxi', 'fare', 'rank', 'driver earnings', 'daily report', 'weekly report', 'monthly report', 'csv'] },
  { label: 'Local Job Portal', section: 'jobs', keywords: ['job', 'vacancy', 'hiring', 'permanent', 'part-time', 'temporary', 'freelance', 'salary', 'pnet', 'careers24'] },
  { label: 'Online CV Builder', section: 'jobs', keywords: ['cv', 'resume', 'cv builder', 'canva', 'flowcv', 'download cv'] },
  { label: 'Community Centre', section: 'community', keywords: ['community', 'leaders', 'announcement', 'ward', 'soweto', 'khayelitsha', 'umlazi'] },
  { label: 'Arcknowledge Store', section: 'arcknowledge-store', keywords: ['arcknowledge store', 'coming soon', 'merch', 'official store'] },
  { label: 'Lend (Anonymous)', section: 'lend', keywords: ['lend', 'loan', 'funds', 'borrow', 'anonymous', 'community finance'] },
  { label: 'Advertising (R50/wk)', section: 'advertising', keywords: ['advertise', 'banner', '1500x500', 'R50', 'promotion', 'marketing'] },
  { label: 'MODISHA Wallet', section: 'profile', keywords: ['wallet', 'modisha coin', 'balance', 'reward', 'R1.00'] },
  { label: 'Inbox & Tickets', section: 'inbox', keywords: ['inbox', 'tickets', '5-digit', 'messages'] },
  { label: 'Notifications', section: 'notifications', keywords: ['notifications', 'alerts', 'errand updates'] },
  { label: 'Register / Profile', section: 'profile', keywords: ['register', 'account', 'user', 'errand runner', 'business', 'sign in'] },
];
